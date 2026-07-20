const http = require('http');
const fs = require('fs').promises; 
const fsSync = require('fs');
const { exec } = require('child_process');      
const path = require('path');
const net = require('net'); // --- YENİ EKLENDİ: TCP/IP İletişimi İçin (Ingenico POS) ---


// DOSYA YOLUNU SABİTLEYELİM
const DB_FILE = path.join(__dirname, 'database.json');
const PORT = 8080;

// YEDEKLEME KLASÖRÜNÜ OLUŞTUR (Yoksa oluşturur)
const BACKUP_DIR = path.join(__dirname, 'backups');
if (!fsSync.existsSync(BACKUP_DIR)) {
    fsSync.mkdirSync(BACKUP_DIR);
}

// 1. Veritabanını RAM bellekte tutacağımız değişken
let memoryDB = {};

// METİN TEMİZLEME FONKSİYONU (POS ve Fiş işlemleri için Türkçe karakter hatalarını önler)
function temizle(metin) {
    if (!metin) return "";
    return metin.replace(/ğ/g, 'g').replace(/Ğ/g, 'G')
                .replace(/ü/g, 'u').replace(/Ü/g, 'U')
                .replace(/ş/g, 's').replace(/Ş/g, 'S')
                .replace(/ı/g, 'i').replace(/İ/g, 'I')
                .replace(/ö/g, 'o').replace(/Ö/g, 'O')
                .replace(/ç/g, 'c').replace(/Ç/g, 'C');
}

function konsoldanSoruSor(soruMetni) {
    process.stdout.write(soruMetni);
    const buffer = Buffer.alloc(1);
    let cevap = '';
    while (true) {
        try {
            fsSync.readSync(0, buffer, 0, 1, null);
            const harf = buffer.toString('utf8');
            if (harf === '\n' || harf === '\r') break;
            cevap += harf;
        } catch (e) { break; }
    }
    return cevap.trim().toUpperCase();
}

// EN SON SAĞLAM YEDEĞİ BULMA FONKSİYONU
function enSonSaglamYedegiBul() {
    if (!fsSync.existsSync(BACKUP_DIR)) return null;
    const dosyalar = fsSync.readdirSync(BACKUP_DIR)
        .filter(f => f.startsWith('db_yedek_') && f.endsWith('.json'))
        .sort().reverse(); 
    
    for (let dosya of dosyalar) {
        const tamYol = path.join(BACKUP_DIR, dosya);
        try {
            const icerik = fsSync.readFileSync(tamYol, 'utf8');
            if (icerik.trim() !== '') {
                JSON.parse(icerik); 
                return tamYol; 
            }
        } catch(e) {
            console.error(`Bozuk yedek atlandı: ${dosya}`);
        }
    }
    return null;
}

// 2. SİSTEM AÇILIŞI VE OTOMATİK KURTARMA
let dbYuklendiMi = false;

if (fsSync.existsSync(DB_FILE)) {
    try {
        const raw = fsSync.readFileSync(DB_FILE, 'utf8');
        memoryDB = JSON.parse(raw);
        console.log("✅ Veritabanı belleğe yüklendi. Sistem çok hızlı çalışacak.");
        dbYuklendiMi = true;
    } catch (err) {
        console.error("\n❌ DİKKAT: Ana veritabanı (database.json) okunamadı veya bozulmuş!");
        console.error("🔄 Sistem OTOMATİK olarak yedekten kurtarılmaya çalışılıyor...\n");
        
        const bozukYol = path.join(__dirname, `bozuk_database_${Date.now()}.json`);
        fsSync.copyFileSync(DB_FILE, bozukYol);
        
        const saglamYedek = enSonSaglamYedegiBul();
        if (saglamYedek) {
            const raw = fsSync.readFileSync(saglamYedek, 'utf8');
            memoryDB = JSON.parse(raw);
            fsSync.writeFileSync(DB_FILE, JSON.stringify(memoryDB, null, 2), 'utf8');
            console.log(`🎉 BAŞARILI: Veritabanı '${path.basename(saglamYedek)}' yedeğinden kurtarıldı!`);
            dbYuklendiMi = true;
        } else {
            console.error("⚠️ MAALESEF SAĞLAM BİR YEDEK BULUNAMADI!");
        }
    }
}

if (!dbYuklendiMi) {
    const cevap = konsoldanSoruSor("⚠️ Sistemde geçerli bir veri yok. SIFIRDAN YENİ, BOŞ bir veritabanı oluşturulsun mu? (E/H): ");
    if (cevap === 'E') {
        fsSync.writeFileSync(DB_FILE, JSON.stringify({}, null, 2), 'utf8');
        console.log("✅ Yeni boş veritabanı oluşturuldu.");
        memoryDB = {
            s_urunler: [],
            s_satislar: [],
            s_musteriler: []
          };
    } else {
        console.log("🛑 Sistem kapatılıyor...");
        process.exit(1);
    }
}

// 3. Yazma kuyruğu işleyici
let isWriting = false;
let writeQueue = [];
let beklemedeYazimVar = false;

async function processQueue() {
    if (isWriting || writeQueue.length === 0) return;
    isWriting = true;
    
    const { res, data } = writeQueue.shift();
    
    try {
        memoryDB[data.key] = data.value;
        
        if (!res.headersSent) {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ success: true }));
        }
        beklemedeYazimVar = true;
        
    } catch (e) {
        console.error("❌ Kayit Hatasi:", e);
        if (!res.headersSent) {
            res.writeHead(500);
            res.end(JSON.stringify({ error: "Kayit hatasi" }));
        }
    } finally {
        isWriting = false;
        processQueue(); 
    }
}

// =========================================================================
// --- INGENICO POS HABERLEŞME FONKSİYONU (TCP SOCKET) ---
// =========================================================================

function sendToIngenico(ip, port, payloadData) {
    return new Promise((resolve, reject) => {
        const client = new net.Socket();
        let cihazCevabi = "";

        client.setTimeout(15000); // Yazar kasa onay süreçleri için süreyi 15 saniye yapalım

        console.log(`🔌 POS Cihazına Donanımsal Bağlantı Kuruluyor... (${ip}:${port})`);

        client.connect(port, ip, () => {
            console.log('✅ Bağlantı sağlandı. Veri GMP3 formatında paketleniyor...');
            
            // Tutar bilgisini kuruş cinsinden tam sayıya çeviriyoruz (Örn: 15.50 TL -> 1550)
            const kurusTutari = Math.round(payloadData.toplamTutar * 100);
            
            // INGENICO GMP3 STANDART PACKET YAPISI (Örnek Şablon)
            const stx = 0x02; // Start of Text
            const etx = 0x03; // End of Text
            
            // Cihaza gönderilecek komut dizisi oluşturuluyor
            const komutIcerigi = `SALE:${kurusTutari}:${payloadData.islemTipi}`;
            const icerikBuffer = Buffer.from(komutIcerigi, 'ascii');
            
            const paket = Buffer.alloc(icerikBuffer.length + 3);
            paket[0] = stx;
            icerikBuffer.copy(paket, 1);
            paket[paket.length - 2] = etx;
            
            // LRC / Checksum Hesaplama (Paket bütünlüğü doğrulaması)
            let lrc = 0;
            for (let i = 0; i < paket.length - 1; i++) {
                lrc ^= paket[i];
            }
            paket[paket.length - 1] = lrc;

            // Ham byte paketini cihaza gönderiyoruz
            client.write(paket);
        });

        client.on('data', (data) => {
            console.log('📩 Cihazdan Ham Yanıt Alındı:', data);
            cihazCevabi += data.toString('hex'); // Yanıtı anlamlandırmak adına hex formatında biriktiriyoruz
            client.destroy();
        });

        client.on('close', () => {
            resolve({ success: true, hexCevap: cihazCevabi });
        });

        client.on('error', (err) => {
            console.error('❌ Cihaz Bağlantı Hatası:', err.message);
            client.destroy();
            reject(new Error("Cihaz veriyi reddetti veya port kapalı. Hata: " + err.message));
        });

        client.on('timeout', () => {
            client.destroy();
            reject(new Error("Cihazdan yanıt gelmedi (Zaman aşımı)."));
        });
    });
}

// ==========================================================
// --- YAZICI KUYRUĞU (ÇAKIŞMA ÖNLEYİCİ - SESSİZ MOTOR) ---
// ==========================================================
let printQueue = [];
let isPrinting = false;

async function processPrintQueue() {
    if (isPrinting || printQueue.length === 0) return;
    isPrinting = true;
    
    const { posData, res } = printQueue.shift();
    try {
        let yazi = "";
        const trMap = {'ğ':'g','Ğ':'G','ı':'i','İ':'I','ö':'o','Ö':'O','ü':'u','Ü':'U','ş':'s','Ş':'S','ç':'c','Ç':'C'};
        const temizle = (text) => String(text).replace(/[ğĞıİöÖüÜşŞçÇ]/g, m => trMap[m]);

        // Tam Fiş Yazdırma Modu
        if (posData.tip === 'tam_fis') {
            yazi = temizle(posData.icerik);
        }
        // Satır Satır Yazdırma Modu
        else if (posData.tip === 'baslik') {
            yazi = `\n================================\n`;
            let baslikStr = temizle(posData.baslik).substring(0, 30);
            let space = Math.max(0, Math.floor((32 - baslikStr.length) / 2));
            yazi += " ".repeat(space) + baslikStr + `\n`;
            yazi += `================================\n`;
        }
        else if (posData.tip === 'satir') {
            let ad = temizle(posData.urunAdi).substring(0, 15).padEnd(15, ' ');
            yazi = `${posData.adet}x ${ad} : ${parseFloat(posData.fiyat).toFixed(2)} TL\n`;
        } 
        else if (posData.tip === 'bitir') {
            yazi = `--------------------------------\n`;
            yazi += `TOPLAM TUTAR: ${parseFloat(posData.toplam).toFixed(2)} TL\n`;
            if(posData.indirim > 0) yazi += `INDIRIM     :-${parseFloat(posData.indirim).toFixed(2)} TL\n`;
            yazi += `ODEME TIPI  : ${temizle(posData.yontem)}\n`;
            yazi += `--------------------------------\n`;
            yazi += `    MALI DEGERI YOKTUR..\n      TESEKKUR EDERIZ.\n\n\n\n\n`; 
        }

        if (yazi !== "") {
            const tempFile = path.join(__dirname, 'fis_temp.txt');
            await fs.writeFile(tempFile, yazi, 'utf8');

            await new Promise((resolve) => {
                exec(`copy /Y "${tempFile}" "\\\\localhost\\POS58"`, (err) => {
                    // Sadece gerçek bir hata olursa ekrana yazdırır, başarılıysa susar
                    if (err) console.error("❌ YAZDIRMA HATASI:", err.message);
                    resolve();
                });
            });
        }
        
        if(res && !res.headersSent) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true }));
        }
    } catch (e) {
        console.error("Yazıcı kuyruğu hatası:", e);
        if(res && !res.headersSent) {
            res.writeHead(500);
            res.end(JSON.stringify({ error: e.message }));
        }
    }
    
    isPrinting = false;
    setTimeout(processPrintQueue, 150); // Çakışmayı önleyen 150ms gecikme
}
// ==========================================================


const server = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.method === 'GET' && req.url.startsWith('/api/get/')) {  
        try {  
            let key = decodeURIComponent(req.url.replace('/api/get/', ''));  
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });  
            res.end(JSON.stringify(memoryDB[key] || null));  
        } catch (e) {
            res.writeHead(500);
            res.end(JSON.stringify({ error: "Okuma hatasi" }));
        }
    }

    else if (req.method === 'POST' && req.url === '/api/set') {
        let bodyChunks = [];
        req.on('data', chunk => { bodyChunks.push(chunk); });
        req.on('end', () => {
            try {
                const body = Buffer.concat(bodyChunks).toString('utf8');
                const data = JSON.parse(body);
                writeQueue.push({ res, data });
                processQueue();
            } catch (e) {
                if (!res.headersSent) {
                    res.writeHead(400);
                    res.end("Veri hatasi");
                }
            }
        });
    }

    else if (req.url === '/api/set-all' && req.method === 'POST') {
        let bodyChunks = [];
        req.on('data', chunk => { bodyChunks.push(chunk); });
        req.on('end', () => {
            try {
                const body = Buffer.concat(bodyChunks).toString('utf8');
                const data = JSON.parse(body);
                for (const key in data) {
                    if (Object.prototype.hasOwnProperty.call(data, key)) {
                        const dbKey = key.startsWith('s_') ? key : "s_" + key;
                        memoryDB[dbKey] = data[key];
                    }
                }
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ status: "ok" }));
                beklemedeYazimVar = true;
            } catch (e) {
                res.writeHead(400);
                res.end("Veri hatasi");
            }
        });
    }

    else if (req.method === 'POST' && req.url === '/api/update-stock') {
        let bodyChunks = [];
        req.on('data', chunk => { bodyChunks.push(chunk); });
        req.on('end', () => {
            try {
                const body = Buffer.concat(bodyChunks).toString('utf8');
                const data = JSON.parse(body);
                const { barkod, miktar } = data;

                if (memoryDB['s_urunler']) {
                    let urun = memoryDB['s_urunler'].find(u => u.Barkod === barkod);
                    if (urun) {
                        urun.Stok = Math.max(0, urun.Stok - miktar);
                        beklemedeYazimVar = true; 
                    }
                }

                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: true }));
            } catch (e) {
                console.error("Stok Güncelleme Hatası:", e);
                res.writeHead(500);
                res.end(JSON.stringify({ error: "Stok güncellenemedi" }));
            }
        });
    }

    else if (req.method === 'POST' && req.url === '/api/push') {
        let bodyChunks = [];
        req.on('data', chunk => { bodyChunks.push(chunk); });
        req.on('end', () => {
            try {
                const body = Buffer.concat(bodyChunks).toString('utf8');
                let data;
                try {
                    data = JSON.parse(body);
                } catch(e) {
                    res.writeHead(400);
                    return res.end("JSON parse hatası");
                }
                
                if (!memoryDB[data.key]) {
                    memoryDB[data.key] = []; 
                }
                
                memoryDB[data.key].push(data.item);
                beklemedeYazimVar = true; 
                
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: true }));
            } catch (e) {
                console.error("Push Hatası:", e);
                res.writeHead(500);
                res.end(JSON.stringify({ error: "Veri eklenemedi" }));
            }
        });
    }

  // =========================================================================
    // --- YENİ EKLENEN: FİŞ YAZDIRMA KÖPRÜSÜ (KUYRUKLU VE ÇAKIŞMA ÖNLEYİCİ) ---
    // =========================================================================
    else if (req.method === 'POST' && (req.url === '/api/yazici/ham-yazdir' || req.url === '/api/fis-yazdir')) {
        let bodyChunks = [];
        req.on('data', chunk => { bodyChunks.push(chunk); });
        req.on('end', () => {
            try {
                const body = Buffer.concat(bodyChunks).toString('utf8');
                const posData = JSON.parse(body);
                
                // Emri doğrudan işlemek yerine KUYRUĞA atıyoruz (Çift basmayı/Atlamayı engeller)
                printQueue.push({ posData, res });
                processPrintQueue(); // Yazıcı emri buradan sırayla tıkır tıkır Windows'a gönderilir
                
            } catch (e) {
                console.error("Yazıcı Köprü Hatası:", e);
                res.writeHead(400);
                res.end(JSON.stringify({ error: "Geçersiz fiş verisi" }));
            }
        });
    }

    // =========================================================================
    // --- KÖPRÜ (BRIDGE) APİ YOLU (İngenico POS Cihazı ile İletişim) ---
    // =========================================================================
    else if (req.method === 'POST' && req.url === '/api/pos/odeme-al') {
        let bodyChunks = [];
        req.on('data', chunk => { bodyChunks.push(chunk); });
        req.on('end', async () => {
            try {
                const body = Buffer.concat(bodyChunks).toString('utf8');
                const posData = JSON.parse(body); 
                
                let hedefIp = posData.targetIp || "192.168.1.33"; 
                let hedefPort = 11000; 

                try {
                    console.log(`🚀 Node.js Köprüsü İstek Aldı, Cihaza İletiyor: ${posData.islemTipi} - ${posData.toplamTutar} TL`);
                    
                    const sonuc = await sendToIngenico(hedefIp, hedefPort, posData);
                    
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, detay: sonuc }));
                    
                } catch (posError) {
                    console.error("POS Cihazı İletişim Hatası:", posError.message);
                    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: posError.message }));
                }

            } catch (e) {
                console.error("POS Köprü Format Hatası:", e);
                res.writeHead(400);
                res.end(JSON.stringify({ error: "Geçersiz POS verisi" }));
            }
        });
    }

    // STATİK DOSYA SUNUMU
    else {
        let urlPath = req.url.split('?')[0];
        let safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, '');
        let filePath = path.join(__dirname, urlPath === '/' ? 'index.html' : urlPath);
        const extname = path.extname(filePath);
        const mimeTypes = {
            '.html': 'text/html; charset=utf-8',
            '.js': 'text/javascript; charset=utf-8',
            '.css': 'text/css; charset=utf-8',
            '.json': 'application/json; charset=utf-8',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.svg': 'image/svg+xml',
            '.webp': 'image/webp',
            '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        };

        try {
            const content = await fs.readFile(filePath);
            res.writeHead(200, { 'Content-Type': mimeTypes[extname] || 'text/plain; charset=utf-8' });
            res.end(content);
        } catch (error) {
            res.writeHead(404);
            res.end("Dosya bulunamadi");
        }
    }
});

server.listen(PORT, () => {
    console.log(`Sistem Aktif: http://localhost:${PORT}`);
    console.log(`[Güvenlik]: Atomik kayıt ve 120 Dkk Yedekleme devrede.`);
    console.log(`[Köprü]: POS İletişim Soketi Hazır.`);
});

// YENİ VE GÜVENLİ: ATOMİK KAYDETME İŞLEMİ
setInterval(async () => {
    if (beklemedeYazimVar) {
        try {
            const tempFile = DB_FILE + '.tmp';
            await fs.writeFile(tempFile, JSON.stringify(memoryDB, null, 2), 'utf8');
            try {
                await fs.rename(tempFile, DB_FILE);
            } catch (renameErr) {
                if (renameErr.code === 'EPERM' || renameErr.code === 'EBUSY') {
                    await fs.copyFile(tempFile, DB_FILE);
                    await fs.unlink(tempFile).catch(() => {}); 
                } else {
                    throw renameErr;
                }
            }
            beklemedeYazimVar = false;
        } catch (e) {
            console.error("Otomatik kaydetme hatası:", e);
        }
    }
}, 5000);

// OTOMATİK YEDEKLEME SİSTEMİ
const DAKIKA = 60 * 1000;
const SAAT = 60 * DAKIKA;
const YEDEKLEME_SURESI = 2 * SAAT;

setInterval(async () => {
    try {
        if (fsSync.existsSync(DB_FILE)) {
            const now = new Date();
            const gun = String(now.getDate()).padStart(2, '0');
            const ay = String(now.getMonth() + 1).padStart(2, '0');
            const yil = now.getFullYear();
            const saat = String(now.getHours()).padStart(2, '0');
            const dakika = String(now.getMinutes()).padStart(2, '0');
            const saniye = String(now.getSeconds()).padStart(2, '0');
            
            const tarih = `${gun}-${ay}-${yil}_${saat}-${dakika}-${saniye}`;
            const yedekDosya = path.join(BACKUP_DIR, `db_yedek_${tarih}.json`);
            
            await fs.copyFile(DB_FILE, yedekDosya);
            console.log(`🕒 [${now.toLocaleTimeString()}] Sistem yedeği alındı: ${path.basename(yedekDosya)}`);

            const dosyalar = fsSync.readdirSync(BACKUP_DIR)
                .filter(f => f.startsWith('db_yedek_') && f.endsWith('.json'));

            if (dosyalar.length > 5) {
                const siraliDosyalar = dosyalar.map(dosya => {
                    const tamYol = path.join(BACKUP_DIR, dosya);
                    return { ad: dosya, yol: tamYol, zaman: fsSync.statSync(tamYol).mtimeMs };
                }).sort((a, b) => b.zaman - a.zaman); 

                const silinecekler = siraliDosyalar.slice(5);
                for (let silinecek of silinecekler) {
                    fsSync.unlinkSync(silinecek.yol);
                    console.log(`🗑️ Eski yedek temizlendi (Limit 5): ${silinecek.ad}`);
                }
            }
        }
    } catch (e) {
        console.error("Yedekleme işlemi sırasında bir hata oluştu:", e);
    }
}, YEDEKLEME_SURESI);