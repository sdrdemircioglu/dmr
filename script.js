// --- 1. SİSTEM KONTROL MOTORU (ÇİFT AÇILMA VE MÜŞTERİ EKRANI SİNYALİ) ---
const KILIT_ANAHTARI = "sdr_pos_acik_kilit";

function sistemBaslatici() {
    //const sonGiris = localStorage.getItem(KILIT_ANAHTARI);
    //const suAn = Date.now();
    
    // Eğer sistem zaten 3 saniyeden yakın zamanda sinyal vermişse (başka sekme açıksa)
    //if (sonGiris && (suAn - parseInt(sonGiris)) < 3000) {
        //document.body.innerHTML = "<div style='display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; background:#fee2e2; color:#b91c1c; font-family:sans-serif; text-align:center;'><h1 style='font-size:50px; margin:0;'>⛔ DİKKAT</h1><h2>POS SİSTEMİ ZATEN AÇIK</h2><p>Lütfen bu pencereyi/sekmeyi X tuşuna basarak kapatın.</p></div>";
        //window.stop();
        //return;
    //}

    // Ana sayfa her saniye "Ben Yaşıyorum" sinyali gönderir
    setInterval(() => {
        const zaman = Date.now().toString();
        localStorage.setItem(KILIT_ANAHTARI, zaman);
        localStorage.setItem("sdr_pos_ana_ekran_yasiyor", zaman);
    }, 1000);

    // Ana sayfa kapanırken sinyalleri siler ve müşteri ekranına son bir kapatma emri yollar
    window.addEventListener('beforeunload', () => {
        localStorage.removeItem(KILIT_ANAHTARI);
        localStorage.removeItem("sdr_pos_ana_ekran_yasiyor");
        if (typeof musterWindow !== 'undefined' && musterWindow && !musterWindow.closed) {
            musterWindow.close();
        }
    });
}
sistemBaslatici();
// --------------------------------------------------------------------------
// --- YENİ NESİL PROFESYONEL (TİZ) POS SES MOTORU ---


// --- TÜM SİSTEMDEKİ ALERT'LERİ OTOMATİK MODERNLEŞTİREN MOTOR ---
window.alert = function(mesaj) {
    // 1. Üst üste binmeyi engelle
    let eskiModal = document.getElementById("sistem-otomatik-uyari");
    if (eskiModal) eskiModal.remove();

    // 2. Arkaplan (Siyah ve Yarı Saydam - KASMASIZ)
    let modalBg = document.createElement("div");
    modalBg.id = "sistem-otomatik-uyari";
    modalBg.style.cssText = "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.7); display: flex; align-items: center; justify-content: center; z-index: 9999999; opacity: 0; transition: opacity 0.1s ease-out;";

    // 3. Ana Kutu (Ekranın Tam Ortasında)
    let modalKutu = document.createElement("div");
    modalKutu.style.cssText = "background: #ffffff; padding: 40px 25px; border-radius: 16px; text-align: center; transform: scale(0.9); transition: transform 0.1s ease-out; width: 90%; max-width: 450px; border: 5px solid #ef4444; box-shadow: 0 10px 30px rgba(0,0,0,0.5);";

    // 4. İkon
    let ikon = document.createElement("div");
    ikon.innerHTML = "⚠️";
    ikon.style.cssText = "font-size: 75px; margin-bottom: 15px; line-height: 1;";

    // 5. Sizin Yazdığınız Mesaj (Otomatik buraya gelecek)
    let metin = document.createElement("p");
    metin.innerText = mesaj; 
    metin.style.cssText = "margin: 0 0 35px 0; color: #0f172a; font-size: 24px; font-weight: 900; line-height: 1.3;";

    // 6. DEVASA KAPAT BUTONU (Dokunmatik ekran için ekstra büyük)
    let buton = document.createElement("button");
    buton.innerText = "KAPAT";
    buton.style.cssText = "background: #ef4444; color: white; border: none; padding: 25px 20px; border-radius: 14px; font-size: 32px; font-weight: 900; cursor: pointer; width: 100%; text-transform: uppercase; letter-spacing: 2px; box-shadow: 0 8px 0 #b91c1c; transition: none; outline: none;";
    
    // Kasa hissi veren tuş basma efekti
    buton.onmousedown = () => { buton.style.transform = "translateY(8px)"; buton.style.boxShadow = "none"; };
    buton.onmouseup = () => { buton.style.transform = "translateY(0)"; buton.style.boxShadow = "0 8px 0 #b91c1c"; };
    buton.onmouseleave = () => { buton.style.transform = "translateY(0)"; buton.style.boxShadow = "0 8px 0 #b91c1c"; };

    // 7. Kapatma Motoru (Şimşek hızında)
    const kapat = () => {
        modalBg.style.opacity = "0";
        modalKutu.style.transform = "scale(0.9)";
        setTimeout(() => modalBg.remove(), 100);
    };
    buton.onclick = kapat;
    
    // POS klavyesi dostu: Enter, Boşluk veya ESC'ye basınca anında kapansın
    const klavyeDinle = (e) => {
        if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
            kapat();
            document.removeEventListener("keydown", klavyeDinle);
        }
    };
    document.addEventListener("keydown", klavyeDinle);

    // 8. Ekrana Çizdir ve Aç
    modalKutu.appendChild(ikon);
    modalKutu.appendChild(metin);
    modalKutu.appendChild(buton);
    modalBg.appendChild(modalKutu);
    document.body.appendChild(modalBg);

    // Animasyonu tetikle ve butona odaklan (Enter'a basmaya hazır olsun)
    setTimeout(() => {
        modalBg.style.opacity = "1";
        modalKutu.style.transform = "scale(1)";
        buton.focus();
    }, 10);
};



// --- YENİ NESİL PROFESYONEL VE ÖZEL SES MOTORU ---
let sdrAudioCtx = null;
let sdrOzelSeslerHafiza = {}; // Kasmaması için sesleri RAM'de tutar

function initSdrAudio() {
    if (!sdrAudioCtx) sdrAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (sdrAudioCtx.state === 'suspended') sdrAudioCtx.resume();
}
document.addEventListener('click', initSdrAudio, { once: true });
document.addEventListener('touchstart', initSdrAudio, { once: true });

// Kullanıcı ses yüklediğinde Base64'e çevirip kaydeder
window.ozelSesYukle = function(event, tur) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        if(!marketAyarlari.ozellikler) marketAyarlari.ozellikler = {};
        if(!marketAyarlari.ozellikler.ozelSesler) marketAyarlari.ozellikler.ozelSesler = {};
        marketAyarlari.ozellikler.ozelSesler[tur] = e.target.result;
        sdrOzelSeslerHafiza[tur] = new Audio(e.target.result); // RAM'e al
        alert("🎵 Ses başarıyla eklendi! Kalıcı olması için aşağıdan 'AYARLARI KAYDET' butonuna basın.");
    };
    reader.readAsDataURL(file);
}

window.playSdrSound = function(tur = 'nav') {
    const sesCheck = document.getElementById('featSesEfekt');
    // HTML'den kontrol et (Sayfa yenilenmediyse), eğer yoksa Market ayarlarından kontrol et
    const sesAcikMi = sesCheck ? sesCheck.checked : (marketAyarlari.ozellikler && marketAyarlari.ozellikler.sesAcik);
    if (!sesAcikMi) return;

    // 1. ÖNCELİK: KULLANICI ÖZEL SES YÜKLEMİŞ Mİ?
    if (marketAyarlari.ozellikler && marketAyarlari.ozellikler.ozelSesler && marketAyarlari.ozellikler.ozelSesler[tur]) {
        if (!sdrOzelSeslerHafiza[tur]) {
            sdrOzelSeslerHafiza[tur] = new Audio(marketAyarlari.ozellikler.ozelSesler[tur]);
        }
        let audio = sdrOzelSeslerHafiza[tur];
        audio.currentTime = 0; // Başa sar
        audio.play().catch(e => console.log("Özel ses çalınamadı:", e));
        return; // Özel ses çalındıysa osilatörlere geçme!
    }

    // 2. YÜKLEMEDİYSE SİSTEMİN VARSAYILAN (MİGROS KASA TİPİ) SESLERİ DEVREYE GİRER
    initSdrAudio();
    if (!sdrAudioCtx) return;

    try {
        const osc = sdrAudioCtx.createOscillator();
        const gain = sdrAudioCtx.createGain();
        osc.connect(gain);
        gain.connect(sdrAudioCtx.destination);
        const now = sdrAudioCtx.currentTime;

        if (tur === 'add') {
            // STANDART BARKOD TİZ BİP
            osc.type = 'sine'; 
            osc.frequency.setValueAtTime(2200, now);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
            osc.start(now); osc.stop(now + 0.15);
        }
        else if (tur === 'nakit') {
            // NAKİT ÖDEME (KALIN TOK BİP - YAZAR KASA ÇEKMECESİ)
            osc.type = 'square';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(300, now + 0.15);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            osc.start(now); osc.stop(now + 0.25);
        }
        else if (tur === 'kart') {
            // KART ÖDEME (POS CİHAZI ONAY ÇİFT İNCE BİP)
            osc.type = 'sine';
            osc.frequency.setValueAtTime(2500, now);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.setValueAtTime(0, now + 0.08);
            osc.frequency.setValueAtTime(2800, now + 0.1);
            gain.gain.setValueAtTime(1.0, now + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            osc.start(now); osc.stop(now + 0.25);
        }
        else if (tur === 'success') {
            // DİĞER BAŞARILI İŞLEMLER
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1800, now);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
            osc.start(now); osc.stop(now + 0.2);
        }
        else if (tur === 'delete') {
            // SEPETTEN ÜRÜN SİLME (KESİK DIIT)
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, now);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now); osc.stop(now + 0.35);
        }
        else if (tur === 'error') {
            // HATA SESİ
            osc.type = 'square';
            osc.frequency.setValueAtTime(200, now);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            osc.start(now); osc.stop(now + 0.3);
        }
        else if (tur === 'kategori') {
            // KATEGORİ SEÇİM SESİ (Düşük Frekanslı Hafif Akıcı Dalga)
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1100, now);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
            osc.start(now); osc.stop(now + 0.1);
        }
        else if (tur === 'urun') {
            // ÜRÜN SEÇİM SESİ (Tiz ve Belirgin Dokunuş)
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1600, now);
            gain.gain.setValueAtTime(1.0, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
            osc.start(now); osc.stop(now + 0.12);
        }
        else if (tur === 'nav') {
            // GEZİNME (İNCE KISA BARKOD OKUYUCU TIK SESİ)
            osc.type = 'sine';
            osc.frequency.setValueAtTime(2000, now);
            gain.gain.setValueAtTime(0.4, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.03);
            osc.start(now); osc.stop(now + 0.04);
        }
    } catch (e) {
        console.warn("Ses motoru hatası:", e);
    }
};

// --- AKILLI DİNLEYİCİ (Kategorileri ve Ürünleri HTML'den Analiz Eder) ---
document.addEventListener('click', function(e) {
    // 1. Ürün veya Kategori (İkisi de 'grid-card' class'ını kullanıyor)
    const isGridCard = e.target.closest('.grid-card');
    if (isGridCard) {
        // İçinde 'kategoriyeGir' yazıyorsa Kategori'dir, yoksa Ürün'dür
        if (isGridCard.innerHTML.includes('kategoriyeGir')) {
            window.playSdrSound('kategori');
        } else if (isGridCard.innerHTML.includes('urunEkleByBarkod')) {
            window.playSdrSound('urun');
        } else {
            window.playSdrSound('nav'); // Varsayılan dokunuş
        }
        return;
    }

    // 2. Arama çubuğunda açılan Fiyat Sorgulama ve Cari Seçim sonuçları
    const isSearchItem = e.target.closest('.search-item, div[onclick*="cariHizliSec"]');
    if (isSearchItem) {
        window.playSdrSound('urun');
        return;
    }

    // 3. Normal Gezinme Butonları
    const isClickable = e.target.closest('.nav-btn, .settings-nav-btn, .modal-btn, .filter-btn, .excel-input, button');
    if (isClickable) {
        // Eğer ödeme onaylama vs. kırmızı/yeşil tuşlarsa ses motoruna gönderilmişti, değilse standart nav çalar
        if (!isClickable.classList.contains('pay-btn-huge') && !isClickable.classList.contains('btn-dev-onay') && !isClickable.classList.contains('btn-dev-sil')) {
            window.playSdrSound('nav');
        }
    }
}, true);
// --- SES KODU BİTİŞ ---

let globalApiKey = ""; 
let yazdirilacakVeriOnbellegi = null; // Yazdırma verisini tutar
const YONETICI_SIFRESI = "1234";
let onayCallback = null; // Onaylandığında çalışacak işlem
let urunler = [], sepet = [], satislar = [], musteriler = [], katResimleri = {}, marketAyarlari = {}, finansalIslemler = [];
let indirimTutari = 0;
let belgeTimer; // Otomatik kapanma için zamanlayıcı

// Geçici Satış/Fiş Değişkeni (Tekrar yazdırma için)
let sonIslem = null;
let tempHizliUrun = null; // Hızlı Fiyat Değişikliği İçin

// Drag & Drop
let dragSrcEl = null;
let dragSrcIndex = null;
let dragType = ""; 
let kategoriSirasi = {}; 

// script.js dosyasının en üst kısımlarına ekle:
let activeSearchQuery = ""; // Arama metnini tutacak yeni değişken
let sonGosterilenIndirim = 0;

let currentPage = 1;
let navStack = []; 
let targetEdit = ""; 
let pendingKatKey = ""; 
let tempYeniKatResim = "";
let tempYeniUrunResim = ""; 

let musterWindow = null; 
let tempIslemUrunu = null; 
let seciliSepetIndex = -1; 
let aktifMusteriDetay = "";
let aktifCariFiltre = 'Tumu';
let iadeModu = false; 

// YENİ: Grid Ayarları
let itemsPerPage = 15;
let gridCols = 5;
let gridRows = 3;

let activeInputId = null;
let isFirstInput = false;
let urunYonetimSayfa = 1; // Ürün yönetimi sayfalama

// YENİ: Dinamik Z-Index Yönetimi
let globalZIndex = 3000;

const DB_NAME = 'SerdarPOS_DB';
const DB_VERSION = 2;

// ✅ YENİ SABIRLI BAĞLANTI SİSTEMİ
let baglantiHataSayaci = 0; 
let baglantiKoptuMu = false;


// Sesli uyarı
// Ses motorunu RAM'de sadece BİR KERE tanımlıyoruz (sdrAudioCtx ile birleştirildi)
let globalAudioCtx = null;

function initAudio() {
    if (!globalAudioCtx) {
        // Eğer yukarıda sdrAudioCtx tanımlanmışsa onu kullan, yoksa yenisini aç
        globalAudioCtx = (typeof sdrAudioCtx !== 'undefined' && sdrAudioCtx) 
                         ? sdrAudioCtx 
                         : new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playBeep() {
    try {
        initAudio(); // Önce motorun var olduğundan emin ol
        if(globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
        const oscillator = globalAudioCtx.createOscillator();
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(400, globalAudioCtx.currentTime);
        oscillator.connect(globalAudioCtx.destination);
        oscillator.start();
        oscillator.stop(globalAudioCtx.currentTime + 0.5);
    } catch(e) {
        console.warn("Ses çalınamadı:", e);
    }
}

function baglantiHataVer() {
    baglantiHataSayaci++; // Hatayı say
    // Sadece 3 kez üst üste hata alırsan ekranı kilitle (Yaklaşık 10-15 saniye)
    if(baglantiHataSayaci >= 3 && !baglantiKoptuMu) {
        baglantiKoptuMu = true;
        document.getElementById('connectionErrorOverlay').style.display = 'flex';
        playBeep();
        window.beepInterval = setInterval(playBeep, 3000); 
    }
}

function baglantiDuzeldi() {
    baglantiHataSayaci = 0; // Başarılı işlemde sayacı sıfırla
    if(baglantiKoptuMu) {
        baglantiKoptuMu = false;
        document.getElementById('connectionErrorOverlay').style.display = 'none';
        clearInterval(window.beepInterval);
        location.reload(); 
    }
}

// --- YENİ EKLENEN ANİMASYON KONTROLCÜSÜ ---
// --- YENİ EKLENEN ANİMASYON KONTROLCÜSÜ ---
let sdrLoaderSayaci = 0;

function animasyonGoster() {
    sdrLoaderSayaci++;
    const loader = document.getElementById('loadingOverlay'); // İsim güncellendi
    if (loader) loader.style.display = 'flex';
}

function animasyonGizle() {
    sdrLoaderSayaci--;
    if (sdrLoaderSayaci <= 0) {
        sdrLoaderSayaci = 0;
        const loader = document.getElementById('loadingOverlay'); // İsim güncellendi
        if (loader) loader.style.display = 'none';
    }
}

async function dbGet(key) {
    // 10 saniyelik arka plan yenilemelerinde ekran yanıp sönmesin diye animasyon kodları buradan kaldırıldı.
    try {
        var response = await fetch('/api/get/' + key, {
            headers: { 'Cache-Control': 'no-cache' }
        });
        if (!response.ok) throw new Error();
        baglantiDuzeldi();
        return await response.json();
    } catch (e) {
        baglantiHataVer();
        return null;
    }
}

// YENİ: dbSet Fonksiyonu
// YENİ: Akıllı Sürüm Takibi Yapan Sistem Değişkeni
let sdrSistemSurumu = Date.now();

// YENİ: dbSet Fonksiyonu
async function dbSet(key, value) {
    animasyonGoster(); 
    try {
        const response = await fetch('/api/set', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify({ key, value })
        });
        
        // MÜKEMMEL ÇÖZÜM: Biz bir veriyi kaydettiğimizde, ağdaki diğer cihazlara "Uyanın, veri değişti!" demek için sürümü güncelliyoruz.
        if (key !== "s_surum_bilgisi") {
            sdrSistemSurumu = Date.now();
            fetch('/api/set', { 
                method: 'POST', 
                headers: { 'Content-Type': 'application/json; charset=utf-8' }, 
                body: JSON.stringify({ key: "s_surum_bilgisi", value: sdrSistemSurumu }) 
            }).catch(e=>{});
        }

        if(!response.ok) throw new Error("Sunucu yanıt vermedi");
        baglantiDuzeldi();
        animasyonGizle(); 
        return await response.json();
    } catch (error) {
        baglantiHataVer();
        animasyonGizle(); 
    }
}

// YENİ: yedektenDon Fonksiyonu (İlgili kısım)
async function yedektenDon(timestamp) {
    const onay = await sdrConfirm("DİKKAT: Sistem bu tarihteki yedeğe döndürülecek. Mevcut verilerin üzerine yazılacak. Emin misin?", "Geri Yükleme Onayı");
    if(!onay) return;
    
    try {
        const db = await openLocalDB();
        const tx = db.transaction('backups', 'readonly');
        const store = tx.objectStore('backups');
        const req = store.get(timestamp);
        
        req.onsuccess = async () => {
            const backup = req.result;
            if(backup) {
                await sistemVerileriniGuncelle(backup);
                await sdrAlert("Sistem başarıyla geri yüklendi! Sayfa yenileniyor...", "Başarılı İşlem", "success");
                location.reload(); // Sadece tek bir reload bırakıldı.
            }
        };
    } catch(e) {
        alert("Geri yükleme hatası: " + e);
    }
}

function fiyatFormatla(deger) {
    if (isNaN(deger) || deger === null || deger === "") return "0,00";
    let sayi = Number(deger);
    
    // Önce İngiliz formatında 12,681.00 şekline getiriyoruz
    let formatli = sayi.toLocaleString('en-US', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
    });
    
    // Sondaki noktayı virgüle çevirerek 12,681,00 yapıyoruz
    let parcalar = formatli.split('.');
    if(parcalar.length === 2) {
        return parcalar[0] + ',' + parcalar[1];
    }
    return formatli;
}

// ==========================================

// YENİ: Ağ üzerinden devasa liste göndermek yerine sadece 1 KB'lık bilgi gönderen ROKET fonksiyon
// YENİ: Ağ üzerinden devasa liste göndermek yerine sadece 1 KB'lık bilgi gönderen ROKET fonksiyon
async function hizliStokGuncelleSunucu(barkod, miktar) {
    try {
        await fetch('/api/update-stock', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify({ barkod: barkod, miktar: miktar })
        });
        
        // Diğer bilgisayarlar stok değiştiğini anlasın diye sürüm atlatıyoruz
        sdrSistemSurumu = Date.now();
        fetch('/api/set', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json; charset=utf-8' }, 
            body: JSON.stringify({ key: "s_surum_bilgisi", value: sdrSistemSurumu }) 
        }).catch(e=>{});
        
    } catch (error) {
        console.error("Ağ üzerinden stok güncelleme başarısız:", error);
    }
}


async function tumSistemiPaketle() {
    // Eksiksiz indirme için sistemdeki tüm listeleri paketliyoruz
    const eksikler = (await dbGet("s_manuelEksikler")) || (typeof manuelEksikler !== 'undefined' ? manuelEksikler : []);
    
    return {
        timestamp: Date.now(),
        dateStr: new Date().toLocaleString(),
        urunler: urunler || [],
        satislar: satislar || [],
        musteriler: musteriler || [],
        katResimleri: katResimleri || {},
        marketAyarlari: marketAyarlari || {},
        kategoriSirasi: kategoriSirasi || {},
        finansalIslemler: finansalIslemler || [],
        manuelEksikler: eksikler
    };
}

// 1. ANA EKRANDAKİ "ANI KAYDET" BUTONU (Sadece Listeye Ekler ve Güvenceye Alır)
async function yerelYedekOlustur() {
    // NOKTA ATIŞI: 8 kez ayrı ayrı kaydetmek yerine tek seferde gönderiyoruz
    const paket = await tumSistemiPaketle();
    
    // Arka planda sunucuya tek paket olarak gönder
    fetch('/api/set-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paket)
    }).catch(e => console.error("Sunucu yedeği başarısız", e));

    try {
        const db = await openLocalDB();
        const tx = db.transaction('backups', 'readwrite');
        const store = tx.objectStore('backups');
        store.put(paket);
        
        // ... (limit kontrolü aynı kalabilir)
        yerelYedekListele();
        // Kullanıcıyı durdurmayan, sağ üstte 2 saniye görünüp kaybolan hızlı bildirim:
const toast = document.createElement("div");
toast.innerHTML = "💾 Yedeklendi";
toast.style = "position:fixed; top:20px; right:20px; background:#10b981; color:white; padding:10px 20px; border-radius:8px; z-index:10000; font-weight:bold; box-shadow:0 4px 12px rgba(0,0,0,0.2);";
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 2000);
    } catch(e) {
        sdrAlert("Yerel yedekleme sırasında bir sorun oluştu!", "Yedekleme Hatası", "error");
    }
}

// LİSTEDE GÖRÜNMESİNİ SAĞLAYAN DÜZELTİLMİŞ FONKSİYON
async function yerelYedekListele() {
    try {
        const db = await openLocalDB();
        const tx = db.transaction('backups', 'readonly');
        const store = tx.objectStore('backups');
        const req = store.getAll();
        
        req.onsuccess = () => {
            const backups = req.result.sort((a, b) => b.timestamp - a.timestamp);
            const container = document.getElementById("yerelYedekListesi");
            if (backups.length === 0) {
                container.innerHTML = '<div style="text-align:center; padding:10px; color:var(--text-sub);">Yedek bulunamadı.</div>';
                return;
            }
            container.innerHTML = backups.map(b => `
                <div class="backup-item">
                    <div>
                        <div class="backup-info">Otomatik Yedek</div>
                        <div class="backup-date">${b.dateStr}</div>
                    </div>
                    <div class="backup-actions">
                        <button onclick="yedektenDon(${b.timestamp})" style="background:var(--info); color:white;">GERİ YÜKLE</button>
                    </div>
                </div>
            `).join('');
        };
    } catch(e) {
        
    }
}

// LİSTEDEN GERİ YÜKLEME FONKSİYONU
async function yedektenDon(timestamp) {
    const onay = await sdrConfirm("DİKKAT: Sistem bu tarihteki yedeğe döndürülecek. Mevcut verilerin üzerine yazılacak. Emin misin?", "Geri Yükleme Onayı");
if(!onay) return;
    try {
        const db = await openLocalDB();
        const tx = db.transaction('backups', 'readonly');
        const store = tx.objectStore('backups');
        const req = store.get(timestamp);
        req.onsuccess = async () => {
            const backup = req.result;
            if(backup) {
                await sistemVerileriniGuncelle(backup);
                await sdrAlert("Sistem başarıyla geri yüklendi! Sayfa yenileniyor...", "Başarılı İşlem", "success");
                location.reload();
            }
        };
    } catch(e) {
        alert("Geri yükleme hatası: " + e);
    }
}

async function dosyaYedekIndir() {
    const paket = await tumSistemiPaketle();
    const jsonStr = JSON.stringify(paket);
    
    // YENİ YÖNTEM: Blob kullanıyoruz. Veri ne kadar büyük olursa olsun tarayıcı kesemez, eksiksiz indirir.
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", url);
    downloadAnchorNode.setAttribute("download", "SerdarPOS_TamYedek_" + new Date().toLocaleDateString().replace(/\./g, '-') + ".json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    
    // Tarayıcı hafızasını yormamak için geçici linki temizliyoruz
    URL.revokeObjectURL(url);
}

function dosyaYedekYukle(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const backup = JSON.parse(e.target.result);
            if (backup.urunler && backup.satislar) {
                const onay = await sdrConfirm("Bu yedek dosyasını yüklemek üzeresiniz. Mevcut tüm veriler silinecek. Onaylıyor musunuz?", "Yedek Yükleme");
if(onay) {
    await sistemVerileriniGuncelle(backup);
    await sdrAlert("Yedek dosyası başarıyla sisteme işlendi!", "Harika!", "success");
    location.reload();
}
} else {
    sdrAlert("Yüklemeye çalıştığınız dosya geçerli bir POS yedeği değil.", "Geçersiz Dosya", "error");
}
} catch (err) {
    sdrAlert("Dosya okunurken bir hata oluştu: " + err, "Okuma Hatası", "error");
}
    };
    // ZORLA UTF-8 (TÜRKÇE) OLARAK OKUTUYORUZ!
    reader.readAsText(file, "UTF-8");
    event.target.value = '';
}

async function sistemVerileriniGuncelle(data) {
    await dbSet("s_urunler", data.urunler || []);
    await dbSet("s_satislar", data.satislar || []);
    await dbSet("s_musteriler", data.musteriler || []);
    await dbSet("s_katResimleri", data.katResimleri || {});
    await dbSet("s_marketAyarlari", data.marketAyarlari || {});
    await dbSet("s_katSirasi", data.kategoriSirasi || {});
    await dbSet("s_finans", data.finansalIslemler || []);
    if (data.manuelEksikler) await dbSet("s_manuelEksikler", data.manuelEksikler);
}

function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.getElementById('btnTheme').innerHTML = isDark ? '<span>☀️</span>MOD' : '<span>🌙</span>MOD';
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('btnTheme').innerHTML = '<span>☀️</span>MOD';
    }
}

/* --- window.onload GÜNCELLEMESİ (OTOMATİK MÜŞTERİ EKRANI) --- */
window.onload = async () => {
    initTheme();
    try {
        await veriYukleVeBaslat();
        yerelYedekListele();
        
        // YENİ: Başlangıçta otomatik olarak müşteri ekranını açmayı dene
        
        
        // Verilerin tam yüklenmesi için ufak bir gecikme ile açıyoruz
        setTimeout(() => {
            musteriEkraniAc();
        }, 500); 

        otomatikSaatlikYedekKontrolu();
        
    } catch (e) { 
        console.error(e); 
        sdrAlert("Veritabanından bilgiler çekilirken bir sorun oluştu.<br><br>Hata Detayı: " + e.message, "Veri Yükleme Hatası", "error"); 
    }
};

async function veriYukleVeBaslat() {
    // YENİ: Tüm verileri sırayı beklemeden AYNI ANDA (Paralel) çekiyoruz. Sistemi hızlı başlatır.
 const [
    v_urunler, v_satislar, v_musteriler, v_katResimleri, 
    v_katSirasi, v_finansalIslemler, v_manuelEksikler, v_kayitliAyarlar
   ] = await Promise.all([
    dbGet("s_urunler"), dbGet("s_satislar"), dbGet("s_musteriler"), dbGet("s_katResimleri"),
    dbGet("s_katSirasi"), dbGet("s_finans"), dbGet("s_manuelEksikler"), dbGet("s_marketAyarlari")
   ]);
  
   urunler = v_urunler || [];
   satislar = v_satislar || [];
   musteriler = v_musteriler || [];
   katResimleri = v_katResimleri || {};
   kategoriSirasi = v_katSirasi || {};
   finansalIslemler = v_finansalIslemler || [];
   manuelEksikler = v_manuelEksikler || [];
   let kayitliAyarlar = v_kayitliAyarlar || {};
    
    const varsayilanAyarlar = {
        ad: "NİZAM TAVUK MARKET",
        bilgi: "NİĞDE CADDESİ SELÇUK\nMAHALLESİ BOR/NİĞDE\n51700 NİĞDE",
        alt: "BİZİ TERCİH ETTİĞİNİZ İÇİN TEŞEKKÜR EDERİZ..!",
        kdv: 20,
        gridCols: 5,
        gridRows: 3,
        ozellikler: { hizliFiyatScan: true },
        labelSettings: {
            width: 55, height: 25,
            showName: true, showPrice: true,
            showCurrency: true, showQR: true, showBarcode: false,
            fontSizeName: 8, fontSizePrice: 22
        },
        reklamlar: [],
        firmaAdi: "", firmaAdres: "", firmaVergi: "", firmaTel: "", firmaEmail: "", firmaLogo: ""
    };

    // Kayıtlı ayarlarla varsayılanları birleştir (Eksik varsa tamamlar)
    marketAyarlari = { ...varsayilanAyarlar, ...kayitliAyarlar };
    
    // İç içe objelerin kaybolmaması için kontrol
    if(!marketAyarlari.labelSettings) marketAyarlari.labelSettings = varsayilanAyarlar.labelSettings;
    if(!marketAyarlari.ozellikler) marketAyarlari.ozellikler = varsayilanAyarlar.ozellikler;
    
    // API Key yükle
    if(marketAyarlari.apiKey) globalApiKey = marketAyarlari.apiKey;

    // Grid Ayarlarını Yükle
    if(marketAyarlari.gridCols) gridCols = parseInt(marketAyarlari.gridCols);
    if(marketAyarlari.gridRows) gridRows = parseInt(marketAyarlari.gridRows);
    // Grid Font Ayarlarını Yükle (Varsayılan yoksa ata)
if(!marketAyarlari.gridNameSize) marketAyarlari.gridNameSize = 13;
if(!marketAyarlari.gridPriceSize) marketAyarlari.gridPriceSize = 15;

// CSS'e uygula
document.documentElement.style.setProperty('--grid-name-size', marketAyarlari.gridNameSize + 'px');
document.documentElement.style.setProperty('--grid-price-size', marketAyarlari.gridPriceSize + 'px');

// Ayarlar menüsündeki inputları güncelle
if(document.getElementById("rngGridNameSize")) {
    document.getElementById("rngGridNameSize").value = marketAyarlari.gridNameSize;
    document.getElementById("valGridNameSize").innerText = marketAyarlari.gridNameSize + "px";
}
if(document.getElementById("rngGridPriceSize")) {
    document.getElementById("rngGridPriceSize").value = marketAyarlari.gridPriceSize;
    document.getElementById("valGridPriceSize").innerText = marketAyarlari.gridPriceSize + "px";
}
    itemsPerPage = gridCols * gridRows;
    
    // Özellik Ayarlarını Yükle
    if(!marketAyarlari.ozellikler) marketAyarlari.ozellikler = { hizliFiyatScan: true, sesAcik: true, ozelSesler: {} };
    if(typeof marketAyarlari.ozellikler.sesAcik === 'undefined') marketAyarlari.ozellikler.sesAcik = true;
    if(!marketAyarlari.ozellikler.ozelSesler) marketAyarlari.ozellikler.ozelSesler = {};
    
    document.getElementById("featHizliFiyat").checked = marketAyarlari.ozellikler.hizliFiyatScan;
    document.getElementById("featSesEfekt").checked = marketAyarlari.ozellikler.sesAcik;

    // --- YENİ: ZOOM AYARLARINI HAFIZADAN YÜKLE ---
    if(!marketAyarlari.zoomAyarlari) {
        marketAyarlari.zoomAyarlari = { ana: 100, yazi: 100, musteri: 100 };
    }
    if (document.getElementById("zoomAna")) {
        document.getElementById("zoomAna").value = marketAyarlari.zoomAyarlari.ana;
        document.getElementById("valZoomAna").innerText = marketAyarlari.zoomAyarlari.ana + "%";
        
        document.getElementById("zoomYazi").value = marketAyarlari.zoomAyarlari.yazi;
        document.getElementById("valZoomYazi").innerText = marketAyarlari.zoomAyarlari.yazi + "%";
        
        document.getElementById("zoomMusteri").value = marketAyarlari.zoomAyarlari.musteri;
        document.getElementById("valZoomMusteri").innerText = marketAyarlari.zoomAyarlari.musteri + "%";
    }
    // Ayarları başlangıçta hemen ekrana uygula
    ekranOlcekleriniUygula();

    // Etiket Ayarlarını Başlat
    if(!marketAyarlari.labelSettings) {
        marketAyarlari.labelSettings = {
            width: 55, height: 25,
            showName: true, showPrice: true,
            showCurrency: true, showQR: true, showBarcode: false,
            fontSizeName: 8, fontSizePrice: 22
        };
    }
    
    // CSS Variable Güncelle
    document.documentElement.style.setProperty('--grid-cols', gridCols);
    document.documentElement.style.setProperty('--grid-rows', gridRows);

    document.getElementById("setGridCols").value = gridCols;
    document.getElementById("setGridRows").value = gridRows;
    document.getElementById("calcTotalItems").innerText = itemsPerPage;

    if(!marketAyarlari.kdv) marketAyarlari.kdv = 20;
    // Reklam dizisini başlat
    if(!marketAyarlari.reklamlar) marketAyarlari.reklamlar = [];

    urunler.forEach(u => { 
        u._searchIndex = (u.Urun + " " + u.Barkod).toLocaleLowerCase('tr-TR');
        if(typeof u.Sira === 'undefined') u.Sira = 9999;
    });
    
    musteriYenile(); 
    anaSayfayaDon();
    
    document.getElementById("setMarketAdi").value = marketAyarlari.ad;
    document.getElementById("setMarketBilgi").value = marketAyarlari.bilgi;
    document.getElementById("setMarketAlt").value = marketAyarlari.alt;
    document.getElementById("setKdvOrani").value = marketAyarlari.kdv;
    document.getElementById("setApiKey").value = globalApiKey;
    
    // Ekstra oranı ayarlar açıldığında kutuya doldur
    if(document.getElementById("ayarEkstraOran")) {
        document.getElementById("ayarEkstraOran").value = marketAyarlari.ekstraOran || 0;
    }

    // --- YENİ EKLENEN: YAZARKASA POS AYARLARI YÜKLE ---
    if(!marketAyarlari.yazarkasa) marketAyarlari.yazarkasa = { aktif: false, ip: "http://localhost:8080" };
    if(!marketAyarlari.canliFis) marketAyarlari.canliFis = { aktif: true, baslik: "SDR MARKET" };
    if(document.getElementById("setCanliFisAktif")) {
        document.getElementById("setCanliFisAktif").checked = marketAyarlari.canliFis.aktif;
        document.getElementById("setCanliFisBaslik").value = marketAyarlari.canliFis.baslik;
    }
    if(document.getElementById("setYazarkasaAktif")) {
        document.getElementById("setYazarkasaAktif").checked = marketAyarlari.yazarkasa.aktif;
        document.getElementById("setYazarkasaIp").value = marketAyarlari.yazarkasa.ip;
    }
    // --------------------------------------------------
    // YENİ: TERAZİ AYARLARINI YÜKLE VE UNUTMA
    if(!marketAyarlari.terazi) marketAyarlari.terazi = { aktif: false, port: "COM3", baud: "9600" };
    if(document.getElementById("setTeraziAktif")) {
        document.getElementById("setTeraziAktif").checked = marketAyarlari.terazi.aktif;
        document.getElementById("setTeraziPort").value = marketAyarlari.terazi.port;
        document.getElementById("setTeraziBaud").value = marketAyarlari.terazi.baud;
    }
    // --------------------------------------------------
    
    document.getElementById("setFirmaAdi").value = marketAyarlari.firmaAdi || "";
    document.getElementById("setFirmaAdres").value = marketAyarlari.firmaAdres || "";
    document.getElementById("setFirmaVergi").value = marketAyarlari.firmaVergi || "";
    document.getElementById("setFirmaTel").value = marketAyarlari.firmaTel || "";
    document.getElementById("setFirmaEmail").value = marketAyarlari.firmaEmail || "";
    document.getElementById("setFirmaLogo").value = marketAyarlari.firmaLogo || "";

   
// Etiket Ayarlarını UI'a Yansıt (GÜNCELLENMİŞ VERSİYON)
if(marketAyarlari.labelSettings) {
    // Eleman varsa değerini ata, yoksa hata verme (Optional Chaining mantığı ile güvenli atama)
    const setVal = (id, val) => { const el = document.getElementById(id); if(el) el.value = val; };
    const setCheck = (id, val) => { const el = document.getElementById(id); if(el) el.checked = val; };

    setVal("lblWidth", marketAyarlari.labelSettings.width);
    setVal("lblHeight", marketAyarlari.labelSettings.height);
    
    // Yeni eklenen alanlar (Eski kayıtlarda olmayabilir diye kontrol ediyoruz)
    setVal("lblLayout", marketAyarlari.labelSettings.layout || "row");
    setVal("rngQRSize", marketAyarlari.labelSettings.qrSize || 80);

    setCheck("lblShowName", marketAyarlari.labelSettings.showName);
    setCheck("lblShowPrice", marketAyarlari.labelSettings.showPrice);
    setCheck("lblShowQR", marketAyarlari.labelSettings.showQR);
    
    setVal("lblFontSizeName", marketAyarlari.labelSettings.fontSizeName);
    setVal("lblFontSizePrice", marketAyarlari.labelSettings.fontSizePrice);
}
    
    kategoriListeleriniDoldur();
    renderReklamSettings();
    document.addEventListener('keydown', handleGlobalKeydown);
}

async function verileriOnarVeYukle() {
    if(confirm("Verileri veritabanından tekrar yüklemeye çalışacak. Onaylıyor musunuz?")) {
        await veriYukleVeBaslat();
        alert("Veriler tekrar yüklendi.");
    }
}

function handleGlobalKeydown(event) {
    const key = event.key;
    const anyModalOpen = document.querySelectorAll('.modal');
    let isModalOpen = false;
    anyModalOpen.forEach(m => {
        const style = window.getComputedStyle(m);
        if(style.display !== 'none') isModalOpen = true;
    });

    if (isModalOpen) {
        if(key === 'Escape') {
            anyModalOpen.forEach(m => {
                if(window.getComputedStyle(m).display !== 'none') modalKapat(m.id);
            });
        }
        if (activeInputId && document.getElementById(activeInputId)) {
             if (key === 'Enter') {
                if (activeInputId === 'modernFiyatInput') modernFiyatOnayla();
                else if (activeInputId === 'adetInput') adetOnayla();
                else if (activeInputId === 'indirimInput') indirimUygula();
                else if (activeInputId === 'yeniMusteriAdInput') yeniMusteriKaydet();
            }
        }
        return; 
    }
    
    if (document.activeElement.tagName === 'INPUT' && activeInputId && document.activeElement.id === activeInputId) return; 

    if(!document.getElementById('searchInput').matches(':focus') && key.length === 1 && !event.ctrlKey && !event.altKey) { 
        document.getElementById('searchInput').focus(); 
    }
}
// Bu fonksiyonu script.js'nin uygun bir yerine ekleyin
function mevcutKategorileriDoldur() {
    let kat1Set = new Set(), kat2Set = new Set(), kat3Set = new Set();
    
    // Veritabanındaki ürünlerin kategorilerini tara ve listeye al
    urunler.forEach(u => {
        if (u.Kategori1) kat1Set.add(u.Kategori1);
        if (u.Kategori2) kat2Set.add(u.Kategori2);
        if (u.Kategori3) kat3Set.add(u.Kategori3);
    });

    // Varsa resimli ana kategorileri de ekle
    Object.keys(katResimleri).forEach(k => kat1Set.add(k));

    // HTML'deki datalistleri doldur
    document.getElementById('dl-kat1').innerHTML = [...kat1Set].map(k => `<option value="${k}">`).join('');
    document.getElementById('dl-kat2').innerHTML = [...kat2Set].map(k => `<option value="${k}">`).join('');
    document.getElementById('dl-kat3').innerHTML = [...kat3Set].map(k => `<option value="${k}">`).join('');
}


// MODERN UYARI SİSTEMİ (ALERT YERİNE)
// Düzeltilmiş Güvenli Modal Alert
function sdrAlert(mesaj, baslik = "Uyarı", tur = "info") {
    return new Promise((resolve) => {
        const modal = document.getElementById('sdrModalOverlay');
        document.getElementById('sdrModalTitle').innerText = baslik;
        document.getElementById('sdrModalMessage').innerHTML = mesaj; // br etiketlerini destekler
        
        // Z-index çakışmalarını önlemek için sürekli en üste taşı
        globalZIndex += 10;
        modal.style.zIndex = globalZIndex;
        
        const btnCancel = document.getElementById('sdrModalBtnCancel');
        const btnOk = document.getElementById('sdrModalBtnOk');
        
        btnCancel.style.display = "none";
        btnOk.style.display = "inline-flex";
        
        // Önceki tıklama olaylarını temizle (Çoklu tetiklenmeyi engeller)
        btnOk.onclick = null; 
        btnOk.onclick = () => {
            modal.style.opacity = "0";
            setTimeout(() => { 
                modal.style.display = "none"; 
                resolve(true); 
            }, 250);
        };
        
        modal.style.display = "flex";
        setTimeout(() => modal.style.opacity = "1", 10);
    });
}

// MODERN ONAY SİSTEMİ (CONFIRM YERİNE)
function sdrConfirm(mesaj, baslik = "Onay Gerekiyor") {
    return new Promise((resolve) => {
        const overlay = document.getElementById('sdrModalOverlay');
        const box = document.getElementById('sdrModalBox');
        
        document.getElementById('sdrModalTitle').innerText = baslik;
        document.getElementById('sdrModalMessage').innerHTML = mesaj;
        document.getElementById('sdrModalIcon').innerText = "❓";

        const btnCancel = document.getElementById('sdrModalBtnCancel');
        const btnOk = document.getElementById('sdrModalBtnOk');
        
        btnCancel.style.display = "block";
        btnOk.innerText = "Evet, Onaylıyorum";
        btnOk.style.background = "var(--success)";
        
        overlay.style.display = "flex";
        setTimeout(() => {
            overlay.style.opacity = "1";
            box.style.transform = "translateY(0)";
        }, 10);

        btnCancel.onclick = () => { Kapat(); resolve(false); };
        btnOk.onclick = () => { Kapat(); resolve(true); };

        function Kapat() {
            overlay.style.opacity = "0";
            box.style.transform = "translateY(30px)";
            setTimeout(() => { overlay.style.display = "none"; }, 300);
        }
    });
}

function modalAc(id) { 
    // DİNAMİK Z-INDEX YÖNETİMİ
    globalZIndex += 10;
    const m = document.getElementById(id);
    m.style.zIndex = globalZIndex;
    m.style.display = 'block'; 
    m.style.display = 'flex'; 
    
    if(id === 'modalUrunEkle') {
        // 1. ADIM: HAFIZAYI SIFIRLA (Başka ürünü değiştirmesini engeller)
        // Değişken adınızı bilmediğim için ihtimalleri deneyip hata vermeden sıfırlıyoruz:
        try { if (typeof editId !== 'undefined') editId = null; } catch(e){}
        try { if (typeof seciliUrunId !== 'undefined') seciliUrunId = null; } catch(e){}
        try { if (typeof guncellenecekUrun !== 'undefined') guncellenecekUrun = null; } catch(e){}
        try { if (typeof editIndex !== 'undefined') editIndex = -1; } catch(e){}
        try { if (typeof aktifUrunId !== 'undefined') aktifUrunId = null; } catch(e){}

        // 2. ADIM: TÜM KUTULARI TERTEMİZ YAP (Eski ürünün verileri ekranda kalmasın)
        document.getElementById('newAd').value = "";
        document.getElementById('newAlis').value = "";
        document.getElementById('newKar').value = "";
        document.getElementById('newFiyat').value = "";
        document.getElementById('newStok').value = "";
        document.getElementById('newUrunSira').value = "";
        document.getElementById('newStokDisi').checked = false;
        
        for(let i=1; i<=7; i++) {
            let katInput = document.getElementById('newKat'+i);
            if(katInput) katInput.value = "";
        }

        // 3. ADIM: SİZİN STANDART İŞLEMLERİNİZ
        kategoriListeleriniDoldur();
        setTimeout(()=>document.getElementById('newAd').focus(), 10); 
        tempYeniUrunResim = ""; 
        document.getElementById('newResimPreview').innerHTML = "Resim Yok";
        
        document.getElementById('newBar').value = ""; 
        document.getElementById('newBarList').innerHTML = ""; 
        document.getElementById('newBarVisual').value = ""; 
    }
    
    if(id === 'modalUrunDuzenle') setTimeout(()=>document.getElementById('editBar').focus(), 10);
    
    if(id === 'modalYeniMusteri') {
        activeInputId = 'yeniMusteriAdInput';
        setTimeout(()=>document.getElementById('yeniMusteriAdInput').focus(), 10);
    }
    
    if(id === 'modalKategoriEkle') { 
        kategoriListeleriniDoldur();
        setTimeout(()=>document.getElementById('hizliKatAd').focus(), 10);
        tempYeniKatResim = "";
        document.getElementById("yeniKatResimPrev").innerHTML = "Resim Yok";
    }
    
    if(id === 'modalYeniIslem') {
        finansalMusteriDoldur();
        activeInputId = null; 
    }
    
    if(id === 'modalAyarlar') {
        yerelYedekListele();
        renderReklamSettings();
    }
}
function modalKapat(id) { 
    const modal = document.getElementById(id);
    modal.style.display = 'none'; 
    activeInputId = null; 
    isFirstInput = false; 
    
    // YENİ: Hızlı Fiyat (Terazi) ekranı kapanırsa Müşteri Ekranındaki Dev Teraziyi de anında gizle!
    if (id === 'modalHizliFiyat' && typeof musterWindow !== 'undefined' && musterWindow && !musterWindow.closed && musterWindow.teraziCanliGuncelle) {
        musterWindow.teraziCanliGuncelle(false);
    }
}

function ayarlarAc() { modalAc('modalAyarlar'); }

function ayarSekmeAc(tabId, btn) {
    document.querySelectorAll('.settings-content').forEach(el => {
        el.classList.remove('active');
        el.style.display = 'none'; 
    });
    document.querySelectorAll('.settings-nav-btn').forEach(el => el.classList.remove('active'));
    
    const activeTab = document.getElementById(tabId);
    activeTab.classList.add('active');
    // 'flex' for layout stability
    activeTab.style.display = 'flex'; 
    
    btn.classList.add('active');
}


// --- KATEGORİLERİ DİNAMİK DOLDURMA ---
function urunYonetimiKategorileriDoldur() {
    const select = document.getElementById('filtreKategori');
    if (!select) return;
    
    // Seçimi kaybetmemek için mevcut değeri al
    const mevcutSecim = select.value;
    
    // Ürünlerin içinden "Kategori1" alanındaki benzersiz kategorileri topla
    const kategoriler = new Set();
    urunler.forEach(u => {
        // Sisteminizdeki kategori değişkeni Kategori1, Kategori vb. olabilir.
        const kat = u.Kategori1 || u.Kategori; 
        if (kat && kat.trim() !== "") {
            kategoriler.add(kat.trim());
        }
    });
    
    // Kategorileri alfabetik sırala ve Select içine bas
    let html = '<option value="">📁 Tüm Kategoriler</option>';
    Array.from(kategoriler).sort().forEach(k => {
        html += `<option value="${k}">${k}</option>`;
    });
    
    select.innerHTML = html;
    select.value = mevcutSecim || "";
}

// --- GLOBAL SAYFALAMA AYARLARI ---
let urunYonetimiSayfa = 1;
const URUN_SAYFA_BASI = 50; // Kasmayı önlemek için tek ekranda 50 ürün gösterir (İsterseniz 100 yapabilirsiniz)

// --- MODALI AÇAN ANA FONKSİYON ---
function urunYonetimiModalAc() {
    modalAc('modalUrunYonetimi');
    
    // Filtreleri ve arama kutularını sıfırla
    if(document.getElementById('urunYonetimAra')) document.getElementById('urunYonetimAra').value = "";
    if(document.getElementById('filtreKategori')) document.getElementById('filtreKategori').value = "";
    if(document.getElementById('filtreSiralama')) document.getElementById('filtreSiralama').value = "varsayilan";
    if(document.getElementById('filtreStokKritik')) document.getElementById('filtreStokKritik').checked = false;
    kategoriFiltreleri = { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "" };
    
    // Önce kategorileri güncel ürünlerden tespit edip listeye ekle
    urunYonetimiKategorileriDoldur();
    
    // Listeyi 1. sayfadan başlatarak yenile
    urunListesiYenile(1);
    
    // Barkod okuyucu veya klavye direkt buraya yazsın diye odaklanıyoruz
    setTimeout(() => {
        const anaArama = document.getElementById('urunYonetimAra');
        if(anaArama) {
            anaArama.focus();
            anaArama.select();
        }
    }, 150);
}

// --- ÜRÜN LİSTESİNİ (EXCEL MODU) YENİLEYEN OPTİMİZE EDİLMİŞ FONKSİYON ---
function urunListesiYenile(sayfaNo = 1) {
    urunYonetimiSayfa = sayfaNo;
    const listeDiv = document.getElementById('tumUrunlerListesi');
    const sayfalamaDiv = document.getElementById('urunYonetimSayfalama');
    const badge = document.getElementById('toplamUrunSayisiBadge');
    
    // Arama Verilerini Çek
    const arama = (document.getElementById('urunYonetimAra')?.value || "").toLocaleLowerCase('tr-TR');
    const kategori = document.getElementById('filtreKategori')?.value || "";
    const siralama = document.getElementById('filtreSiralama')?.value || "varsayilan";
    const kritikStok = document.getElementById('filtreStokKritik')?.checked || false;
    
    if (!listeDiv) return;

    // 1. ARAMA VE FİLTRELEME İŞLEMİ (Çok Hızlı Çalışır)
    let filtrelenmis = urunler.filter(u => {
        // Arama kısmı (Barkod veya Ürün Adı içinde geçiyorsa)
        if (arama) {
            const adMatch = (u.Urun || "").toLocaleLowerCase('tr-TR').includes(arama);
            const barkodMatch = (u.Barkod || "").toLocaleLowerCase('tr-TR').includes(arama);
            if (!adMatch && !barkodMatch) return false;
        }
        
        // Kategori Kısmı
        const uKat = u.Kategori1 || u.Kategori;
        if (kategori && uKat !== kategori) return false;
        
        // Kritik Stok Alarmı
        if (kritikStok) {
            const miktar = parseFloat(u.Miktar) || 0;
            const kritikLimit = parseFloat(u.KritikStok) || 5; 
            if (miktar > kritikLimit) return false;
        }
        
        return true;
    });

    // 2. SIRALAMA İŞLEMİ
    if (siralama === "fiyatArtan") filtrelenmis.sort((a,b) => (parseFloat(a.SatisFiyati) || 0) - (parseFloat(b.SatisFiyati) || 0));
    else if (siralama === "fiyatAzalan") filtrelenmis.sort((a,b) => (parseFloat(b.SatisFiyati) || 0) - (parseFloat(a.SatisFiyati) || 0));
    else if (siralama === "isimAZ") filtrelenmis.sort((a,b) => (a.Urun || "").localeCompare(b.Urun || ""));
    else if (siralama === "isimZA") filtrelenmis.sort((a,b) => (b.Urun || "").localeCompare(a.Urun || ""));
    else if (siralama === "stokArtan") filtrelenmis.sort((a,b) => (parseFloat(a.Miktar) || 0) - (parseFloat(b.Miktar) || 0));
    else if (siralama === "stokAzalan") filtrelenmis.sort((a,b) => (parseFloat(b.Miktar) || 0) - (parseFloat(a.Miktar) || 0));

    // Ekrandaki "X Ürün" rozetini güncelle
    if (badge) badge.innerText = `${filtrelenmis.length} Ürün`;

    // 3. SAYFALAMA (KASMAYI ENGELLEYEN ANA MANTIK)
    const toplamSayfa = Math.ceil(filtrelenmis.length / URUN_SAYFA_BASI) || 1;
    if (urunYonetimiSayfa > toplamSayfa) urunYonetimiSayfa = toplamSayfa;
    if (urunYonetimiSayfa < 1) urunYonetimiSayfa = 1;
    
    const baslangicIndex = (urunYonetimiSayfa - 1) * URUN_SAYFA_BASI;
    const bitisIndex = baslangicIndex + URUN_SAYFA_BASI;
    const sayfaUrunleri = filtrelenmis.slice(baslangicIndex, bitisIndex);

    // 4. EXCEL TABLOSU VE BOYUTLANDIRILABİLİR SÜTUNLAR (Resize)
    let html = `
    <style>
        .excel-table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed; /* Resize (boyutlandırma) için zorunlu */
            font-size: 14px;
        }
        .excel-table th {
            background: var(--bg-body, #e2e8f0);
            color: var(--text-main, #0f172a);
            padding: 12px 10px;
            border: 1px solid var(--border-color, #cbd5e1);
            position: sticky;
            top: 0;
            z-index: 10;
            white-space: nowrap;
            overflow: hidden;
            resize: horizontal; /* EXCEL GİBİ UZATIP DARALTMA ÖZELLİĞİ */
        }
        .excel-table th::-webkit-resizer {
            background-color: var(--primary); /* Çekme yerinin rengi */
        }
        .excel-table td {
            padding: 8px;
            border: 1px solid var(--border-color, #e2e8f0);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .excel-table tr:hover { background: var(--item-hover, #f1f5f9); }
        .excel-input {
            width: 100%;
            border: 1px solid transparent;
            background: transparent;
            padding: 5px;
            font-size: 15px;
            outline: none;
            border-radius: 4px;
            color: var(--text-main);
            transition: 0.2s;
        }
        .excel-input:focus {
            border: 1px solid var(--primary);
            background: var(--bg-panel);
            box-shadow: 0 0 0 2px rgba(99,102,241,0.2);
        }
    </style>
    <table class="excel-table">
        <thead>
            <tr>
                <th style="width: 50px;">#</th>
                <th style="width: 140px;">Barkod</th>
                <th style="width: 280px;">Ürün Adı</th>
                <th style="width: 130px;">Kategori</th>
                <th style="width: 100px;">Miktar</th>
                <th style="width: 110px;">Alış F. (₺)</th>
                <th style="width: 110px;">Satış F. (₺)</th>
            </tr>
        </thead>
        <tbody>
    `;

    if (sayfaUrunleri.length === 0) {
        html += `<tr><td colspan="7" style="text-align:center; padding:30px; font-weight:bold;">Sonuç bulunamadı.</td></tr>`;
    } else {
        sayfaUrunleri.forEach((u, index) => {
            // Hızlı işlem yapabilmek için gerçek array indexini buluyoruz
            const gercekIndex = urunler.findIndex(ur => ur.Barkod === u.Barkod); 
            const uKat = u.Kategori1 || u.Kategori || '-';
            const miktarRenk = (parseFloat(u.Miktar) <= (parseFloat(u.KritikStok)||5)) ? "color:#ef4444;" : "color:inherit;";

            html += `
            <tr>
                <td style="text-align:center; font-weight:bold; color:var(--text-sub);">${baslangicIndex + index + 1}</td>
                <td><input type="text" class="excel-input" value="${u.Barkod || ''}" onchange="urunHizliGuncelle(${gercekIndex}, 'Barkod', this.value)"></td>
                <td><input type="text" class="excel-input" value="${u.Urun || ''}" onchange="urunHizliGuncelle(${gercekIndex}, 'Urun', this.value)"></td>
                <td title="${uKat}">${uKat}</td>
                <td><input type="number" step="any" class="excel-input" style="font-weight:bold; ${miktarRenk}" value="${u.Miktar || 0}" onchange="urunHizliGuncelle(${gercekIndex}, 'Miktar', this.value)"></td>
                <td><input type="number" step="any" class="excel-input" value="${u.AlisFiyati || 0}" onchange="urunHizliGuncelle(${gercekIndex}, 'AlisFiyati', this.value)"></td>
                <td><input type="number" step="any" class="excel-input" style="color:var(--success); font-weight:bold;" value="${u.SatisFiyati || 0}" onchange="urunHizliGuncelle(${gercekIndex}, 'SatisFiyati', this.value)"></td>
            </tr>
            `;
        });
    }

    html += `</tbody></table>`;
    listeDiv.innerHTML = html;

    // 5. SAYFALAMA BUTONLARINI OLUŞTUR
    let sayfaHtml = "";
    if (toplamSayfa > 1 && sayfalamaDiv) {
        sayfaHtml += `<button onclick="urunListesiYenile(1)" style="padding:10px 15px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-sub-panel); cursor:pointer;">İlk</button>`;
        
        let basSayfa = Math.max(1, urunYonetimiSayfa - 3);
        let bitSayfa = Math.min(toplamSayfa, urunYonetimiSayfa + 3);
        
        for (let i = basSayfa; i <= bitSayfa; i++) {
            const isAktif = i === urunYonetimiSayfa;
            const bgClass = isAktif ? "background:var(--primary); color:white; font-weight:bold; border-color:var(--primary);" : "background:var(--bg-panel); color:var(--text-main); border:1px solid var(--border-color);";
            sayfaHtml += `<button onclick="urunListesiYenile(${i})" style="padding:10px 15px; border-radius:8px; cursor:pointer; ${bgClass}">${i}</button>`;
        }
        
        sayfaHtml += `<button onclick="urunListesiYenile(${toplamSayfa})" style="padding:10px 15px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-sub-panel); cursor:pointer;">Son</button>`;
    }
    if(sayfalamaDiv) sayfalamaDiv.innerHTML = sayfaHtml;
}

// --- HÜCRE İÇİ DEĞİŞİKLİKLERİ ALGILAYAN FONKSİYON ---
function urunHizliGuncelle(index, alan, yeniDeger) {
    if (index === -1 || !urunler[index]) return;
    
    // Miktar ve fiyatlar numara olmalı
    if (alan === 'Miktar' || alan === 'AlisFiyati' || alan === 'SatisFiyati') {
        yeniDeger = parseFloat(yeniDeger) || 0;
    }
    
    urunler[index][alan] = yeniDeger;
    
    // Değişikliği anlık olarak veritabanınıza / yedeğinize aktarır
    if (typeof dbSet === 'function') {
        dbSet('s_urunler', urunler);
    }
}

/* --- GRID (IZGARA) HESAPLAMA FONKSİYONU (YENİ EKLENEN) --- */
function gridHesapla() {
    let c = parseInt(document.getElementById("setGridCols").value);
    let r = parseInt(document.getElementById("setGridRows").value);
    
    // Geçersiz değer girilirse varsayılanları baz al
    if(isNaN(c) || c < 1) c = 5;
    if(isNaN(r) || r < 1) r = 3;

    // HTML'de toplam sayıyı gösteren alana yaz
    const calcArea = document.getElementById("calcTotalItems");
    if(calcArea) calcArea.innerText = (c * r);
}

/* --- GÜNCELLENMİŞ AYARLARI KAYDET FONKSİYONU --- */
async function ayarlariKaydet() {
    // 1. Market Bilgilerini Al
    marketAyarlari.ad = document.getElementById("setMarketAdi").value;
    marketAyarlari.bilgi = document.getElementById("setMarketBilgi").value;
    marketAyarlari.alt = document.getElementById("setMarketAlt").value;
    
    if(document.getElementById("ayarEkstraOran")) {
        marketAyarlari.ekstraOran = parseFloat(document.getElementById("ayarEkstraOran").value) || 0;
    }
    
    if(!marketAyarlari.canliFis) marketAyarlari.canliFis = {};
    if(document.getElementById("setCanliFisAktif")) {
        marketAyarlari.canliFis.aktif = document.getElementById("setCanliFisAktif").checked;
        marketAyarlari.canliFis.baslik = document.getElementById("setCanliFisBaslik").value.trim();
    }
    
    // 2. Firma/Fatura Bilgilerini Al
    
    // 2. Firma/Fatura Bilgilerini Al
    marketAyarlari.firmaAdi = document.getElementById("setFirmaAdi").value;
    marketAyarlari.firmaAdres = document.getElementById("setFirmaAdres").value;
    marketAyarlari.firmaVergi = document.getElementById("setFirmaVergi").value;
    marketAyarlari.firmaTel = document.getElementById("setFirmaTel").value;
    marketAyarlari.firmaEmail = document.getElementById("setFirmaEmail").value;
    marketAyarlari.firmaLogo = document.getElementById("setFirmaLogo").value;
    
    // 3. API Key Al
    const yeniKey = document.getElementById("setApiKey").value.trim();
    marketAyarlari.apiKey = yeniKey;
    globalApiKey = yeniKey;

    // 4. KDV Al
    let kdv = parseFloat(document.getElementById("setKdvOrani").value);
    if(isNaN(kdv) || kdv < 0) kdv = 0;
    marketAyarlari.kdv = kdv;

    // 5. Grid (Izgara) Ayarlarını Al ve İşle
    let gC = parseInt(document.getElementById("setGridCols").value);
    let gR = parseInt(document.getElementById("setGridRows").value);
    
    if(isNaN(gC) || gC < 1) gC = 5; 
    if(isNaN(gR) || gR < 1) gR = 3; 

    marketAyarlari.gridCols = gC;
    marketAyarlari.gridRows = gR;

    // Yazı Boyutlarını Kaydet
    const nameSizeVal = document.getElementById("rngGridNameSize") ? document.getElementById("rngGridNameSize").value : 13;
    const priceSizeVal = document.getElementById("rngGridPriceSize") ? document.getElementById("rngGridPriceSize").value : 15;
    marketAyarlari.gridNameSize = nameSizeVal;
    marketAyarlari.gridPriceSize = priceSizeVal;

    document.documentElement.style.setProperty('--grid-name-size', nameSizeVal + 'px');
    document.documentElement.style.setProperty('--grid-price-size', priceSizeVal + 'px');

    // 6. Özellik Ayarlarını Al
    if(!marketAyarlari.ozellikler) marketAyarlari.ozellikler = {};
    marketAyarlari.ozellikler.hizliFiyatScan = document.getElementById("featHizliFiyat").checked;
    marketAyarlari.ozellikler.sesAcik = document.getElementById("featSesEfekt").checked;

    // --- YENİ: ZOOM AYARLARINI KAYDET ---
    if(!marketAyarlari.zoomAyarlari) marketAyarlari.zoomAyarlari = {};
    if(document.getElementById("zoomAna")) {
        marketAyarlari.zoomAyarlari.ana = parseInt(document.getElementById("zoomAna").value) || 100;
        marketAyarlari.zoomAyarlari.yazi = parseInt(document.getElementById("zoomYazi").value) || 100;
        marketAyarlari.zoomAyarlari.musteri = parseInt(document.getElementById("zoomMusteri").value) || 100;
    }
    // Kaydeder kaydetmez anında uygula
    ekranOlcekleriniUygula();

    // 7. Etiket Ayarlarını Al
    marketAyarlari.labelSettings = {
        width: document.getElementById("lblWidth").value,
        height: document.getElementById("lblHeight").value,
        showName: document.getElementById("lblShowName").checked,
        showPrice: document.getElementById("lblShowPrice").checked,
        showCurrency: document.getElementById("lblShowCurrency") ? document.getElementById("lblShowCurrency").checked : true,
        showQR: document.getElementById("lblShowQR").checked,
        showBarcode: document.getElementById("lblShowBarcode") ? document.getElementById("lblShowBarcode").checked : false,
        fontSizeName: document.getElementById("lblFontSizeName").value,
        fontSizePrice: document.getElementById("lblFontSizePrice").value
    };

    // --- EKSİK OLAN VE YENİ EKLENEN: YAZARKASA AYARLARINI VERİTABANINA YAZ ---
    if(!marketAyarlari.yazarkasa) marketAyarlari.yazarkasa = {};
    if(document.getElementById("setYazarkasaAktif")) {
        marketAyarlari.yazarkasa.aktif = document.getElementById("setYazarkasaAktif").checked;
        marketAyarlari.yazarkasa.ip = document.getElementById("setYazarkasaIp").value.trim();
    }
    
    // YENİ: TERAZİ AYARLARINI KAYDET Kİ TİK SİLİNMESİN!
    if(!marketAyarlari.terazi) marketAyarlari.terazi = {};
    if(document.getElementById("setTeraziAktif")) {
        marketAyarlari.terazi.aktif = document.getElementById("setTeraziAktif").checked;
        marketAyarlari.terazi.port = document.getElementById("setTeraziPort").value.trim();
        marketAyarlari.terazi.baud = document.getElementById("setTeraziBaud").value;
    }
    // --------------------------------------------------------------------------

    // --- VERİTABANINA KAYDET ---
    await dbSet("s_marketAyarlari", marketAyarlari);
    
    // --- ARAYÜZÜ CANLI GÜNCELLE ---
    gridCols = marketAyarlari.gridCols;
    gridRows = marketAyarlari.gridRows;
    itemsPerPage = gridCols * gridRows; 
    
    document.documentElement.style.setProperty('--grid-cols', gridCols);
    document.documentElement.style.setProperty('--grid-rows', gridRows);
    
    currentPage = 1;

    
    sepetGuncelle();
    arayuzGuncelle(); 
    modalKapat('modalAyarlar');
}

// YENİ: Sadece ürün yönetimi içindeki kaydet butonu için fonksiyon
async function urunleriKaydet(kapat = false) {
     await dbSet("s_urunler", urunler);
     alert("✅ Ürün listesi kaydedildi!");
     // Değişiklik satırlarını temizle
     document.querySelectorAll('.modified-row').forEach(r => r.classList.remove('modified-row'));
     if(kapat) modalKapat('modalUrunYonetimi');
     arayuzGuncelle();
}

async function fabrikaAyarlarinaDon() {
    if(confirm("⚠️ DİKKAT!\n\nTüm veriler silinecek. Onaylıyor musunuz?")) {
        const sifre = prompt("Güvenlik İçin Yönetici Şifresini Tekrar Giriniz:");
        if (sifre !== YONETICI_SIFRESI) {
            alert("❌ Hatalı şifre!");
            return;
        }
        if(confirm("Son kez soruyorum!")) {
            await dbClear();
            localStorage.clear();
            alert("Sistem sıfırlandı.");
            location.reload();
        }
    }
}

function kategoriListeleriniDoldur() {
    const k1 = new Set(); const k2 = new Set(); const k3 = new Set();
    urunler.forEach(u => {
        if(u.Kategori1) k1.add(u.Kategori1);
        if(u.Kategori2) k2.add(u.Kategori2);
        if(u.Kategori3) k3.add(u.Kategori3);
    });
    const dol = (id, set) => {
        const dl = document.getElementById(id); dl.innerHTML = "";
        set.forEach(val => { const opt = document.createElement("option"); opt.value = val; dl.appendChild(opt); });
    };
    dol("dl-kat1", k1); dol("dl-kat2", k2); dol("dl-kat3", k3);
}

function urunYukleXLSX(e) {
    let reader = new FileReader();
    reader.onload = async function(e) {
        try {
            let data = new Uint8Array(e.target.result);
            let workbook = XLSX.read(data, {type: 'array'});
            let firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            
            let sheetData = XLSX.utils.sheet_to_json(firstSheet, {
                defval: "", 
                blankrows: false 
            });

            if(sheetData.length > 0) {
                let yeniUrunler = sheetData.map(row => {
                    let safeRow = {};
                    Object.keys(row).forEach(k => { safeRow[k.trim().toLowerCase()] = row[k]; });

                    let barkod = String(safeRow['barkod'] || safeRow['code'] || ("OTO-" + Math.floor(Math.random()*1000000)));
                    let ad = safeRow['urun'] || safeRow['ürün'] || safeRow['name'] || safeRow['urunadi'] || "İsimsiz Ürün";
                    
                    for (let i = 1; i <= 7; i++) {
                        let katKey = 'kategori' + i;
                        let imgKey = 'kategori' + i + 'resim';
                        if (safeRow[katKey] && safeRow[imgKey]) {
                            katResimleri[safeRow[katKey].toUpperCase()] = safeRow[imgKey];
                        }
                    }

                    return {
                        Barkod: barkod,
                        Urun: ad,
                        Resim: safeRow['resim'] || safeRow['gorsel'] || "",
                        Fiyat: parseFloat(safeRow['fiyat'] || safeRow['satis'] || 0),
                        Kategori1: (safeRow['kategori1'] || "GENEL").toUpperCase(),
                        Kategori2: (safeRow['kategori2'] || "").toUpperCase(),
                        Kategori3: (safeRow['kategori3'] || "").toUpperCase(),
                        Kategori4: (safeRow['kategori4'] || "").toUpperCase(),
                        Kategori5: (safeRow['kategori5'] || "").toUpperCase(),
                        Kategori6: (safeRow['kategori6'] || "").toUpperCase(),
                        Kategori7: (safeRow['kategori7'] || "").toUpperCase(),
                        Sira: 9999,
                        _searchIndex: (ad + " " + barkod).toLocaleLowerCase('tr-TR')
                    };
                });
                
                urunler = yeniUrunler; 
                await dbSet("s_urunler", urunler);
                await dbSet("s_katResimleri", katResimleri);
                alert("✅ " + urunler.length + " Ürün Başarıyla Yüklendi!");
                location.reload();
            } else {
                alert("❌ Excel dosyası boş veya okunamadı.");
            }
        } catch(err) {
            console.error(err);
            alert("❌ Excel Format Hatası: Dosyanın sütun başlıklarını kontrol edin.\nDetay: " + err.message);
        }
    };
    reader.readAsArrayBuffer(e.target.files[0]);
}

function anaSayfayaDon() { 
    navStack = []; 
    activeSearchQuery = ""; // <--- YENİ: Arama hafızasını da temizliyoruz
    currentPage = 1; 
    document.getElementById("searchInput").value = ""; 
    arayuzGuncelle(); 
}

function geriGit() { 
    // YENİ KISIM: Eğer şu an bir arama sonucuna bakıyorsak, geri tuşu aramayı temizleyip ana listeye döner
    if(typeof activeSearchQuery !== 'undefined' && activeSearchQuery !== "") {
        activeSearchQuery = "";
        document.getElementById("searchInput").value = "";
        currentPage = 1;
        arayuzGuncelle();
        return;
    }

    // ESKİ KISIM: Normal kategori gezintisi (Arama yoksa burası çalışır)
    if (navStack.length > 0) { 
        navStack.pop(); 
        currentPage = 1; 
        arayuzGuncelle(); 
    } 
}
function kategoriyeGir(katAdi) { navStack.push(katAdi); currentPage = 1; arayuzGuncelle(); }
function sayfaDegis(d) { currentPage += d; if(currentPage < 1) currentPage = 1; arayuzGuncelle(); }

function arayuzGuncelle() {
    urunler.forEach(u => { 
        if(u) u._searchIndex = (u.Urun + " " + (u.Barkod || "")).toLocaleLowerCase('tr-TR'); 
    });
    const grid = document.getElementById("gridAlan");
    const btnGeri = document.getElementById("btnGeri");
    const bread = document.getElementById("breadcrumb");

    // Eğer bir arama yapılıyorsa Breadcrumb'da göster
    if (activeSearchQuery !== "") {
        bread.innerHTML = `🔍 Arama: "${activeSearchQuery}"`;
        btnGeri.style.display = "block"; 
    } else if (navStack.length === 0) { 
        bread.innerHTML = "🏠 Ana Sayfa"; 
        btnGeri.style.display = "none"; 
    } else { 
        bread.innerHTML = `🏠 ${navStack.join(' > ')}`; 
        btnGeri.style.display = "block"; 
    }

    let itemsToShow = [];

    // --- ARAMA MODU KONTROLÜ ---
    if (activeSearchQuery !== "") {
        let lowerVal = activeSearchQuery.trim().toLocaleLowerCase('tr-TR');
        itemsToShow = urunler.filter(u => (u._searchIndex).includes(lowerVal));
        
        itemsToShow.sort((a, b) => {
            let adA = (a.Urun || "").toLocaleLowerCase('tr-TR');
            let adB = (b.Urun || "").toLocaleLowerCase('tr-TR');
            
            if (adA === lowerVal) return -1;
            if (adB === lowerVal) return 1;
            
            let startA = adA.startsWith(lowerVal);
            let startB = adB.startsWith(lowerVal);
            if (startA && !startB) return -1;
            if (!startA && startB) return 1;
            
            let hasWordA = adA.includes(" " + lowerVal + " ") || adA.startsWith(lowerVal + " ") || adA.endsWith(" " + lowerVal);
            let hasWordB = adB.includes(" " + lowerVal + " ") || adB.startsWith(lowerVal + " ") || adB.endsWith(" " + lowerVal);
            if (hasWordA && !hasWordB) return -1;
            if (!hasWordA && hasWordB) return 1;
            
            if (adA.length !== adB.length) return adA.length - adB.length;
            
            return (a.Sira || 0) - (b.Sira || 0);
        });

    } else {
        // --- NORMAL GÖRÜNÜM (KATEGORİ + ÜRÜN KARIŞIK SİSTEM) ---
        let filteredProducts = urunler.filter(u => {
            for (let i = 0; i < navStack.length; i++) { if (u[`Kategori${i+1}`] !== navStack[i]) return false; }
            return true;
        });

        let nextLevelIndex = navStack.length + 1;
        let nextLevelProp = `Kategori${nextLevelIndex}`;
        let nextCategories = [];
        let standaloneProducts = []; // Kategorisiz, doğrudan eklenecek ürünler
        
        if (nextLevelIndex <= 7) {
            const seen = new Set();
            filteredProducts.forEach(u => {
                let cat = u[nextLevelProp];
                if (cat && cat.trim() !== "") {
                    if (!seen.has(cat)) { seen.add(cat); nextCategories.push(cat); }
                } else {
                    // Kategoriye atanmamış sahipsiz ürünler
                    standaloneProducts.push(u);
                }
            });
        } else {
            standaloneProducts = filteredProducts;
        }
        
        const currentPathKey = navStack.length === 0 ? "ROOT" : navStack.join(">");
        const savedOrder = kategoriSirasi[currentPathKey];

        if(savedOrder && Array.isArray(savedOrder)) {
            nextCategories.sort((a, b) => {
                let indexA = savedOrder.indexOf(a);
                let indexB = savedOrder.indexOf(b);
                if(indexA === -1) indexA = 9999;
                if(indexB === -1) indexB = 9999;
                return indexA - indexB;
            });
        }

        // Ürünleri de sıraya göre diz
        standaloneProducts.sort((a,b) => (a.Sira || 0) - (b.Sira || 0));

        // KATEGORİLERİ VE KATEGORİSİZ ÜRÜNLERİ BİRLEŞTİR (Önce Kategoriler Görünür)
        itemsToShow = [...nextCategories, ...standaloneProducts];
    }
    // ------------------------------------------------

    // SAYFALAMA MANTIĞI
    const start = (currentPage - 1) * itemsPerPage;
    const pageData = itemsToShow.slice(start, start + itemsPerPage);
    let htmlBuffer = "";

    // KARIŞIK (HİBRİT) ÇİZİM MOTORU
    htmlBuffer = pageData.map((item, index) => {
        // Eğer öğe bir metinse (String), demek ki bu bir Kategori
        if (typeof item === 'string') {
            const catName = item;
            const resim = katResimleri[catName] || "https://cdn-icons-png.flaticon.com/512/716/716784.png";
            return `<div class="grid-card draggable-card" draggable="true" 
                ondragstart="handleDragStart(event, ${index}, 'category', '${catName}')"
                ondragover="handleDragOver(event)"
                ondragleave="handleDragLeave(event)"
                ondrop="handleDrop(event, ${index}, 'category', '${catName}')">
                <div class="edit-badge" draggable="false" ondragstart="event.preventDefault(); event.stopPropagation();" onmousedown="event.stopPropagation();" ontouchstart="event.stopPropagation();" onclick="katDuzenleAc(event, '${catName}')">📷</div>
                <div onclick="kategoriyeGir('${catName}')" style="flex:1;">
                    <div class="img-box"><img src="${resim}"></div>
                    <div class="label">${catName}</div>
                </div>
            </div>`;
        } 
        // Eğer öğe metin değilse, demek ki bu bir Ürün objesi
        else {
            const outStockClass = item.StokDisi ? "out-of-stock" : "";
            return `<div class="grid-card draggable-card ${outStockClass}" draggable="true"
                ondragstart="handleDragStart(event, ${index}, 'product', '${item.Barkod}')"
                ondragover="handleDragOver(event)"
                ondragleave="handleDragLeave(event)"
                ondrop="handleDrop(event, ${index}, 'product', '${item.Barkod}')">
                <div class="edit-badge" draggable="false" ondragstart="event.preventDefault(); event.stopPropagation();" onmousedown="event.stopPropagation();" ontouchstart="event.stopPropagation();" onclick="urunDuzenleAc(event, '${item.Barkod}')">✎</div>
                <div class="price-badge">${item.Fiyat.toFixed(2)} TL</div>
                <div onclick="urunEkleByBarkod('${item.Barkod}')" style="flex:1;">
                    <div class="img-box"><img src="${item.Resim || 'https://cdn-icons-png.flaticon.com/512/2652/2652218.png'}"></div>
                    <div class="label">${item.Urun}</div>
                </div>
            </div>`;
        }
    }).join('');

    // SON SAYFA KONTROLLERİ (Ekleme Butonları)
    const totalItems = itemsToShow.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
    
    // Arama modunda değilsek ve son sayfadaysak ekleme butonlarını göster
    if (activeSearchQuery === "" && currentPage === totalPages) {
        // Artık ekran karma olduğu için iki butonu da yan yana koyuyoruz
        htmlBuffer += `
        <div class="grid-card add-new" onclick="bulundugumYereKategoriEkle()">
            <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; color:var(--success);">
                <div class="add-new-icon">📁</div>
                <div class="add-new-text">BURAYA KATEGORİ EKLE</div>
            </div>
        </div>
        <div class="grid-card add-new" onclick="bulundugumYereUrunEkle()">
            <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; color:var(--primary);">
                <div class="add-new-icon">📦</div>
                <div class="add-new-text">BURAYA ÜRÜN EKLE</div>
            </div>
        </div>`;
    }

    // BOŞ SONUÇ KONTROLÜ
    if (!htmlBuffer) {
        if(activeSearchQuery !== "") {
             const isBarcode = /^\d+$/.test(activeSearchQuery.trim());
             htmlBuffer = `<div style="text-align:center; padding:40px; background:var(--bg-panel); border-radius:16px; border:2px dashed var(--danger); grid-column: 1 / -1;">
                <div style="font-size:60px; margin-bottom:15px;">🤷‍♂️</div>
                <h2 style="color:var(--danger); margin:0 0 10px 0; font-size:24px;">"${activeSearchQuery}" Bulunamadı!</h2>
                <p style="color:var(--text-sub); font-size:16px; margin-bottom:25px;">Bu bilgi sistemde yok. Lütfen yapmak istediğiniz işlemi seçin:</p>
                <div style="display:flex; gap:15px; justify-content:center; flex-wrap:wrap;">
                    <button onclick="yeniUrunEkleBarcode('${activeSearchQuery}')" style="background:var(--success); color:white; border:none; padding:15px 25px; border-radius:10px; font-weight:bold; font-size:14px; cursor:pointer; box-shadow:0 4px 6px rgba(16, 185, 129, 0.3);">
                        ➕ YENİ ÜRÜN EKLE
                    </button>
                    ${isBarcode ? `
                    <button onclick="mevcutUruneBarkodAtaAc('${activeSearchQuery}')" style="background:var(--info); color:white; border:none; padding:15px 25px; border-radius:10px; font-weight:bold; font-size:14px; cursor:pointer; box-shadow:0 4px 6px rgba(14, 165, 233, 0.3);">
                        🔗 MEVCUT ÜRÜNE ATA
                    </button>
                    <button onclick="barkodKopyala('${activeSearchQuery}')" style="background:var(--secondary); color:white; border:none; padding:15px 25px; border-radius:10px; font-weight:bold; font-size:14px; cursor:pointer; box-shadow:0 4px 6px rgba(100, 116, 139, 0.3);">
                        📋 BARKODU KOPYALA
                    </button>
                    ` : ''}
                </div>
             </div>`;
        } else {
             htmlBuffer = `<div style="text-align:center; grid-column:span 5; padding:50px; color:var(--text-sub);">Bu kategoride ürün bulunamadı.</div>`;
        }
    }

    grid.innerHTML = htmlBuffer;
    document.getElementById("sayfaBilgi").innerText = "Sayfa " + currentPage + " / " + totalPages;
}

// --- YENİ EKLENEN BAĞLAM FONKSİYONLARI ---
function bulundugumYereKategoriEkle() {
    modalAc('modalKategoriEkle');
    // Reset inputs first
    document.getElementById("hizliKatAd").value = "";
    for(let i=2; i<=7; i++) document.getElementById("hizliKat"+i).value = "";

    if(navStack.length > 0) {
        document.getElementById("hizliKatAd").value = navStack[0];
    }
    
    for(let i=1; i<navStack.length; i++) {
        let inputId = "hizliKat" + (i + 1);
        let el = document.getElementById(inputId);
        if(el) el.value = navStack[i];
    }

    let nextInputIndex = navStack.length + 1;
    if(nextInputIndex === 1) {
        setTimeout(() => document.getElementById("hizliKatAd").focus(), 10);
    } else if(nextInputIndex <= 7) {
        document.querySelector("#modalKategoriEkle details").open = true;
        let targetId = "hizliKat" + nextInputIndex;
        setTimeout(() => document.getElementById(targetId).focus(), 10);
    }
}

function bulundugumYereUrunEkle() {
    modalAc('modalUrunEkle');
    // Reset inputs
    document.getElementById("newKat1").value = "";
    for(let i=2; i<=7; i++) document.getElementById("newKat"+i).value = "";

    // Fill ALL context
    if(navStack.length > 0) document.getElementById("newKat1").value = navStack[0];
    
    for(let i=1; i<navStack.length; i++) {
        let inputId = "newKat" + (i + 1);
        let el = document.getElementById(inputId);
        if(el) el.value = navStack[i];
    }
    
    setTimeout(()=>document.getElementById('newBar').focus(), 10);
}
// -----------------------------------------

function handleDragStart(e, index, type, id) {
    dragSrcEl = e.target;
    dragSrcIndex = index;
    dragType = type;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify({index, type, id}));
    e.target.classList.add('dragging');
}

function handleDragOver(e) {
    if (e.preventDefault) e.preventDefault(); 
    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('drag-over');
    return false;
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

async function handleDrop(e, targetIndex, targetType, targetId) {
    if (e.stopPropagation) e.stopPropagation(); 
    document.querySelectorAll('.grid-card').forEach(el => {
        el.classList.remove('drag-over');
        el.classList.remove('dragging');
    });

    const data = JSON.parse(e.dataTransfer.getData('text/plain'));
    const sourceIndex = data.index;
    const sourceType = data.type;
    const sourceId = data.id;

    if (sourceType !== targetType) return;
    if (sourceIndex === targetIndex) return;

    const currentPathKey = navStack.length === 0 ? "ROOT" : navStack.join(">");

    if (sourceType === 'category') {
        let list = kategoriSirasi[currentPathKey];
        
        if(!list || list.length === 0) {
            let filteredProducts = urunler.filter(u => {
                for (let i = 0; i < navStack.length; i++) { if (u[`Kategori${i+1}`] !== navStack[i]) return false; }
                return true;
            });
            let nextLevelIndex = navStack.length + 1;
            let nextLevelProp = `Kategori${nextLevelIndex}`;
            let seen = new Set();
            let tempList = [];
            filteredProducts.forEach(u => {
                let cat = u[nextLevelProp];
                if (cat && !seen.has(cat)) { seen.add(cat); tempList.push(cat); }
            });
            list = tempList;
        }

        const fromIdx = list.indexOf(sourceId);
        const toIdx = list.indexOf(targetId);
        
        if(fromIdx > -1 && toIdx > -1) {
            list.splice(fromIdx, 1);
            list.splice(toIdx, 0, sourceId);
            kategoriSirasi[currentPathKey] = list;
            await dbSet("s_katSirasi", kategoriSirasi);
        }

    } else if (sourceType === 'product') {
         let filteredProducts = urunler.filter(u => {
            for (let i = 0; i < navStack.length; i++) { if (u[`Kategori${i+1}`] !== navStack[i]) return false; }
            return true;
        });
        filteredProducts.sort((a,b) => (a.Sira || 0) - (b.Sira || 0));
        const sourceProduct = filteredProducts.find(p => p.Barkod === sourceId);
        const targetProduct = filteredProducts.find(p => p.Barkod === targetId);
        const fIdx = filteredProducts.indexOf(sourceProduct);
        const tIdx = filteredProducts.indexOf(targetProduct);
        
        if(fIdx > -1 && tIdx > -1) {
            filteredProducts.splice(fIdx, 1);
            filteredProducts.splice(tIdx, 0, sourceProduct);
            filteredProducts.forEach((p, i) => { 
                let mainIdx = urunler.findIndex(u => u.Barkod === p.Barkod);
                if(mainIdx > -1) urunler[mainIdx].Sira = (i + 1) * 10; 
            });
            await dbSet("s_urunler", urunler);
        }
    }
    arayuzGuncelle();
    return false;
}

function handleDragEnd(e) {
    document.querySelectorAll('.grid-card').forEach(el => {
        el.classList.remove('drag-over');
        el.classList.remove('dragging');
    });
}

function searchKeyDown(e) { if(e.key === 'Enter') akilliAra(true); }

function akilliAra(isEnter = false) {
    let val = document.getElementById("searchInput").value.trim();
    
    // Eğer kutu boşaltılırsa aramayı sıfırla
    if(!val) { 
        activeSearchQuery = "";
        arayuzGuncelle(); 
        return; 
    }
    
    // 1. TAM EŞLEŞME (BARKOD) KONTROLÜ
    // (Burası aynen kalmalı, barkod okutunca sepete atmak için)
    let tam = urunler.find(u => {
        let barkodlar = String(u.Barkod).split(',').map(b => b.trim());
        return barkodlar.includes(val);
    });

    if(tam) { 
        if((marketAyarlari.ozellikler && marketAyarlari.ozellikler.hizliFiyatScan) || tam.TeraziUrunu) {
            hizliFiyatAc(tam);
        } else {
            sepeteEkle(tam);
            document.getElementById('searchInput').value = ""; 
            activeSearchQuery = ""; // Barkod bulununca aramayı temizle
            arayuzGuncelle(); 
        }
        return; 
    }

    // 2. TERAZİ BARKODU KONTROLÜ
    if(val.length === 13 && (val.startsWith("27") || val.startsWith("28") || val.startsWith("29"))) {
         let plu = val.substring(2, 7); 
         let urun = urunler.find(u => {
             let b = String(u.Barkod).trim();
             return b === plu || b === String(parseInt(plu));
         });

         if(urun) { 
             if(marketAyarlari.ozellikler && marketAyarlari.ozellikler.hizliFiyatScan) {
                hizliFiyatAc(urun);
             } else {
                sepeteEkle(urun);
                document.getElementById('searchInput').value = "";
                activeSearchQuery = "";
                arayuzGuncelle();
             }
             return; 
         }
    }

    // 3. ARAMA MODUNU AKTİF ET
    // Eğer barkod değilse, bunu arama terimi olarak kaydet ve sayfayı GECİKMELİ yenile (Kasmayı önler)
    activeSearchQuery = val;
    currentPage = 1; // Aramada her zaman 1. sayfadan başla
    
    // Klavyede yazarken ekranın her harfte donmasını engeller, yazma bitince arar.
    clearTimeout(window.aramaGeciktirici);
    window.aramaGeciktirici = setTimeout(() => {
        arayuzGuncelle();
    }, 250); 
}

function akilliEkle(urun) {
    if((marketAyarlari.ozellikler && marketAyarlari.ozellikler.hizliFiyatScan) || urun.TeraziUrunu) {
        hizliFiyatAc(urun);
    } else {
        sepeteEkle(urun);
    }
}

function yeniUrunEkleBarcode(barcode) { 
    modalAc('modalUrunEkle'); 
    
    // modalAc fonksiyonunun kutuları temizleme işlemini bitirmesi için çok ufak bir gecikme veriyoruz
    setTimeout(() => {
        // Okutulan değerin sadece rakamlardan mı oluştuğunu kontrol et
        const sadeceRakam = /^\d+$/.test(barcode.trim());
        
        if (sadeceRakam) {
            // Eğer rakamsa, barkod kutusuna ekle ve görsel etiketi oluştur
            document.getElementById('newBar').value = barcode.trim();
            tagRender('newBar', 'newBarList'); // Yeni etiket (tag) sistemine göre çiz!
            
            // Barkod zaten dolduğu için kullanıcıyı yormamak adına imleci otomatik "Ürün Adı"na geçir
            document.getElementById('newAd').focus(); 
        } else {
            // Eğer harf içeriyorsa (örneğin isimle arama yapıldıysa) bunu "Ürün Adı" kutusuna yaz
            document.getElementById('newAd').value = barcode.toLocaleUpperCase('tr-TR');
            
            // İsim dolduğu için imleci barkod okutma kutusuna odakla
            document.getElementById('newBarVisual').focus(); 
        }
    }, 50); // 50ms gecikme temizleme işleminin ezmesini engeller
}

// --- HIZLI FİYAT DEĞİŞTİRME FONKSİYONLARI ---
// Numpad ve kutular arası anlık matematik işlemini yapacak fonksiyon (HTML'de oninput'a bağladık)
window.hfAnlikTutarHesapla = function() {
    let kiloText = document.getElementById('hfAdetInput').value.toString().replace(',', '.');
    let kilo = parseFloat(kiloText) || 0;
    
    let fiyatText = document.getElementById('hfFiyatInput').value.toString().replace(',', '.');
    let fiyat = parseFloat(fiyatText) || 0;
    
    let toplam = (kilo * fiyat).toFixed(2);
    
    
    let teraziKutu = document.getElementById('hfTeraziKutusu');
    if(teraziKutu && teraziKutu.style.display !== "none") {
        // 1. Kendi ekranındaki canlı paneli güncelle
        document.getElementById('hfCanliAgirlik').innerText = kilo.toFixed(3);
        document.getElementById('hfCanliTutar').innerText = toplam;
        
        // 2. Müşteri ekranındaki DEVASA paneli aynı anda canlı olarak güncelle! (Resim de fırlatılır)
        if (typeof musterWindow !== 'undefined' && musterWindow && !musterWindow.closed && musterWindow.teraziCanliGuncelle) {
            let urunAdi = tempHizliUrun ? tempHizliUrun.Urun : "TARTILAN ÜRÜN";
            let urunResim = tempHizliUrun ? tempHizliUrun.Resim : "";
            musterWindow.teraziCanliGuncelle(true, urunAdi, fiyat, kilo, toplam, urunResim);
        }
    }
}

function hizliFiyatAc(urun) {
    tempHizliUrun = urun;
    document.getElementById('hfUrunAd').innerText = urun.Urun;
    document.getElementById('hfEskiFiyat').innerText = "Birim KG Fiyatı: " + urun.Fiyat.toFixed(2) + " TL";
    
    const inp = document.getElementById('hfFiyatInput');
    const adetInp = document.getElementById('hfAdetInput');
    const lblAdet = document.getElementById('lblHfAdet');
    
    let ekstraTiki = document.getElementById("cbEkstraOranUygula");
    if (ekstraTiki) ekstraTiki.checked = false;

    inp.value = urun.Fiyat; 
    
    // YENİ MANTIK: Ürün terazi ürünü ise modal şekil değiştirir!
    if (urun.TeraziUrunu) {
        document.getElementById('hfBaslik').innerText = "⚖️ TERAZİ TARTIMI";
        document.getElementById('hfTeraziKutusu').style.display = "block";
        lblAdet.innerText = "MİKTAR (KĞ/GR)";
        adetInp.value = "0.000"; // Terazi açıldığında 0 başlar, terazi verisi buraya gelir.
        hfAnlikTutarHesapla(); // İlk hesabı sıfırla
        
        activeInputId = 'hfAdetInput'; // Miktara odaklan (Eğer manuel yazılacaksa)
    } else {
        document.getElementById('hfBaslik').innerText = "Fiyat değiştir";
        document.getElementById('hfTeraziKutusu').style.display = "none";
        lblAdet.innerText = "ADET";
        adetInp.value = "1";
        
        activeInputId = 'hfFiyatInput'; // Birim fiyata odaklan (Eski sistem gibi)
    }

    isFirstInput = true; 
    modalAc('modalHizliFiyat');
    
    setTimeout(() => {
        const aktifKutu = document.getElementById(activeInputId);
        if(aktifKutu) {
            aktifKutu.focus();
            aktifKutu.select();
        }
    }, 50);
}

// --- YENİ EKLENEN: TİK İŞARETLENDİĞİNDE ANINDA FİYAT DEĞİŞTİRME MOTORU ---
function ekstraOranTetikle() {
    let fiyatInput = document.getElementById('hfFiyatInput');
    let ekstraTiki = document.getElementById("cbEkstraOranUygula");
    let ayarlananOran = parseFloat(marketAyarlari.ekstraOran) || 0;
    
    if (ayarlananOran <= 0) return;
    
    let anlikFiyat = parseFloat(fiyatInput.value) || 0;

    if (ekstraTiki.checked) {
        // Tiki Seçti: Fiyatı orana göre artır ve ekrana yaz
        let yeniFiyat = anlikFiyat * (1 + (ayarlananOran / 100));
        fiyatInput.value = Number.isInteger(yeniFiyat) ? yeniFiyat : yeniFiyat.toFixed(2);
    } else {
        // Tiki Kaldırdı: Fiyatı eski haline (oransız) döndür ve ekrana yaz
        let eskiFiyat = anlikFiyat / (1 + (ayarlananOran / 100));
        fiyatInput.value = Number.isInteger(eskiFiyat) ? eskiFiyat : eskiFiyat.toFixed(2);
    }
}



function hfPad(key) {
    // Hangi input seçiliyse (Adet veya Fiyat) ekrandaki klavye rakamları oraya yazar
    if (activeInputId !== 'hfFiyatInput' && activeInputId !== 'hfAdetInput') {
        activeInputId = 'hfFiyatInput';
    }
    const inp = document.getElementById(activeInputId);

    if (key === 'BS') {
        inp.value = inp.value.toString().slice(0, -1);
        isFirstInput = false; // Silme işlemi yapıldıysa "ilk giriş" modundan çık
    } else if (key === 'ESC') {
        modalKapat('modalHizliFiyat');
        return; // İşlemi kes
    } else if (key === 'ENTER') {
        hizliFiyatOnayla();
        return; // İşlemi kes
    } else {
        if (isFirstInput) {
            inp.value = key === '.' ? '0.' : key;
            isFirstInput = false;
        } else {
            // Çift nokta girilmesini engelle
            if (key === '.' && String(inp.value).includes('.')) return;
            inp.value += key;
        }
    }
    
    // YENİ EKLENDİ: Dokunmatik klavyeden tuşlanınca anlık tutarı hemen hesapla!
    if(typeof window.hfAnlikTutarHesapla === 'function') window.hfAnlikTutarHesapla();
    
    // Hata önlemek ve imleci içeride tutmak için ufak bir gecikme ile focus işlemi
    setTimeout(() => {
        inp.focus();
    }, 10);
}

async function hizliFiyatOnayla() {
    if (!tempHizliUrun) return;
    const priceVal = parseFloat(document.getElementById('hfFiyatInput').value.toString().replace(',', '.'));
    let adetVal = parseFloat(document.getElementById('hfAdetInput').value.toString().replace(',', '.')); // YENİ EKLENDİ
    
    if (isNaN(priceVal)) {
        alert("Geçersiz Fiyat");
        return;
    }

    if (isNaN(adetVal) || adetVal <= 0) {
        adetVal = 1; // Hatalı girişlere karşı otomatik koruma
    }

    // Girilen fiyat, ürünün orijinal fiyatından düşükse uyarı ver
    if (priceVal < tempHizliUrun.Fiyat) {
        let onay = await sdrConfirm(`DİKKAT: Girdiğiniz fiyat (${priceVal} TL), ürünün normal satış fiyatından (${tempHizliUrun.Fiyat} TL) düşüktür.<br><br>Sepete bu fiyattan eklemeyi onaylıyor musunuz?`, "Düşük Fiyat Uyarısı");
        if (!onay) return; 
    }

    // --- EKSTRA ORAN KONTROLÜ (HESAPLAMA EKRANDA YAPILDIĞI İÇİN BURADA SADECE TİKİ SIFIRLIYORUZ) ---
    let islenecekFiyat = priceVal; // Ekranda gördüğün, varsa zamlanmış fiyat
    let ekstraTiki = document.getElementById("cbEkstraOranUygula");
    if (ekstraTiki) {
        ekstraTiki.checked = false; // Bir sonraki ürün için sıfırla
    }

    const urunKopyasi = { ...tempHizliUrun, Fiyat: islenecekFiyat };
    
    // Önce standart olarak ürünü ekle (1 Adet olarak atar ve yazarkasayı tetikler)
    sepeteEkle(urunKopyasi);
    
    // YENİ EKLENDİ: Adet 1'den büyükse, sepetteki ürünü bularak adetini güncelliyoruz
    if(adetVal !== 1) {
        if(seciliSepetIndex !== -1 && sepet[seciliSepetIndex]) {
            sepet[seciliSepetIndex].Adet += (adetVal - 1);
            sepetGuncelle();
            
            // Eğer yazarkasa sistemi varsa, aradaki adet farkını da yazıcıya gönderiyoruz
            if (typeof donanimsalYaziciyaGonder === 'function' && (!marketAyarlari.canliFis || marketAyarlari.canliFis.aktif !== false)) {
                donanimsalYaziciyaGonder({
                    tip: 'satir',
                    urunAdi: "EK. " + urunKopyasi.Urun,
                    adet: (adetVal - 1),
                    fiyat: (adetVal - 1) * priceVal
                });
            }
        }
    }
    
    modalKapat('modalHizliFiyat');
    document.getElementById('searchInput').value = ""; 
    document.getElementById('searchInput').focus(); 
    arayuzGuncelle();
}

// --- MÜHTELİF ÜRÜN İŞLEMLERİ ---
function muhtelifUrunIstegi() {
    document.getElementById("fiyatModu").value = "muhtelif";
    document.getElementById("modernFiyatInput").value = "";
    activeInputId = 'modernFiyatInput';
    isFirstInput = true;
    modalAc('modalFiyatGiris');
    setTimeout(() => document.getElementById("modernFiyatInput").focus(), 10);
}

function fiyatSorAc() { fiyatSorTemizle(); modalAc('modalFiyatGor'); setTimeout(() => document.getElementById("fiyatSorInput").focus(), 10); }
function fiyatSorTemizle() { 
    tempIslemUrunu = null; document.getElementById("fgUrunKarti").style.display = "none"; 
    document.getElementById("fgNotFound").style.display = "none";
    document.getElementById("fiyatSorInput").value = ""; 
    document.getElementById("fiyatSearchRes").style.display = "none"; 
    document.getElementById("fiyatSearchContainer").style.display = "block"; 
}

function fiyatSorAra() {
    let val = document.getElementById("fiyatSorInput").value.trim();
    const resDiv = document.getElementById("fiyatSearchRes");
    const nfDiv = document.getElementById("fgNotFound");
    let tam = urunler.find(u => {
        let barkodlar = String(u.Barkod).split(',').map(b => b.trim());
        return barkodlar.includes(val);
    });
    if(tam) { 
        nfDiv.style.display = "none";
        fiyatUrunuGoster(tam); 
        resDiv.style.display = 'none'; 
        document.getElementById("fiyatSorInput").value = ""; 
        return; 
    }
    if(val.length >= 4) {
        let matches = urunler.filter(u => u._searchIndex.includes(val.toLocaleLowerCase('tr-TR'))).slice(0,10);
        if(matches.length > 0) { 
            nfDiv.style.display = "none";
            resDiv.innerHTML = matches.map(u => `<div class="search-item" onclick='fiyatUrunuGoster(${JSON.stringify(u)})'><span>${u.Urun}</span><b style="color:var(--success)">${u.Fiyat.toFixed(2)} TL</b></div>`).join(''); 
            resDiv.style.display = 'block'; 
        } else { 
            resDiv.style.display = 'none'; 
            nfDiv.style.display = "block";
            document.getElementById("fgNotFoundText").innerText = `"${val}" Barkodu Kayıtlı Değil!`;
        }
    } else { resDiv.style.display = 'none'; nfDiv.style.display = "none"; }
}

function fiyatKaldigiYerdenEkle() {
    let bar = document.getElementById("fiyatSorInput").value;
    modalKapat('modalFiyatGor');
    yeniUrunEkleBarcode(bar);
}

function fiyatUrunuGoster(urun) {
    tempIslemUrunu = JSON.parse(JSON.stringify(urun));
    document.getElementById("fgUrunAd").innerText = tempIslemUrunu.Urun;
    document.getElementById("fgBarkod").innerText = tempIslemUrunu.Barkod;
    document.getElementById("fgFiyatEkran").innerText = tempIslemUrunu.Fiyat.toFixed(2) + " TL";
    const imgUrl = tempIslemUrunu.Resim || "https://cdn-icons-png.flaticon.com/512/2652/2652218.png";
    document.getElementById("fgUrunResim").innerHTML = `<img src="${imgUrl}" style="max-height:100%; max-width:100%;">`;
    document.getElementById("fgUrunKarti").style.display = "block";
    document.getElementById("fiyatSearchRes").style.display = "none";
    const input = document.getElementById("fiyatSorInput");
    input.value = "";
    input.focus();
}

function fiyatOnaylayipEkle() { if(!tempIslemUrunu) return; sepeteEkle(tempIslemUrunu); modalKapat('modalFiyatGor'); document.getElementById("searchInput").value = ""; }

function yeniFiyatModalAc(mod) {
    if(mod === 'kontrol' && !tempIslemUrunu) return;
    if(mod === 'sepet' && seciliSepetIndex === -1) return alert("Ürün seçiniz.");
    document.getElementById("fiyatModu").value = mod;
    let mevcutFiyat = (mod === 'kontrol') ? tempIslemUrunu.Fiyat : sepet[seciliSepetIndex].Fiyat;
    document.getElementById("modernFiyatInput").value = mevcutFiyat;
    activeInputId = 'modernFiyatInput';
    isFirstInput = true;
    modalAc('modalFiyatGiris');
    setTimeout(() => { 
        const inp = document.getElementById("modernFiyatInput");
        inp.focus(); 
        inp.select();
    }, 100);
}

async function modernFiyatOnayla() {
    let yeni = document.getElementById("modernFiyatInput").value;
    if(!yeni || isNaN(yeni)) return alert("Geçerli fiyat girin");
    yeni = parseFloat(yeni);
    const mod = document.getElementById("fiyatModu").value;
    
    try {
        if(mod === 'kontrol') {
            tempIslemUrunu.Fiyat = yeni;
            document.getElementById("fgFiyatEkran").innerText = yeni.toFixed(2) + " TL";
        } else if (mod === 'sepet') {
            let eskiFiyat = sepet[seciliSepetIndex].Fiyat;
            let urun = sepet[seciliSepetIndex];
            sepet[seciliSepetIndex].Fiyat = yeni; 
            sepetGuncelle(); 

            // ÇÖZÜM 3: Fiyat değiştiğinde canlı yazıcıya eski fiyatı iptal ettirip yenisini yazdırır.
            if (!marketAyarlari.canliFis || marketAyarlari.canliFis.aktif !== false) {
                // Eski fiyattan iptal satırı bas
                donanimsalYaziciyaGonder({
                    tip: 'satir',
                    urunAdi: "IPTAL " + urun.Urun,
                    adet: urun.Adet,
                    fiyat: -eskiFiyat
                });
                // Yazıcı donanımının yetişmesi için ufak bir bekleme ile yeni satırı bas
                setTimeout(() => {
                    donanimsalYaziciyaGonder({
                        tip: 'satir',
                        urunAdi: urun.Urun,
                        adet: urun.Adet,
                        fiyat: yeni
                    });
                }, 400);
            }
        } else if (mod === 'muhtelif') {
            const muhtelifUrun = {
                Barkod: "MUHTELIF-" + Date.now(),
                Urun: "MÜHTELİF ÜRÜN",
                Fiyat: yeni,
                Adet: 1,
                Resim: "https://cdn-icons-png.flaticon.com/512/1041/1041883.png"
            };
            sepeteEkle(muhtelifUrun);
        }
    } catch(e) {  }
    
    modalKapat('modalFiyatGiris');
}

async function hizliKategoriOlustur() {
    // Burada da Türkçe büyük harf kilidini devreye soktuk
    const katAd = document.getElementById("hizliKatAd").value.trim().toLocaleUpperCase('tr-TR');
    if(!katAd) return alert("Ana kategori (1. Kategori) adı zorunludur!");
    if(tempYeniKatResim) { katResimleri[katAd] = tempYeniKatResim; await dbSet("s_katResimleri", katResimleri); }
    const dummy = { 
        Barkod: "KAT-" + Math.floor(Math.random()*10000), 
        Urun: "TANIMSIZ ÜRÜN", Fiyat: 0, 
        Kategori1: katAd, 
        Kategori2: document.getElementById("hizliKat2").value.trim().toLocaleUpperCase('tr-TR'), 
        Kategori3: document.getElementById("hizliKat3").value.trim().toLocaleUpperCase('tr-TR'),
        Kategori4: document.getElementById("hizliKat4").value.trim().toLocaleUpperCase('tr-TR'), 
        Kategori5: document.getElementById("hizliKat5").value.trim().toLocaleUpperCase('tr-TR'),
        Kategori6: document.getElementById("hizliKat6").value.trim().toLocaleUpperCase('tr-TR'), 
        Kategori7: document.getElementById("hizliKat7").value.trim().toLocaleUpperCase('tr-TR'),
        Resim: "", _searchIndex: "tanımsız" 
    };
    try {
        urunler.push(dummy); 
        await dbSet("s_urunler", urunler);
        
        modalKapat("modalKategoriEkle"); 
        arayuzGuncelle();

    } catch(e) { alert("Veritabanı Hatası: " + e.message); }
}

async function urunKaydet() {
    // 1. ADIM: Barkod alanını al
    let girilenBarkod = document.getElementById("newBar").value.trim();
    
    // 2. ADIM: Eğer barkod girilmemişse, benzersiz bir otomatik barkod (ID) üret!
    if (girilenBarkod === "") {
        girilenBarkod = "OTO-" + Date.now().toString(); // Örn: OTO-1714123456789
    }

    const u = {
        Barkod: girilenBarkod, // Artık boş kalma ihtimali yok!
        Urun: document.getElementById("newAd").value.trim(),
        Fiyat: parseFloat(document.getElementById("newFiyat").value) || 0,
        // --- YENİ EKLENEN KISIMLAR BAŞLANGIÇ ---
        AlisFiyati: parseFloat(document.getElementById("newAlis").value) || 0,
        Stok: parseFloat(document.getElementById("newStok").value) || 0,
        // --- YENİ EKLENEN KISIMLAR BİTİŞ ---
        Kategori1: document.getElementById("newKat1").value.trim().toUpperCase(),
        Kategori2: document.getElementById("newKat2").value.trim().toUpperCase(),
        Kategori3: document.getElementById("newKat3").value.trim().toUpperCase(),
        Kategori4: document.getElementById("newKat4").value.trim().toUpperCase(),
        Kategori5: document.getElementById("newKat5").value.trim().toUpperCase(),
        Kategori6: document.getElementById("newKat6").value.trim().toUpperCase(),
        Kategori7: document.getElementById("newKat7").value.trim().toUpperCase(),
        Resim: tempYeniUrunResim || "", 
        TeraziUrunu: document.getElementById("newTeraziUrunu") ? document.getElementById("newTeraziUrunu").checked : false, // YENİ EKLENDİ
        Sira: 9999,
        _searchIndex: ""
    };

    
    u._searchIndex = (u.Urun + " " + u.Barkod).toLowerCase();
    
    try {
        urunler.push(u); 
        await dbSet("s_urunler", urunler);
        
        alert("✅ Ürün Eklendi!");
        modalKapat("modalUrunEkle"); 
        arayuzGuncelle(); 

        // Formu temizle
        document.getElementById("newBar").value = "";
        document.getElementById("newBarList").innerHTML = "";
        document.getElementById("newBarVisual").value = "";
        document.getElementById("newAd").value = "";
        document.getElementById("newFiyat").value = "";
        document.getElementById("newAlis").value = ""; // Temizle
        document.getElementById("newStok").value = ""; // Temizle
        document.getElementById("newResimPreview").innerHTML = "Resim Yok";
        tempYeniUrunResim = "";
    } catch(e) {
        alert("Veritabanı Hatası: " + e.message);
    }
}

function urunDuzenleAc(e, barkod) {
    if(e) e.stopPropagation();
    const u = urunler.find(x => x.Barkod === barkod);
    if(!u) return;

    document.getElementById('editEskiBar').value = u.Barkod;
    document.getElementById('editBar').value = u.Barkod;
    tagRender('editBar', 'editBarList');
    
    document.getElementById('editAd').value = u.Urun;
    document.getElementById('editFiyat').value = u.Fiyat;
    // --- MEVCUT KAR ORANINI HESAPLA VE GÖSTER ---
    let mevcutAlis = u.AlisFiyati || 0;
    let mevcutSatis = u.Fiyat || 0;
    if(mevcutAlis > 0 && mevcutSatis > 0) {
        let hesaplananKar = ((mevcutSatis - mevcutAlis) / mevcutAlis) * 100;
        document.getElementById('editKar').value = hesaplananKar.toFixed(1);
    } else {
        document.getElementById('editKar').value = "";
    }
    // ---------------------------------------------
    
    // --- YENİ VERİLERİ KUTULARA DOLDUR ---
    document.getElementById('editAlis').value = u.AlisFiyati || 0; 
    document.getElementById('editStok').value = u.Stok || 0;       
    // -------------------------------------
    
    document.getElementById('editResim').value = u.Resim || "";
    document.getElementById('editUrunSira').value = u.Sira || 9999;
    
    document.getElementById('editKat1').value = u.Kategori1 || "";
    document.getElementById('editKat2').value = u.Kategori2 || "";
    document.getElementById('editKat3').value = u.Kategori3 || "";
    document.getElementById('editKat4').value = u.Kategori4 || "";
    document.getElementById('editKat5').value = u.Kategori5 || "";
    document.getElementById('editKat6').value = u.Kategori6 || "";
    document.getElementById('editKat7').value = u.Kategori7 || "";
    
    targetEdit = 'urun';
    if(u.Resim) {
        document.getElementById('editResimPreview').innerHTML = `<img src="${u.Resim}" style="width:100%; height:100%; object-fit:contain;">`;
    } else {
        document.getElementById('editResimPreview').innerHTML = "Resim Yok";
    }
    
    kategoriListeleriniDoldur();
    // --- BURAYI EKLE (Tükendi Checkbox Durumunu Getir) ---
    const chkStok = document.getElementById('editStokDisi');
    if(chkStok) {
        chkStok.checked = u.StokDisi === true;
    }
    const chkTerazi = document.getElementById('editTeraziUrunu');
    if(chkTerazi) {
        chkTerazi.checked = u.TeraziUrunu === true;
    }
    // ----------------------------------------------------
    kategoriListeleriniDoldur();
    modalAc('modalUrunDuzenle');
}
async function urunGuncelle() {
    const eskiBar = document.getElementById('editEskiBar').value;
    const yeniBar = document.getElementById('editBar').value;
    const idx = urunler.findIndex(x => x.Barkod === eskiBar);
    
    if(idx === -1) return alert("Ürün bulunamadı!");

    urunler[idx].Barkod = yeniBar;
    urunler[idx].Urun = document.getElementById('editAd').value;
    urunler[idx].Fiyat = parseFloat(document.getElementById('editFiyat').value) || 0;
    
    // --- YENİ DEĞERLERİ KAYDET ---
    urunler[idx].AlisFiyati = parseFloat(document.getElementById('editAlis').value) || 0; 
    urunler[idx].Stok = parseFloat(document.getElementById('editStok').value) || 0;       
    // -----------------------------
    
    urunler[idx].Resim = document.getElementById('editResim').value;
    urunler[idx].Sira = parseInt(document.getElementById('editUrunSira').value) || 9999;
    // --- BURAYI EKLE (Stok Durumunu Kaydet) ---
    const chkStok = document.getElementById('editStokDisi');
    if(chkStok) urunler[idx].StokDisi = chkStok.checked;
    else urunler[idx].StokDisi = false;
    
    const chkTerazi = document.getElementById('editTeraziUrunu');
    if(chkTerazi) urunler[idx].TeraziUrunu = chkTerazi.checked;
    else urunler[idx].TeraziUrunu = false;
    // ------------------------------------------
    
    urunler[idx].Kategori1 = document.getElementById('editKat1').value.toUpperCase();
    urunler[idx].Kategori2 = document.getElementById('editKat2').value.toUpperCase();
    urunler[idx].Kategori3 = document.getElementById('editKat3').value.toUpperCase();
    urunler[idx].Kategori4 = document.getElementById('editKat4').value.toUpperCase();
    urunler[idx].Kategori5 = document.getElementById('editKat5').value.toUpperCase();
    urunler[idx].Kategori6 = document.getElementById('editKat6').value.toUpperCase();
    urunler[idx].Kategori7 = document.getElementById('editKat7').value.toUpperCase();
    
    urunler[idx]._searchIndex = (urunler[idx].Urun + " " + urunler[idx].Barkod).toLowerCase();

    await dbSet("s_urunler", urunler);
    modalKapat('modalUrunDuzenle');
    
    if(document.getElementById('modalUrunYonetimi').style.display !== 'none') {
        urunListesiYenile(urunYonetimSayfa);
    }
    arayuzGuncelle();
}

async function urunSil() {
    if(!confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
    const bar = document.getElementById('editEskiBar').value;
    urunler = urunler.filter(x => x.Barkod !== bar);
    await dbSet("s_urunler", urunler);
    modalKapat('modalUrunDuzenle');
    // Eğer ürün yönetimi açıksa listeyi yenile
    if(document.getElementById('modalUrunYonetimi').style.display !== 'none') {
        urunListesiYenile(urunYonetimSayfa);
    }
    arayuzGuncelle();
}

function fgUrunDuzenle() { 
    if(!tempIslemUrunu) return; 
    const barkod = tempIslemUrunu.Barkod;
    modalKapat('modalFiyatGor'); 
    setTimeout(() => {
        urunDuzenleAc({stopPropagation:()=>{}}, barkod);
    }, 100);
}

function etiketYazdir() { 
    if(!tempIslemUrunu) return; 

    // Varsayılan etiket ayarları (Eğer ayar yoksa)
    const settings = marketAyarlari.labelSettings || {
        width: 55, height: 25,
        showName: true, showPrice: true,
        showCurrency: true, showQR: true, showBarcode: false,
        fontSizeName: 8, fontSizePrice: 22
    };

    const wMM = settings.width || 55;
    const hMM = settings.height || 25;
    
    const w = window.open('', '', 'width=400,height=300'); 
    if(!w) return alert("Pop-up engelleyiciyi kapatın!");
    
    const qrData = encodeURIComponent(tempIslemUrunu.Barkod);
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}&margin=0`;

    // İçerik HTML'ini dinamik oluştur
    let contentHTML = '';
    
    // Başlık
    if (settings.showName) {
        contentHTML += `<div class="label-header" style="font-size:${settings.fontSizeName}pt;">${tempIslemUrunu.Urun}</div>`;
    }

    contentHTML += '<div class="label-body">';

    // Fiyat Bölümü
    if (settings.showPrice) {
        contentHTML += `
        <div class="price-box">
            <div class="price-val" style="font-size:${settings.fontSizePrice}pt;">${tempIslemUrunu.Fiyat.toFixed(2)}</div>
            ${settings.showCurrency ? '<div class="price-currency">TL</div>' : ''}
        </div>`;
    }

    // QR Bölümü
    if (settings.showQR) {
        contentHTML += `
        <div class="qr-box">
            <img src="${qrUrl}" class="qr-img">
        </div>`;
    }

    contentHTML += '</div>'; // end label-body

    // Barkod Numarası (Altta)
    if (settings.showBarcode) {
        contentHTML += `<div style="text-align:center; font-size:8pt; font-family:monospace;">${tempIslemUrunu.Barkod}</div>`;
    }

    w.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Etiket Yazdır</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;800;900&display=swap" rel="stylesheet">
        <style>
            @page { 
                size: ${wMM}mm ${hMM}mm; 
                margin: 0; 
            }
            body { 
                width: ${wMM}mm; 
                height: ${hMM}mm; 
                margin: 0; 
                padding: 0; 
                font-family: 'Inter', sans-serif;
                background: white;
                overflow: hidden;
            }
            .label-container {
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: column;
                box-sizing: border-box;
                /* border: 1px dotted #ccc; Kesim yeri, opsiyonel */
            }
            .label-header {
                height: 30%; /* Dinamik yükseklik ayarlanabilir */
                background: #000;
                color: #fff;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 800;
                text-transform: uppercase;
                white-space: nowrap;
                overflow: hidden;
                padding: 0 4px;
                text-align: center;
            }
            .label-body {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 3mm;
            }
            .price-box {
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: flex-start;
            }
            .price-val {
                font-weight: 900;
                line-height: 0.9;
                letter-spacing: -1.5px;
            }
            .price-currency {
                font-size: 9pt;
                font-weight: 700;
                margin-top: 1px;
            }
            .qr-box {
                height: 80%;
                aspect-ratio: 1;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .qr-img {
                width: 100%;
                height: 100%;
                object-fit: contain;
                image-rendering: pixelated; 
            }
            @media print {
                .label-container { border: none; }
            }
        </style>
    </head>
    <body>
        <div class="label-container">
            ${contentHTML}
        </div>
    </body>
    </html>
    `); 
    w.document.close(); 
    
    setTimeout(() => { 
        w.focus(); 
        w.print(); 
        w.close(); 
    }, 1000); 
}

function rastgeleBarkod(len, inputId) { 
    // Not: inputId artık hidden input'u temsil ediyor (newBar veya editBar)
    let s = ""; 
    for(let i=0; i<len; i++) s += Math.floor(Math.random() * 10); 
    
    const hiddenInput = document.getElementById(inputId);
    let mevcutlar = hiddenInput.value ? hiddenInput.value.split(',') : [];
    mevcutlar.push(s);
    hiddenInput.value = mevcutlar.join(',');

    // Görünümü güncelle
    if (inputId === 'newBar') tagRender('newBar', 'newBarList');
    if (inputId === 'editBar') tagRender('editBar', 'editBarList');
}

async function katDuzenleAc(e, katAdi) {
    e.stopPropagation();
    pendingKatKey = katAdi; // Düzenlenecek kategori
    targetEdit = 'kategori';
    
    // Modal alanlarını doldur
    document.getElementById('editKatOldName').value = katAdi;
    document.getElementById('editKatNewName').value = katAdi;
    
    // Sıra numarasını bulmak için mevcut listeye bak
    const currentPathKey = navStack.length === 0 ? "ROOT" : navStack.join(">");
    let list = kategoriSirasi[currentPathKey];
    if(list) {
        let idx = list.indexOf(katAdi);
        document.getElementById('editKatSira').value = (idx + 1);
    } else {
        document.getElementById('editKatSira').value = "";
    }

    // Resim önizleme
    const resim = katResimleri[katAdi];
    if(resim) {
        document.getElementById("editKatResimPrev").innerHTML = `<img src="${resim}" style="width:100%; height:100%; object-fit:contain;">`;
    } else {
        document.getElementById("editKatResimPrev").innerHTML = "Resim Yok";
    }

    modalAc('modalKatDuzenle');
}

async function kategoriBilgiGuncelle() {
    const oldName = document.getElementById('editKatOldName').value;
    // toUpperCase yerine Türkçe kilitli toLocaleUpperCase('tr-TR') kullanıyoruz!
    const newName = document.getElementById('editKatNewName').value.trim().toLocaleUpperCase('tr-TR');
    const yeniSira = parseInt(document.getElementById('editKatSira').value);

    if(!newName) return alert("Kategori adı boş olamaz!");

    if (oldName !== newName) {
        urunler.forEach(u => {
            for(let i=1; i<=7; i++) {
                if(u[`Kategori${i}`] === oldName) u[`Kategori${i}`] = newName;
            }
        });
        if(katResimleri[oldName]) {
            katResimleri[newName] = katResimleri[oldName];
            delete katResimleri[oldName];
        }
        const currentPathKey = navStack.length === 0 ? "ROOT" : navStack.join(">");
        let list = kategoriSirasi[currentPathKey];
        if(list) {
            let idx = list.indexOf(oldName);
            if(idx !== -1) list[idx] = newName;
        }
    }

    if (!isNaN(yeniSira) && yeniSira > 0) {
        const currentPathKey = navStack.length === 0 ? "ROOT" : navStack.join(">");
        let list = kategoriSirasi[currentPathKey];
        if (list) {
            let activeName = (oldName !== newName) ? newName : oldName;
            let currentIdx = list.indexOf(activeName);
            if(currentIdx > -1) {
                list.splice(currentIdx, 1);
            }
            let targetIdx = yeniSira - 1;
            if(targetIdx < 0) targetIdx = 0;
            if(targetIdx > list.length) targetIdx = list.length;
            list.splice(targetIdx, 0, activeName);
            
            kategoriSirasi[currentPathKey] = list;
        }
    }

    await dbSet("s_urunler", urunler);
    await dbSet("s_katResimleri", katResimleri);
    await dbSet("s_katSirasi", kategoriSirasi);
    
    modalKapat('modalKatDuzenle');
    arayuzGuncelle();
}

async function katResimDegis(e, key) { 
    katDuzenleAc(e, key);
}

function resimDosyasiIsle(event) {
    const file = event.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = async function(e) {
        const img = new Image();
        img.onload = async function() {
            const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d');
            const MAX_W = 350; 
            let w = img.width; let h = img.height;
            if(w > MAX_W) { h *= MAX_W / w; w = MAX_W; }
            canvas.width = w; canvas.height = h; ctx.drawImage(img, 0, 0, w, h);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
            if(targetEdit === 'kategori') { 
                katResimleri[pendingKatKey] = compressedBase64; 
                document.getElementById("editKatResimPrev").innerHTML = `<img src="${compressedBase64}" style="width:100%; height:100%; object-fit:contain;">`;
            } 
            else if (targetEdit === 'urun') { 
                document.getElementById('editResim').value = compressedBase64; 
                document.getElementById('editResimPreview').innerHTML = `<img src="${compressedBase64}" style="width:100%; height:100%; object-fit:contain;">`; 
            } 
            else if (targetEdit === 'yeniKategoriResim') { 
                tempYeniKatResim = compressedBase64; 
                document.getElementById("yeniKatResimPrev").innerHTML = `<img src="${compressedBase64}" style="width:100%; height:100%; object-fit:contain;">`; 
            }
            else if (targetEdit === 'yeniUrun') {
                tempYeniUrunResim = compressedBase64;
                document.getElementById("newResimPreview").innerHTML = `<img src="${compressedBase64}" style="width:100%; height:100%; object-fit:contain;">`;
            }
        }
        img.src = e.target.result;
    };
    reader.readAsDataURL(file); event.target.value = ''; 
}

// --- REKLAM GÖRSELLERİ FONKSİYONLARI ---
async function reklamResimEkle(tip) {
    if(tip === 'url') {
        const url = document.getElementById("newReklamUrl").value.trim();
        if(!url) return alert("Lütfen geçerli bir URL girin");
        marketAyarlari.reklamlar.push(url);
        document.getElementById("newReklamUrl").value = "";
    } else if (tip === 'file') {
        const file = document.getElementById("reklamUpload").files[0];
        if(!file) return;
        // Base64'e çevir
        const reader = new FileReader();
        reader.onload = async (e) => {
            marketAyarlari.reklamlar.push(e.target.result);
            renderReklamSettings();
            // --- BURAYI EKLE (Font Ayarlarını Kaydet) ---
    const nameSizeVal = document.getElementById("rngGridNameSize") ? document.getElementById("rngGridNameSize").value : 13;
    const priceSizeVal = document.getElementById("rngGridPriceSize") ? document.getElementById("rngGridPriceSize").value : 15;
    
    marketAyarlari.gridNameSize = nameSizeVal;
    marketAyarlari.gridPriceSize = priceSizeVal;

    // Anlık olarak CSS değişkenlerini güncelle (Sayfa yenilenmeden gör)
    document.documentElement.style.setProperty('--grid-name-size', nameSizeVal + 'px');
    document.documentElement.style.setProperty('--grid-price-size', priceSizeVal + 'px');
    // -------------------------------------------

   
            await dbSet("s_marketAyarlari", marketAyarlari);
        };
        reader.readAsDataURL(file);
        return; // render ve save reader içinde çağrılır
    }
    renderReklamSettings();
    await dbSet("s_marketAyarlari", marketAyarlari);
}

async function reklamResimSil(index) {
    marketAyarlari.reklamlar.splice(index, 1);
    renderReklamSettings();
    await dbSet("s_marketAyarlari", marketAyarlari);
}

function renderReklamSettings() {
    const container = document.getElementById("reklamListesiContainer");
    if(!marketAyarlari.reklamlar || marketAyarlari.reklamlar.length === 0) {
        container.innerHTML = "<div style='color:#999; text-align:center; padding:10px;'>Henüz tanıtım resmi eklenmemiş.</div>";
        return;
    }
    
    container.innerHTML = marketAyarlari.reklamlar.map((url, i) => `
        <div class="reklam-item">
            <img src="${url}" class="reklam-thumb">
            <div class="reklam-text">${url.substring(0, 50)}...</div>
            <button onclick="reklamResimSil(${i})" style="background:var(--danger); color:white; border:none; border-radius:4px; padding:5px 10px; cursor:pointer;">Sil</button>
        </div>
    `).join('');
}


// Basit bir tablo sütun yeniden boyutlandırma fonksiyonu
function makeTableResizable(table) {
    if(!table) return;
    const cols = table.querySelectorAll('th');
    cols.forEach((col) => {
        const resizer = col.querySelector('.resizer');
        if(resizer) {
            createResizableColumn(col, resizer);
        }
    });
}

function createResizableColumn(col, resizer) {
    let x = 0;
    let w = 0;

    const mouseDownHandler = function (e) {
        x = e.clientX;
        const styles = window.getComputedStyle(col);
        w = parseInt(styles.width, 10);
        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);
        resizer.classList.add('resizing');
    };

    const mouseMoveHandler = function (e) {
        const dx = e.clientX - x;
        col.style.width = `${w + dx}px`;
    };

    const mouseUpHandler = function () {
        document.removeEventListener('mousemove', mouseMoveHandler);
        document.removeEventListener('mouseup', mouseUpHandler);
        resizer.classList.remove('resizing');
    };

    resizer.addEventListener('mousedown', mouseDownHandler);
}

function hizliListeGuncelle(index, alan, deger) {
    if(alan === 'Fiyat' || alan === 'AlisFiyati' || alan === 'Stok') {
        const f = parseFloat(deger);
        if(isNaN(f)) return;
        urunler[index][alan] = f;
    } else {
        urunler[index][alan] = deger;
        if(alan === 'Urun' || alan === 'Barkod') {
            urunler[index]._searchIndex = (urunler[index].Urun + " " + urunler[index].Barkod).toLowerCase();
        }
        if(alan.startsWith('Kategori')) {
            urunler[index][alan] = deger.toUpperCase();
        }
    }
    const row = document.getElementById(`row-${index}`);
    if(row) row.classList.add('modified-row');
}

function hizliSil(index) {
    if(confirm(urunler[index].Urun + " silinsin mi?")) {
        urunler.splice(index, 1);
        urunListesiYenile(urunYonetimSayfa);
        // Hemen kaydetmeyelim, kullanıcı "Kaydet"e basınca toplu kaydetsin veya:
        // await dbSet("s_urunler", urunler); (Opsiyonel: anlık silme için bu açılabilir)
    }
}

function musteriYenile() { 
    const s = document.getElementById("musteriSec"); 
    if(!s) return;
    
    // YENİ: Hem 'Toptancı' hem de 'Muhasebe' OLMAYANLARI filtrele
    // m.tip 'Toptancı' DEĞİLSE ve 'Muhasebe' DEĞİLSE listeye dahil et.
    const filtreliMusteriler = musteriler.filter(m => m.tip !== 'Toptancı' && m.tip !== 'Muhasebe');
    
    const opts = filtreliMusteriler.map(m => `<option value="${m.ad}">${m.ad} (${m.tip || 'Müşteri'})</option>`).join(''); 
    s.innerHTML = '<option value="Nakit">Peşin Müşteri</option>' + opts; 
}

async function yeniMusteriKaydet() { 
    const ad = document.getElementById("yeniMusteriAdInput").value.trim(); 
    const tip = document.getElementById("yeniMusteriTip").value;
    const tel = document.getElementById("yeniMusteriTel").value.trim();
    const vkn = document.getElementById("yeniMusteriVKN").value.trim();
    const vd = document.getElementById("yeniMusteriVD").value.trim();
    const adres = document.getElementById("yeniMusteriAdres").value.trim();

    if(ad) { 
        musteriler.push({
            ad: ad, 
            tip: tip,
            telefon: tel,
            vergiNo: vkn,
            vergiDairesi: vd,
            adres: adres
        }); 
        await dbSet("s_musteriler", musteriler); 
        musteriYenile(); 
        modalKapat('modalYeniMusteri'); 
        document.getElementById("yeniMusteriAdInput").value = ""; 
        document.getElementById("yeniMusteriTel").value = ""; 
        document.getElementById("yeniMusteriVKN").value = ""; 
        document.getElementById("yeniMusteriVD").value = ""; 
        document.getElementById("yeniMusteriAdres").value = ""; 
        
        if(document.getElementById('modalMuhasebeAna').style.display !== 'none') {
            muhasebeListesiGetir();
        }
    } else {
        alert("Cari adı zorunludur!");
    }
}

async function musteriSil() { const m = document.getElementById("musteriSec").value; if(m !== "Nakit" && confirm(m + " silinsin mi?")) { musteriler = musteriler.filter(x => x.ad !== m); await dbSet("s_musteriler", musteriler); musteriYenile(); } }

function yeniSatis() { 
    if (sepet.length > 0) {
        if (!marketAyarlari.canliFis || marketAyarlari.canliFis.aktif !== false) {
            donanimsalYaziciyaGonder({
                tip: 'bitir',
                toplam: 0,
                indirim: 0,
                yontem: 'SATIS IPTALI' 
            });
        }
    }

    sepet = []; 
    indirimTutari = 0; 
    seciliSepetIndex = -1; 
    sepetGuncelle(); 
    
    iadeModu = false; 
    iadeButonGuncelle(); 

    const musteriSelect = document.getElementById("musteriSec");
    if(musteriSelect) musteriSelect.value = "Nakit";
    
    const searchInput = document.getElementById("searchInput");
    if(searchInput) searchInput.value = "";
    activeSearchQuery = "";
    navStack = [];
    currentPage = 1;
    arayuzGuncelle();
}

function iadeModuToggle() { iadeModu = !iadeModu; iadeButonGuncelle(); }
function iadeButonGuncelle() { const btn = document.getElementById("btnIadeModu"); if(iadeModu) { btn.classList.add("btn-iade-active"); btn.innerHTML = "⚠️ İADE MODU (AKTİF)"; btn.style.background = "var(--danger)"; } else { btn.classList.remove("btn-iade-active"); btn.innerHTML = "↩️ İADE MODU (KAPALI)"; btn.style.background = "var(--secondary)"; } }

function sepeteEkle(u) {
    window.playSdrSound('add'); 
    let eklenecekFiyat = iadeModu ? (Math.abs(u.Fiyat) * -1) : Math.abs(u.Fiyat);
    const varmi = sepet.find(s => s.Barkod === u.Barkod && s.Fiyat === eklenecekFiyat); 
    
    let isIlkUrun = (sepet.length === 0);

    if(varmi) { 
        varmi.Adet++; 
        seciliSepetIndex = sepet.indexOf(varmi); 
    } else { 
        sepet.push({...u, Fiyat: eklenecekFiyat, Adet: 1}); 
        seciliSepetIndex = sepet.length - 1; 
    }

    // --- YAZICI BİLDİRİMİ ---
    if (!marketAyarlari.canliFis || marketAyarlari.canliFis.aktif !== false) {
        if (isIlkUrun) {
            donanimsalYaziciyaGonder({
                tip: 'baslik',
                baslik: (marketAyarlari.canliFis && marketAyarlari.canliFis.baslik) ? marketAyarlari.canliFis.baslik : "SDR MARKET"
            });
        }
        donanimsalYaziciyaGonder({
            tip: 'satir',
            urunAdi: u.Urun,
            adet: 1, 
            fiyat: eklenecekFiyat
        });
    }
    sepetGuncelle();
}

function sepetUrunSec(index) { seciliSepetIndex = index; const rows = document.querySelectorAll('.cart-item'); rows.forEach((r, i) => { if(i === index) r.classList.add('selected'); else r.classList.remove('selected'); }); }


function sepetGuncelle() {
    const div = document.getElementById("sepetListe"); let toplam = 0;
    const html = sepet.map((s, i) => {
        toplam += s.Fiyat * s.Adet;
        const activeClass = (i === seciliSepetIndex) ? "selected" : "";
        const iadeClass = (s.Fiyat < 0) ? "iade-item" : "";
        
        // Ürün terazi ürünü mü (veya ondalıklı bir sayı mı) yoksa düz adet mi kontrol et
        let isTerazi = s.TeraziUrunu || !Number.isInteger(s.Adet);
        let gosterilenAdet = isTerazi ? parseFloat(s.Adet).toFixed(3) : s.Adet;
        let birimYazisi = isTerazi ? "KG" : "AD";
        
        // Taşan GR ve TL metinleri DIV kutularının içine alındı
        return `<div class="cart-item ${activeClass} ${iadeClass}" onclick="sepetUrunSec(${i})">
            <div class="p-name">${s.Fiyat < 0 ? '⚠️ İADE: ' : ''}${s.Urun}</div>
            <div class="p-qty">${gosterilenAdet} ${birimYazisi}</div>
            <div class="p-price">${(s.Fiyat * s.Adet).toFixed(2)} TL</div>
        </div>`;
    }).join('');
    div.innerHTML = html;
    
    const kdvOran = marketAyarlari.kdv || 20; 
    const kdvCarpan = 1 + (kdvOran / 100);
    
    const kdvDahilToplam = toplam;
    const kdvHaricToplam = kdvDahilToplam / kdvCarpan;
    const kdvTutari = kdvDahilToplam - kdvHaricToplam;
    const netOdenecek = kdvDahilToplam - indirimTutari;

    document.getElementById("txtKdvOran").innerText = "%" + kdvOran;
    document.getElementById("txtAra").innerText = kdvHaricToplam.toFixed(2) + " TL";
    document.getElementById("txtKdv").innerText = kdvTutari.toFixed(2) + " TL";
    document.getElementById("txtIndirim").innerText = indirimTutari.toFixed(2) + " TL";
    document.getElementById("txtToplam").innerText = netOdenecek.toFixed(2) + " TL";
    
    try { musteriEkraniGuncelle(); } catch(e) {  }
}

function adetPadAc() { 
    if(seciliSepetIndex === -1 || !sepet[seciliSepetIndex]) return alert("Lütfen sepetten bir ürün seçin."); 
    document.getElementById("adetInput").value = sepet[seciliSepetIndex].Adet;
    activeInputId = 'adetInput';
    isFirstInput = true; 
    modalAc('modalAdetPad');
    setTimeout(() => document.getElementById("adetInput").select(), 100);
}

function adetOnayla() { 
    let inputVal = document.getElementById("adetInput").value;
    inputVal = inputVal.replace(',', '.');
    let yeniAdet = parseFloat(inputVal); 
    if (isNaN(yeniAdet)) return alert("Lütfen geçerli bir sayı giriniz.");

    if(yeniAdet > 0) { 
        const sUrun = sepet[seciliSepetIndex];
        const farkAdet = yeniAdet - sUrun.Adet;
        if(farkAdet !== 0) {
            if (!marketAyarlari.canliFis || marketAyarlari.canliFis.aktif !== false) {
                donanimsalYaziciyaGonder({
                    tip: 'satir',
                    urunAdi: (farkAdet > 0 ? "EKLENDI " : "CIKARILDI ") + sUrun.Urun,
                    adet: Math.abs(farkAdet),
                    fiyat: farkAdet * sUrun.Fiyat
                });
            }
        }
        sepet[seciliSepetIndex].Adet = yeniAdet; 
        sepetGuncelle(); 
        modalKapat('modalAdetPad'); 
    } else if (yeniAdet === 0) { 
        seciliSil(); 
        modalKapat('modalAdetPad'); 
    } 
}

function seciliSil() { 
    if(seciliSepetIndex === -1 || !sepet[seciliSepetIndex]) return alert("Seçili ürün yok.");
    window.playSdrSound('delete'); 
    
    const sUrun = sepet[seciliSepetIndex];
    if (!marketAyarlari.canliFis || marketAyarlari.canliFis.aktif !== false) {
        donanimsalYaziciyaGonder({
            tip: 'satir',
            urunAdi: "IPTAL " + sUrun.Urun,
            adet: sUrun.Adet,
            fiyat: -(sUrun.Fiyat * sUrun.Adet) 
        });
    }

    sepet.splice(seciliSepetIndex, 1); 
    seciliSepetIndex = -1; 
    sepetGuncelle(); 
}

function seciliFiyatDegis() { if(seciliSepetIndex === -1) return alert("Ürün seçin."); yeniFiyatModalAc('sepet'); }

function odemeEkraniAc() { 
    if(sepet.length === 0) return alert("Sepet boş!");
    const receiptDiv = document.getElementById("paymentReceipt"); let subTotal = 0;
    let itemsHtml = sepet.map(s => { subTotal += s.Fiyat * s.Adet; return `<div class="receipt-item"><span>${s.Urun} (x${s.Adet})</span><span>${(s.Fiyat * s.Adet).toFixed(2)}</span></div>`; }).join('');
    const finalTotal = document.getElementById("txtToplam").innerText; 
    receiptDiv.innerHTML = `<div style="text-align:center; font-weight:bold; margin-bottom:10px;">${marketAyarlari.ad}</div>${itemsHtml}<div class="receipt-footer"><div>TOPLAM: ${finalTotal}</div></div>`;
    document.getElementById("verilenPara").value = ""; document.getElementById("paraUstuSonuc").innerText = "Para Üstü 0.00 TL"; 
    
    
    // Müşteri Select Doldur
    const mSelect = document.getElementById("odemeMusteriSec");
    if(mSelect) {
        const sideSelect = document.getElementById("musteriSec");
        const sideOpts = sideSelect.innerHTML;
        mSelect.innerHTML = sideOpts;
        mSelect.value = sideSelect.value;
    }

    activeInputId = 'verilenPara'; isFirstInput = true;
    modalAc('modalOdeme'); 

    // YENİ EKLENEN KISIM: Ekran açılır açılmaz müşteri kontrolü yap
    odemeYontemleriniKontrolEt();

    setTimeout(() => document.getElementById("verilenPara").focus(), 200);
}

function hizliPara(miktar) { 
    let val = parseFloat(miktar);
    if(isNaN(val)) return;
    document.getElementById("verilenPara").value = val; 
    paraUstuHesapla(); 
}
function tamPara() { 
    const tot = parseFloat(document.getElementById("txtToplam").innerText); 
    if(!isNaN(tot)) hizliPara(tot); 
}
function paraUstuHesapla() { const toplam = parseFloat(document.getElementById("txtToplam").innerText); const verilen = parseFloat(document.getElementById("verilenPara").value); if(!isNaN(verilen)) { const fark = verilen - toplam; const el = document.getElementById("paraUstuSonuc"); el.innerText = "Para Üstü " + Math.max(0, fark).toFixed(2) + " TL"; } }

function padYaz(key) {
    if(!activeInputId) return;
    const el = document.getElementById(activeInputId);
    if(!el) return;
    if (isFirstInput) {
        if (key === 'BACK' || key === 'CLR') el.value = ""; else el.value = key; 
        isFirstInput = false; 
    } else {
        if(key === 'BACK') el.value = el.value.slice(0, -1);
        else if(key === 'CLR') el.value = '';
        else el.value += key;
    }
    if(activeInputId === 'verilenPara') paraUstuHesapla();
}

// --- YENİ EKLENEN: YARI MANUEL YAZAR KASA ONAY MOTORU ---
async function ingenicoPosGonder(sepetData, toplamTutar, yontem) {
    // Sadece kredi kartı işlemlerinde kasiyeri yazar kasaya yönlendir.
    // Nakit işlemlerde ekrana sormaya gerek yok, doğrudan satışı kaydet.
    if (yontem !== 'Kredi Kartı') return true; 

    // Ayarlardan Yazar Kasa aktif mi kontrolü (Eğer aktif değilse doğrudan geç)
    if (!marketAyarlari.yazarkasa || !marketAyarlari.yazarkasa.aktif) return true;

    // Kasiyere verilecek yönlendirme ve uyarı metni
    const mesaj = `Lütfen Ingenico yazar kasadan işlemi manuel olarak gerçekleştirin:\n\n` +
                  `ÇEKİLECEK TUTAR : ${parseFloat(toplamTutar).toFixed(2)} TL\n` +
                  `ÖDEME YÖNTEMİ   : Kredi Kartı\n\n` +
                  `Müşteri şifresini girip cihazdan ONAY FİŞİ çıktıktan sonra, satışı web sistemine kaydetmek için aşağıdaki 'TAMAM' butonuna basın. İşlem iptal olursa 'İPTAL' butonuna basın.`;

    // Mevcut akıllı sdrConfirm (Onay Kutusu) altyapınızı kullanarak kasiyere soruyoruz
    const kasiyerOnayi = await sdrConfirm(mesaj, "💳 Yazar Kasa İşlemi Bekleniyor...");

    if (kasiyerOnayi) {
        console.log("✅ Kasiyer onay verdi: Kredi kartı çekimi başarılı, satış kaydediliyor.");
        return true; // İşleme devam et, satışı kaydet
    } else {
        console.warn("❌ Kasiyer iptal etti: POS işlemi gerçekleşmedi.");
        return false; // Satışı durdur, sepeti koru
    }
}

// ============================================================================
// --- YENİ EKLENEN: ZJIANG 58MM TERMAL YAZICI FİŞ MOTORU ---
// ============================================================================
function satisFisiYazdir(satisSepeti, toplamTutar, odemeYontemi) {
    let printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = '0';
    document.body.appendChild(printFrame);

    let fAdi = (typeof marketAyarlari !== 'undefined' && marketAyarlari.firmaAdi) ? marketAyarlari.firmaAdi : "SDR MARKET";
    let fAdres = (typeof marketAyarlari !== 'undefined' && marketAyarlari.firmaAdres) ? marketAyarlari.firmaAdres : "";
    let tarih = new Date().toLocaleString('tr-TR');

    let html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page { margin: 0; }
            body { 
                font-family: 'Courier New', Courier, monospace;
                font-size: 12px; 
                margin: 0; 
                padding: 10px 5px; 
                width: 50mm; 
                color: #000; 
            }
            .center { text-align: center; }
            .bold { font-weight: bold; }
            .line { border-top: 1px dashed #000; margin: 5px 0; }
            table { width: 100%; border-collapse: collapse; font-size: 11px; }
            td { padding: 2px 0; vertical-align: top; }
            .right { text-align: right; }
            .item-name { display: block; margin-bottom: 2px; }
        </style>
    </head>
    <body>
        <div class="center bold" style="font-size:14px;">${fAdi}</div>
        <div class="center">${fAdres}</div>
        <div class="line"></div>
        <div>Tarih: ${tarih}</div>
        <div>Ödeme: <span class="bold">${odemeYontemi}</span></div>
        <div class="line"></div>
        <table>
    `;

    satisSepeti.forEach(urun => {
        let tutar = (urun.Fiyat * urun.Adet).toFixed(2);
        html += `
        <tr>
            <td colspan="2"><span class="item-name">${urun.Urun}</span></td>
        </tr>
        <tr>
            <td>${urun.Adet} x ${urun.Fiyat.toFixed(2)}</td>
            <td class="right bold">${tutar}</td>
        </tr>
        `;
    });

    html += `
        </table>
        <div class="line"></div>
        <div class="bold" style="font-size: 15px; text-align: right;">TOPLAM: ${parseFloat(toplamTutar).toFixed(2)} TL</div>
        <div class="line"></div>
        <div class="center" style="font-size:10px; margin-top:5px;">MALI DEGERI YOKTUR</div>
        <div class="center" style="font-size:10px;">Bizi tercih ettiginiz icin<br>tesekkur ederiz.</div>
        <br><br><br>
    </body>
    </html>
    `;

    let doc = printFrame.contentWindow.document;
    doc.open();
    doc.write(html);
    doc.close();

    printFrame.onload = function() {
        printFrame.contentWindow.focus();
        printFrame.contentWindow.print();
        setTimeout(() => { document.body.removeChild(printFrame); }, 1000);
    };
}

async function satisBitir(yontem) { 
    if(sepet.length === 0) return alert("Sepet boş!");
    
    if (yontem === 'Nakit') window.playSdrSound('nakit');
    else if (yontem === 'Kredi Kartı') window.playSdrSound('kart');
    else window.playSdrSound('success');
    
    let m = document.getElementById("odemeMusteriSec") ? document.getElementById("odemeMusteriSec").value : "Nakit";
    if(document.getElementById('modalOdeme').style.display === 'none') {
        m = document.getElementById("musteriSec").value;
    }
    const t = parseFloat(document.getElementById("txtToplam").innerText); 
    const sepetKopyasi = JSON.parse(JSON.stringify(sepet));
    const suAnkiIndirim = indirimTutari;
    
    // 1. İŞLEM: INGENICO YAZAR KASAYA GÖNDER VE BEKLE
    if (marketAyarlari.yazarkasa && marketAyarlari.yazarkasa.aktif) {
        const posIslemiOnayli = await ingenicoPosGonder(sepetKopyasi, t, yontem);
        if (!posIslemiOnayli) {
            alert("Satış işlemi kasiyer tarafından iptal edildi.");
            return;
        }
    }

    // 2. İŞLEM: ZJIANG YAZICIDAN TOPLAMI YAZDIR VE KOPART
    if (t > 0 && yontem) {
        if (!marketAyarlari.canliFis || marketAyarlari.canliFis.aktif !== false) {
            donanimsalYaziciyaGonder({
                tip: 'bitir',
                toplam: t,
                indirim: suAnkiIndirim,
                yontem: yontem
            });
        }
    }

    const yeniSatis = {
        Tarih: new Date().toLocaleString(), 
        Musteri: m, 
        Tutar: t, 
        Yontem: yontem, 
        Tip: yontem === "Veresiye" ? "Veresiye" : "Satis", 
        Detay: sepetKopyasi 
    };
    sonIslem = yeniSatis; 

    // EKRANI TEMİZLE
    sepet = []; 
    indirimTutari = 0;
    seciliSepetIndex = -1;

    modalKapat('modalOdeme');
    modalAc('modalBelgeSecimi');
    belgeTimerBaslat();
    arayuzGuncelle();
    
    if(document.getElementById('modalUrunYonetimi').style.display !== 'none') {
        urunListesiYenile(urunYonetimSayfa);
    }
    if(musterWindow && !musterWindow.closed) musterWindow.musteriOdemeGoster(yontem, t.toFixed(2));

    setTimeout(async () => {
        try {
            const guncelUrunler = (await dbGet("s_urunler")) || [];
            const guncelSatislar = (await dbGet("s_satislar")) || [];

            sepetKopyasi.forEach(sepetUrunu => {
                const anaUrun = guncelUrunler.find(u => u.Barkod === sepetUrunu.Barkod);
                if(anaUrun) {
                    if(typeof anaUrun.Stok === 'undefined') anaUrun.Stok = 0;
                    anaUrun.Stok -= sepetUrunu.Adet;
                }
            });
            
            urunler = guncelUrunler;
            await dbSet("s_urunler", urunler);

            guncelSatislar.push(yeniSatis); 
            satislar = guncelSatislar;
            await dbSet("s_satislar", satislar); 
            
        } catch (error) {
            console.error("Arka plan kayıt hatası:", error);
        }
    }, 10); 
}

function belgeTimerBaslat() {
    clearTimeout(belgeTimer); // Varsa eski süreyi temizle
    belgeTimer = setTimeout(() => {
        belgeSec('Yok'); // Süre dolunca 'Yazdırma' butonuna basılmış gibi davran
    }, 3000); // SÜRE DÜŞÜRÜLDÜ: 7000'den 3000'e (3 saniye) çekildi
}

function belgeSec(tur) {
    clearTimeout(belgeTimer); // Butona basıldığı an 5 saniyelik geri sayımı DURDUR
    
    if (tur === 'Fis') fisYazdir(sonIslem);
    else if (tur === 'Fatura') faturaYazdir(sonIslem);
    
    if (tur === 'Yok' || (!sonIslem || !sonIslem.isHistory)) {
        yeniSatis(); 
    }
    
    // Reset flag
    if(sonIslem) sonIslem.isHistory = false;
    
    modalKapat('modalBelgeSecimi');
    
    // YENİ KOD: Müşteri ekranı hemen kapanmasın, 9 saniye (9000ms) sonra kapansın
    setTimeout(() => {
        gizleMusteriEkranCariPanel(); 
    }, 9000); // 9 SANİYE KALIYOR MÜŞTERİ EKRANINDA BİLGİLER
}

function raporAc() { modalAc('modalRapor'); tabloCiz('Peşin'); }

// GÜNCELLENMİŞ TABLO FONKSİYONU
function tabloCiz(tip) { 
    const l = satislar.filter(s => tip === 'Peşin' ? (s.Yontem !== 'Tahsilat/Ödeme' && s.Tip !== 'Veresiye' && s.Tip !== 'Tahsilat' && s.Tip !== 'Odeme') : true).reverse(); 
    
    const rows = l.map((s) => {
        const realIndex = satislar.indexOf(s); 
        let urunDetayHtml = "";
        if (s.Detay && Array.isArray(s.Detay)) {
            urunDetayHtml = `<div class="detay-listesi">`;
            s.Detay.forEach(u => { urunDetayHtml += `<div class="detay-satir"><span>${u.Urun}</span><span>${u.Adet} x ${Math.abs(u.Fiyat).toFixed(2)}</span></div>`; });
            urunDetayHtml += `</div>`;
        } else {
            urunDetayHtml = `<div style="font-size:11px; color:#666;">${s.Detay || 'İşlem Detayı Yok'}</div>`;
        }

        return `<tr>
            <td style="vertical-align:top; font-size:12px;">${s.Tarih}</td>
            <td style="vertical-align:top">${s.Musteri} ${urunDetayHtml}</td>
            <td style="vertical-align:top; font-weight:bold;">${s.Tutar.toFixed(2)} TL</td>
            <td style="vertical-align:top"><span class="status-tag" style="background:#e0f2fe; color:#0369a1;">${s.Tip}</span></td>
            <td style="vertical-align:top; display:flex; gap:5px; flex-wrap:wrap;">
                <button onclick="gecmisYazdir(${realIndex})" style="background:var(--info); color:white; border:none; padding:6px 10px; border-radius:5px; cursor:pointer; flex:1;">🖨️ Yaz</button>
                <button onclick="satisDuzenle(${realIndex})" style="background:var(--warning); color:white; border:none; padding:6px 10px; border-radius:5px; cursor:pointer; flex:1;">✏️ Düzenle</button>
                <button onclick="islemSil(${realIndex}, 'gunluk')" style="background:var(--danger); color:white; border:none; padding:6px 10px; border-radius:5px; cursor:pointer; flex:1;">🗑️ Sil</button>
            </td>
        </tr>`;
    }).join(''); 
    
    document.getElementById("mTablo").innerHTML = `<h3>Günlük İşlemler</h3><table class="v-table"><thead><tr><th>Tarih</th><th>Müşteri / Açıklama</th><th>Tutar</th><th>Tür</th><th>İşlemler</th></tr></thead><tbody>${rows}</tbody></table>`; 
}

// --- EKSİK CARİ / BORÇ LİSTELEME FONKSİYONLARI ---
/* --- YENİ BORÇ ÖZETİ FONKSİYONU --- */
function borcOzeti(tip) {
    // Listeyi Getir
    const liste = musteriler.filter(m => m.tip === tip || (tip === 'Müşteri' && !m.tip));
    
    let html = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <h3 style="margin:0;">${tip} Listesi</h3>
        <input type="text" placeholder="İsim Ara..." onkeyup="tabloFiltrele(this)" style="padding:8px; border:1px solid #ccc; border-radius:6px;">
    </div>
    <table class="v-table" id="ozetTablosu">
        <thead style="position:sticky; top:0; z-index:5;">
        <tr>
            <th>Cari Adı</th>
            <th>Cari Tipi</th>
            <th style="text-align:right">Güncel Bakiye</th>
            <th style="text-align:center">İşlem</th>
        </tr>
        </thead>
        <tbody>`;
    
    liste.forEach(m => {
        let bakiye = 0;
        
        // Bakiye Hesaplama (musteriDetayAc ile birebir aynı mantık)
        satislar.forEach(s => {
            if(s.Musteri === m.ad) {
                if(s.Tip === 'Veresiye' || s.Tip === 'SatisFaturasi' || s.Tip === 'BorcDekont') {
                    bakiye += s.Tutar; 
                }
                else if(s.Tip === 'Tahsilat' || s.Tip === 'AlacakDekont' || s.Tip === 'AlisFaturasi' || s.Tip === 'Odeme') {
                    bakiye -= s.Tutar; 
                }
            }
        });
        
        const durumRenk = bakiye >= 0 ? 'color:#ef4444' : 'color:#10b981';
        
        html += `<tr>
            <td style="font-weight:700; font-size:14px;">${m.ad}</td>
            <td><span class="status-tag" style="background:#f1f5f9; color:#64748b">${m.tip || 'Müşteri'}</span></td>
            <td style="text-align:right; font-weight:800; font-size:15px; ${durumRenk}">${bakiye.toFixed(2)} TL</td>
            <td style="text-align:center;">
                <button onclick="musteriDetayAc('${m.ad}')" style="padding:6px 15px; background:var(--primary); color:white; border:none; border-radius:6px; cursor:pointer; font-weight:bold; font-size:12px;">DETAY & İŞLEM</button>
            </td>
        </tr>`;
    });
    
    html += "</tbody></table>";
    document.getElementById("mTablo").innerHTML = html;
}

// Basit arama fonksiyonu (tablonun içinde arama yapabilmek için)
function tabloFiltrele(input) {
    const filter = input.value.toUpperCase();
    const table = document.getElementById("ozetTablosu");
    const tr = table.getElementsByTagName("tr");
    for (let i = 1; i < tr.length; i++) {
        const td = tr[i].getElementsByTagName("td")[0];
        if (td) {
            const txtValue = td.textContent || td.innerText;
            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }
        }       
    }
}

function cariFiltrele(filtre, btn) {
    aktifCariFiltre = filtre;
    if(btn) {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    
    // Akıllı Tarih Motoru İle Listeyi Sıralama
    const islemListesi = satislar.filter(s => s.Musteri === aktifMusteriDetay).sort((a,b) => akilliTarihCevir(b.Tarih) - akilliTarihCevir(b.Tarih));
    
    let bakiye = 0;
    let html = `<table class="v-table">
        <thead>
            <tr>
                <th>Tarih / Saat</th>
                <th>İşlem Türü</th>
                <th>Açıklama / Ürünler</th>
                <th style="text-align:right">Borç</th>
                <th style="text-align:right">Alacak</th>
                <th style="text-align:right">Bakiye</th>
                <th style="width:120px; text-align:center;">Yönet</th>
            </tr>
        </thead><tbody>`;
    
    islemListesi.forEach(s => {
        const realIndex = satislar.indexOf(s);
        let borc = 0, alacak = 0;
        
        if(s.Tip === 'Veresiye' || s.Tip === 'Satis' || s.Tip === 'SatisFaturasi' || s.Tip === 'BorcDekont' || s.Tip === 'Odeme') { 
            borc = s.Tutar; bakiye += s.Tutar; 
        }
        else if(s.Tip === 'Tahsilat' || s.Tip === 'AlacakDekont' || s.Tip === 'AlisFaturasi') { 
            alacak = s.Tutar; bakiye -= s.Tutar; 
        }

        let goster = true;
        if(filtre !== 'Tumu') {
            if(filtre === 'Satis' && !s.Tip.includes('Satis') && s.Tip !== 'Veresiye' && s.Tip !== 'AlisFaturasi') goster = false;
            if(filtre === 'Tahsilat' && s.Tip !== 'Tahsilat') goster = false;
            if(filtre === 'Odeme' && s.Tip !== 'Odeme') goster = false;
        }

        if(goster) {
            let detayStr = "";
            if(Array.isArray(s.Detay)) detayStr = s.Detay.map(u => `${u.Adet}x ${u.Urun}`).join(', ');
            else detayStr = s.Detay || '';
            
            html += `<tr>
                <td style="vertical-align:middle;">
                    <span style="background:#e2e8f0; border:1px solid #cbd5e1; color:#0f172a; padding:4px 8px; border-radius:6px; font-weight:800; font-family:monospace; font-size:12px;">${s.Tarih}</span>
                </td>
                <td><span style="font-weight:bold; font-size:11px; color:#555;">${s.Tip}</span></td>
                <td style="font-size:11px; color:#666;">${detayStr.substring(0,50)}${detayStr.length>50?'...':''}</td>
                <td style="text-align:right; color:var(--danger)">${borc > 0 ? borc.toFixed(2) : ''}</td>
                <td style="text-align:right; color:var(--success)">${alacak > 0 ? alacak.toFixed(2) : ''}</td>
                <td style="text-align:right; font-weight:bold; color:${bakiye>=0?'var(--text-main)':'var(--success)'}">${bakiye.toFixed(2)}</td>
                <td style="text-align:center; vertical-align:middle;">
                    <div style="display:flex; gap:5px; justify-content:center; align-items:center;">
                        <button onclick="gecmisYazdir(${realIndex})" style="background:var(--info); border:none; border-radius:4px; cursor:pointer; padding:4px;">🖨️</button>
                        <button onclick="islemSil(${realIndex}, 'cari')" style="background:var(--danger); border:none; border-radius:4px; cursor:pointer; color:white; padding:4px;">🗑️</button>
                    </div>
                </td>
            </tr>`;
        }
    });
    html += `</tbody></table>`;
    document.getElementById("detayIcerik").innerHTML = html;
}

function finansalMusteriDoldur() {
    const s = document.getElementById("finIslemMusteri");
    s.innerHTML = musteriler.map(m => `<option value="${m.ad}">${m.ad}</option>`).join('');
    if(aktifMusteriDetay) s.value = aktifMusteriDetay;
}

function yeniIslemYap(tur) {
    modalAc('modalYeniIslem');
    document.getElementById("finIslemTur").value = tur;
    if(aktifMusteriDetay) document.getElementById("finIslemMusteri").value = aktifMusteriDetay;
}

// GÜNCELLENMİŞ KAYDETME
/* --- GÜNCELLENMİŞ KAYDETME FONKSİYONU --- */
async function finansalIslemKaydet() {
    const tur = document.getElementById("finIslemTur").value;
    const musteri = document.getElementById("finIslemMusteri").value;
    const tutar = parseFloat(document.getElementById("finIslemTutar").value);
    const aciklama = document.getElementById("finIslemAciklama").value;

    if(!musteri || isNaN(tutar)) return alert("Müşteri ve Tutar zorunludur.");

    let detayText = aciklama;
    if(!detayText && tur === 'AlisFaturasi') detayText = "Mal Alım Faturası";
    if(!detayText) detayText = tur + " İşlemi";

    const islem = {
        Tarih: new Date().toLocaleString(),
        Musteri: musteri,
        Tutar: tutar,
        Tip: tur,
        Yontem: 'Nakit', 
        Detay: detayText
    };

    satislar.push(islem);
    await dbSet("s_satislar", satislar);
    
    modalKapat('modalYeniIslem');
    
    // --- BURASI EKLENDİ: EKRANI ANINDA GÜNCELLE ---
    
    // 1. Eğer detay penceresi açıksa orayı güncelle (Kırmızı/Yeşil bakiye hemen değişsin)
    if(document.getElementById('modalMusteriDetay').style.display !== 'none' && aktifMusteriDetay) {
        musteriDetayAc(aktifMusteriDetay);
    }
    
    // 2. Eğer arka planda Defter (Rapor) listesi açıksa orayı da yenile
    if(document.getElementById('modalRapor').style.display !== 'none') {
        // Eğer bir filtre seçiliyse onu koru, yoksa genel listeyi yenile
        if(aktifCariFiltre && aktifCariFiltre !== 'Tumu' && document.getElementById('modalMusteriDetay').style.display !== 'none') {
             cariFiltrele(aktifCariFiltre);
        } else {
             borcOzeti('Müşteri'); 
        }
    }
    
    alert("✅ İşlem Kaydedildi ve Bakiye Güncellendi.");
}



// --- EKSİK YEDEKLEME FONKSİYONLARI ---
/* --- script.js dosyasındaki fiyatListesiYedekle fonksiyonunu bununla değiştirin --- */

function fiyatListesiYedekle() {
    if (!urunler || urunler.length === 0) {
        alert("⚠️ İndirilecek ürün listeniz boş!");
        return;
    }

    try {
        let asiriBuyukResimSayisi = 0;

        // Veriyi Excel formatına hazırlarken kontrol yapıyoruz
        const exportData = urunler.map(u => {
            // _searchIndex'i çıkar, geri kalanları al
            let { _searchIndex, ...temizUrun } = u;
            
            // Orijinal veriyi bozmamak için kopyası üzerinde işlem yapıyoruz
            // Resim alanı var mı ve karakter sınırı (32000) aşılmış mı kontrol et
            if (temizUrun.Resim && temizUrun.Resim.length > 32000) {
                // Eğer resim kodu çok uzunsa Excel patlamasın diye o hücreye uyarı yazıyoruz
                temizUrun.Resim = "GORSEL_SIGMADI_COK_BUYUK"; 
                asiriBuyukResimSayisi++;
            }
            
            return temizUrun;
        });

        // Excel dosyasını oluştur
        const ws = XLSX.utils.json_to_sheet(exportData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Urunler");
        
        // Tarihli dosya adı
        const bugun = new Date().toLocaleDateString('tr-TR').replace(/\./g, '-');
        const dosyaAdi = `UrunListesi_Yedek_${bugun}.xlsx`;

        // İndir
        XLSX.writeFile(wb, dosyaAdi);

        // Eğer sığmayan resim varsa kullanıcıyı bilgilendir
        if (asiriBuyukResimSayisi > 0) {
            alert("⚠️ Yedekleme Başarılı ANCAK:\n" + asiriBuyukResimSayisi + " adet ürünün görseli Excel sınırlarını aştığı için dosyaya eklenemedi. (Diğer tüm bilgiler ve fiyatlar başarıyla kaydedildi.)");
        }
        
    } catch (e) {
        console.error("Excel Hatası:", e);
        alert("Excel oluşturulurken bir hata meydana geldi:\n" + e.message);
    }
}

function veresiyeYedekle() {
    // Sadece satışları dışa aktar
    const ws = XLSX.utils.json_to_sheet(satislar);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Islemler");
    XLSX.writeFile(wb, "VeresiyeDefteri_Yedek.xlsx");
}

function veresiyeYukleXLSX(e) {
    let reader = new FileReader();
    reader.onload = async function(e) {
        try {
            let data = new Uint8Array(e.target.result);
            let workbook = XLSX.read(data, {type: 'array'});
            let sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
            if(sheetData.length > 0) {
                if(confirm("DİKKAT: Bu işlem mevcut işlem geçmişinin üzerine ekleme yapacaktır. Devam edilsin mi?")) {
                    satislar = satislar.concat(sheetData);
                    await dbSet("s_satislar", satislar);
                    alert("Veresiye/İşlem kayıtları yüklendi.");
                }
            }
        } catch(err) {
            alert("Dosya okuma hatası: " + err.message);
        }
    };
    reader.readAsArrayBuffer(e.target.files[0]);
}

function gecmisYazdir(index) {
    const sale = satislar[index];
    if(!sale) return;
    sonIslem = sale;
    sonIslem.isHistory = true; 
    modalAc('modalBelgeSecimi');
    belgeTimerBaslat(); // <-- BU SATIRI EKLE
}

async function satisDuzenle(index) {
    if(confirm("Bu satışı düzenlemek için mevcut sepet silinecek ve bu satışın ürünleri sepete yüklenecektir. Onaylıyor musunuz?")) {
        const eskiSatis = satislar[index];
        if(eskiSatis && eskiSatis.Detay && Array.isArray(eskiSatis.Detay)) {
             sepet = JSON.parse(JSON.stringify(eskiSatis.Detay));
             sepetGuncelle();
             // Eski satışı sil
             satislar.splice(index, 1);
             await dbSet("s_satislar", satislar);
             modalKapat('modalRapor');
             alert("Satış düzenleme moduna alındı. Değişiklik yapıp tekrar satış yapabilirsiniz.");
        } else {
            alert("Bu işlem sadece ürünlü satışlar için geçerlidir.");
        }
    }
}

function indirimModalAc() { 
    activeInputId = 'indirimInput'; isFirstInput = true;
    modalAc('modalIndirim'); 
    setTimeout(() => document.getElementById("indirimInput").focus(), 100);
}
function yuzdeIndirim(yuzde) { 
window.playSdrSound('success'); // İNDİRİM ONAY SESİ 
const araToplam = parseFloat(document.getElementById("txtAra").innerText); const tutar = araToplam * (yuzde / 100); indirimTutari = tutar; sepetGuncelle(); modalKapat('modalIndirim'); }
function indirimSifirla() { 
window.playSdrSound('error'); // İNDİRİM SİLME SESİ
indirimTutari = 0; sepetGuncelle(); modalKapat('modalIndirim'); }
function indirimUygula() {
    window.playSdrSound('success'); // İNDİRİM ONAY SESİ 
    indirimTutari = parseFloat(document.getElementById("indirimInput").value) || 0; 
    sepetGuncelle(); 
    modalKapat('modalIndirim'); 
}


// İndirim modülü için dokunmatik sanal klavye (Numpad) işlevi
function indirimPad(key) {
    const inp = document.getElementById('indirimInput');
    
    if (key === 'BS') {
        inp.value = inp.value.slice(0, -1);
    } else if (key === 'ESC') {
        modalKapat('modalIndirim');
    } else {
        if (isFirstInput) {
            inp.value = key === '.' ? '0.' : key;
            isFirstInput = false;
        } else {
            inp.value += key;
        }
    }
    inp.focus(); // İmlecin hep içeride kalmasını sağlar
}
/* =========================================
   GELİŞMİŞ FİŞ YAZDIRMA STÜDYOSU (V2026 PRO)
   ========================================= */
   function finalYazdir() {
    fisAyarlariniKalıcıKaydet();

    const icerik = document.getElementById('fisKagidi').innerHTML;
    const ayarlar = JSON.parse(localStorage.getItem('gelismisFisAyarlariV4'));
    
    const widthMM = ayarlar.genislik;
    const paddingPX = ayarlar.padding;
    const marginPX = ayarlar.solBosluk;
    const fontSizePX = ayarlar.font;
    const satirArasi = ayarlar.satir / 10;
    const fontAilesi = ayarlar.fontAilesi || "'Courier Prime', monospace";

    // Yazdırılacak HTML'i birleştir
    const tamHTML = `
    <html>
    <head>
        <style>
            @page { size: ${widthMM}mm auto; margin: 0mm; }
            body { margin: 0; padding: 0; width: ${widthMM}mm; font-family: ${fontAilesi}; background: white; color: black; }
            .print-area { width: 100%; box-sizing: border-box; padding: ${paddingPX}px; margin-left: ${marginPX}px; font-size: ${fontSizePX}px; line-height: ${satirArasi}; }
            img { max-width: 100%; }
        </style>
    </head>
    <body>
        <div class="print-area">
            ${icerik}
        </div>
    </body>
    </html>
    `;

    // Akıllı motoru çağır (Sessiz yazıcı seçiliyse direkt kağıt verir)
    sdrAkilliYazdir(tamHTML, "fis");
    modalKapat('modalFisOnizleme');
}

   // --- LOGO YÜKLEME VE SİLME FONKSİYONLARI ---
   
   function fisLogoDosyaSec(event) {
       const file = event.target.files[0];
       if(!file) return;
       const reader = new FileReader();
       reader.onload = function(e) {
           document.getElementById('fisLogoBase64').value = e.target.result;
           document.getElementById('fisGosterLogo').checked = true; // Otomatik aktif et
           anlikFisGuncelle();
       };
       reader.readAsDataURL(file);
       event.target.value = ''; // Input'u temizle
   }
   
   function fisLogoyuSil() {
       document.getElementById('fisLogoBase64').value = "";
       document.getElementById('fisGosterLogo').checked = false;
       anlikFisGuncelle();
   }
   
   // --- ANA YÖNETİCİ: STÜDYOYU AÇAN FONKSİYON ---
   function gelismisYazdir(veri, tip = 'satis') {
       aktifYazdirmaTipi = tip;
       aktifYazdirmaVerisi = veri;
   
       modalAc('modalFisOnizleme');
   
       // Kayıtlı ayarları yükle (Tarih, göstergizle, padding vs)
       if(localStorage.getItem('gelismisFisAyarlariV4')) {
           const ayar = JSON.parse(localStorage.getItem('gelismisFisAyarlariV4'));
           
           // Eğer cari (A4) ise varsayılan genişlik 210mm yap, yoksa kaydedileni al
           document.getElementById('fisGenislik').value = tip === 'cari' ? (ayar.genislik >= 200 ? ayar.genislik : 210) : ayar.genislik;
           
           document.getElementById('fisPadding').value = ayar.padding || 10;
           document.getElementById('fisMarginLeft').value = ayar.solBosluk || 0;
           document.getElementById('fisFont').value = ayar.font || 12;
           document.getElementById('fisSatir').value = ayar.satir || 12;
           document.getElementById('fisLogoBoyut').value = ayar.logoBoyut || 100;
           
           document.getElementById('fisUstBilgi').value = ayar.ustBilgi !== undefined ? ayar.ustBilgi : marketAyarlari.ad;
           document.getElementById('fisAdresBilgi').value = ayar.adresBilgi !== undefined ? ayar.adresBilgi : marketAyarlari.bilgi;
           document.getElementById('fisAltBilgi').value = ayar.altBilgi !== undefined ? ayar.altBilgi : marketAyarlari.alt;
           
           document.getElementById('fisFontAilesi').value = ayar.fontAilesi || "'Courier Prime', monospace";
           document.getElementById('fisLogoBase64').value = ayar.logoBase64 || marketAyarlari.firmaLogo || "";
   
           document.getElementById('fisGosterLogo').checked = ayar.logo !== false;
           document.getElementById('fisGosterAdres').checked = ayar.adres !== false;
           document.getElementById('fisGosterTarih').checked = ayar.tarih !== false;
           document.getElementById('fisGosterBarkod').checked = ayar.barkod !== false;
           document.getElementById('fisGosterQR').checked = ayar.qr !== false;
       } else {
           // Varsayılan ilk açılış
           document.getElementById('fisGenislik').value = tip === 'cari' ? 210 : 58;
           document.getElementById('fisUstBilgi').value = marketAyarlari.ad || "MARKET ADI";
           document.getElementById('fisAdresBilgi').value = marketAyarlari.bilgi || "";
           document.getElementById('fisAltBilgi').value = marketAyarlari.alt || "TEŞEKKÜR EDERİZ";
           document.getElementById('fisLogoBase64').value = marketAyarlari.firmaLogo || "";
       }
   
       anlikFisGuncelle();
   }
   
   // 1. SATIŞ FİŞİ İÇİN OVERRIDE
   function fisYazdir(veri = null) {
       let zVeri = veri ? veri : { 
           Detay: sepet, 
           Tutar: parseFloat(document.getElementById("txtToplam").innerText),
           Tarih: new Date().toLocaleString(),
           Musteri: document.getElementById("musteriSec") ? document.getElementById("musteriSec").value : "Nakit"
       };
   
       if(!zVeri.Detay || zVeri.Detay.length === 0) {
           return alert("Yazdırılacak ürün yok!");
       }
       gelismisYazdir(zVeri, 'satis');
   }
   
   // 2. MUHASEBE / CARİ EKSTRESİ İÇİN OVERRIDE
   function cariDokumYazdir() {
       const islemListesi = satislar.filter(s => s.Musteri === aktifMusteriDetay);
       if(islemListesi.length === 0) return alert("Yazdırılacak işlem geçmişi bulunamadı.");
       gelismisYazdir({ musteri: aktifMusteriDetay, islemler: islemListesi }, 'cari');
   }
   
   // 3. GÜN SONU RAPORU İÇİN OVERRIDE
   function fisYazdirGunSonu() {
       const icerik = document.getElementById("gsIcerik").innerText;
       gelismisYazdir({ metin: icerik }, 'gunsonu');
   }
   
   
   // --- ANLIK ÖNİZLEME (HER TİP İÇİN DİNAMİK) ---
   function anlikFisGuncelle() {
    if(!aktifYazdirmaVerisi) return;

    const genislik = document.getElementById('fisGenislik').value;
    const padding = document.getElementById('fisPadding').value;
    const solBosluk = document.getElementById('fisMarginLeft').value; 
    const fontSize = document.getElementById('fisFont').value;
    const satirAraligi = document.getElementById('fisSatir').value / 10;
    const logoBoyut = document.getElementById('fisLogoBoyut').value;
    const fontAilesi = document.getElementById('fisFontAilesi').value;

    const ustBilgi = document.getElementById('fisUstBilgi').value;
    const adresBilgi = document.getElementById('fisAdresBilgi').value;
    const altBilgi = document.getElementById('fisAltBilgi').value;
    const logoBase64 = document.getElementById('fisLogoBase64').value;

    const showLogo = document.getElementById('fisGosterLogo').checked;
    const showAdres = document.getElementById('fisGosterAdres').checked;
    const showTarih = document.getElementById('fisGosterTarih').checked;
    const showQR = document.getElementById('fisGosterQR').checked;
    const showBarkod = document.getElementById('fisGosterBarkod').checked;

    if(document.getElementById('lblFisGenislik')) document.getElementById('lblFisGenislik').innerText = genislik + "mm";
    if(document.getElementById('lblFisPadding')) document.getElementById('lblFisPadding').innerText = padding + "px";
    if(document.getElementById('lblFisMarginLeft')) document.getElementById('lblFisMarginLeft').innerText = solBosluk + "px";
    if(document.getElementById('lblFisFont')) document.getElementById('lblFisFont').innerText = fontSize + "px";
    if(document.getElementById('lblFisSatir')) document.getElementById('lblFisSatir').innerText = satirAraligi;
    if(document.getElementById('lblFisLogoBoyut')) document.getElementById('lblFisLogoBoyut').innerText = logoBoyut + "px";

    const kagit = document.getElementById('fisKagidi');
    kagit.style.width = genislik + "mm";
    kagit.style.padding = padding + "px";
    kagit.style.marginLeft = solBosluk + "px"; 
    kagit.style.fontSize = fontSize + "px";
    kagit.style.lineHeight = satirAraligi;
    kagit.style.fontFamily = fontAilesi;

    const fisNo = "DOC-" + Math.floor(Math.random()*999999);
    let html = "";

    // -- ÜST BİLGİ VE LOGO ORTAK --
    if(showLogo && logoBase64) {
        html += `<div style="text-align:center; margin-bottom:10px;"><img src="${logoBase64}" style="width:${logoBoyut}px; max-width:100%; object-fit:contain;"></div>`;
    }

    if(showAdres) {
        html += `<div style="text-align:center; margin-bottom:10px;">
            <div style="font-weight:900; font-size:${parseInt(fontSize)+4}px; line-height:1.2;">${ustBilgi}</div>
            <div style="font-size:${parseInt(fontSize)-2}px; margin-top:5px; white-space:pre-wrap;">${adresBilgi}</div>
        </div>`;
    }

    // -- İÇERİK: TİP'E GÖRE DEĞİŞİR --
    if (aktifYazdirmaTipi === 'satis') {
        const veri = aktifYazdirmaVerisi;
        if(showTarih) {
            html += `<div style="text-align:center; font-size:${parseInt(fontSize)-2}px; margin-bottom:5px; color:#333;">Müşteri: ${veri.Musteri} | Tarih: ${veri.Tarih}</div>`;
        }
        html += `<div style="border-top:2px solid #000; margin:5px 0;"></div><div style="text-align:left;">`;
        
        veri.Detay.forEach(u => {
            let fiyatHtml = `<span>${u.Adet} x ${Math.abs(u.Fiyat).toFixed(2)}</span><span style="font-weight:bold;">${(u.Fiyat * u.Adet).toFixed(2)}</span>`;
            html += `
                <div style="border-bottom:1px dashed #000; margin-bottom:4px; padding-bottom:4px;">
                    <div style="text-transform:uppercase; font-weight:bold;">${u.Urun}</div>
                    <div style="display:flex; justify-content:space-between; font-size:${parseInt(fontSize)-1}px;">${fiyatHtml}</div>
                </div>`;
        });

        html += `</div><div style="border-top:2px solid #000; margin:5px 0;"></div>
        <div style="display:flex; justify-content:space-between; font-weight:900; font-size:${parseInt(fontSize)+4}px; margin-top:5px;">
            <span>TOPLAM</span>
            <span>${parseFloat(veri.Tutar).toFixed(2)} TL</span>
        </div>`;

    } else if (aktifYazdirmaTipi === 'cari') {
        const veri = aktifYazdirmaVerisi;
        html += `<div style="text-align:center; font-weight:bold; font-size:${parseInt(fontSize)+2}px; margin:10px 0; padding:5px; border:1px solid #000; background:#f9f9f9;">${veri.musteri} - CARİ EKSTRESİ</div>`;
        if(showTarih) {
            html += `<div style="text-align:right; font-size:${parseInt(fontSize)-2}px; margin-bottom:10px;">Döküm Tarihi: ${new Date().toLocaleDateString()}</div>`;
        }
        
        html += `<table style="width:100%; border-collapse:collapse; font-size:${fontSize}px; text-align:left; border:1px solid #ccc;">
            <tr style="border-bottom:2px solid #000; font-weight:bold; background:#eee;">
                <th style="padding:6px; border-right:1px solid #ccc;">Tarih</th>
                <th style="padding:6px; border-right:1px solid #ccc;">İşlem & Açıklama</th>
                <th style="padding:6px; text-align:right; border-right:1px solid #ccc;">Borç</th>
                <th style="padding:6px; text-align:right; border-right:1px solid #ccc;">Alacak</th>
                <th style="padding:6px; text-align:right;">Bakiye</th>
            </tr>`;
            
        let bakiye = 0;
        veri.islemler.forEach(s => {
            let borc = 0, alacak = 0;
            if(s.Tip === 'Veresiye' || s.Tip === 'Satis' || s.Tip === 'SatisFaturasi' || s.Tip === 'BorcDekont' || s.Tip === 'Odeme') { 
                borc = s.Tutar; bakiye += s.Tutar; 
            } else if(s.Tip === 'Tahsilat' || s.Tip === 'AlacakDekont' || s.Tip === 'AlisFaturasi') { 
                alacak = s.Tutar; bakiye -= s.Tutar; 
            }
            
            let detayKisa = s.Tip;
            if(s.Detay && typeof s.Detay === 'string') detayKisa += " (" + s.Detay.substring(0,35) + ")";
            else if(Array.isArray(s.Detay)) detayKisa += " (Satış - " + s.Detay.length + " Kalem)";

            html += `<tr style="border-bottom:1px solid #ccc;">
                <td style="padding:6px; border-right:1px solid #ccc;">${s.Tarih.split(' ')[0]}</td>
                <td style="padding:6px; border-right:1px solid #ccc;">${detayKisa}</td>
                <td style="padding:6px; text-align:right; color:#d32f2f; border-right:1px solid #ccc;">${borc>0 ? borc.toFixed(2) : ''}</td>
                <td style="padding:6px; text-align:right; color:#2e7d32; border-right:1px solid #ccc;">${alacak>0 ? alacak.toFixed(2) : ''}</td>
                <td style="padding:6px; text-align:right; font-weight:bold;">${bakiye.toFixed(2)}</td>
            </tr>`;
        });
        html += `</table>`;
        html += `<div style="text-align:right; margin-top:15px; font-weight:900; font-size:${parseInt(fontSize)+4}px; padding-top:10px; border-top:2px solid #000;">GÜNCEL BAKİYE: ${bakiye.toFixed(2)} TL</div>`;

    } else if (aktifYazdirmaTipi === 'gunsonu') {
        const veri = aktifYazdirmaVerisi;
        html += `<div style="text-align:center; font-weight:bold; font-size:${parseInt(fontSize)+4}px; margin:10px 0; border-bottom:2px solid #000; padding-bottom:5px;">GÜN SONU RAPORU</div>`;
        html += `<div style="white-space:pre-wrap; font-size:${fontSize}px;">${veri.metin}</div>`;
        
    } else if (aktifYazdirmaTipi === 'makbuz') {
        // --- YENİ EKLENEN TEKİL İŞLEM / MAKBUZ ŞABLONU ---
        const veri = aktifYazdirmaVerisi;
        let makbuzTipi = "BİLGİ FİŞİ";
        
        // İşlem tipine göre başlık belirleme
        if(veri.Tip === 'Tahsilat') makbuzTipi = "TAHSİLAT MAKBUZU";
        else if(veri.Tip === 'Odeme') makbuzTipi = "ÖDEME MAKBUZU";
        else if(veri.Tip === 'BorcDekont') makbuzTipi = "BORÇ DEKONTU";
        else if(veri.Tip === 'Iade') makbuzTipi = "İADE";
        else if(veri.Tip === 'AlacakDekont') makbuzTipi = "ALACAK DEKONTU";
        else if(veri.Tip === 'Cek' || veri.Tip === 'Senet') makbuzTipi = veri.Tip.toUpperCase() + " BİLGİSİ";

        html += `<div style="text-align:center; font-weight:bold; font-size:${parseInt(fontSize)+2}px; margin:10px 0; border-bottom:2px dashed #000; padding-bottom:5px;">${makbuzTipi}</div>`;

        if(showTarih) {
            html += `<div style="text-align:left; font-size:${parseInt(fontSize)-1}px; margin-bottom:5px;"><b>Tarih:</b> ${veri.Tarih}</div>`;
        }

        html += `<div style="text-align:left; font-size:${parseInt(fontSize)-1}px; margin-bottom:5px;"><b>Cari / Müşteri:</b> ${veri.Musteri}</div>`;

        let aciklamaText = Array.isArray(veri.Detay) ? "Ürün Satışı" : veri.Detay;
        html += `<div style="text-align:left; font-size:${parseInt(fontSize)-1}px; margin-bottom:10px;"><b>Açıklama:</b> ${aciklamaText}</div>`;

        html += `<div style="border-top:2px solid #000; margin:5px 0;"></div>
        <div style="display:flex; justify-content:space-between; font-weight:900; font-size:${parseInt(fontSize)+4}px; margin-top:5px;">
            <span>TUTAR</span>
            <span>${parseFloat(veri.Tutar).toFixed(2)} TL</span>
        </div>`;
    }

    // -- ALT BİLGİ VE BARKOD ORTAK --
    if(showAdres && altBilgi) {
        html += `<div style="text-align:center; margin-top:15px; font-size:${parseInt(fontSize)-1}px; font-weight:bold;">${altBilgi}</div>`;
    }

    if(showQR) {
        html += `<div style="text-align:center; margin-top:10px;">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${fisNo}" style="width:50%; max-width:120px;">
        </div>`;
    }

    if(showBarkod) {
        html += `<div style="text-align:center; font-size:${parseInt(fontSize)-2}px; margin-top:5px; font-weight:bold; letter-spacing:1px;">${fisNo}</div>`;
    }

    kagit.innerHTML = html;
}
   
   // --- KAYDETME VE YAZDIRMA ÇIKTISI ---
   function fisAyarlariniKalıcıKaydet() {
       const ayarlar = {
           genislik: document.getElementById('fisGenislik').value,
           padding: document.getElementById('fisPadding').value,
           solBosluk: document.getElementById('fisMarginLeft').value,
           font: document.getElementById('fisFont').value,
           satir: document.getElementById('fisSatir').value,
           logoBoyut: document.getElementById('fisLogoBoyut').value,
           fontAilesi: document.getElementById('fisFontAilesi').value,
           ustBilgi: document.getElementById('fisUstBilgi').value,
           adresBilgi: document.getElementById('fisAdresBilgi').value,
           altBilgi: document.getElementById('fisAltBilgi').value,
           logoBase64: document.getElementById('fisLogoBase64').value,
           logo: document.getElementById('fisGosterLogo').checked,
           adres: document.getElementById('fisGosterAdres').checked,
           tarih: document.getElementById('fisGosterTarih').checked,
           qr: document.getElementById('fisGosterQR').checked,
           barkod: document.getElementById('fisGosterBarkod').checked
       };
       localStorage.setItem('gelismisFisAyarlariV4', JSON.stringify(ayarlar));
       //alert("✅ Ayarlar kalıcı olarak kaydedildi!");
   }
   
   

   function faturaYazdir(veri = null) {
    const items = veri ? veri.Detay : sepet;
    if(!items || items.length === 0) return alert("Sepet boş, fatura oluşturulamaz."); 
    
    const musteriAdi = (veri ? veri.Musteri : document.getElementById("musteriSec").value) === "Nakit" ? "NAKİT SATIŞLAR" : (veri ? veri.Musteri : document.getElementById("musteriSec").value);
    const tarih = veri ? veri.Tarih.split(' ')[0] : new Date().toLocaleDateString();
    const vadeTarihi = tarih; 
    const faturaNo = "26-200-" + Math.floor(Math.random() * 90000 + 10000);
    const araToplam = veri ? veri.Tutar.toFixed(2) : document.getElementById("txtAra").innerText;
    const genelToplam = veri ? veri.Tutar.toFixed(2) : document.getElementById("txtToplam").innerText;
    const firmaAdi = marketAyarlari.firmaAdi || marketAyarlari.ad || "FİRMA ADI GİRİLMEMİŞ";
    const firmaAdres = marketAyarlari.firmaAdres || marketAyarlari.bilgi || "Adres Bilgisi Yok";
    const firmaVergi = marketAyarlari.firmaVergi || "";
    const firmaTel = marketAyarlari.firmaTel || "";
    const firmaEmail = marketAyarlari.firmaEmail || "";
    const logoHTML = marketAyarlari.firmaLogo ? `<img src="${marketAyarlari.firmaLogo}" style="max-height:80px; max-width:250px;">` : `<h1 style="margin:0; font-size:24px; color:#333; text-transform:uppercase;">${firmaAdi}</h1>`;
    
    let rows = ""; 
    items.forEach((s, index) => { 
        const birimFiyat = Math.abs(s.Fiyat).toFixed(2); 
        const satirToplam = (s.Adet * Math.abs(s.Fiyat)).toFixed(2); 
        rows += `<tr><td>${index + 1}</td><td style="text-align:left;">${s.Urun}</td><td>${s.Adet}</td><td>${birimFiyat}</td><td>%${marketAyarlari.kdv || 20}</td><td>0,00%</td><td style="text-align:right;">${satirToplam}</td></tr>`; 
    });
    
    const htmlContent = `<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><title>Fatura Yazdır</title><style>@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');body{font-family:'Roboto',sans-serif;padding:40px;color:#333;font-size:13px;max-width:800px;margin:0 auto;}.header{display:flex;justify-content:space-between;margin-bottom:40px;}.company-info h2{font-size:16px;font-weight:bold;margin:0 0 5px 0;text-transform:uppercase;}.company-info p{margin:2px 0;font-size:13px;line-height:1.4;color:#555;}.logo-area{text-align:right;}.info-bar{display:flex;justify-content:space-between;background:#f9fafb;padding:20px;border-radius:8px;margin-bottom:20px;border:1px solid #e5e7eb;}.client-info h3{margin:0 0 5px 0;font-size:12px;color:#666;}.client-info div{font-size:15px;font-weight:bold;text-transform:uppercase;}.invoice-meta table{width:auto;border-collapse:collapse;}.invoice-meta td{padding:3px 10px;font-size:13px;}.invoice-meta td:first-child{color:#666;font-weight:500;text-align:right;}.invoice-meta td:last-child{font-weight:bold;color:#000;text-align:right;}.main-table{width:100%;border-collapse:collapse;margin-bottom:20px;}.main-table th{background:#f3f4f6;padding:12px 10px;text-align:center;font-weight:700;border-bottom:2px solid #e5e7eb;font-size:12px;color:#374151;}.main-table td{padding:12px 10px;border-bottom:1px solid #e5e7eb;text-align:center;font-size:13px;}.main-table tr:last-child td{border-bottom:none;}.footer{display:flex;justify-content:flex-end;margin-top:20px;}.totals-box{width:300px;}.totals-row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee;}.totals-row:last-child{border-bottom:none;border-top:2px solid #333;margin-top:5px;padding-top:10px;}.totals-label{font-weight:600;color:#555;}.totals-value{font-weight:700;font-size:14px;}.grand-total{font-size:18px;color:#000;}@media print{body{-webkit-print-color-adjust:exact;padding:0;}.info-bar,.main-table th{background-color:#f9fafb !important;}}</style></head><body><div class="header"><div class="company-info"><div style="font-size:18px;font-weight:bold;margin-bottom:10px;">PROFORMA</div><h2>${firmaAdi}</h2><p>${firmaAdres.replace(/\n/g,'<br>')}</p><p><strong>Vergi No:</strong>${firmaVergi}</p><p><strong>Telefon:</strong>${firmaTel}</p><p><strong>Email:</strong>${firmaEmail}</p></div><div class="logo-area">${logoHTML}</div></div><div class="info-bar"><div class="client-info"><h3>Faturalanan</h3><div>${musteriAdi}</div></div><div class="invoice-meta"><table><tr><td>Fatura No.:</td><td>${faturaNo}</td></tr><tr><td>Tarih:</td><td>${tarih}</td></tr><tr><td>Vade Tarihi:</td><td>${vadeTarihi}</td></tr><tr><td>Ödeme Durumu:</td><td>-------</td></tr></table></div></div><table class="main-table"><thead><tr><th style="width:5%;">#</th><th style="text-align:left;">Öğe</th><th style="width:10%;">Adet</th><th style="width:15%;">Birim Fiyat</th><th style="width:10%;">Vergi</th><th style="width:10%;">İndirim</th><th style="width:15%;text-align:right;">Toplam</th></tr></thead><tbody>${rows}</tbody></table><div class="footer"><div class="totals-box"><div class="totals-row"><span class="totals-label">Aratoplam</span><span class="totals-value">${araToplam}</span></div><div class="totals-row"><span class="totals-label">KDV %${marketAyarlari.kdv || 20}</span><span class="totals-value">DAHİL</span></div><div class="totals-row"><span class="totals-label grand-total">Toplam</span><span class="totals-value grand-total">${genelToplam}</span></div></div></div></body></html>`;
    
    // Akıllı motoru çağır (Sessiz yazıcı seçiliyse A4 yazıcıdan direkt kağıt verir)
    sdrAkilliYazdir(htmlContent, "fatura");
}

function sistemiKapat() { if(confirm("Sistemi kapatmak istiyor musunuz?")) { document.getElementById("shutdownOverlay").style.display = "flex"; setTimeout(() => { window.close(); document.body.innerHTML = "<h1>SİSTEM KAPANDI</h1><p>Sayfayı kapatabilirsiniz.</p>"; }, 300); } }

function gunSonuAc() {
    const bugün = new Date().toLocaleDateString(); const bugunkuSatislar = satislar.filter(s => s.Tarih.includes(bugün));
    let nakit = 0, kart = 0, veresiye = 0, tahsilat = 0, odeme = 0, iade = 0;
    let urunSatisAdetleri = {}; 
    bugunkuSatislar.forEach(s => { 
        if(s.Tip === 'Satis' || s.Tip === 'Veresiye') {
                if(s.Tutar < 0) { iade += Math.abs(s.Tutar); } else { if(s.Yontem === 'Nakit') nakit += s.Tutar; else if(s.Yontem === 'Kredi Kartı') kart += s.Tutar; else if(s.Tip === 'Veresiye') veresiye += s.Tutar; }
                if(s.Detay && Array.isArray(s.Detay)) { s.Detay.forEach(u => { if(!urunSatisAdetleri[u.Urun]) urunSatisAdetleri[u.Urun] = 0; urunSatisAdetleri[u.Urun] += u.Adet; }); }
        }
        else if(s.Tip === 'Tahsilat') tahsilat += s.Tutar;
        else if(s.Tip === 'Odeme') odeme += s.Tutar;
    });
    const kasaNet = (nakit + tahsilat) - (odeme + iade); 
    document.getElementById("gsIcerik").innerHTML = `<b>Tarih:</b> ${bugün}<br><hr><b>💵 Nakit Satış:</b> ${nakit.toFixed(2)} TL<br><b>💳 Kart Satış:</b> ${kart.toFixed(2)} TL<br><b>📒 Veresiye Satış:</b> ${veresiye.toFixed(2)} TL<br><b>💰 Tahsilat (Giriş):</b> ${tahsilat.toFixed(2)} TL<br><b>💸 Ödeme (Çıkış):</b> ${odeme.toFixed(2)} TL<br><b style="color:var(--danger)">↩️ İade Toplamı:</b> ${iade.toFixed(2)} TL<br><hr><b style="font-size:20px;">KASA NET NAKİT: ${kasaNet.toFixed(2)} TL</b>`;
    yerelYedekOlustur();
    setTimeout(() => { drawDailyChart(urunSatisAdetleri); }, 300);
    modalAc('modalGunSonu');
}

function drawDailyChart(dataObj) {
    const canvas = document.getElementById("gunSonuChart"); if(!canvas) return; const ctx = canvas.getContext("2d"); ctx.clearRect(0, 0, canvas.width, canvas.height);
    let sorted = Object.entries(dataObj).sort((a,b) => b[1] - a[1]).slice(0, 5);
    if(sorted.length === 0) { ctx.fillStyle = "#94a3b8"; ctx.font = "16px Arial"; ctx.textAlign = "center"; ctx.fillText("Henüz satış verisi yok.", canvas.width/2, canvas.height/2); return; }
    const maxVal = sorted[0][1]; const barHeight = 25; const startY = 30; ctx.font = "bold 14px Arial"; ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--text-main').trim(); ctx.textAlign = "left"; ctx.fillText("🏆 GÜNÜN EN ÇOK SATANLARI (Top 5)", 10, 20);
    sorted.forEach((item, index) => {
        const name = item[0]; const qty = item[1]; const barWidth = (qty / maxVal) * (canvas.width - 120); const y = startY + (index * (barHeight + 10));
        ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--text-sub').trim(); ctx.font = "12px Arial"; ctx.fillText(name.substring(0, 15) + (name.length>15?"...":""), 10, y + 17);
        ctx.fillStyle = "#6366f1"; ctx.fillRect(110, y, barWidth, barHeight); ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px Arial";
        if(barWidth > 20) ctx.fillText(qty, 115, y + 17); else { ctx.fillStyle = "#6366f1"; ctx.fillText(qty, 115 + barWidth + 5, y + 17); }
    });
}

async function callGeminiAPI(prompt) {
    if(!globalApiKey) {
        return "⚠️ API Anahtarı eksik! Lütfen Ayarlar > Yapay Zeka menüsünden Google Gemini API anahtarınızı girin.";
    }
    
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${globalApiKey}`;
    try { 
        const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) }); 
        const data = await response.json(); 
        if(data.error) {
                return "API Hatası: " + data.error.message;
        }
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "Analiz oluşturulamadı."; 
    } catch (e) { 
        return "Bağlantı hatası: " + e.message; 
    }
}

async function gunSonuAnaliziYap() {
    const icerik = document.getElementById("gsIcerik").innerText; const sonucDiv = document.getElementById("yzAnalizSonuc"); sonucDiv.innerHTML = "✨ Yapay Zeka analiz ediyor, lütfen bekleyin...";
    const prompt = `Aşağıdaki market gün sonu verilerini analiz et. Dükkan sahibi için kısa, motive edici, profesyonel bir özet yaz. Ciro durumunu yorumla ve bir sonraki gün için kısa bir tavsiye ver. Veriler: ${icerik}`;
    const analiz = await callGeminiAPI(prompt); sonucDiv.innerHTML = `<b>✨ YZ Analizi:</b><br>${analiz.replace(/\n/g, '<br>')}`;
}

async function yeniFisNotuUret() {
    const btn = event.target; const orgText = btn.innerText; btn.innerText = "⏳"; btn.disabled = true;
    const prompt = "Bir market fişinin altına yazılacak, müşteriye teşekkür eden ve tekrar bekleyen, samimi, kısa, tek cümlelik Türkçe bir not yaz. Emojisiz olsun.";
    const not = await callGeminiAPI(prompt);
    document.getElementById("setMarketAlt").value = not.replace(/"/g, '').trim(); btn.innerText = orgText; btn.disabled = false;
}

// ----------------------------------------//

/* =======================================================================
   NET MANTIK: ANINDA (CANLI) GÜNCELLEME VE AJAX RADAR MOTORU
   ======================================================================= */

   let sdrAktifCariId = null;
   let sdrAktifCariAd = null;
   let sdrSonImza = ""; 
   let sdrSonAnaBakiye = ""; 
   
   // === MÜŞTERİ EKRANI CANLI TETİKLEYİCİ ===
   // DÜZELTME: zorla parametresi eklendi (Varsayılan true, radar için false olacak)
   function musteriEkraniniCanliGuncelle(zorla = true) {
       if (sdrAktifCariId || sdrAktifCariAd) {
           let seciliCari = musteriler.find(m => 
               m.id == sdrAktifCariId || m.Id == sdrAktifCariId || 
               m.ad == sdrAktifCariAd || m.Ad == sdrAktifCariAd || m.musteriAdi == sdrAktifCariAd
           );
           if (seciliCari) {
               if(zorla) sdrSonImza = "ZORLA"; // Sadece istendiğinde imzayı sıfırla (zorla)
               gosterMusteriEkranCariPanel(seciliCari, true); 
           }
       }
   }

   function gosterMusteriEkranCariPanel(cari, isSessiz) {
       if (!musterWindow || musterWindow.closed) return;
   
       let doc = musterWindow.document;
       let panel = doc.getElementById('sdrCariBilgiPaneli');
   
       if (!panel) {
           panel = doc.createElement('div');
           panel.id = 'sdrCariBilgiPaneli';
           panel.style.cssText = `
               position: absolute; top: 135px; right: 15px; width: 740px;
               background: linear-gradient(135deg, #1e293b, #0f172a);
               border: 2px solid #38bdf8; border-radius: 24px;
               box-shadow: 0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(56,189,248,0.3);
               color: white; padding: 25px; z-index: 999999;
               transform: translateX(120%); transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
               font-family: 'Inter', sans-serif;
           `;
           doc.body.appendChild(panel);
       }
   
       function turkceTemizle(metin) {
           if (!metin) return "";
           let str = String(metin);
           return str.replace(/İ/g, 'I').replace(/ı/g, 'I').replace(/I/g, 'I').replace(/i/g, 'I')
                     .replace(/Ş/g, 'S').replace(/ş/g, 'S').replace(/Ç/g, 'C').replace(/ç/g, 'C')
                     .replace(/Ğ/g, 'G').replace(/ğ/g, 'G').replace(/Ü/g, 'U').replace(/ü/g, 'U')
                     .replace(/Ö/g, 'O').replace(/ö/g, 'O').toUpperCase();
       }
   
       function guvenliSayi(val) {
           if (val === undefined || val === null || val === '') return 0;
           if (typeof val === 'number') return val;
           let str = String(val).replace(/[^0-9.,-]/g, '');
           if (!str) return 0;
           if (str.indexOf('.') > -1 && str.indexOf(',') > -1) {
               if (str.lastIndexOf(',') > str.lastIndexOf('.')) str = str.replace(/\./g, '').replace(',', '.');
               else str = str.replace(/,/g, '');
           } else if (str.indexOf(',') > -1) {
               str = str.replace(',', '.');
           }
           return parseFloat(str) || 0;
       }
   
       function tarihCevir(tarihStr) {
           if (!tarihStr) return 0;
           let str = String(tarihStr).trim();
           if (str.includes('T')) {
               let parsed = new Date(str).getTime();
               if (!isNaN(parsed)) return parsed;
           }
           let parts = str.split(' ');
           let dPart = parts[0];
           let tPart = parts[1] || "00:00:00";
           let dParts = dPart.split(/[./-]/);
           if (dParts.length >= 3) {
               let year, month, day;
               if (dParts[0].length === 4) { year = parseInt(dParts[0]); month = parseInt(dParts[1]); day = parseInt(dParts[2]); } 
               else { day = parseInt(dParts[0]); month = parseInt(dParts[1]); year = parseInt(dParts[2]); }
               let tParts = tPart.split(':');
               let h = parseInt(tParts[0] || 0), m = parseInt(tParts[1] || 0), s = parseInt(tParts[2] || 0);
               return new Date(year, month - 1, day, h, m, s).getTime();
           }
           let fallback = new Date(str).getTime();
           return isNaN(fallback) ? 0 : fallback;
       }
   
       let cariAd = cari.ad || cari.Ad || cari.musteriAdi || cari.CariAdi || "";
       let cariId = cari.id || cari.Id || cari.musteriId || "";
       let cariTelefon = cari.telefon || cari.Telefon || 'Telefon Kayıtlı Değil';
       sdrAktifCariId = cariId;
       sdrAktifCariAd = cariAd;
   
       let musteriIslemleri = [];
   
       if (typeof satislar !== 'undefined') {
           satislar.forEach(s => {
               if (s.musteri === cariAd || s.Musteri === cariAd || s.musteriId == cariId) musteriIslemleri.push({ ...s, _kaynak: 'satis' });
           });
       }
       if (typeof finansalIslemler !== 'undefined') {
           finansalIslemler.forEach(f => {
               if (f.musteri === cariAd || f.Musteri === cariAd || f.musteri_id == cariId) musteriIslemleri.push({ ...f, _kaynak: 'finans' });
           });
       }
   
       musteriIslemleri.sort((a, b) => {
           let tA = a.tarih || a.Tarih || a.eklenmeTarihi || a.tarihSaat || 0;
           let tB = b.tarih || b.Tarih || b.eklenmeTarihi || b.tarihSaat || 0;
           return tarihCevir(tB) - tarihCevir(tA);
       });
   
       let toplamBorc = 0;
       let toplamAlacak = 0;
   
       musteriIslemleri.forEach(islem => {
           
        // --- AÇIKLAMA (DETAY) BULMA VE ÜRÜN SEPETİ MANTIĞI ---
        let islemAdi = "İşlem";
        
        if (islem.Detay || islem.detay) {
            let detayVerisi = islem.Detay || islem.detay;
            if (Array.isArray(detayVerisi)) {
                let toplamAdet = detayVerisi.reduce((sum, item) => sum + parseInt(item.Adet || 1), 0);
                islemAdi = detayVerisi.length + " Çeşit Ürün Satışı (" + toplamAdet + " Adet)";
            } else {
                islemAdi = detayVerisi;
            }
        } else if (islem.aciklama || islem.Aciklama) {
            islemAdi = islem.aciklama || islem.Aciklama;
        } else if (islem.Tip || islem.tip) {
            islemAdi = islem.Tip || islem.tip;
        }

        let islemDegerleri = Object.values(islem).join(" ");
        let islemMetni = turkceTemizle(islemDegerleri + " " + islemAdi);
           
           let kategori = "BORC"; 
           let islemTipi = String(islem.Tip || islem.tip || islem.islem_turu || islem.IslemTuru || islem.tur || islem.Tur || "").toUpperCase().trim();
           let alacakKelimeleri = ['TAHSILAT', 'ALACAKDEKONT', 'ALACAK DEKONT', 'ALISFATURASI', 'ALIŞ FATURASI', 'IADE', 'İADE', 'CEK', 'SENET', 'ALIM', 'ALIS MAKBUZ'];
           let borcKelimeleri = ['SATIS', 'SATIŞ', 'SATISFATURASI', 'SATIŞ FATURASI', 'BORCDEKONT', 'BORÇ DEKONT', 'ODEME', 'ÖDEME', 'VERESIYE', 'SATIS MAKBUZ'];

           if (alacakKelimeleri.some(k => islemTipi.includes(k) || islemMetni.includes(k))) {
               kategori = "ALACAK";
           } else if (borcKelimeleri.some(k => islemTipi.includes(k) || islemMetni.includes(k))) {
               kategori = "BORC";
           } else {
               let kBorc = guvenliSayi(islem.borc || islem.Borc);
               let kAlacak = guvenliSayi(islem.alacak || islem.Alacak);
               if (kAlacak > 0 && kBorc === 0) kategori = "ALACAK";
               else if (kBorc > 0 && kAlacak === 0) kategori = "BORC";
               else if (islem._kaynak === 'finans') kategori = "ALACAK";
               else kategori = "BORC";
           }
   
           let iBorc = guvenliSayi(islem.borc || islem.Borc || islem.borcTutari);
           let iAlacak = guvenliSayi(islem.alacak || islem.Alacak || islem.alacakTutari);
           let iTutar = guvenliSayi(islem.tutar || islem.Tutar || islem.genelToplam || islem.toplam || islem.Toplam);
   
           if (iTutar < 0) {
               kategori = "ALACAK";
               iTutar = Math.abs(iTutar);
           }

           let islemTutari = iBorc > 0 ? iBorc : (iAlacak > 0 ? iAlacak : iTutar);
   
           islem._sonKategori = kategori;
           islem._sonTutar = islemTutari;
           islem._islemAdi = islemAdi;
   
           if (kategori === "ALACAK") toplamAlacak += islemTutari;
           else toplamBorc += islemTutari;
       });
   
    let guncelBakiye = toplamBorc - toplamAlacak; 

    let yeniImza = guncelBakiye.toFixed(2) + "_" + musteriIslemleri.length;
       // DEĞİŞİKLİK YOKSA ÇİZİMİ İPTAL ET (Performans için)
       if (isSessiz && sdrSonImza !== "ZORLA" && sdrSonImza === yeniImza) return; 
       sdrSonImza = yeniImza;
   
       let borcRenk = guncelBakiye > 0 ? '#ef4444' : (guncelBakiye < 0 ? '#10b981' : '#f8fafc');
       let borcDurumText = guncelBakiye > 0 ? 'Ödenecek Bakiye (Borç)' : (guncelBakiye < 0 ? 'Alacaklı Bakiye' : 'Güncel Borcu Yok');
   
       let islemListesiHTML = '';
       if (musteriIslemleri.length > 0) {
           islemListesiHTML = `
               <div style="margin-top:20px; background:rgba(255,255,255,0.03); border-radius:12px; padding:15px; border:1px solid rgba(255,255,255,0.05);">
                   <h4 style="margin:0 0 10px 0; font-size:13px; color:#38bdf8; text-transform:uppercase; letter-spacing:1px; border-bottom:1px solid rgba(56,189,248,0.2); padding-bottom:8px;">
                       Tüm İşlem Geçmişi (${musteriIslemleri.length} İşlem)
                   </h4>
                   <div id="sdrScrollArea" style="max-height: 450px; overflow-y: auto; padding-right: 5px;">
                       <ul style="list-style:none; padding:0; margin:0; font-size:13px; color:#cbd5e1;">`;
           
           musteriIslemleri.forEach(islem => {
               let tarihHam = islem.tarih || islem.Tarih || islem.tarihSaat || new Date().toISOString();
               let tarihStr = String(tarihHam).replace('T', ' ');
               let tarih = tarihStr.length > 16 ? tarihStr.substring(0, 16) : tarihStr;
               
               let satirRenk = islem._sonKategori === 'ALACAK' ? '#10b981' : '#ef4444'; 
               let satirSimge = islem._sonKategori === 'ALACAK' ? '↓' : '↑';
   
               islemListesiHTML += `
                   <li style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; border-bottom:1px dashed rgba(255,255,255,0.1); padding-bottom:6px;">
                       <span style="color:#64748b; font-size:11px; width:110px; flex-shrink:0;">${tarih}</span>
                       <span style="flex:1; text-align:left; font-weight:600; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding-right:10px;" title="${islem._islemAdi}">${islem._islemAdi}</span>
                       <span style="color:${satirRenk}; font-weight:800; font-size:14px; white-space:nowrap; flex-shrink:0;">${satirSimge} ${Number(islem._sonTutar).toLocaleString('tr-TR', {minimumFractionDigits: 2, maximumFractionDigits: 2})} ₺</span>
                   </li>`;
           });
           islemListesiHTML += `</ul></div></div>`;
       } else {
           islemListesiHTML = `<div style="margin-top:20px; text-align:center; font-size:13px; color:#64748b; padding:10px; background:rgba(0,0,0,0.2); border-radius:10px;">Geçmiş işlem bulunamadı.</div>`;
       }
   
       if (!doc.getElementById('sdrCariStyle')) {
           let style = doc.createElement('style');
           style.id = 'sdrCariStyle';
           style.innerHTML = `
               @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }
               #sdrScrollArea::-webkit-scrollbar { width: 6px; }
               #sdrScrollArea::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); border-radius: 4px; }
               #sdrScrollArea::-webkit-scrollbar-thumb { background: #38bdf8; border-radius: 4px; }
               #sdrScrollArea::-webkit-scrollbar-thumb:hover { background: #0ea5e9; }
           `;
           doc.head.appendChild(style);
       }
   
       panel.innerHTML = `
           <div style="display:flex; align-items:center; gap:15px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px; margin-bottom:15px;">
               <div style="width:60px; height:60px; background:rgba(56,189,248,0.2); border:2px solid #38bdf8; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:30px;">👤</div>
               <div style="flex:1; overflow:hidden;">
                   <h3 style="margin:0; font-size:40px; font-weight:800; color:#f8fafc; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${cariAd}</h3>
                   <p style="margin:5px 0 0 0; font-size:14px; color:#94a3b8;">${cariTelefon}</p>
               </div>
           </div>
           
           <div style="background:rgba(0,0,0,0.4); padding:20px; border-radius:16px; text-align:center; border:1px solid rgba(255,255,255,0.05); box-shadow: inset 0 4px 20px rgba(0,0,0,0.3);">
               <p style="margin:0; font-size:23px; color:#7ffd01; font-weight:700; text-transform:uppercase; letter-spacing:1px;">${borcDurumText}</p>
               <div style="font-size:89px; font-weight:900; color:${borcRenk}; margin-top:5px; text-shadow: 0 4px 15px rgba(0,0,0,0.5);">
               ${Math.abs(guncelBakiye).toLocaleString('tr-TR', {minimumFractionDigits: 2, maximumFractionDigits: 2})} ₺
               </div>
           </div>
           
           ${islemListesiHTML}
           
           <div style="margin-top:15px; font-size:11px; color:#475569; text-align:center; font-weight:600; text-transform:uppercase; letter-spacing:1px;">
               <span style="display:inline-block; width:8px; height:8px; background:#10b981; border-radius:50%; margin-right:5px; box-shadow: 0 0 8px #10b981; animation: blink 2s infinite;"></span>
               Canlı Bakiye Sistemi Aktif
           </div>
       `;
   
       if (!isSessiz) {
           setTimeout(() => { panel.style.transform = 'translateX(0)'; }, 50);
       }
   }
   
   function gizleMusteriEkranCariPanel() {
       sdrAktifCariId = null; 
       if (!musterWindow || musterWindow.closed) return;
       let doc = musterWindow.document;
       let panel = doc.getElementById('sdrCariBilgiPaneli');
       if (panel) panel.style.transform = 'translateX(120%)';
   }
   
   document.body.addEventListener('change', function(e) {
       if (e.target && e.target.id === 'musteriSec') {
           let musteriId = e.target.value;
           if(musteriId === "Nakit" || musteriId === "") {
               gizleMusteriEkranCariPanel();
           } else {
               let seciliCari = musteriler.find(m => 
                   m.id == musteriId || m.Id == musteriId || m.musteriId == musteriId || 
                   m.ad == musteriId || m.Ad == musteriId || m.musteriAdi == musteriId
               );
               if(seciliCari) gosterMusteriEkranCariPanel(seciliCari, false);
           }
       }
   });

// === MÜŞTERİ EKRANINDA İŞLEM DETAYI GÖSTERME ===
function gosterMusteriEkranDetayTablosu(islem) {
    if (!musterWindow || musterWindow.closed) return;
    let doc = musterWindow.document;
    let panel = doc.getElementById('sdrCariBilgiPaneli');
    if (!panel) return;

    let detayHtml = "";
    let toplamTutar = parseFloat(islem.Tutar || 0).toFixed(2);
    let islemTarih = islem.Tarih || "";

    if (Array.isArray(islem.Detay)) {
        detayHtml = `
            <table style="width:100%; border-collapse:collapse; margin-top:15px; color:#f8fafc; font-size:16px;">
                <thead>
                    <tr style="border-bottom:2px solid #38bdf8; color:#38bdf8; text-align:left;">
                        <th style="padding:10px;">Ürün</th>
                        <th style="padding:10px; text-align:center;">Adet</th>
                        <th style="padding:10px; text-align:right;">Fiyat</th>
                    </tr>
                </thead>
                <tbody>
                    ${islem.Detay.map(u => `
                        <tr style="border-bottom:1px solid rgba(255,255,255,0.1);">
                            <td style="padding:12px; font-weight:600;">${u.Urun}</td>
                            <td style="padding:12px; text-align:center;">${u.Adet}</td>
                            <td style="padding:12px; text-align:right;">${parseFloat(u.Fiyat).toFixed(2)} ₺</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>`;
    } else {
        detayHtml = `
            <div style="margin-top:20px; padding:20px; background:rgba(255,255,255,0.05); border-radius:12px; border:1px dashed #38bdf8;">
                <p style="margin:0; color:#94a3b8; font-size:14px; text-transform:uppercase;">İşlem Açıklaması</p>
                <p style="margin:10px 0 0 0; font-size:20px; font-weight:600; line-height:1.4;">${islem.Detay || islem.aciklama || 'Açıklama Belirtilmemiş'}</p>
            </div>`;
    }

    panel.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(56,189,248,0.3); padding-bottom:15px; margin-bottom:15px;">
            <div style="font-size:18px; font-weight:800; color:#38bdf8;">📄 İŞLEM DETAYI</div>
            <div style="font-size:14px; color:#94a3b8;">${islemTarih}</div>
        </div>
        
        <div style="max-height:400px; overflow-y:auto; padding-right:5px;" id="sdrScrollArea">
            ${detayHtml}
        </div>

        <div style="margin-top:20px; padding:15px; background:#38bdf8; border-radius:12px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 10px 20px rgba(56,189,248,0.2);">
            <span style="font-weight:800; color:#0f172a; font-size:18px;">TOPLAM TUTAR</span>
            <span style="font-weight:900; color:#0f172a; font-size:28px;">${toplamTutar} ₺</span>
        </div>

        <div onclick="window.opener.musteriEkraniniCanliGuncelle(true)" style="margin-top:15px; text-align:center; color:#38bdf8; cursor:pointer; font-weight:700; font-size:13px; text-transform:uppercase; letter-spacing:1px;">
            ✕ Kapat ve Geri Dön
        </div>
    `;
}

// =======================================================================
// === YENİ EKLENEN: AJAX RADAR MOTORU (OTOMATİK GÜNCELLEME) ===
// =======================================================================
// Bu radar arka planda çalışarak her 1.5 saniyede bir verileri kontrol eder. 
// Yeni satış veya ödeme girilirse "imza" değiştiği için anında ekranı günceller.
setInterval(() => {
    if (sdrAktifCariId || sdrAktifCariAd) {
        // false parametresi => "Zorlama, sadece bakiye veya işlem sayısı değişmişse çiz" demektir.
        musteriEkraniniCanliGuncelle(false); 
    }
}, 1500);

// ----------------------------------------//

/* --- GELİŞMİŞ MÜŞTERİ EKRANI FONKSİYONU (2. EKRAN & OTO YENİLEME & TAM EKRAN) --- */
function musteriEkraniAc() {
    // 1. Ekran Pozisyonu ve Boyutlandırma (2. Ekrana İtme İşlemi)
    const screenWidth = window.screen.width;
    // Pencereyi birinci ekranın bittiği yerden (sağdan) başlatır
    const dualScreenLeft = screenWidth; 
    
    // Slimjet ve Chrome için 2. ekran parametreleri
    const params = `left=${dualScreenLeft},top=0,width=1920,height=1080,menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes`;

    // 2. Pencereyi Aç
    musterWindow = window.open('', 'MusteriEkrani', params);
    
    if (!musterWindow) {
        alert("Müşteri ekranı açılamadı! Lütfen tarayıcınızın pop-up engelleyicisini kapatın.");
        localStorage.setItem('musteriEkraniAcik', 'false');
        return;
    }

    localStorage.setItem('musteriEkraniAcik', 'true');

    const checkTimer = setInterval(() => {
        if (musterWindow.closed) {
            clearInterval(checkTimer);
            localStorage.setItem('musteriEkraniAcik', 'false');
            sonGosterilenIndirim = 0; // Pencere kapanırsa sayacı sıfırla
        }
    }, 1000);

    const reklamJSON = JSON.stringify(marketAyarlari.reklamlar || []);

    const content = `<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8">
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"><\/script>
    
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800;900&display=swap');
    :root { --bg: #0f172a; --panel: #1e293b; --accent: #6366f1; --success: #10b981; --text: #f8fafc; }
    * { box-sizing: border-box; }
    body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); margin: 0; height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
    
    /* HEADER ve MEVCUT TASARIM */
    .header { height: 140px; background: linear-gradient(190deg, #1e1b4b, #312e81); border-bottom: 2px solid rgba(255,255,255,0.1); display: flex; flex-direction:column; justify-content: center; align-items: center; padding: 0 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); z-index: 100; position:relative; }
    .header-title { font-size: 18px; color: #94a3b8; letter-spacing: 2px; text-transform: uppercase; font-weight: 600; margin-bottom:5px; }
    .header-total { font-size: 100px; font-weight: 900; color: #4ade80; text-shadow: 0 0 30px rgba(74, 222, 128, 0.4); line-height: 1; transition: transform 0.2s; letter-spacing:-2px; }
    
    /* Sağ Üstteki Küçük İndirim Rozeti */
    .discount-badge { position: absolute; right: 100px; top: 50%; transform: translateY(-50%); background: #7f1d1d; color: #fca5a5; border: 2px solid #ef4444; padding: 0px 0px; border-radius: 12px; text-align: center; display: none; z-index: 200; box-shadow: 0 0 20px rgba(239, 68, 68, 0.4); animation: pulseRed 2s infinite; }
    .discount-badge .lbl { font-size: 50px; font-weight: 900; text-transform: uppercase; letter-spacing:1px; margin-bottom:2px; }
    .discount-badge .val { font-size: 52px; font-weight: 900; line-height: 1; color: white; }
    @keyframes pulseRed { 0% { transform: translateY(-50%) scale(1); } 50% { transform: translateY(-50%) scale(1.05); } 100% { transform: translateY(-50%) scale(1); } }

    .main-content { flex: 1; display: flex; height: calc(100vh - 140px); }
    .left-panel { flex: 6; background: var(--panel); border-right: 1px solid rgba(255,255,255,0.1); padding: 0; display: flex; flex-direction: column; }
    .cart-header { padding: 20px; font-size: 15px; font-weight: bold; color: var(--accent); border-bottom: 1px solid rgba(255,255,255,0.05); text-transform: uppercase; letter-spacing: 1px; display: flex; justify-content: space-between; }
    .cart-items { flex: 1; overflow-y: auto; padding: 15px; display: flex; flex-direction: column; gap: 10px; }
    .cart-item { background: rgba(255,255,255,0.03); padding: 10px 15px; border-radius: 12px; display: flex; align-items: center; font-size: 24px; border-left: 5px solid transparent; animation: slideIn 0.3s ease; gap:15px; }
    .cart-item.last-added { background: rgba(99,102,241,0.15); border-left-color: var(--accent); transform: scale(1.02); box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
    .item-thumb { width:60px; height:60px; object-fit:contain; background:white; border-radius:8px; padding:2px; }
    .item-info { flex: 1; display:flex; flex-direction:column; justify-content:center; overflow:hidden; }
    .item-name { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 26px; line-height:1.1; }
    .item-meta { font-size: 20px; color:#38ff00; font-weight:500; }
    .item-price { font-weight: 900; color: #a5b4fc; font-size: 32px; min-width:120px; text-align:right; }
    .right-panel { flex: 4; position: relative; background: #000; overflow: hidden; display: flex; align-items: center; justify-content: center; border-left:1px solid #333; }
    .slide-img { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: contain; opacity: 0; transition: opacity 3s ease-in-out; }
    .slide-img.active { opacity: 1; }
    .empty-state { text-align: center; color: rgba(255,255,255,0.1); font-size: 30px; font-weight: 300; }
    .footer-credit { position: absolute; bottom: 0; right: 0; left:0; background:rgba(0,0,0,0.8); color:white; padding:10px 20px; text-align:center; font-size: 16px; font-weight:bold; font-family: monospace; z-index: 20; border-top:1px solid #333; letter-spacing:1px; }
    ::-webkit-scrollbar { width: 8px; } ::-webkit-scrollbar-track { background: rgba(0,0,0,0.1); } ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
    @keyframes slideIn { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    
    /* Ödeme Başarılı Overlay */
    #successOverlay { position:absolute; top:0; left:0; width:100%; height:100%; background:rgba(15, 23, 42, 0.95); z-index:999; display:none; flex-direction:column; align-items:center; justify-content:center; color:white; backdrop-filter: blur(10px); }
    .success-box { background: linear-gradient(135deg, #10b981, #059669); padding: 50px; border-radius: 30px; text-align:center; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); transform: scale(0.8); animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; border: 1px solid rgba(255,255,255,0.2); }
    @keyframes popIn { to { transform: scale(1); } }

    /* DEVASA İNDİRİM KUTLAMA KATMANI (Overlay) */
    #discountCelebrationOverlay {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(8px);
        z-index: 2000;
        display: none;
        flex-direction: column; align-items: center; justify-content: center;
        color: #fff;
        overflow: hidden;
    }
    .celebration-content {
        text-align: center;
        animation: zoomInBounce 1s ease forwards;
        position: relative; z-index: 2002;
    }
    .celebration-title {
        font-size: 80px; font-weight: 900; color: #fca5a5;
        text-shadow: 0 0 30px rgba(220, 38, 38, 0.8);
        margin-bottom: 10px; letter-spacing: 4px;
    }
    .celebration-amount {
        font-size: 150px; font-weight: 900; color: #ef4444;
        text-shadow: 4px 4px 0px #7f1d1d, 0 0 50px rgba(239, 68, 68, 1);
        line-height: 1;
    }
    #confettiCanvas { position: absolute; top:0; left:0; width:100%; height:100%; pointer-events:none; z-index: 2001; }

    @keyframes zoomInBounce {
        0% { transform: scale(0); opacity: 0; }
        60% { transform: scale(1.2); opacity: 1; }
        100% { transform: scale(1); }
    }
    </style></head>
    <body>
        <div id="successOverlay">
            <div class="success-box">
                <div style="font-size:120px;filter:drop-shadow(0 4px 6px rgba(0,0,0,0.2));">✅</div>
                <h1 style="font-size:60px;margin:20px 0;font-weight:800;text-shadow:0 2px 4px rgba(0,0,0,0.2);">ÖDEME BAŞARILI</h1>
                <p id="successSub" style="font-size:28px;opacity:0.9;font-weight:500;"></p>
                <div style="margin-top:30px;font-weight:bold;font-size:24px;color:rgba(255,255,255,0.9);">Yine Bekleriz!</div>
            </div>
        </div>

        <div id="discountCelebrationOverlay">
            <canvas id="confettiCanvas"></canvas>
            <div class="celebration-content">
                <div class="celebration-title">İNDİRİM UYGULANDI!</div>
                <div class="celebration-amount" id="bigDiscountAmount">-0,00 ₺</div>
            </div>
        </div>
        <div class="header">

    <!-- MÜŞTERİ EKRANI YARIM SAYFALIK DEVASA CANLI TARTIM PANELİ -->
    <div id="m_terazi_alan" style="position: fixed; right: 0; top: 140px; height: calc(100vh - 140px); width: 40vw; display: none; flex-direction: column; align-items: center; justify-content: center; background: rgba(15, 23, 42, 0.98); padding: 25px; border-left: 5px solid #38ff00; box-shadow: -20px 0 50px rgba(56,255,0,0.15); z-index: 9999;">
        <div style="color: #38ff00; font-size: 22px; font-weight: 900; letter-spacing: 4px; margin-bottom: 20px; text-shadow: 0 0 10px rgba(56,255,0,0.5);">⚖️ CANLI TARTIM</div>
        
        <img id="m_terazi_urun_resim" src="" style="width: 200px; height: 200px; object-fit: contain; background: white; border-radius: 20px; padding: 15px; margin-bottom: 20px; box-shadow: 0 15px 35px rgba(0,0,0,0.5);">
        
        <div id="m_terazi_urun_ad" style="color: #f8fafc; font-size: 32px; font-weight: 900; text-align: center; text-transform: uppercase; margin-bottom: 10px; line-height: 1.1;">ÜRÜN ADI</div>
        <div id="m_terazi_birim_fiyat" style="color: #94a3b8; font-size: 20px; font-weight: 600; margin-bottom: 30px;">Birim Fiyat: 0.00 TL/KG</div>
        
        <div style="display: flex; flex-direction: column; gap: 20px; width: 100%; max-width: 400px; background: rgba(255,255,255,0.03); padding: 25px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05);">
            <div style="display: flex; justify-content: space-between; align-items: flex-end;">
                <div style="color: #cbd5e1; font-size: 18px; font-weight: 700; letter-spacing: 2px;">AĞIRLIK</div>
                <div style="display: flex; align-items: baseline; gap: 6px;">
                    <span id="m_terazi_kg" style="color: #38ff00; font-size: 48px; font-weight: 900; font-family: 'Courier Prime', monospace; line-height: 1; text-shadow: 0 0 20px rgba(56,255,0,0.3);">0.000</span>
                    <span style="color: #cbd5e1; font-size: 18px; font-weight: bold;">KG</span>
                </div>
            </div>
            
            <div style="border-top: 2px dashed #334155; width: 100%;"></div>
            
            <div style="display: flex; justify-content: space-between; align-items: flex-end;">
                <div style="color: #cbd5e1; font-size: 18px; font-weight: 700; letter-spacing: 2px;">TUTAR</div>
                <div style="display: flex; align-items: baseline; gap: 6px;">
                    <span id="m_terazi_tutar" style="color: #f87171; font-size: 55px; font-weight: 900; font-family: 'Courier Prime', monospace; line-height: 1; text-shadow: 0 0 20px rgba(248,113,113,0.3);">0.00</span>
                    <span style="color: #cbd5e1; font-size: 18px; font-weight: bold;">TL</span>
                </div>
            </div>
        </div>
    </div>

            <div class="header-title">TOPLAM TUTAR</div>
            <div class="header-total" id="m_toplam">0,00 ₺</div>
            <div id="m_indirim" class="discount-badge">
                <div class="lbl">📉 İNDİRİM</div>
                <div class="val" id="m_indirim_val">0,00</div>
            </div>
        </div>

        <div class="main-content">
            <div class="left-panel">
                <div class="cart-header"><span>MÜŞTERİ SEPETİ - ÜRÜNLER NET FİYATLARIDIR PAZARLIK YAPMAYINIZ...!</span><span>🛒</span></div>
                <div class="cart-items" id="m_sepet"></div>
            </div>
            <div class="right-panel" id="adContainer"><div class="empty-state">Serdar POS</div></div>
        </div>

        <script>
            // KAPANMA SENSÖRÜ
            setInterval(function() {
                let sonSinyal = localStorage.getItem("sdr_pos_ana_ekran_yasiyor");
                if (!sonSinyal || (Date.now() - parseInt(sonSinyal) > 10000)) {
                    window.close(); 
                }
            }, 2000);

            // Pencere yüklendiğinde tam ekran yapma denemesi (Yedek)
            window.onload = function() { try { window.moveTo(0, 0); window.resizeTo(screen.availWidth, screen.availHeight); } catch(e) {} };

            const reklamlar = ${reklamJSON};
            let currentSlide = 0;
            let celebrationTimeout;

            // İNDİRİM KUTLAMA FONKSİYONU
            window.triggerDiscountCelebration = function(amountText) {
                const overlay = document.getElementById('discountCelebrationOverlay');
                const amountEl = document.getElementById('bigDiscountAmount');
                const myCanvas = document.getElementById('confettiCanvas');
                
                if(!overlay || !amountEl || !myCanvas) return;

                amountEl.innerText = amountText;
                overlay.style.display = 'flex';

                if(celebrationTimeout) clearTimeout(celebrationTimeout);

                // Konfeti efektleri (Aktifse çalışır)
                if(typeof confetti !== 'undefined') {
                    const myConfetti = confetti.create(myCanvas, { resize: true, useWorker: true });
                    setTimeout(() => { myConfetti({ particleCount: 100, angle: 60, spread: 80, origin: { x: 0, y: 0.8 }, colors: ['#ef4444', '#fbbf24'] }); }, 500);
                    setTimeout(() => { myConfetti({ particleCount: 100, angle: 120, spread: 80, origin: { x: 1, y: 0.8 }, colors: ['#ef4444', '#fbbf24'] }); }, 1000);
                    setTimeout(() => { myConfetti({ particleCount: 150, spread: 120, origin: { y: 0.7 }, startVelocity: 45 }); }, 1500);
                }

                celebrationTimeout = setTimeout(() => {
                    overlay.style.display = 'none';
                    if(typeof myConfetti !== 'undefined') myConfetti.reset();
                }, 5000);
            }

            // KASADAN GELEN CANLI TERAZİ VERİLERİNİ EKRANA YANSITAN MOTOR
            window.teraziCanliGuncelle = function(goster, urunAd, birimFiyat, kilo, tutar, resimUrl) {
                const alan = document.getElementById('m_terazi_alan');
                if(!goster) {
                    alan.style.display = 'none';
                    return;
                }
                alan.style.display = 'flex';
                document.getElementById('m_terazi_urun_ad').innerText = urunAd || "TARTILAN ÜRÜN";
                document.getElementById('m_terazi_birim_fiyat').innerText = "Birim Fiyat: " + parseFloat(birimFiyat||0).toFixed(2) + " TL/KG";
                document.getElementById('m_terazi_kg').innerText = parseFloat(kilo||0).toFixed(3);
                document.getElementById('m_terazi_tutar').innerText = parseFloat(tutar||0).toFixed(2);
                
                let resimKutusu = document.getElementById('m_terazi_urun_resim');
                if (resimUrl && resimUrl.trim() !== "") {
                    resimKutusu.src = resimUrl;
                    resimKutusu.style.display = "block";
                } else {
                    resimKutusu.src = "https://cdn-icons-png.flaticon.com/512/2652/2652218.png"; 
                }
            };

            function initSlideshow() {
                const container = document.getElementById('adContainer');
                const footerHTML = '<div class="footer-credit">YAZILIM  GELİŞTİRME  SERDAR  DEMİRCİOĞLU | POS V2026  (SDR PRO)</div>';
                if(!reklamlar || reklamlar.length === 0) {
                    container.innerHTML = '<div class="empty-state"><div style="font-size:80px">🛒</div><br>Hoşgeldiniz</div>' + footerHTML; return;
                }
                let html = ''; reklamlar.forEach((src, idx) => { html += \`<img src="\${src}" class="slide-img \${idx===0?'active':''}" id="slide-\${idx}">\`; });
                container.innerHTML = html + footerHTML;
                if(reklamlar.length > 1) {
                    setInterval(() => {
                        document.getElementById('slide-'+currentSlide).classList.remove('active');
                        currentSlide = (currentSlide + 1) % reklamlar.length;
                        document.getElementById('slide-'+currentSlide).classList.add('active');
                    }, 5000); 
                }
            }
            initSlideshow();
            
            window.musteriOdemeGoster = function(yontem,tutar){
                const ov=document.getElementById('successOverlay'); document.getElementById('successSub').innerText="Tutar: "+tutar+" TL | Yöntem: "+yontem;
                ov.style.display='flex'; setTimeout(()=>{ov.style.display='none';},5000);
            }
            
        <\/script>
    </body></html>`;
    
    musterWindow.document.open();
    musterWindow.document.write(content); 
    musterWindow.document.close();
    
    // --- TAM EKRAN (KIOSK) VE ODAKLANMA TETİKLEYİCİSİ ---
    if (musterWindow) {
        musterWindow.focus();
        setTimeout(() => {
            // İkinci ekrana geçtikten 1 saniye sonra tarayıcıyı tam ekrana zorla
            if (musterWindow.document.documentElement.requestFullscreen) {
                musterWindow.document.documentElement.requestFullscreen().catch((e) => {
                    console.log("Kiosk modu için müşteri ekranına bir kez dokunulması gerekebilir.", e);
                });
            }
        }, 1000);
    }

    setTimeout(musteriEkraniGuncelle, 500);

    setTimeout(() => { 
        if(typeof ekranOlcekleriniUygula === 'function') {
            ekranOlcekleriniUygula(); 
        }
    }, 600);
}


// YENİ SİLME FONKSİYONU
async function islemSil(index, kaynak) {
    if(!confirm("Bu işlemi/faturayı kalıcı olarak silmek istediğinize emin misiniz? Bakiye yeniden hesaplanacak.")) return;

    // İşlemi diziden çıkar
    satislar.splice(index, 1);
    
    // Veritabanını güncelle
    await dbSet("s_satislar", satislar);
    
    // Ekranı Yenile
    if(kaynak === 'cari') {
        cariFiltrele(aktifCariFiltre); // HATALI "Rİ" YAZISI BURADAN SİLİNDİ
    } else if (kaynak === 'gunluk') {
        tabloCiz('Peşin'); // Veya o anki görünüm
    }
    
    alert("Kayıt silindi ve bakiyeler güncellendi.");
}

function musteriEkraniGuncelle() {
    if(musterWindow && !musterWindow.closed) {
        const doc = musterWindow.document;
        const topStr = document.getElementById("txtToplam").innerText;
        
        // 1. Toplam Tutarı Güncelle
        const mTop = doc.getElementById("m_toplam");
        if(mTop) {
            mTop.innerText = topStr;
            mTop.style.transform = "scale(1.05)";
            setTimeout(() => mTop.style.transform = "scale(1)", 150);
        }

        // --- İNDİRİM KONTROLÜ VE KUTLAMA TETİKLEYİCİSİ ---
        const mIndirim = doc.getElementById("m_indirim");
        const mIndirimVal = doc.getElementById("m_indirim_val");
        
        // Global indirimTutari değişkenini kontrol et
        if(typeof indirimTutari !== 'undefined' && indirimTutari > 0) {
            // A) Küçük rozeti güncelle (Her zaman görünür)
            if(mIndirim && mIndirimVal) {
                mIndirim.style.display = "block";
                mIndirimVal.innerText = "-" + fiyatFormatla(indirimTutari) + " ₺";
            }

            // B) DEVASA KUTLAMAYI TETİKLE (Sadece yeni veya artan indirimde)
            // Eğer mevcut indirim, son gösterilenden büyükse tetikle.
            if (indirimTutari > sonGosterilenIndirim) {
                if (musterWindow.triggerDiscountCelebration) {
                    // Müşteri ekranındaki fonksiyonu çağır
                    musterWindow.triggerDiscountCelebration("-" + fiyatFormatla(indirimTutari) + " ₺");
                }
                // Son gösterilen indirimi güncelle
                sonGosterilenIndirim = indirimTutari;
            }

        } else {
            // İndirim yoksa veya 0 ise
            if(mIndirim) mIndirim.style.display = "none";
            sonGosterilenIndirim = 0; // Sayacı sıfırla
        }
        // ---------------------------------------------------

        // 3. Sepet Listesini Güncelle
        const mSepet = doc.getElementById("m_sepet");
        if(sepet.length === 0) { 
            if(mSepet) mSepet.innerHTML = '<div style="text-align:center; padding:40px; color:rgba(255,255,255,0.2); font-size:20px;">Sepet Boş</div>'; 
            if(mTop) mTop.innerText = "0.00 ₺";
            if(mIndirim) mIndirim.style.display = "none";
            sonGosterilenIndirim = 0;
        } else { 
            let html = [...sepet].reverse().map((s, index) => {
                const isLast = index === 0 ? 'last-added' : '';
                const imgSrc = s.Resim || 'https://cdn-icons-png.flaticon.com/512/2652/2652218.png';
                // YENİ KOD: Eğer ürün Terazi ürünü ise KG yaz, değilse Adet yaz!
                const miktarGosterim = s.TeraziUrunu ? parseFloat(s.Adet).toFixed(3) + ' KG' : s.Adet + ' Adet';
                
                return `<div class="cart-item ${isLast}">
                    <img src="${imgSrc}" class="item-thumb">
                    <div class="item-info">
                        <div class="item-name">${s.Urun}</div>
                        <div class="item-meta">${miktarGosterim} x ${Math.abs(s.Fiyat).toFixed(2)} ₺</div>
                    </div>
                    <div class="item-price">${(s.Fiyat * s.Adet).toFixed(2)} ₺</div>
                </div>`;
            }).join('');
            if(mSepet) mSepet.innerHTML = html;
        }
    }
}
/* --- YENİ BARKOD ETİKET SİSTEMİ FONKSİYONLARI --- */

// Enter'a basınca etiket oluşturan fonksiyon
function tagEkle(e, hiddenInputId, listId, visualInput) {
    if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault(); // Formun gönderilmesini veya virgül yazılmasını engelle
        const val = visualInput.value.trim().toUpperCase();
        if (!val) return;

        // Mevcut barkodları al
        const hiddenInput = document.getElementById(hiddenInputId);
        let mevcutlar = hiddenInput.value ? hiddenInput.value.split(',') : [];

        // Eğer zaten yoksa ekle
        if (!mevcutlar.includes(val)) {
            mevcutlar.push(val);
            hiddenInput.value = mevcutlar.join(',');
            tagRender(hiddenInputId, listId); // Görünümü güncelle
            visualInput.value = ""; // Kutuyu temizle
        } else {
            alert("Bu barkod zaten listede ekli!");
            visualInput.value = "";
        }
    }
}

// Görünümü çizen fonksiyon (Kutucukları oluşturur)
function tagRender(hiddenInputId, listId) {
    const hiddenInput = document.getElementById(hiddenInputId);
    const listDiv = document.getElementById(listId);
    
    if (!hiddenInput || !listDiv) return;

    const barkodlar = hiddenInput.value ? hiddenInput.value.split(',') : [];
    
    let html = '';
    barkodlar.forEach(b => {
        if(b.trim() !== '') {
            // Silme butonu için onclick olayına dikkat
            html += `<div class="barcode-tag">${b} <span onclick="tagSil('${hiddenInputId}', '${listId}', '${b}')">✕</span></div>`;
        }
    });
    listDiv.innerHTML = html;
}

// Etiket silme fonksiyonu
function tagSil(hiddenInputId, listId, silinecekBarkod) {
    const hiddenInput = document.getElementById(hiddenInputId);
    let mevcutlar = hiddenInput.value.split(',');
    
    // Filtrele ve tekrar birleştir
    mevcutlar = mevcutlar.filter(b => b !== silinecekBarkod);
    hiddenInput.value = mevcutlar.join(',');
    
    // Görünümü yenile
    tagRender(hiddenInputId, listId);
}
/* --- script.js DOSYASININ EN ALTINA EKLEYİN --- */

function updateReceiptPreview() {
    // HTML'den değerleri al
    const mAd = document.getElementById("setMarketAdi").value || "MARKET ADI";
    const mBilgi = document.getElementById("setMarketBilgi").value || "Adres Bilgisi";
    const mAlt = document.getElementById("setMarketAlt").value || "Teşekkürler";
    
    const paperWidth = document.getElementById("rngPaperWidth").value;
    const padding = document.getElementById("rngReceiptPad").value;
    const titleSize = document.getElementById("rngReceiptTitleSize").value;
    const itemSize = document.getElementById("rngReceiptItemSize").value;

    // Değerleri yanındaki label'lara yaz
    document.getElementById("valPaperWidth").innerText = paperWidth + "mm";
    document.getElementById("valReceiptPad").innerText = padding + "px";
    document.getElementById("valReceiptTitleSize").innerText = titleSize + "px";
    document.getElementById("valReceiptItemSize").innerText = itemSize + "px";

    // CSS Değişkenlerini güncelle (Önizleme kutusu için)
    const prev = document.getElementById("receiptPreview");
    prev.style.width = paperWidth + "mm";
    prev.style.padding = padding + "px";
    
    // Önizleme İçeriğini Oluştur
    let html = `
        <div style="text-align:center;">
            <div style="font-weight:bold; font-size:${titleSize}px;">${mAd}</div>
            <div style="font-size:10px; margin-top:5px; white-space:pre-wrap;">${mBilgi}</div>
            <div style="border-bottom:1px dashed #000; margin:5px 0;"></div>
            <div style="text-align:left; font-size:${itemSize}px;">
                <div style="display:flex; justify-content:space-between;"><span>ÖRNEK ÜRÜN</span><span>10.00</span></div>
                <div style="display:flex; justify-content:space-between;"><span>ÇİKOLATA</span><span>5.00</span></div>
                <div style="display:flex; justify-content:space-between;"><span>EKMEK (2)</span><span>10.00</span></div>
            </div>
            <div style="border-bottom:1px dashed #000; margin:5px 0;"></div>
            <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:${parseInt(itemSize)+2}px;">
                <span>TOPLAM</span><span>25.00 TL</span>
            </div>
            <div style="margin-top:10px; font-size:10px; text-align:center;">${mAlt}</div>
        </div>
    `;
    
    prev.innerHTML = html;
}

// Sayfa açıldığında varsayılan ayarları yüklemek için initTheme içine veya window.onload içine şunu ekleyin:
// setTimeout(updateReceiptPreview, 1000);
/* --- script.js EN ALTINA YAPIŞTIR --- */
function updateLabelPreview() {
    const w = document.getElementById("lblWidth").value;
    const h = document.getElementById("lblHeight").value;
    const layout = document.getElementById("lblLayout").value;
    const qrSize = document.getElementById("rngQRSize").value;
    const priceSize = document.getElementById("lblFontSizePrice").value;
    const nameSize = document.getElementById("lblFontSizeName").value;
    
    const prev = document.getElementById("labelPreview");
    prev.style.width = w + "mm";
    prev.style.height = h + "mm";
    prev.style.padding = "2mm";
    
    let html = `<div style="width:100%; height:100%; display:flex; flex-direction:column; overflow:hidden;">`;
    
    if(document.getElementById("lblShowName").checked) {
        html += `<div style="font-size:${nameSize}pt; font-weight:800; text-align:center; white-space:nowrap; overflow:hidden;">ÖRNEK ÜRÜN</div>`;
    }

    let style = (layout === 'row') ? "flex:1; display:flex; align-items:center; justify-content:space-between;" : "flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;";
    
    html += `<div style="${style}">`;
    
    if(document.getElementById("lblShowPrice").checked) {
        html += `<div style="font-weight:900; font-size:${priceSize}pt; line-height:1;">199.90</div>`;
    }
    
    if(document.getElementById("lblShowQR").checked) {
        html += `<img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=TEST" style="width:${qrSize}px; height:${qrSize}px;">`;
    }
    
    html += `</div></div>`;
    prev.innerHTML = html;
}
/* --- script.js EN ALTINA EKLE --- */
function cariSatisBaslat() {
    if(!aktifMusteriDetay) return;
    
    // 1. Modalları kapat
    modalKapat('modalMusteriDetay');
    modalKapat('modalRapor');
    
    // 2. Ana sayfaya ve satış ekranına dön
    anaSayfayaDon();
    
    // 3. Müşteriyi listeden seç
    const select = document.getElementById("musteriSec");
    select.value = aktifMusteriDetay;
    
    // 4. Sepeti sıfırla (Temiz bir başlangıç için - İsteğe bağlı, kaldırırsan sepet silinmez)
    yeniSatis();
    
    // 5. Tekrar müşteriyi seç (yeniSatis sepeti sıfırlarken seçimi bozabilir diye)
    setTimeout(() => {
        select.value = aktifMusteriDetay;
        // Kullanıcıya bilgi ver
        alert(`✅ ${aktifMusteriDetay} seçildi. Satışa başlayabilirsiniz.`);
    }, 100);
}
function musteriDetayAc(ad) {
    aktifMusteriDetay = ad;
    const baslik = document.getElementById("detayMusteriAdi");
    if(baslik) baslik.innerText = ad.toUpperCase();

    const hareketler = satislar.filter(s => s.Musteri === ad);
    let bakiye = 0;
    
    let html = `
    <div style="padding-bottom: 80px;"> <table class="v-table" style="font-size:13px;">
        <thead>
            <tr>
                <th>Tarih / Saat</th>
                <th>İşlem Türü</th>
                <th>Açıklama</th>
                <th style="text-align:right">Borç (Satış)</th>
                <th style="text-align:right">Alacak (Ödeme)</th>
                <th style="text-align:right">Bakiye</th>
            </tr>
        </thead>
        <tbody>`;

    // Akıllı Tarih Motoru İle Kronolojik Sıralama
    hareketler.sort((a, b) => akilliTarihCevir(b.Tarih) - akilliTarihCevir(a.Tarih));

    hareketler.forEach(h => {
        let borc = 0;
        let alacak = 0;

        if(h.Tip === 'Veresiye' || h.Tip === 'SatisFaturasi' || h.Tip === 'BorcDekont') {
            borc = parseFloat(h.Tutar);
            bakiye += borc;
        }
        else if(h.Tip === 'Tahsilat' || h.Tip === 'AlacakDekont' || h.Tip === 'AlisFaturasi' || h.Tip === 'Odeme') {
            alacak = parseFloat(h.Tutar);
            bakiye -= alacak;
        }

        let detay = "";
        if(h.Sepet && Array.isArray(h.Sepet)) detay = h.Sepet.map(x => x.Urun + " (" + x.Adet + ")").join(", ");
        else detay = h.Detay || h.Aciklama || "";

        html += `
        <tr>
            <td style="vertical-align:middle;">
                <span style="background:#e2e8f0; border:1px solid #cbd5e1; color:#0f172a; padding:4px 8px; border-radius:6px; font-weight:800; font-family:monospace; font-size:12px;">${h.Tarih}</span>
            </td>
            <td style="font-weight:600;">${h.Tip}</td>
            <td style="font-size:12px; color:#444;">${detay.substring(0,60)}</td>
            <td style="text-align:right; color:#ef4444; font-weight:bold;">${borc > 0 ? borc.toFixed(2) : '-'}</td>
            <td style="text-align:right; color:#10b981; font-weight:bold;">${alacak > 0 ? alacak.toFixed(2) : '-'}</td>
            <td style="text-align:right; font-weight:900; color:${bakiye >= 0 ? 'black' : '#10b981'}">${bakiye.toFixed(2)}</td>
        </tr>`;
    });

    html += `</tbody></table></div>`;
    
    let durumText = bakiye >= 0 ? "BORÇLU (ALACAĞIMIZ VAR)" : "ALACAKLI (ÖDEMEMİZ LAZIM)";
    let renk = bakiye >= 0 ? "#ef4444" : "#10b981";

    html += `
    <div style="position:absolute; bottom:0; left:0; width:100%; background:#f8fafc; border-top:2px solid #cbd5e1; padding:15px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 -5px 15px rgba(0,0,0,0.1);">
        <div style="font-size:14px; color:#64748b; font-weight:bold;">GENEL TOPLAM BAKİYE DURUMU</div>
        <div style="text-align:right;">
            <div style="font-size:12px; font-weight:bold; color:${renk}; letter-spacing:1px;">${durumText}</div>
            <div style="font-size:32px; font-weight:900; color:${renk}; line-height:1;">${Math.abs(bakiye).toFixed(2)} TL</div>
        </div>
    </div>
    `;

    const tabloDiv = document.getElementById("musteriDetayTablo");
    if(tabloDiv) {
        tabloDiv.innerHTML = html;
        modalAc("modalMusteriDetay");
    }
}

// --- KATEGORİ FİLTRELEME İÇİN GEREKLİ GLOBAL DEĞİŞKENLER ---
let kategoriFiltreleri = { 1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "" };
let aktifFiltreOdak = null; // Hangi kutucuğa yazıyorduk? (Focus kaybetmemek için)

// Kategori arama kutusuna yazıldığında çalışacak fonksiyon
function kategoriFiltreGuncelle(katNo, deger) {
    // Değeri sakla
    kategoriFiltreleri[katNo] = deger;
    
    // Hangi kutuya yazdığımızı global değişkene kaydediyoruz
    aktifFiltreOdak = `catFilterInput${katNo}`; 
    
    // Listeyi yenile
    urunListesiYenile(1);
}


function muhasebeDetayGetir(ad) {
    aktifMusteriDetay = ad;
    const cariBilgi = musteriler.find(m => m.ad === ad);
    
    document.getElementById("muhasebeBosAlan").style.display = "none";
    document.getElementById("muhasebeDoluAlan").style.display = "flex";
    
    document.getElementById("mdd_baslik").innerText = ad;
    document.getElementById("mdd_tip").innerText = cariBilgi ? (cariBilgi.tip || 'Tanımsız').toUpperCase() : 'HARİCİ';
    const detayAlani = document.getElementById("mdd_cari_detay_alani");
    if(cariBilgi && (cariBilgi.telefon || cariBilgi.vergiNo || cariBilgi.adres)) {
        detayAlani.style.display = "block";
        detayAlani.innerHTML = `
            <b>Tel:</b> ${cariBilgi.telefon || '-'} | 
            <b>V.D / V.N:</b> ${cariBilgi.vergiDairesi || '-'} / ${cariBilgi.vergiNo || '-'} <br>
            <b>Adres:</b> ${cariBilgi.adres || '-'}
        `;
    } else {
        detayAlani.style.display = "none";
    }
    
    if(aktifMuhasebeModu === 'Cari') muhasebeListesiGetir();

    const hareketler = satislar.filter(s => s.Musteri === ad);
    
    // YENİ MANTIK 1. ADIM: İşlemleri ÖNCE ESKİDEN YENİYE sırala (Doğru bakiye hesaplamak için)
    hareketler.sort((a, b) => akilliTarihCevir(a.Tarih) - akilliTarihCevir(b.Tarih));
    
    let bakiye = 0;
    let toplamYapilanIs = 0;  // YENİ: Toplam Satış Özeti
    let toplamAlinanPara = 0; // YENİ: Toplam Ödeme Özeti

    hareketler.forEach(h => {
        let borc = 0, alacak = 0;
        let t = parseFloat(h.Tutar) || 0;
        let tip = String(h.Tip || "").trim();
        let tipKucuk = tip.toLowerCase();
        
        if(['Veresiye', 'Satis', 'SatisFaturasi', 'BorcDekont', 'Odeme', 'SatisMakbuz', 'SatisMakbuzu', 'Satış Makbuz', 'Satis Makbuz', 'Satış Makbuzu'].includes(tip)) {
            borc = t; bakiye += t; toplamYapilanIs += t;
        } 
        else if(['Tahsilat', 'AlacakDekont', 'AlisFaturasi', 'Cek', 'Senet', 'Alim', 'Iade', 'İade', 'AlisMakbuz', 'AlisMakbuzu', 'Alış Makbuz', 'Alis Makbuz', 'Alış Makbuzu'].includes(tip)) {
            alacak = t; bakiye -= t; toplamAlinanPara += t;
        }
        else {
            if(tipKucuk.includes('sat') || tipKucuk.includes('borc') || tipKucuk.includes('öde')) {
                borc = t; bakiye += t; toplamYapilanIs += t;
            } else {
                alacak = t; bakiye -= t; toplamAlinanPara += t;
            }
        }
        
        h._hesaplananBorc = borc;
        h._hesaplananAlacak = alacak;
        h._anlikBakiye = bakiye;
    });

    hareketler.reverse();

    // Cari Tipine Göre Başlık Belirleme
    const cariKarti = musteriler.find(m => m.ad === aktifMusteriDetay);
    const cariTipi = cariKarti ? (cariKarti.tip || 'Müşteri') : 'Müşteri';
    
    let borcBaslikText = "💳 TOPLAM SATIŞ / BORÇLANDIRMA";
    let alacakBaslikText = "💵 TOPLAM ÖDEME / TAHSİLAT";
    
    // Eğer Toptancı ise yazıları ticaret mantığına göre uyarlıyoruz (Renk mantığı aynıdır)
    if (cariTipi === 'Toptancı') {
        borcBaslikText = "💸 YAPILAN ÖDEME";
        alacakBaslikText = "🚛 ALINAN MAL / BORÇLANMA";
    }

    // Tabloyu direkt başlatıyoruz (Üstteki kartları kaldırdık)
    let html = `
    <table class="v-table" style="width:100%; border-collapse:separate; border-spacing:0;">
        <thead style="background:#f1f5f9; color:#475569; position:sticky; top:0; z-index:10; font-size:14px;">
            <tr>
                <th style="padding:15px;">TARİH / SAAT</th>
                <th style="padding:15px;">İŞLEM TÜRÜ</th>
                <th style="padding:15px;">AÇIKLAMA / EVRAK</th>
                <th style="text-align:right; padding:15px;">BORÇ</th>
                <th style="text-align:right; padding:15px;">ALACAK</th>
                <th style="text-align:right; padding:15px;">BAKİYE</th>
                <th style="text-align:center; width:140px;">İŞLEMLER</th>
            </tr>
        </thead><tbody>`;

    hareketler.forEach(h => {
        let tip = String(h.Tip || "").trim();
        let aciklama = "";
        let rowStyle = "border-bottom:1px solid #f1f5f9; height:55px; cursor:pointer;";
        let clickEvent = `onclick="kasaDetayAc(${satislar.indexOf(h)})"`; 

        if(h.Aciklama) {
            aciklama = h.Aciklama; 
        } else if(Array.isArray(h.Detay)) {
            aciklama = `🛒 Ürün Satışı: ${h.Detay.length} Kalem`;
        } else {
            aciklama = h.Detay || "-";
        }
        
        if(h.Vade) aciklama += ` <span style='background:#fef3c7; color:#d97706; padding:2px 5px; border-radius:4px; font-size:11px; font-weight:bold;'>VADE: ${h.Vade}</span>`;

        let tipEtiket = "";
        if(tip === 'Tahsilat') tipEtiket = "<span style='color:#166534; background:#dcfce7; padding:5px 10px; border-radius:6px; font-weight:bold;'>TAHSİLAT</span>";
        else if(tip === 'Odeme') tipEtiket = "<span style='color:#991b1b; background:#fee2e2; padding:5px 10px; border-radius:6px; font-weight:bold;'>ÖDEME</span>";
        else if(tip === 'Satis' || tip === 'Veresiye') tipEtiket = "<span style='color:#1e40af; background:#dbeafe; padding:5px 10px; border-radius:6px; font-weight:bold;'>MAL SATIŞ</span>";
        else if(tip === 'AlisFaturasi') tipEtiket = "<span style='color:#854d0e; background:#fef9c3; padding:5px 10px; border-radius:6px; font-weight:bold;'>MAL ALIŞ FATURASI</span>";
        else tipEtiket = `<span style='color:#475569; background:#e2e8f0; padding:5px 10px; border-radius:6px; font-weight:bold;'>${(h.Tip || 'BELİRSİZ').toUpperCase()}</span>`;

        let realIndex = satislar.indexOf(h);

        html += `<tr style="${rowStyle}" ${clickEvent} onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
            <td style="vertical-align:middle;">
                <span style="background:#e2e8f0; border:1px solid #cbd5e1; color:#0f172a; padding:5px 8px; border-radius:6px; font-weight:800; font-family:monospace; font-size:13px;">${h.Tarih}</span>
            </td>
            <td>${tipEtiket}</td>
            <td style="font-size:14px; font-weight:500; color:#334155;">${aciklama}</td>
            <td style="text-align:right; font-weight:700; color:#ef4444; font-size:15px;">${h._hesaplananBorc !== 0 ? h._hesaplananBorc.toFixed(2) : ''}</td>
            <td style="text-align:right; font-weight:700; color:#10b981; font-size:15px;">${h._hesaplananAlacak !== 0 ? h._hesaplananAlacak.toFixed(2) : ''}</td>
            <td style="text-align:right; font-weight:900; color:#0f172a; font-size:16px;">${h._anlikBakiye.toFixed(2)}</td>
            <td style="text-align:center; vertical-align:middle;">
                <div style="display:flex; gap:5px; justify-content:center; align-items:center; height:100%;">
                    <button onclick="event.stopPropagation(); tekilIslemYazdir(${realIndex})" title="Yazdır" style="background:#e2e8f0; border:none; border-radius:6px; padding:8px; cursor:pointer; font-size:16px;">🖨️</button>
                    <button onclick="event.stopPropagation(); muhasebeIslemDuzenle(${realIndex})" title="Düzenle" style="background:#ffedd5; border:1px solid #fdba74; color:#c2410c; border-radius:6px; padding:8px; cursor:pointer; font-size:16px;">✏️</button>
                    <button onclick="event.stopPropagation(); defterIslemSil(${realIndex})" title="Sil" style="background:#fee2e2; border:1px solid #fca5a5; color:#dc2626; border-radius:6px; padding:8px; cursor:pointer; font-size:16px;">🗑️</button>
                </div>
            </td>
        </tr>`;
    });
    
    html += "</tbody></table>";
    
    // YENİ: Toplam Özet Kartları Tablonun ALTINA ve SAĞA Yaslanmış Olarak Eklendi
    html += `
    <div style="display:flex; justify-content:flex-end; gap:15px; margin-top:20px; padding:0 20px 20px 0;">
        <div style="width:280px; background:linear-gradient(135deg, #fef2f2, #fee2e2); border:1px solid #fca5a5; padding:15px; border-radius:12px; display:flex; flex-direction:column; align-items:flex-end; box-shadow:0 4px 6px rgba(0,0,0,0.05); text-align:right;">
            <span style="font-size:11px; color:#b91c1c; font-weight:800; letter-spacing:1px; margin-bottom:5px;">${borcBaslikText}</span>
            <span style="font-size:24px; color:#991b1b; font-weight:900;">${formatPara(toplamYapilanIs)} TL</span>
        </div>
        <div style="width:280px; background:linear-gradient(135deg, #ecfdf5, #dcfce7); border:1px solid #86efac; padding:15px; border-radius:12px; display:flex; flex-direction:column; align-items:flex-end; box-shadow:0 4px 6px rgba(0,0,0,0.05); text-align:right;">
            <span style="font-size:11px; color:#15803d; font-weight:800; letter-spacing:1px; margin-bottom:5px;">${alacakBaslikText}</span>
            <span style="font-size:24px; color:#166534; font-weight:900;">${formatPara(toplamAlinanPara)} TL</span>
        </div>
    </div>`;

    if(hareketler.length === 0) {
        html = `<div style="text-align:center; padding:60px; color:#94a3b8;">
            <div style="font-size:50px; margin-bottom:10px;">📂</div>
            <div style="font-size:20px;">Hareket Yok</div>
        </div>`;
    }

    document.getElementById("mdd_tablo").innerHTML = html;
    
    // Senin orijinal tepe (header) bakiye yazdırma kodun aynen duruyor
    let gercekBakiye = cariGercekBakiyeHesapla(ad); 
    
    const bakiyeEl = document.getElementById("mdd_bakiye_header");
    bakiyeEl.innerText = Math.abs(gercekBakiye).toFixed(2) + " TL";
    
    if (gercekBakiye > 0.1) {
        bakiyeEl.style.color = "#ef4444";
        bakiyeEl.innerHTML += " <span style='font-size:16px; vertical-align:middle; background:#fef2f2; color:#b91c1c; padding:5px 10px; border-radius:8px;'>BORÇLU</span>";
    } else if (gercekBakiye < -0.1) {
        bakiyeEl.style.color = "#10b981";
        bakiyeEl.innerHTML += " <span style='font-size:16px; vertical-align:middle; background:#f0fdf4; color:#15803d; padding:5px 10px; border-radius:8px;'>ALACAKLI</span>";
    } else {
        bakiyeEl.style.color = "#94a3b8";
        bakiyeEl.innerHTML += " <span style='font-size:16px; vertical-align:middle; background:#f1f5f9; padding:5px 10px; border-radius:8px;'>KAPALI</span>";
    }
    // === YENİ: MUHASEBE BÖLÜMÜNDEN MÜŞTERİ EKRANINI TETİKLEME ===
    // aktifMusteriDetay değişkeni seçilen müşterinin adını tutuyor
    if (aktifMusteriDetay && aktifMusteriDetay !== "GÜNLÜK_KASA" && aktifMusteriDetay !== "Nakit") {
        let seciliCariMuhasebe = musteriler.find(m => m.ad === aktifMusteriDetay || m.Ad === aktifMusteriDetay || m.musteriAdi === aktifMusteriDetay);
        
        if (seciliCariMuhasebe) {
            // Carinin tipini kontrol et (boşsa varsayılan olarak Müşteri kabul eder)
            let cariTip = seciliCariMuhasebe.tip || seciliCariMuhasebe.Tip || "Müşteri";
            
            // SADECE "Müşteri" ise ekrana yansıt, değilse müşteri ekranını hemen gizle
            if (cariTip === "Müşteri") {
                gosterMusteriEkranCariPanel(seciliCariMuhasebe, false);
            } else {
                gizleMusteriEkranCariPanel();
            }
        }
    } else {
        gizleMusteriEkranCariPanel();
    }
}


/* === MUHASEBE SİSTEMİ EKSİK OLAN ANA FONKSİYONLAR === */

// 1. Muhasebe Ana Ekranını Açan Fonksiyon
function muhasebeAc() {
    modalAc('modalMuhasebeAna');
    // Eğer filtre tanımlı değilse varsayılan ata
    if(typeof aktifCariFiltre === 'undefined') aktifCariFiltre = 'Tumu';
    
    muhasebeFiltreArayuzGuncelle();
    
    const aramaEl = document.getElementById("muhasebeArama");
    if(aramaEl) aramaEl.value = "";
    
    muhasebeListesiGetir();
}

// Sayıları Türkiye standartlarına (1.500,00) göre formatlayan yardımcı fonksiyon
function formatPara(miktar) {
    let sayi = parseFloat(miktar);
    if (isNaN(sayi)) return "0,00";
    return sayi.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// 2. Filtreleme İşlemleri (Müşteri/Toptancı)
function muhasebeFiltreDegis(filtre) {
    aktifCariFiltre = filtre;
    muhasebeFiltreArayuzGuncelle();
    muhasebeListesiGetir();
}

function muhasebeFiltreArayuzGuncelle() {
    // Önce hepsini sıfırla
    const buttons = [
        {id: 'btnFiltreTumu', color: '#3b82f6'},     
        {id: 'btnFiltreMusteri', color: '#10b981'},  
        {id: 'btnFiltreToptanci', color: '#f59e0b'}, 
        {id: 'btnFiltreMuhasebe', color: '#f59e0b'} 
    ];

    buttons.forEach(btnInfo => {
        const el = document.getElementById(btnInfo.id);
        if(el) {
            el.classList.remove('active');
            el.style.background = '#e2e8f0'; 
            el.style.color = '#64748b';
            el.style.boxShadow = 'none';
        }
    });
    
    // Seçili olanı renklendir
    let activeBtnId = 'btnFiltreTumu';
    let activeColor = '#3b82f6';

    if(aktifCariFiltre === 'Müşteri') { activeBtnId = 'btnFiltreMusteri'; activeColor = '#10b981'; }
    if(aktifCariFiltre === 'Toptancı') { activeBtnId = 'btnFiltreToptanci'; activeColor = '#f59e0b'; }
    if(aktifCariFiltre === 'Muhasebe') { activeBtnId = 'btnFiltreMuhasebe'; activeColor = '#f59e0b'; }
    
    const activeBtn = document.getElementById(activeBtnId);
    if(activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.style.background = activeColor;
        activeBtn.style.color = 'white';
        activeBtn.style.boxShadow = '0 4px 6px rgba(0,0,0,0.15)';
    }
}

// 3. Sol Taraftaki Cari Listesini Getiren Fonksiyon
// 3. Sol Taraftaki Cari Listesini Getiren Fonksiyon
function muhasebeListesiGetir() {
    aktifMuhasebeModu = "Cari";
    const aramaEl = document.getElementById("muhasebeArama");
    const listeDiv = document.getElementById("muhasebeListeAlani");
    
    if(!aramaEl || !listeDiv) return;

    const arama = aramaEl.value.toLocaleUpperCase('tr-TR');
    
    // YENİ MERKEZİ BAKİYE SİSTEMİ: Tüm bakiyeler tek bir kaynaktan hesaplanır
    let bakiyeMap = {};
    musteriler.forEach(m => {
        if(m && m.ad) {
            bakiyeMap[m.ad] = cariGercekBakiyeHesapla(m.ad);
        }
    });

    let html = `<table class="v-table" style="width:100%;"><tbody>`;
    let sayac = 0;

    let filtrelenmisMusteriler = musteriler.filter(m => {
        if (!m || !m.ad) return false;
        if (m.ad === 'Nakit' || m.ad === 'Peşin Müşteri') return false; 
        if (aktifCariFiltre === 'Tumu') return true;
        return m.tip === aktifCariFiltre;
    });

    filtrelenmisMusteriler.sort((a,b) => {
        let bakiyeA = Math.abs(bakiyeMap[a.ad] || 0);
        let bakiyeB = Math.abs(bakiyeMap[b.ad] || 0);
        return bakiyeB - bakiyeA;
    });

    filtrelenmisMusteriler.forEach(m => {
        if(m.ad.toLocaleUpperCase('tr-TR').includes(arama)) {
            sayac++;
            let bakiye = bakiyeMap[m.ad] || 0;
            let renk = bakiye > 0.1 ? "color:#ef4444" : (bakiye < -0.1 ? "color:#10b981" : "color:#64748b");
            let durumText = bakiye > 0.1 ? " (Borçlu)" : (bakiye < -0.1 ? " (Alacaklı)" : "");
            
            let guvenliAd = m.ad.replace(/'/g, "\\'");
            let bg = (aktifMusteriDetay === m.ad && document.getElementById("muhasebeDoluAlan").style.display !== 'none') ? "background:#e0e7ff;" : "";

            html += `<tr style="cursor:pointer; ${bg} height:70px;" onclick="muhasebeDetayGetir('${guvenliAd}')">
                <td style="padding:15px; border-bottom:1px solid #e2e8f0;">
                    <div style="font-weight:bold; font-size:18px; color:var(--text-main); margin-bottom:4px;">${m.ad}</div>
                    <div style="font-size:13px; color:#94a3b8; font-weight:600;">${(m.tip || 'Müşteri').toUpperCase()}</div>
                </td>
                <td style="text-align:right; padding:15px; font-weight:800; font-size:18px; border-bottom:1px solid #e2e8f0; ${renk}">
                ${formatPara(bakiye)} TL
                    <div style="font-size:11px; opacity:0.8;">${durumText}</div>
                </td>
            </tr>`;
        }
    });

    if(sayac === 0) html += `<tr><td colspan="2" style="text-align:center; padding:40px; color:#94a3b8; font-size:16px;">Aradığınız kriterde cari bulunamadı.</td></tr>`;
    html += `</tbody></table>`;
    listeDiv.innerHTML = html;
}

// İki tarih aralığını ve filtreyi hafızada tutmak için değişkenler
let seciliKasaTarihiBas = null; 
let seciliKasaTarihiBit = null; 
let seciliKasaFiltresi = 'Tümü'; 

function gunlukKasaGetir(hedefTarihBas, hedefTarihBit, hedefFiltre) {
    aktifMuhasebeModu = "Kasa";
    aktifMusteriDetay = "GÜNLÜK_KASA"; 
    
    if (typeof seciliKasaTarihiBas === 'undefined') window.seciliKasaTarihiBas = '';
    if (typeof seciliKasaTarihiBit === 'undefined') window.seciliKasaTarihiBit = '';
    if (typeof seciliKasaFiltresi === 'undefined') window.seciliKasaFiltresi = 'Tümü';

    document.getElementById("muhasebeBosAlan").style.display = "none";
    const mDoluAlan = document.getElementById("muhasebeDoluAlan");
    mDoluAlan.style.display = "flex"; mDoluAlan.style.flexDirection = "column"; mDoluAlan.style.height = "100%"; 
    const mTablo = document.getElementById("mdd_tablo");
    mTablo.style.flex = "1"; mTablo.style.overflow = "hidden"; mTablo.style.position = "relative"; 
    
    document.getElementById("mdd_baslik").innerText = "GÜNLÜK TÜM İŞLEMLER RAPORU";
    document.getElementById("mdd_tip").innerText = "DETAYLI GÜNLÜK ÖZET";
    const detayAlani = document.getElementById("mdd_cari_detay_alani");
    if(detayAlani) detayAlani.style.display = "none";

    // --- 1. TARİH VE FİLTRE AYARLAMA ---
    const bugun = new Date();
    const year = bugun.getFullYear();
    const month = String(bugun.getMonth() + 1).padStart(2, '0');
    const day = String(bugun.getDate()).padStart(2, '0');
    const bugunStr = `${year}-${month}-${day}`;

    // Eğer parametre geldiyse global hafızayı güncelle
    if (hedefTarihBas !== undefined && hedefTarihBas !== null) seciliKasaTarihiBas = hedefTarihBas;
    if (hedefTarihBit !== undefined && hedefTarihBit !== null) seciliKasaTarihiBit = hedefTarihBit;
    if (hedefFiltre) seciliKasaFiltresi = hedefFiltre;

    // Hiç tarih seçilmediyse bugünü baz al
    if (!seciliKasaTarihiBas) seciliKasaTarihiBas = bugunStr;
    if (!seciliKasaTarihiBit) seciliKasaTarihiBit = bugunStr;

    // Aralığı hesaplamak için JS Date Objelerine Çevir (Bitiş gününün 23:59:59'unu dahil et)
    let basTarihObj = new Date(seciliKasaTarihiBas);
    basTarihObj.setHours(0,0,0,0);
    let bitTarihObj = new Date(seciliKasaTarihiBit);
    bitTarihObj.setHours(23,59,59,999);

    // --- 2. GÜNÜN / ARALIĞIN TÜM İŞLEMLERİNİ ÇEKME ---
    const gununTumHareketleri = satislar.filter(s => {
        let t = akilliTarihCevir(s.Tarih); // String tarihi timestamp (sayısal) yapar
        return t >= basTarihObj.getTime() && t <= bitTarihObj.getTime();
    });

    // --- 3. CİRO HESAPLAMALARI ---
    let nakitCiro = 0, kartCiro = 0, veresiyeCiro = 0, iadeCiro = 0;
    
    gununTumHareketleri.forEach(h => {
        let t = parseFloat(h.Tutar) || 0;
        let tipKucuk = (h.Tip || "").toLowerCase();

        if (t < 0 || tipKucuk.includes('iade')) { iadeCiro += Math.abs(t); } 
        else if (h.Tip === 'Veresiye') { veresiyeCiro += t; } 
        else if (h.Yontem === 'Kredi Kartı') { kartCiro += t; } 
        else if (h.Yontem === 'Nakit' && (h.Tip === 'Satis' || h.Tip === 'Tahsilat' || tipKucuk.includes('makbuz'))) { nakitCiro += t; }
    });

    // --- 4. SEÇİLEN FİLTREYE GÖRE TABLO LİSTESİ ---
    let tabloHareketleri = gununTumHareketleri.filter(h => {
        let t = parseFloat(h.Tutar) || 0;
        let tipKucuk = (h.Tip || "").toLowerCase();
        
        if (seciliKasaFiltresi === 'Tümü') return true;
        if (seciliKasaFiltresi === 'İade') return t < 0 || tipKucuk.includes('iade');
        if (seciliKasaFiltresi === 'Veresiye') return h.Tip === 'Veresiye' && t >= 0;
        if (seciliKasaFiltresi === 'Kart') return h.Yontem === 'Kredi Kartı' && t >= 0;
        if (seciliKasaFiltresi === 'Nakit') return h.Yontem === 'Nakit' && h.Tip !== 'Veresiye' && t >= 0;
        
        return true;
    });

    tabloHareketleri.sort((a,b) => akilliTarihCevir(b.Tarih) - akilliTarihCevir(a.Tarih));

    // --- BUTON STİL FONKSİYONU ---
    const btnStyle = (tip) => {
        const isActive = seciliKasaFiltresi === tip;
        if(isActive) return `background:var(--primary); color:white; border:2px solid var(--primary-dark); padding:8px 15px; border-radius:8px; font-weight:900; cursor:pointer; font-size:13px; box-shadow:0 4px 6px rgba(0,0,0,0.15); transition:0.2s;`;
        return `background:white; color:var(--text-sub); border:2px solid #cbd5e1; padding:8px 15px; border-radius:8px; font-weight:700; cursor:pointer; font-size:13px; transition:0.2s;`;
    };

    // --- 5. ARAYÜZ (HTML) OLUŞTURMA ---
    let html = `
    <div style="display:flex; flex-direction:column; height:100%; width:100%; position:relative;">
        
        <div style="flex-shrink:0;">
            <div style="background:#f8fafc; padding:15px; border-bottom:2px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:15px;">
                
                <div style="display:flex; align-items:center; gap:10px;">
                    <label style="font-size:13px; font-weight:800; color:#334155;">📅 B.Tarihi:</label>
                    <input type="date" value="${seciliKasaTarihiBas}" onchange="gunlukKasaGetir(this.value, '${seciliKasaTarihiBit}', null)" style="padding:6px 8px; border:2px solid #cbd5e1; border-radius:8px; font-size:13px; font-weight:bold; color:var(--primary); cursor:pointer; outline:none;">
                    
                    <label style="font-size:13px; font-weight:800; color:#334155; margin-left:10px;">Bitiş:</label>
                    <input type="date" value="${seciliKasaTarihiBit}" onchange="gunlukKasaGetir('${seciliKasaTarihiBas}', this.value, null)" style="padding:6px 8px; border:2px solid #cbd5e1; border-radius:8px; font-size:13px; font-weight:bold; color:var(--primary); cursor:pointer; outline:none;">
                </div>
                
                <div style="display:flex; gap:8px;">
                    <button type="button" onclick="gunlukKasaGetir(null, null, 'Tümü')" style="${btnStyle('Tümü')}">TÜMÜ</button>
                    <button type="button" onclick="gunlukKasaGetir(null, null, 'Nakit')" style="${btnStyle('Nakit')}">💵 NAKİT</button>
                    <button type="button" onclick="gunlukKasaGetir(null, null, 'Kart')" style="${btnStyle('Kart')}">💳 KART</button>
                    <button type="button" onclick="gunlukKasaGetir(null, null, 'Veresiye')" style="${btnStyle('Veresiye')}">📒 VERESİYE</button>
                    <button type="button" onclick="gunlukKasaGetir(null, null, 'İade')" style="${btnStyle('İade')}">↩️ İADE</button>
                </div>

                <button type="button" onclick="gunlukKasaGetir('${bugunStr}', '${bugunStr}', 'Tümü')" style="background:#0f172a; color:white; border:none; padding:10px 20px; border-radius:8px; font-weight:bold; cursor:pointer; font-size:14px; box-shadow:0 4px 6px rgba(0,0,0,0.1);">📅 Bugüne Dön</button>
            </div>
            
            <div style="padding:15px; background:#fffbeb; border-bottom:1px solid #fcd34d; color:#92400e; font-size:14px; font-weight:bold;">
                ℹ️ Seçili Filtre: <span style="color:#b45309;">${seciliKasaFiltresi.toUpperCase()}</span> | Detayını görmek istediğiniz işlemin üzerine tıklayın.
            </div>
        </div>
        
        <div style="flex:1; overflow-y:auto; padding-bottom:120px; background:white;">
            <table class="v-table" style="width:100%; border-collapse:separate; border-spacing:0; margin:0;">
            <thead style="background:#f1f5f9; color:#475569; position:sticky; top:0; z-index:10; font-size:13px; box-shadow:0 2px 4px rgba(0,0,0,0.05);">
                <tr>
                    <th style="padding:15px; border-bottom:2px solid #cbd5e1;">SAAT / TARİH</th>
                    <th style="padding:15px; border-bottom:2px solid #cbd5e1;">CARI / MÜŞTERİ</th>
                    <th style="padding:15px; border-bottom:2px solid #cbd5e1;">TÜR & ÖDEME</th>
                    <th style="padding:15px; border-bottom:2px solid #cbd5e1;">İÇERİK ÖZETİ</th>
                    <th style="text-align:right; padding:15px; border-bottom:2px solid #cbd5e1;">TUTAR</th>
                    <th style="text-align:center; width:60px; border-bottom:2px solid #cbd5e1;">DETAY</th>
                </tr>
            </thead><tbody>`;

    if(tabloHareketleri.length === 0) {
        html += `<tr><td colspan="6" style="text-align:center; padding:80px; color:#94a3b8; font-size:18px;">
            <div style="font-size:40px; margin-bottom:10px;">📉</div>
            Seçilen kritere uygun işlem kaydı bulunmuyor.
        </td></tr>`;
    } else {
        tabloHareketleri.forEach(h => {
            let t = parseFloat(h.Tutar) || 0;
            let aciklama = "-";
            if(Array.isArray(h.Detay)) {
                let toplamAdet = h.Detay.reduce((sum, item) => sum + parseInt(item.Adet), 0);
                aciklama = `<b style="color:var(--primary);">${h.Detay.length} Çeşit</b> Ürün (${toplamAdet} Adet)`;
            } else {
                aciklama = h.Detay || "-";
            }

            let realIndex = satislar.indexOf(h);
            
            let islemTuruBadge = "";
            let tutarRenk = "#0f172a"; 
            
            let hTip = h.Tip || "Tanımsız";
            
            if (t < 0) {
                islemTuruBadge = `<span style="background:#fee2e2; color:#991b1b; padding:4px 8px; border-radius:4px; font-weight:bold; font-size:11px;">↩️ İADE</span>`;
                tutarRenk = "#dc2626";
            } else if (hTip === 'Veresiye') {
                islemTuruBadge = `<span style="background:#fef3c7; color:#b45309; padding:4px 8px; border-radius:4px; font-weight:bold; font-size:11px;">📒 VERESİYE</span>`;
                tutarRenk = "#d97706";
            } else if (h.Yontem === 'Kredi Kartı') {
                islemTuruBadge = `<span style="background:#e0f2fe; color:#0369a1; padding:4px 8px; border-radius:4px; font-weight:bold; font-size:11px;">💳 KART</span>`;
                tutarRenk = "#0284c7";
            } else if (h.Yontem === 'Nakit') {
                islemTuruBadge = `<span style="background:#dcfce7; color:#166534; padding:4px 8px; border-radius:4px; font-weight:bold; font-size:11px;">💵 NAKİT</span>`;
                tutarRenk = "#16a34a";
            } else {
                islemTuruBadge = `<span style="background:#f1f5f9; color:#475569; padding:4px 8px; border-radius:4px; font-weight:bold; font-size:11px;">${hTip.toUpperCase()}</span>`;
            }

            html += `<tr onclick="kasaDetayAc(${realIndex})" style="border-bottom:1px solid #f1f5f9; height:60px; cursor:pointer; transition:0.2s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
                <td style="font-size:13px; color:#64748b; font-weight:700;">${h.Tarih}</td>
                <td style="font-size:14px; font-weight:700; color:#1e293b;">${h.Musteri || 'Nakit'}</td>
                <td>${islemTuruBadge}</td>
                <td style="font-size:13px; font-weight:500; color:#334155;">${aciklama}</td>
                <td style="text-align:right; font-weight:900; color:${tutarRenk}; font-size:16px;">${formatPara(t)} TL</td>
                <td style="text-align:center;">
                     <button type="button" style="background:transparent; border:none; font-size:18px; cursor:pointer; color:#94a3b8; transition:0.2s;" onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='#94a3b8'">🔎</button>
                </td>
            </tr>`;
        });
    }

    html += `</tbody></table>
        </div> `;
    
    let sicakSatisCirosu = nakitCiro + kartCiro;
    
    // --- 6. EN ALTTAKİ SABİT ÖZET PANELİ ---
    html += `
        <div style="background:white; border-top:2px solid #e2e8f0; padding:15px 20px; display:flex; justify-content:space-between; align-items:center; position:absolute; bottom:0; left:0; right:0; z-index:15; box-shadow:0 -10px 30px rgba(0,0,0,0.1);">
            <div style="display:flex; gap:10px;">
                <div style="background:#f0fdf4; border:1px solid #86efac; padding:10px 15px; border-radius:8px; display:flex; flex-direction:column;">
                    <span style="font-size:11px; color:#166534; font-weight:800;">💵 NAKİT SATIŞ</span>
                    <span style="font-size:20px; color:#14532d; font-weight:900;">${nakitCiro.toFixed(2)} TL</span>
                </div>
                <div style="background:#f0f9ff; border:1px solid #bae6fd; padding:10px 15px; border-radius:8px; display:flex; flex-direction:column;">
                    <span style="font-size:11px; color:#0369a1; font-weight:800;">💳 KART SATIŞ</span>
                    <span style="font-size:20px; color:#0c4a6e; font-weight:900;">${kartCiro.toFixed(2)} TL</span>
                </div>
                <div style="background:#fffbeb; border:1px solid #fcd34d; padding:10px 15px; border-radius:8px; display:flex; flex-direction:column;">
                    <span style="font-size:11px; color:#b45309; font-weight:800;">📒 VERESİYE YAZILAN</span>
                    <span style="font-size:20px; color:#92400e; font-weight:900;">${veresiyeCiro.toFixed(2)} TL</span>
                </div>
                <div style="background:#fef2f2; border:1px solid #fca5a5; padding:10px 15px; border-radius:8px; display:flex; flex-direction:column;">
                    <span style="font-size:11px; color:#991b1b; font-weight:800;">↩️ İADE EDİLEN</span>
                    <span style="font-size:20px; color:#7f1d1d; font-weight:900;">${iadeCiro.toFixed(2)} TL</span>
                </div>
            </div>
            
            <div style="text-align:right;">
                <div style="font-size:13px; color:#64748b; font-weight:900; letter-spacing:1px;">GÜNLÜK SICAK CİRO (Nakit+Kart)</div>
                <div style="font-size:38px; font-weight:900; color:var(--primary); line-height:1; letter-spacing:-1px;">${sicakSatisCirosu.toFixed(2)} TL</div>
            </div>
        </div>
    </div>`;

    mTablo.innerHTML = html;
    document.getElementById("mdd_bakiye_header").innerHTML = ""; 
}

// 5. İşlem Ekleme / Düzenleme / Silme Yardımcı Fonksiyonları
function muhasebeIslemAc(tur) {
    if(tur === 'Cek' || tur === 'Senet') {
        document.getElementById("cs_tur").value = tur;
        document.getElementById("cs_baslik").innerText = tur === 'Cek' ? "🏦 ÇEK GİRİŞİ" : "📝 SENET GİRİŞİ";
        document.getElementById("cs_vade").value = "";
        document.getElementById("cs_banka").value = "";
        document.getElementById("cs_no").value = "";
        document.getElementById("cs_tutar").value = "";
        modalAc("modalCekSenet");
        return;
    }

    document.getElementById("mdi_tur").value = tur;
    document.getElementById("mdi_tutar").value = "";
    document.getElementById("mdi_aciklama").value = "";
    
    // YENİ: Anlık tarihi HTML5 datetime-local formatına uygun ver (Zaman dilimi ayarı)
    const simdi = new Date();
    simdi.setMinutes(simdi.getMinutes() - simdi.getTimezoneOffset());
    document.getElementById("mdi_tarih").value = simdi.toISOString().slice(0, 19);
    
    let baslik = "İŞLEM";
    let color = "#333";
    let ikon = "📄";

    if(tur === 'Tahsilat') { baslik = "PARA GİRİŞİ (TAHSİLAT)"; color = "var(--success)"; ikon = "💵"; }
    else if(tur === 'Odeme') { baslik = "PARA ÇIKIŞI (ÖDEME)"; color = "var(--danger)"; ikon = "💸"; }
    else if(tur === 'SatisFaturasi') { baslik = "SATIŞ FATURASI EKLE"; color = "#14b8a6"; ikon = "📝"; }
    else if(tur === 'AlisFaturasi') { baslik = "MAL ALIM FATURASI"; color = "#f59e0b"; ikon = "🚛"; }
    else if(tur === 'BorcDekont') { baslik = "BORÇ EKLE (Borçlandır)"; color = "var(--danger)"; ikon = "➕"; }
    else if(tur === 'AlacakDekont') { baslik = "ALACAK EKLE (Alacaklandır)"; color = "var(--success)"; ikon = "➖"; }
    
    const titleEl = document.getElementById("mdi_baslik");
    const iconEl = document.getElementById("mdi_icon");
    if(titleEl && iconEl) {
        titleEl.innerText = baslik;
        titleEl.style.color = color;
        iconEl.innerText = ikon;
    }

    modalAc("modalMuhasebeIslem");
    setTimeout(() => {
        const tutarInput = document.getElementById("mdi_tutar");
        if(tutarInput) tutarInput.focus();
    }, 100);
}

// [DÜZELTME 1] - CARİYE İŞLEM/BORÇ EKLEME FONKSİYONU GÜNCELLENDİ
async function muhasebeIslemKaydet() {
    const tutar = parseFloat(document.getElementById("mdi_tutar").value);
    const tur = document.getElementById("mdi_tur").value;
    const aciklama = document.getElementById("mdi_aciklama").value;
    const hamTarih = document.getElementById("mdi_tarih").value;
    
    if(isNaN(tutar) || tutar <= 0) return alert("Lütfen geçerli bir tutar giriniz!");
    if(!aciklama) return alert("Lütfen açıklama giriniz.");
    if(!hamTarih) return alert("Lütfen tarih seçiniz.");

    const formatliTarih = new Date(hamTarih).toLocaleString('tr-TR');

    let detayText = aciklama;
    if(!detayText && tur === 'AlisFaturasi') detayText = "Mal Alım Faturası";
    if(!detayText) detayText = tur + " İşlemi";
    
    const yeniIslem = {
        Tarih: formatliTarih,
        Musteri: aktifMusteriDetay,
        Tutar: tutar,
        Tip: tur,
        Yontem: 'Belge',
        Detay: detayText
    };
    
    // YENİ KOD: Kaydetmeden hemen önce veritabanındaki en güncel listeyi alıyoruz!
    const guncelSatislar = (await dbGet("s_satislar")) || []; 
    guncelSatislar.push(yeniIslem); // Yeni işlemi en güncel listenin sonuna ekle
    satislar = guncelSatislar; // Sistemdeki yerel listeyi de güncelle
    await dbSet("s_satislar", satislar); // Şimdi güvenle kaydet
    musteriEkraniniCanliGuncelle(); // EKLEYİN

    modalKapat("modalMuhasebeIslem");
    muhasebeDetayGetir(aktifMusteriDetay);
    muhasebeListesiGetir();
    
    if(document.getElementById('modalRapor').style.display !== 'none') {
        if(aktifCariFiltre && aktifCariFiltre !== 'Tumu' && document.getElementById('modalMusteriDetay').style.display !== 'none') {
             cariFiltrele(aktifCariFiltre);
        } else {
             borcOzeti('Müşteri'); 
        }
    }
}

function muhasebeIslemDuzenle(index) {
    const islem = satislar[index];
    if(!islem) return;
    
    if(Array.isArray(islem.Detay)) {
        if(!confirm("Ürünlü satışlarda sadece tarih ve açıklama düzenlenebilir. Devam?")) return;
        document.getElementById("editIslemTutar").disabled = true;
        document.getElementById("editIslemTutar").style.opacity = "0.5";
    } else {
        document.getElementById("editIslemTutar").disabled = false;
        document.getElementById("editIslemTutar").style.opacity = "1";
    }
    
    document.getElementById("editIslemIndex").value = index;
    // YENİ: Eğer önceden girilmiş özel bir Açıklama veya Evrak numarası varsa onu getir
    document.getElementById("editIslemAciklama").value = islem.Aciklama || (Array.isArray(islem.Detay) ? 'Ürün Satışı' : islem.Detay);
    document.getElementById("editIslemTutar").value = islem.Tutar;
    
    // Mevcut (GG.AA.YYYY SS:DK:SS) formatını YYYY-MM-DDThh:mm:ss formatına çevirme
    let tarihInput = document.getElementById("editIslemTarih");
    try {
        let mevcutTarih = String(islem.Tarih).replace(',', '').trim(); 
        let parts = mevcutTarih.split(' ');
        let datePart = parts[0]; 
        let timePart = parts[1] || "00:00:00"; 
        
        let d, m, y;
        if (datePart.includes('.')) [d, m, y] = datePart.split('.');
        else if (datePart.includes('/')) [d, m, y] = datePart.split('/');
        else if (datePart.includes('-')) {
             let p = datePart.split('-');
             if(p[0].length === 4) { y = p[0]; m = p[1]; d = p[2]; } else { d = p[0]; m = p[1]; y = p[2]; }
        }
        
        // Zamanı ss:dk:ss yap (SANİYEYİ DE ALIYORUZ)
        let tParts = timePart.split(':');
        let exactTime = `${tParts[0].padStart(2, '0')}:${(tParts[1] || '00').padStart(2, '0')}:${(tParts[2] || '00').padStart(2, '0')}`;
        
        // Formatı birleştir
        if (y && m && d) {
             let isoFormat = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}T${exactTime}`;
             tarihInput.value = isoFormat;
        } else {
             tarihInput.value = ""; 
        }
        document.getElementById("editIslemTarihUyari").innerText = "";
    } catch(e) {
        console.error("Tarih parse hatası", e);
        tarihInput.value = "";
    }

    modalAc('modalIslemDuzenle');
}

async function muhasebeIslemGuncelle() {
    const idx = parseInt(document.getElementById("editIslemIndex").value);
    const yeniTutar = parseFloat(document.getElementById("editIslemTutar").value);
    const yeniAciklama = document.getElementById("editIslemAciklama").value;
    
    // HTML5 datetime-local verisini al
    const rawTarih = document.getElementById("editIslemTarih").value;
    let yeniTarih = satislar[idx].Tarih; // Varsayılan: değişmediyse eskiyi koru
    
    if (rawTarih) {
        // "2026-02-24T15:30" formatını "24.02.2026 15:30:00" formatına çevir
        let d = new Date(rawTarih);
        if(!isNaN(d.getTime())) {
            yeniTarih = d.toLocaleString('tr-TR');
        }
    }
    
    if(!document.getElementById("editIslemTutar").disabled) satislar[idx].Tutar = yeniTutar;
    
    // YENİ: Ürünlü satış olsa bile kullanıcının girdiği notu Aciklama olarak kaydediyoruz
    satislar[idx].Aciklama = yeniAciklama; 
    if(!Array.isArray(satislar[idx].Detay)) satislar[idx].Detay = yeniAciklama;
    
    satislar[idx].Tarih = yeniTarih; // Yeni dönüştürülmüş tarihi kaydet
    
    await dbSet("s_satislar", satislar);
    musteriEkraniniCanliGuncelle(); // EKLEYİN
    modalKapat('modalIslemDuzenle');
    
    if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
    else gunlukKasaGetir();
    alert("✅ İşlem başarıyla güncellendi.");
}

async function defterIslemSil(index) {
    if(!confirm("Bu kaydı kalıcı olarak silmek istiyor musunuz?")) return;
    satislar.splice(index, 1);
    await dbSet("s_satislar", satislar);
    musteriEkraniniCanliGuncelle(); // EKLEYİN
    if(aktifMuhasebeModu === 'Cari') {
        muhasebeDetayGetir(aktifMusteriDetay);
        muhasebeListesiGetir();
    } else {
        gunlukKasaGetir();
    }
}

function tekilIslemYazdir(index) {
    const islem = satislar[index];
    if(!islem) return;
    
    // İşlemi gelişmiş stüdyoya "makbuz" formatında gönderiyoruz
    gelismisYazdir(islem, 'makbuz');
}

function kasaDetayAc(index) {
    seciliSatisIndex = index;
    const satis = satislar[index];
    if(!satis) return;
    // --- BURASI EKLENECEK: Müşteri ekranına detayları gönder ---
    gosterMusteriEkranDetayTablosu(satis);
    // ---------------------------------------------------------

    document.getElementById("kasaDetayTarih").innerText = satis.Tarih;
    document.getElementById("kasaDetayYontem").innerText = (satis.Yontem || 'Belirtilmemiş');
    document.getElementById("kasaDetayToplam").innerText = formatPara(satis.Tutar) + " TL";

    const listeDiv = document.getElementById("kasaDetayListesi");
    const eklemeAlani = document.getElementById("kd_urunEklemeAlani");
    
    // Ürün listesi arama motorunu doldur
    const dl = document.getElementById("kd_urunListesi");
    if(dl) dl.innerHTML = urunler.map(u => `<option value="${u.Barkod}">${u.Urun}</option>`).join('');

    // Giriş kutularını sıfırla
    if(document.getElementById("kd_yeniUrunArama")) {
        document.getElementById("kd_yeniUrunArama").value = "";
        document.getElementById("kd_yeniAdet").value = "";
        document.getElementById("kd_yeniFiyat").value = "";
    }

    // ... kasaDetayAc fonksiyonunun üst kısmı kalacak ...
    if (Array.isArray(satis.Detay)) {
        eklemeAlani.style.display = "flex"; // Ürün eklenebilir
        let html = "";
        satis.Detay.forEach((urun, i) => {
            // Fiyat yoksa otomatik hesapla (Eski faturaları kurtarır)
            let gFiyat = urun.Fiyat !== undefined ? urun.Fiyat : (urun.SatirToplam / urun.Adet);
            let kdv = urun.KDV !== undefined ? urun.KDV : (marketAyarlari.kdv || 20);
            let isk = urun.Iskonto || 0;
            let satirTutar = gFiyat * urun.Adet;
            
            html += `<tr id="kd_row_${i}" style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:10px; font-weight:600; vertical-align:middle; text-align:left;">${urun.Urun}</td>
                
                <td style="padding:10px; text-align:center; vertical-align:middle;">
                    <input type="number" id="kd_adet_${i}" class="num-input" style="width:60px; margin:0; padding:5px; text-align:center; font-weight:bold;" value="${urun.Adet}">
                </td>
                
                <td style="padding:10px; text-align:right; vertical-align:middle;">
                    <input type="number" id="kd_fiyat_${i}" class="num-input" style="width:80px; margin:0; padding:5px; text-align:right; font-weight:bold;" value="${Math.abs(gFiyat).toFixed(2)}">
                </td>
                
                <td style="padding:10px; text-align:center; vertical-align:middle; color:var(--secondary); font-size:12px;">
                    %${isk}
                </td>
                
                <td style="padding:10px; text-align:center; vertical-align:middle; color:var(--secondary); font-size:12px;">
                    %${kdv}
                </td>
                
                <td style="padding:10px; text-align:right; font-weight:bold; vertical-align:middle; color:var(--primary);">
                    ${formatPara(satirTutar)}
                </td>
                
                <td style="padding:10px; text-align:center; vertical-align:middle;">
                    <div style="display:flex; gap:5px; justify-content:center;">
                        <button onclick="kasaDetaySatirGuncelle(${i})" title="Değişiklikleri Kaydet" style="background:#10b981; color:white; border:none; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:14px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">💾</button>
                        <button onclick="kasaDetaySatirSil(${i})" title="Satırı Sil" style="background:#ef4444; color:white; border:none; padding:6px 10px; border-radius:6px; cursor:pointer; font-size:14px; box-shadow:0 2px 4px rgba(0,0,0,0.1);">🗑️</button>
                    </div>
                </td>
            </tr>`;
        });
        listeDiv.innerHTML = html;
    } else {
        // YENİ: MANUEL İŞLEMLER İÇİN MODERN VE HARİKA BİR KART GÖRÜNÜMÜ
        eklemeAlani.style.display = "none"; 
        
        let tipRenk = "#64748b";
        let tipIkon = "📄";
        let bgRenk = "white";
        
        if(satis.Tip === 'Tahsilat' || satis.Tip === 'AlacakDekont') { tipRenk = "#10b981"; tipIkon = "💵"; bgRenk = "#ecfdf5"; }
        else if(satis.Tip === 'Odeme' || satis.Tip === 'BorcDekont') { tipRenk = "#ef4444"; tipIkon = "💸"; bgRenk = "#fef2f2"; }
        
        listeDiv.innerHTML = `<tr><td colspan="5" style="padding:0; border:none; background:#f8fafc;">
            <div style="padding: 40px 20px; display:flex; flex-direction:column; align-items:center; justify-content:center; background: ${bgRenk}; border-radius: 12px; margin: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 2px dashed ${tipRenk}40;">
                <div style="font-size: 70px; margin-bottom: 10px; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));">${tipIkon}</div>
                <div style="font-size: 16px; font-weight: 900; color: ${tipRenk}; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 5px;">MANUEL İŞLEM KAYDI</div>
                <div style="font-size: 42px; font-weight: 900; color: var(--text-main); margin-bottom: 25px; line-height:1;">${formatPara(satis.Tutar)} TL</div>
                
                <div style="width: 100%; max-width: 500px; background: white; border-radius: 12px; padding: 25px; text-align: left; box-shadow: 0 2px 10px rgba(0,0,0,0.02); border: 1px solid #e2e8f0;">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 15px; border-bottom:1px solid #f1f5f9; padding-bottom:10px;">
                        <span style="font-size: 13px; color: var(--text-sub); font-weight: bold;">İŞLEM TÜRÜ</span>
                        <span style="font-size: 15px; color: ${tipRenk}; font-weight: 900;">${satis.Tip}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom: 15px; border-bottom:1px solid #f1f5f9; padding-bottom:10px;">
                        <span style="font-size: 13px; color: var(--text-sub); font-weight: bold;">TARİH / SAAT</span>
                        <span style="font-size: 15px; color: var(--text-main); font-weight: 800; font-family:monospace;">${satis.Tarih}</span>
                    </div>
                    <div>
                        <span style="font-size: 13px; color: var(--text-sub); font-weight: bold; display: block; margin-bottom:5px;">AÇIKLAMA / İÇERİK</span>
                        <span style="font-size: 16px; color: var(--text-main); font-weight: 600; line-height:1.4;">${satis.Detay}</span>
                    </div>
                </div>
            </div>
        </td></tr>`;
    }

    modalAc('modalKasaDetay');
}



async function kasaDetayYeniUrunEkle() {
    const satis = satislar[seciliSatisIndex];
    const urunAd = document.getElementById("kd_yeniUrunArama").value.trim();
    const adet = parseFloat(document.getElementById("kd_yeniAdet").value);
    let fiyat = parseFloat(document.getElementById("kd_yeniFiyat").value);
    
    // 1. Yeni eklenen İskonto ve KDV değerlerini oku (Yoksa 0 ve 20 kabul et)
    const iskKutusu = document.getElementById("kd_yeniIsk");
    const isk = iskKutusu ? (parseFloat(iskKutusu.value) || 0) : 0;
    
    const kdvKutusu = document.getElementById("kd_yeniKdv");
    const kdv = kdvKutusu ? (parseFloat(kdvKutusu.value) || 0) : (marketAyarlari.kdv || 20);

    if(!urunAd || isNaN(adet) || isNaN(fiyat) || adet <= 0) return alert("Lütfen ürün, geçerli adet ve fiyat girin.");
    
    // 2. İskonto ve KDV'yi fiyata yedirerek gerçek satır tutarını bul
    let iskontoluFiyat = fiyat * (1 - (isk / 100));
    let gercekBirimFiyat = iskontoluFiyat * (1 + (kdv / 100));
    let satirTutar = gercekBirimFiyat * adet;

    let eklenecekUrun = { 
        Urun: urunAd, 
        Barkod: "EKLEME", 
        Adet: adet, 
        Fiyat: gercekBirimFiyat, 
        Iskonto: isk,
        KDV: kdv,
        SatirToplam: satirTutar
    };
    
    // 3. Stoktan Düşme İşlemleri
    let gercekUrun = urunler.find(u => u.Urun === urunAd);
    if(gercekUrun) {
        eklenecekUrun.Barkod = gercekUrun.Barkod;
        if(typeof gercekUrun.Stok === 'undefined') gercekUrun.Stok = 0;
        if(satis.Tip === 'Satis' || satis.Tip === 'Veresiye' || satis.Tip === 'SatisFaturasi') gercekUrun.Stok -= adet;
        if(satis.Tip === 'AlisFaturasi') gercekUrun.Stok += adet;
    }
    
    satis.Detay.push(eklenecekUrun);

    // 4. TOPLAM TUTARI GÜVENLİ HESAPLAMA (Sıfırlama Sorununu Çözen Kısım)
    let yeniTutar = 0;
    satis.Detay.forEach(u => {
        let gFiyat = u.Fiyat !== undefined ? u.Fiyat : (u.SatirToplam / u.Adet);
        let t = gFiyat * u.Adet;
        u.SatirToplam = t;
        yeniTutar += t;
    });
    satis.Tutar = yeniTutar;
    
    await dbSet("s_urunler", urunler);
    await dbSet("s_satislar", satislar);
    
    kasaDetayAc(seciliSatisIndex); // Ekranı tazele
    
    // 5. Girdi kutularını temizle ki ikinci ürüne hazır olsun
    document.getElementById("kd_yeniUrunArama").value = "";
    document.getElementById("kd_yeniAdet").value = "";
    if(document.getElementById("kd_yeniAlisFiyat")) document.getElementById("kd_yeniAlisFiyat").value = "";
    document.getElementById("kd_yeniFiyat").value = "";
    if(iskKutusu) iskKutusu.value = "0";
    if(kdvKutusu) kdvKutusu.value = "20";
    document.getElementById("kd_yeniUrunArama").focus();
    
    if(aktifMuhasebeModu === 'Kasa') gunlukKasaGetir();
    else if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
    
    alert("✅ Ürün faturaya eklendi ve toplam başarıyla güncellendi.");
}

async function kasaDetaySatirSil(urunIndex) {
    if(!confirm("Bu ürünü satıştan silmek üzeresiniz. Toplam tutar güncellenecek. Onaylıyor musunuz?")) return;
    const satis = satislar[seciliSatisIndex];
    
    satis.Detay.splice(urunIndex, 1);
    
    let yeniTutar = 0;
    satis.Detay.forEach(u => yeniTutar += (u.Fiyat * u.Adet));
    satis.Tutar = yeniTutar;

    if(satis.Detay.length === 0) {
        satislar.splice(seciliSatisIndex, 1);
        modalKapat('modalKasaDetay');
    }

    await dbSet("s_satislar", satislar);
    musteriEkraniniCanliGuncelle(); // EKLEYİN
    
    if(satis.Detay.length > 0) kasaDetayAc(seciliSatisIndex); 
    if(aktifMuhasebeModu === 'Kasa') gunlukKasaGetir();
    else if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
    alert("✅ Ürün silindi.");
}

async function kasaSatisIptalEt() {
    //if(!confirm("⚠️ BU SATIŞI KOMPLE SİLMEK İSTEDİĞİNİZE EMİN MİSİNİZ?")) return;
    satislar.splice(seciliSatisIndex, 1);
    await dbSet("s_satislar", satislar);
    musteriEkraniniCanliGuncelle(); // EKLEYİN
    modalKapat('modalKasaDetay');
    if(aktifMuhasebeModu === 'Kasa') gunlukKasaGetir();
    else if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
    alert("✅ Satış iptal edildi.");
}

function kasaDetayYazdir() {
    const satis = satislar[seciliSatisIndex];
    if(satis) {
        sonIslem = satis;
        sonIslem.isHistory = true; 
        modalAc('modalBelgeSecimi');
        belgeTimerBaslat(); // <-- BU SATIRI EKLE
    }
}

function satisBaslikDuzenleAc() {
    const satis = satislar[seciliSatisIndex];
    if(!satis) return;
    
    // Mevcut yöntemi seç (Nakit/Kart/Veresiye)
    document.getElementById("editSatisYontem").value = satis.Yontem || 'Nakit';
    
    // Tarihi datetime-local formuna çevir
    let tarihInput = document.getElementById("editSatisTarih");
    try {
        let mevcutTarih = String(satis.Tarih).replace(',', '').trim();
        let parts = mevcutTarih.split(' ');
        let datePart = parts[0]; 
        let timePart = parts[1] || "00:00"; 
        
        let d, m, y;
        if (datePart.includes('.')) [d, m, y] = datePart.split('.');
        else if (datePart.includes('/')) [d, m, y] = datePart.split('/');
        else if (datePart.includes('-')) {
             let p = datePart.split('-');
             if(p[0].length === 4) { y = p[0]; m = p[1]; d = p[2]; } else { d = p[0]; m = p[1]; y = p[2]; }
        }
        
        let tParts = timePart.split(':');
        let shortTime = `${tParts[0].padStart(2, '0')}:${(tParts[1] || '00').padStart(2, '0')}`;
        
        if (y && m && d) {
             tarihInput.value = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}T${shortTime}`;
        } else {
             tarihInput.value = ""; 
        }
    } catch(e) {
        console.error(e);
        tarihInput.value = "";
    }

    modalAc('modalSatisBaslikDuzenle');
}

async function satisBaslikGuncelle() {
    const rawTarih = document.getElementById("editSatisTarih").value;
    const yeniYontem = document.getElementById("editSatisYontem").value;
    
    if(!rawTarih) return alert("Lütfen geçerli bir tarih seçin!");

    // HTML5 Tarihini locale çevir
    let d = new Date(rawTarih);
    let formatliTarih = satislar[seciliSatisIndex].Tarih;
    if(!isNaN(d.getTime())) {
        formatliTarih = d.toLocaleString('tr-TR');
    }

    satislar[seciliSatisIndex].Tarih = formatliTarih;
    satislar[seciliSatisIndex].Yontem = yeniYontem;
    
    // Satış tipini ödeme yöntemine göre düzelt (Veresiye/Nakit döngüsü bozulmasın diye)
    if(yeniYontem === 'Veresiye') satislar[seciliSatisIndex].Tip = 'Veresiye';
    else if (yeniYontem === 'Nakit' || yeniYontem === 'Kredi Kartı') satislar[seciliSatisIndex].Tip = 'Satis';

    await dbSet("s_satislar", satislar);
    musteriEkraniniCanliGuncelle(); // EKLEYİN
    modalKapat('modalSatisBaslikDuzenle');
    
    // Arkadaki ekranları tazele
    kasaDetayAc(seciliSatisIndex);
    if(aktifMuhasebeModu === 'Kasa') gunlukKasaGetir();
    else if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
    
    alert("✅ Satış bilgileri başarıyla güncellendi.");
}
//2 ADET VAR//
//async function satisBaslikGuncelle() {
    //const yeniTarih = document.getElementById("editSatisTarih").value;
    //const yeniYontem = document.getElementById("editSatisYontem").value;
    
    //if(!yeniTarih) return alert("Tarih boş olamaz!");

    //satislar[seciliSatisIndex].Tarih = yeniTarih;
    //satislar[seciliSatisIndex].Yontem = yeniYontem;
    
    //if(yeniYontem === 'Veresiye') satislar[seciliSatisIndex].Tip = 'Veresiye';
   // else if (yeniYontem === 'Nakit' || yeniYontem === 'Kredi Kartı') satislar[seciliSatisIndex].Tip = 'Satis';

    //await dbSet("s_satislar", satislar);
    //modalKapat('modalSatisBaslikDuzenle');
    //kasaDetayAc(seciliSatisIndex);
    
    //if(aktifMuhasebeModu === 'Kasa') gunlukKasaGetir();
    //else if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
   // alert("✅ Satış bilgileri güncellendi.");
//}

/* ========================================================================= */
/* --- YENİ VE DÜZELTİLMİŞ EKSTRE YAZDIRMA STÜDYOSU (KASA & CARİ UYUMLU) --- */
/* ========================================================================= */

function cariEkstreYazdir() {
    if (!aktifMusteriDetay) return alert("Cari veya Kasa seçili değil!");
    
    let islemListesi = [];
    if (aktifMusteriDetay === "GÜNLÜK_KASA") {
        islemListesi = satislar.filter(s => s.Tip === 'Satis' || s.Tip === 'Tahsilat' || s.Tip === 'Odeme' || s.Tip === 'Iade' || s.Yontem === 'Nakit' || s.Yontem === 'Kredi Kartı' );
    } else {
        islemListesi = satislar.filter(s => s.Musteri === aktifMusteriDetay);
    }
    
    if(islemListesi.length === 0) return alert("Yazdırılacak işlem geçmişi bulunamadı.");
    
    aktifYazdirmaVerisi = { musteri: aktifMusteriDetay, islemler: islemListesi };
    aktifYazdirmaTipi = aktifMusteriDetay === "GÜNLÜK_KASA" ? 'kasa' : 'cari';
    
    let baslik = aktifMusteriDetay === "GÜNLÜK_KASA" ? "GÜNLÜK KASA RAPORU EKSTRESİ" : aktifMusteriDetay;
    document.getElementById("ekstreStüdyoMusteriAdi").innerText = baslik;
    modalAc('modalEkstreYazdir');
    
    // Kaydedilmiş ayarları yükle ve Font ailesini dahil et
    let ayarlar = localStorage.getItem('ekstreAyarlari');
    if(ayarlar) {
        ayarlar = JSON.parse(ayarlar);
        if(document.getElementById('exZoom')) document.getElementById('exZoom').value = ayarlar.zoom || 100;
        if(document.getElementById('exKagitTipi')) document.getElementById('exKagitTipi').value = ayarlar.kagitTipi || 'A4';
        if(document.getElementById('exFont')) document.getElementById('exFont').value = ayarlar.font || 12;
        if(document.getElementById('exTitleFont')) document.getElementById('exTitleFont').value = ayarlar.titleFont || 24;
        if(document.getElementById('exFontAilesi') && ayarlar.fontAilesi) document.getElementById('exFontAilesi').value = ayarlar.fontAilesi;
        
        if(document.getElementById('exColTarih')) document.getElementById('exColTarih').checked = ayarlar.colTarih !== false;
        if(document.getElementById('exColTur')) document.getElementById('exColTur').checked = ayarlar.colTur !== false;
        if(document.getElementById('exColAciklama')) document.getElementById('exColAciklama').checked = ayarlar.colAciklama !== false;
        if(document.getElementById('exColBorc')) document.getElementById('exColBorc').checked = ayarlar.colBorc !== false;
        if(document.getElementById('exColAlacak')) document.getElementById('exColAlacak').checked = ayarlar.colAlacak !== false;
        if(document.getElementById('exColBakiye')) document.getElementById('exColBakiye').checked = ayarlar.colBakiye !== false;
        if(document.getElementById('exAyrintili')) document.getElementById('exAyrintili').checked = ayarlar.ayrintili === true;
    }
    anlikEkstreGuncelle();
}

function ekstreVarsayilanAyarlar() {
    document.getElementById('exZoom').value = 100;
    document.getElementById('exKagitTipi').value = 'A4';
    document.getElementById('exFont').value = 12;
    document.getElementById('exTitleFont').value = 24;
    document.getElementById('exFontAilesi').value = "Arial, sans-serif";
    document.getElementById('exColTarih').checked = true;
    document.getElementById('exColTur').checked = true;
    document.getElementById('exColAciklama').checked = true;
    document.getElementById('exColBorc').checked = true;
    document.getElementById('exColAlacak').checked = true;
    document.getElementById('exColBakiye').checked = true;
    if(document.getElementById('exAyrintili')) document.getElementById('exAyrintili').checked = false;
    anlikEkstreGuncelle();
}

function ekstreAyarlariniKaydet() {
    const ayarlar = {
        zoom: document.getElementById('exZoom').value,
        kagitTipi: document.getElementById('exKagitTipi').value,
        font: document.getElementById('exFont').value,
        titleFont: document.getElementById('exTitleFont').value,
        fontAilesi: document.getElementById('exFontAilesi') ? document.getElementById('exFontAilesi').value : "Arial, sans-serif",
        colTarih: document.getElementById('exColTarih').checked,
        colTur: document.getElementById('exColTur').checked,
        colAciklama: document.getElementById('exColAciklama').checked,
        colBorc: document.getElementById('exColBorc').checked,
        colAlacak: document.getElementById('exColAlacak').checked,
        colBakiye: document.getElementById('exColBakiye').checked,
        ayrintili: document.getElementById('exAyrintili') ? document.getElementById('exAyrintili').checked : false
    };
    localStorage.setItem('ekstreAyarlari', JSON.stringify(ayarlar));
    alert("✅ Ekstre ayarları (Yazı Tipi Dahil) kalıcı olarak kaydedildi!");
}

function anlikEkstreGuncelle() {
    if (!aktifYazdirmaVerisi || !aktifYazdirmaVerisi.islemler) return;

    const zoom = document.getElementById('exZoom').value;
    const kagitTipi = document.getElementById('exKagitTipi').value;
    const tFont = document.getElementById('exFont').value;
    const titleFont = document.getElementById('exTitleFont').value;
    const fontAilesi = document.getElementById('exFontAilesi') ? document.getElementById('exFontAilesi').value : "Arial, sans-serif";
    const basTarih = document.getElementById('exBasTarih').value;
    const bitTarih = document.getElementById('exBitTarih').value;
    const ayrintili = document.getElementById('exAyrintili') ? document.getElementById('exAyrintili').checked : false;

    const showTarih = document.getElementById('exColTarih').checked;
    const showTur = document.getElementById('exColTur').checked;
    const showAciklama = document.getElementById('exColAciklama').checked;
    const showBorc = document.getElementById('exColBorc').checked;
    const showAlacak = document.getElementById('exColAlacak').checked;
    const showBakiye = document.getElementById('exColBakiye').checked;

    if(document.getElementById('lblExZoom')) document.getElementById('lblExZoom').innerText = zoom + "%";
    if(document.getElementById('lblExFont')) document.getElementById('lblExFont').innerText = tFont + "px";
    if(document.getElementById('lblExTitleFont')) document.getElementById('lblExTitleFont').innerText = titleFont + "px";

    const kagit = document.getElementById('ekstreKagidi');
    kagit.style.transform = `scale(${zoom / 100})`;
    kagit.style.width = (kagitTipi === 'A4') ? "210mm" : kagitTipi;

    let isKasa = aktifYazdirmaTipi === 'kasa';

    // İşlemleri her zaman tarih sırasına diz (Eskiden Yeniye)
    let tumIslemler = [...aktifYazdirmaVerisi.islemler];
    tumIslemler.sort((a, b) => akilliTarihCevir(a.Tarih) - akilliTarihCevir(b.Tarih));

    let basTS = basTarih ? new Date(basTarih + "T00:00:00").getTime() : 0;
    let bitTS = bitTarih ? new Date(bitTarih + "T23:59:59").getTime() : 4102444800000;

    let devredenBakiye = 0;
    let bakiye = 0;
    let toplamBorc = 0;
    let toplamAlacak = 0;
    let filtrelenmisIslemler = [];

    // Devreden Bakiye ve Tablo Hesaplaması
    tumIslemler.forEach(s => {
        let ts = akilliTarihCevir(s.Tarih);
        let islemBorc = 0, islemAlacak = 0;
        let t = parseFloat(s.Tutar) || 0;
        let tip = String(s.Tip || "").trim();
        let tipKucuk = tip.toLowerCase();

        if (isKasa) {
            // Kasa Mantığı: Kasa Giren (Borç) / Çıkan (Alacak)
            if (tip === 'Tahsilat' || tip === 'SatisMakbuz' || tipKucuk.includes('tahsilat')) {
                islemBorc = t;
            } else if (tip === 'Satis' && s.Yontem !== 'Veresiye') {
                islemBorc = t; // Nakit veya Kartlı Satış Kasaya Girer
            } else if (['Odeme', 'AlisFaturasi', 'Iade', 'İade'].includes(tip) || tipKucuk.includes('öde') || tipKucuk.includes('iade')) {
                islemAlacak = t; 
            } else if (tip === 'Satis') {
                islemBorc = t; 
            } else {
                islemAlacak = t;
            }
        } else {
            // Cari Mantığı
            if(['Veresiye', 'Satis', 'SatisFaturasi', 'BorcDekont', 'Odeme', 'SatisMakbuz', 'SatisMakbuzu', 'Satış Makbuz', 'Satis Makbuz', 'Satış Makbuzu'].includes(tip) || tipKucuk.includes('sat') || tipKucuk.includes('borc') || tipKucuk.includes('öde')) {
                islemBorc = t; 
            }
            else if(['Tahsilat', 'AlacakDekont', 'AlisFaturasi', 'Cek', 'Senet', 'Alim', 'Iade', 'İade', 'AlisMakbuz', 'AlisMakbuzu', 'Alış Makbuz', 'Alis Makbuz', 'Alış Makbuzu'].includes(tip) || (!tipKucuk.includes('sat') && !tipKucuk.includes('borc') && !tipKucuk.includes('öde'))) {
                islemAlacak = t; 
            }
        }

        if (ts < basTS) {
            devredenBakiye += (islemBorc - islemAlacak);
        } else if (ts >= basTS && ts <= bitTS) {
            filtrelenmisIslemler.push({ ...s, islemBorc, islemAlacak });
            toplamBorc += islemBorc;
            toplamAlacak += islemAlacak;
        }
    });

    bakiye = devredenBakiye;
    let baslikText = isKasa ? "GÜNLÜK KASA RAPORU EKSTRESİ" : aktifYazdirmaVerisi.musteri + " - CARİ HESAP EKSTRESİ";
    let borcBaslik = isKasa ? "Kasa Giriş (+)" : "Borç (Bize Borcu)";
    let alacakBaslik = isKasa ? "Kasa Çıkış (-)" : "Alacak (Ödediği)";

    let html = `<div style="text-align:center; font-weight:bold; font-size:${titleFont}px; margin-bottom:15px; padding-bottom:5px; border-bottom:2px solid #000; font-family: ${fontAilesi};">
        ${baslikText}
    </div>`;

    if (basTarih || bitTarih) {
        html += `<div style="text-align:center; font-size:${parseInt(tFont)-2}px; margin-bottom:10px; font-family: ${fontAilesi};"><b>Seçilen Dönem:</b> ${basTarih ? basTarih : 'Başlangıç'} / ${bitTarih ? bitTarih : 'Bugün'}</div>`;
    }

    html += `<table style="width:100%; border-collapse:collapse; font-size:${tFont}px; text-align:left; border:1px solid #ccc; font-family: ${fontAilesi};">
    <tr style="border-bottom:2px solid #000; font-weight:bold; background:#eee;">
        ${showTarih ? '<th style="padding:6px; border-right:1px solid #ccc;">Tarih</th>' : ''}
        ${showTur ? '<th style="padding:6px; border-right:1px solid #ccc;">İşlem Türü</th>' : ''}
        ${showAciklama ? '<th style="padding:6px; border-right:1px solid #ccc;">Açıklama & İşlem Detayı</th>' : ''}
        ${showBorc ? `<th style="padding:6px; text-align:right; border-right:1px solid #ccc;">${borcBaslik}</th>` : ''}
        ${showAlacak ? `<th style="padding:6px; text-align:right; border-right:1px solid #ccc;">${alacakBaslik}</th>` : ''}
        ${showBakiye ? '<th style="padding:6px; text-align:right;">Bakiye</th>' : ''}
    </tr>`;

    if (devredenBakiye !== 0) {
        html += `<tr style="border-bottom:1px solid #ccc; background:#f9f9f9; font-weight:bold;">
            <td colspan="${(showTarih?1:0) + (showTur?1:0) + (showAciklama?1:0)}" style="padding:6px; text-align:right; border-right:1px solid #ccc;">FİLTRE ÖNCESİ DEVREDEN BAKİYE:</td>
            ${showBorc ? `<td style="padding:6px; text-align:right; border-right:1px solid #ccc;"></td>` : ''}
            ${showAlacak ? `<td style="padding:6px; text-align:right; border-right:1px solid #ccc;"></td>` : ''}
            ${showBakiye ? `<td style="padding:6px; text-align:right;">${devredenBakiye.toFixed(2)}</td>` : ''}
        </tr>`;
    }

    filtrelenmisIslemler.forEach(s => {
        bakiye += (s.islemBorc - s.islemAlacak);
        let detayIcerik = "";
        if (s.Detay && Array.isArray(s.Detay)) {
            if (ayrintili) {
                detayIcerik = `<div style="font-weight:900; margin-bottom:4px;">${s.Tip} - ${s.Detay.length} Kalem Satış:</div>`;
                detayIcerik += `<ul style="margin:0; padding-left:15px; font-size:${parseInt(tFont)-1}px; color:#333; line-height: 1.4;">`;
                s.Detay.forEach(u => {
                    detayIcerik += `<li>${u.Adet}x ${u.Urun} <b>(${(u.Adet * Math.abs(u.Fiyat)).toFixed(2)} TL)</b></li>`;
                });
                detayIcerik += `</ul>`;
            } else {
                detayIcerik = `${s.Tip} - ${s.Detay.length} Kalem Ürün Satışı`;
            }
        } else {
            detayIcerik = s.Detay || s.Tip;
        }

        let borcRenk = isKasa ? '#2e7d32' : '#d32f2f'; // Kasada giriş Yeşil, Caride borç Kırmızı
        let alacakRenk = isKasa ? '#d32f2f' : '#2e7d32'; // Kasada çıkış Kırmızı, Caride alacak Yeşil

        html += `<tr style="border-bottom:1px solid #ccc;">
            ${showTarih ? `<td style="padding:6px; border-right:1px solid #ccc;">${s.Tarih.split(' ')[0]}</td>` : ''}
            ${showTur ? `<td style="padding:6px; border-right:1px solid #ccc;">${s.Tip}${s.Yontem ? ` (${s.Yontem})` : ''}</td>` : ''}
            ${showAciklama ? `<td style="padding:6px; border-right:1px solid #ccc;">${detayIcerik}</td>` : ''}
            ${showBorc ? `<td style="padding:6px; text-align:right; color:${borcRenk}; border-right:1px solid #ccc; font-weight:bold;">${s.islemBorc > 0 ? s.islemBorc.toFixed(2) : ''}</td>` : ''}
            ${showAlacak ? `<td style="padding:6px; text-align:right; color:${alacakRenk}; border-right:1px solid #ccc; font-weight:bold;">${s.islemAlacak > 0 ? s.islemAlacak.toFixed(2) : ''}</td>` : ''}
            ${showBakiye ? `<td style="padding:6px; text-align:right; font-weight:900;">${bakiye.toFixed(2)}</td>` : ''}
        </tr>`;
    });
    html += `</table>`;

    html += `
    <div style="margin-top:20px; border:2px solid #000; padding:15px; font-size:${parseInt(tFont)+2}px; display:flex; justify-content:space-between; background:#fafafa; font-family: ${fontAilesi};">
        <div style="line-height:1.6;">
            <div><b>DÖNEM İÇİ ${borcBaslik.toUpperCase()}:</b> ${toplamBorc.toFixed(2)} TL</div>
            <div><b>DÖNEM İÇİ ${alacakBaslik.toUpperCase()}:</b> ${toplamAlacak.toFixed(2)} TL</div>
        </div>
        <div style="text-align:right; font-weight:900; font-size:${parseInt(tFont)+6}px; display:flex; flex-direction:column; justify-content:center;">
            <div style="font-size:${parseInt(tFont)-1}px; color:#555; font-weight:bold; letter-spacing:1px; margin-bottom:4px;">GENEL GÜNCEL BAKİYE:</div>
            <span style="color:${bakiye > 0 ? (isKasa ? '#2e7d32' : '#d32f2f') : (isKasa ? '#d32f2f' : '#2e7d32')}">${Math.abs(bakiye).toFixed(2)} TL</span>
        </div>
    </div>`;
    kagit.innerHTML = html;
}

function finalEkstreYazdir() {
    const kagit = document.getElementById('ekstreKagidi');
    const icerik = kagit.innerHTML;
    const kagitTipi = document.getElementById('exKagitTipi').value;
    const fontAilesi = document.getElementById('exFontAilesi') ? document.getElementById('exFontAilesi').value : "Arial, sans-serif";

    let pageCss = "@page { size: auto; margin: 5mm; }";
    if (kagitTipi === '80mm') pageCss = "@page { size: 80mm auto; margin: 0; } body { width: 78mm; margin:0 auto; padding: 1mm;}";
    if (kagitTipi === '58mm') pageCss = "@page { size: 58mm auto; margin: 0; } body { width: 56mm; margin:0 auto; padding: 1mm;}";

    const win = window.open('', '', 'width=900,height=800');
    win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Ekstre Yazdır - ${aktifMusteriDetay}</title>
        <style>
            body { font-family: ${fontAilesi}; padding: 0; margin: 0; color: #000; }
            table { page-break-inside: auto; }
            tr { page-break-inside: avoid; page-break-after: auto; }
            thead { display: table-header-group; }
            tfoot { display: table-footer-group; }
            ${pageCss}
        </style>
    </head>
    <body>
        ${icerik}
    </body>
    </html>
    `);
    win.document.close();
    setTimeout(() => {
        win.focus();
        win.print();
        win.close();
    }, 800);
}
/* ========================================================================= */

/* --- CARİ SİLME FONKSİYONU --- */
async function cariyiSil() {
    // 1. Güvenlik Kontrolü: Kasa raporunda mıyız?
    if(aktifMuhasebeModu === 'Kasa') return alert("Günlük Kasa raporu silinemez. Sadece satış satırlarını silebilirsiniz.");
    
    // 2. Bir cari seçili mi?
    if(!aktifMusteriDetay) return;

    // 3. Onay İste
    if(!confirm(`⚠️ DİKKAT!\n\n"${aktifMusteriDetay}" isimli cari kartı ve bu kişiye ait TÜM GEÇMİŞ İŞLEMLERİ (Borç/Alacak) kalıcı olarak silmek üzeresiniz.\n\nBu işlem geri alınamaz!\n\nOnaylıyor musunuz?`)) return;

    // 4. Müşteri Listesinden Sil
    musteriler = musteriler.filter(m => m.ad !== aktifMusteriDetay);
    await dbSet("s_musteriler", musteriler);

    // 5. İşlem Geçmişinden (Satışlar/Ödemeler) Sil
    satislar = satislar.filter(s => s.Musteri !== aktifMusteriDetay);
    await dbSet("s_satislar", satislar);
    musteriEkraniniCanliGuncelle(); // EKLEYİN

    // 6. Ekranı Temizle ve Kapat
    document.getElementById("muhasebeBosAlan").style.display = "flex";
    document.getElementById("muhasebeDoluAlan").style.display = "none";
    aktifMusteriDetay = "";
    
    // 7. Sol Listeyi Yenile
    muhasebeListesiGetir();
    
    // 8. Eğer arka planda (satış ekranında) müşteri seçimi açıksa onu da yenile
    musteriYenile();

    alert("✅ Cari ve tüm kayıtları başarıyla silindi.");
}
async function urunKopyala() {
    // 1. Mevcut formdaki verileri al
    const kaynakUrun = {
        Urun: document.getElementById('editAd').value + " (KOPYA)",
        Fiyat: parseFloat(document.getElementById('editFiyat').value) || 0,
        AlisFiyati: parseFloat(document.getElementById('editAlis').value) || 0,
        Stok: parseFloat(document.getElementById('editStok').value) || 0,
        Resim: document.getElementById('editResim').value,
        // Kategorileri aynen kopyala
        Kategori1: document.getElementById('editKat1').value.toUpperCase(),
        Kategori2: document.getElementById('editKat2').value.toUpperCase(),
        Kategori3: document.getElementById('editKat3').value.toUpperCase(),
        Kategori4: document.getElementById('editKat4').value.toUpperCase(),
        Kategori5: document.getElementById('editKat5').value.toUpperCase(),
        Kategori6: document.getElementById('editKat6').value.toUpperCase(),
        Kategori7: document.getElementById('editKat7').value.toUpperCase(),
        Sira: 9999
    };
    
    // 2. Rastgele yeni bir barkod oluştur
    const yeniBarkod = "" + Math.floor(Math.random() * 100000);
    kaynakUrun.Barkod = yeniBarkod;
    kaynakUrun._searchIndex = (kaynakUrun.Urun + " " + yeniBarkod).toLowerCase();
    
    // 3. Onay ve Kayıt
    if(confirm(`Bu ürün kopyalanıp yeni bir barkod (${yeniBarkod}) ile oluşturulacak. Onaylıyor musunuz?`)) {
        try {
            urunler.push(kaynakUrun);
            await dbSet("s_urunler", urunler);
            
            // Mevcut düzenleme penceresini kapat
            modalKapat('modalUrunDuzenle');
            
            // Kullanıcıya kısa bir bilgi ver (İstersen bunu kaldırabilirsin)
            // alert(`✅ Ürün Kopyalandı! Yeni ürün düzenleme ekranı açılıyor...`);
            
            // Arayüzü güncelle (Listeleri yenile)
            arayuzGuncelle();
            
            if(document.getElementById('modalUrunYonetimi').style.display !== 'none') {
                urunListesiYenile(urunYonetimSayfa);
            }

            // --- KRİTİK NOKTA BURASI ---
            // 300ms bekleyip YENİ OLUŞAN ürünün düzenleme ekranını açıyoruz.
            // Böylece ürünü aramak zorunda kalmıyorsun.
            setTimeout(() => {
                urunDuzenleAc(null, yeniBarkod);
            }, 300);

        } catch(e) {
            alert("Kopyalama Hatası: " + e.message);
        }
    }
}
// --- EXCEL MODU İÇİN GECİKMELİ ARAMA (ODAK KAYMASINI ÖNLER) ---
let urunYonetimTimer;

function gecikmeliUrunYenile(val) {
    // Eğer hali hazırda bir sayım varsa iptal et (yani barkod okuyucu hala yazıyor)
    clearTimeout(urunYonetimTimer);
    
    // 300 milisaniye (0.3 saniye) bekle, eğer başka tuşa basılmazsa tabloyu yenile
    urunYonetimTimer = setTimeout(() => {
        // Arama kutusuna yazılan değeri filtreleme fonksiyonuna gönder
        // (Bu fonksiyon zaten script.js içinde var, sadece çağırma şeklimizi değiştirdik)
        urunListesiYenile(1);
    }, 300);
}


/* --- OTOMATİK KAR HESAPLAMA SİSTEMİ --- */
function otoHesapla(mod, kaynak) {
    // ID Belirleme (newAlis veya editAlis gibi)
    const elAlis = document.getElementById(mod + "Alis");
    const elKar = document.getElementById(mod + "Kar");
    const elSatis = document.getElementById(mod + "Fiyat");

    let alis = parseFloat(elAlis.value);
    let kar = parseFloat(elKar.value);
    let satis = parseFloat(elSatis.value);

    // Kaynak: Hangi kutuya yazı yazılıyorsa ona göre diğerlerini hesapla
    
    // 1. Durum: Alış Fiyatı veya Kar Oranı girilirse -> Satışı Hesapla
    if (kaynak === 'alis' || kaynak === 'kar') {
        if (!isNaN(alis) && !isNaN(kar)) {
            // Formül: Alış * (1 + Kar/100)
            let yeniSatis = alis * (1 + (kar / 100));
            elSatis.value = yeniSatis.toFixed(2);
        }
    }
    
    // 2. Durum: Satış Fiyatı elle girilirse -> Kar Oranını bul
    else if (kaynak === 'satis') {
        if (!isNaN(alis) && !isNaN(satis) && alis > 0) {
            // Formül: ((Satış - Alış) / Alış) * 100
            let yeniKar = ((satis - alis) / alis) * 100;
            elKar.value = yeniKar.toFixed(1); // Virgülden sonra 1 hane (Örn: 25.5)
        }
    }
}
/* --- TAM EKRAN YÖNETİMİ --- */
function tamEkran() {
    // 1. ANA EKRANI (ADMİN) TAM EKRAN YAP / ÇIK
    if (!document.fullscreenElement) {
        // Tam ekran değilse -> Tam Ekran Yap
        document.documentElement.requestFullscreen().catch((err) => {
            console.error(`Tam ekran hatası: ${err.message}`);
        });
    } else {
        // Zaten tam ekransa -> Çık
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }

    // 2. MÜŞTERİ EKRANINI MAKSiMİZE ET (GENİŞLET)
    if (musterWindow && !musterWindow.closed) {
        try {
            // Müşteri ekranını öne getir
            musterWindow.focus();
            
            // Pencereyi ekranın sol üst köşesine taşı ve sığdır
            musterWindow.moveTo(0, 0);
            
            // Tarayıcı kısıtlamaları yüzünden tam 'F11' komutu verilemez ama
            // 'resizeTo' komutu ile ekranı kaplaması sağlanır.
            musterWindow.resizeTo(screen.availWidth, screen.availHeight);
            
        } catch (e) {
            
        }
    }
}
function googleGorselAra(inputId) {
    const query = document.getElementById(inputId).value;
    if(!query) return alert("Ürün adı giriniz.");
    window.open('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(query), '_blank');
}

function updateGridPreview() {
    // Slider değerlerini al
    const nameSize = document.getElementById("rngGridNameSize").value;
    const priceSize = document.getElementById("rngGridPriceSize").value;

    // Label'ları güncelle
    document.getElementById("valGridNameSize").innerText = nameSize + "px";
    document.getElementById("valGridPriceSize").innerText = priceSize + "px";

    // CSS Değişkenlerini Güncelle (Anlık etki için)
    document.documentElement.style.setProperty('--grid-name-size', nameSize + 'px');
    document.documentElement.style.setProperty('--grid-price-size', priceSize + 'px');
}
/* --- EKSİK OLAN FİYAT ARAŞTIRMA VE GÜNCELLENMİŞ RESİM ARAMA FONKSİYONLARI --- */

// --- PİYASA FİYATI ARA ---
function piyasaFiyatıAra(inputIdAd, inputIdBar) {
    // 1. Ürün Adını Almaya Çalış
    let elementAd = document.getElementById(inputIdAd);
    let query = elementAd ? elementAd.value.trim() : "";

    // 2. Eğer ürün adı boşsa ve Barkod ID'si gönderildiyse, Barkodu al
    if (!query && inputIdBar) {
        let elementBar = document.getElementById(inputIdBar);
        if (elementBar) query = elementBar.value.trim();
    }

    // 3. Hala boşsa uyarı ver
    if (!query) {
        alert("Lütfen önce ürün adı veya barkod giriniz.");
        return;
    }

    // 4. Google Alışveriş sekmesinde ara ve yeni sekmede aç (_blank)
    const url = 'https://www.google.com/search?tbm=shop&q=' + encodeURIComponent(query);
    window.open(url, '_blank');
}

// --- GOOGLE RESİM ARA (Barkod Destekli ve Yeni Sekme) ---
window.googleGorselAra = function(inputIdAd, inputIdBar) {
    // 1. Ürün Adını Al
    let elementAd = document.getElementById(inputIdAd);
    let query = elementAd ? elementAd.value.trim() : "";

    // 2. İsim yoksa Barkoda bak
    if (!query && inputIdBar) {
        let elementBar = document.getElementById(inputIdBar);
        if (elementBar) query = elementBar.value.trim();
    }

    // 3. Kontrol
    if(!query) {
        alert("Aranacak ürün adı veya barkod bulunamadı.");
        return;
    }

    // 4. Google Görsellerde ara ve yeni sekmede aç (_blank)
    window.open('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(query), '_blank');
}


let manuelEksikler = [];
let aktifEksikSekme = 'otomatik';

async function eksiklerModaliAc() {
    // Veriler başlangıçta yüklendiği için burada sadece modalı açıp listeyi yeniliyoruz
    modalAc('modalEksikler');
    eksikListesiYenile();
}

function eksikSekmeDegis(sekme) {
    aktifEksikSekme = sekme;
    
    // Tüm sekmelerden aktif (mavi) rengini temizle
    const container = document.getElementById('eksikTabsContainer');
    if (container) {
        const butonlar = container.querySelectorAll('.filter-btn');
        butonlar.forEach(btn => btn.classList.remove('active'));
    }

    // Sadece tıklanan sekmeyi aktif (mavi) yap
    const seciliBtn = document.getElementById('btnEksik_' + sekme);
    if(seciliBtn) {
        seciliBtn.classList.add('active');
    }

    // "otomatik" sekmesi dışındaki tüm kendi listelerimizde yazı giriş alanını göster
    document.getElementById('eksikManuelGiris').style.display = (sekme === 'otomatik' ? 'none' : 'flex');
    
    eksikListesiYenile();
}

// 1. Ürünü Hangi Sekmedeysek Oraya Ekleyen Kod
async function manuelEksikEkle() {
    const ad = document.getElementById('inpEksikAd').value.trim();
    const miktar = document.getElementById('inpEksikMiktar').value.trim();
    if(!ad) return alert("Lütfen ürün adı girin!");

    manuelEksikler.push({
        id: Date.now(),
        ad: ad,
        miktar: miktar || "Belirtilmedi",
        tarih: new Date().toLocaleDateString(),
        liste: aktifEksikSekme // <--- İŞTE SIR BURADA: Hangi sekmedeyse (Liste 1, Liste 2) o etiketi yapıştırır!
    });

    await dbSet("s_manuelEksikler", manuelEksikler);
    document.getElementById('inpEksikAd').value = "";
    document.getElementById('inpEksikMiktar').value = "";
    eksikListesiYenile();
}

// 2. Sadece Aktif Sekmeye Ait Olanları Ekranda Gösteren Kod
function eksikListesiYenile() {
    const container = document.getElementById('eksikListeAlani');
    let html = `<table class="v-table"><thead><tr>
        <th style="width:40px">Seç</th>
        <th>Ürün Adı</th>
        <th style="width:120px">Sipariş Adedi</th>
        <th style="text-align:right">İşlem</th>
    </tr></thead><tbody>`;

    if (aktifEksikSekme === 'otomatik') {
        const tukenenler = urunler.filter(u => u.StokDisi === true);
        tukenenler.forEach((u, index) => {
            html += `<tr>
                <td><input type="checkbox" class="eksik-check" id="check-auto-${index}" data-ad="${u.Urun}" data-miktar="Belirtilmedi" style="width:20px; height:20px;"></td>
                <td style="font-weight:bold; color:var(--danger)">${u.Urun}</td>
                <td>
                    <input type="text" placeholder="Adet..." 
                        style="width:80px; padding:5px; border-radius:5px; border:1px solid #ccc;"
                        oninput="document.getElementById('check-auto-${index}').setAttribute('data-miktar', this.value)">
                </td>
                <td style="text-align:right">
                    <button onclick="urunDuzenleAc(null, '${u.Barkod}')" style="background:var(--info); color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">🔍 Git</button>
                </td>
            </tr>`;
        });
    } else {
        // YENİ SİSTEM: Tüm ürünleri değil, SADECE açık olan sekmeye ait ürünleri filtreleyip gösterir
        const buListe = manuelEksikler.filter(e => (e.liste || 'manuel') === aktifEksikSekme);

        buListe.forEach((e) => {
            html += `<tr>
                <td><input type="checkbox" class="eksik-check" id="check-man-${e.id}" data-ad="${e.ad}" data-miktar="${e.miktar}" style="width:20px; height:20px;"></td>
                <td style="font-weight:bold;">${e.ad}</td>
                <td>
                    <input type="text" value="${e.miktar}" 
                        style="width:80px; padding:5px; border-radius:5px; border:1px solid #ccc;"
                        oninput="document.getElementById('check-man-${e.id}').setAttribute('data-miktar', this.value)">
                </td>
                <td style="text-align:right">
                    <button onclick="manuelEksikSil(${e.id})" style="background:var(--danger); color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">🗑️ Sil</button>
                </td>
            </tr>`;
        });
    }

    html += `</tbody></table>`;
    container.innerHTML = html;
}

async function manuelEksikSil(id) {
    manuelEksikler = manuelEksikler.filter(e => e.id !== id);
    await dbSet("s_manuelEksikler", manuelEksikler);
    eksikListesiYenile();
}



function whatsappSiparisiGonder() {
    const secilenler = document.querySelectorAll('.eksik-check:checked');
    if(secilenler.length === 0) return alert("Lütfen önce listeden ürün seçin!");
    let mesaj = `🚀 *SİPARİŞ LİSTESİ - ${new Date().toLocaleDateString()}*\n\n`;
    secilenler.forEach((el, index) => {
        const urunAd = el.getAttribute('data-ad');
        const urunMiktar = el.getAttribute('data-miktar'); 
        mesaj += `${index + 1}. *${urunAd}* - ${urunMiktar} ADET\n`;
    });
    mesaj += `\n NİZAM TAVUK MARKET.`;
    const wpUrl = `https://wa.me/?text=${encodeURIComponent(mesaj)}`;
    window.open(wpUrl, '_blank');
}

// YENİ OPTİMİZE EDİLMİŞ SENKRONİZASYON (Ağ, Dokunmatik ve Eşzamanlılık Çözüldü)
// YENİ OPTİMİZE EDİLMİŞ SENKRONİZASYON (Ağ, Dokunmatik ve Eşzamanlılık Çözüldü - V2)
setInterval(async () => {
    const loader = document.getElementById('loadingOverlay');
    if (loader && loader.style.display === 'flex') return;
    
    try {
        // 1. ADIM: SADECE KÜÇÜCÜK BİR SÜRÜM BİLGİSİ İSTİYORUZ (Ağı %99 Rahatlatır)
        const agSurumu = await dbGet("s_surum_bilgisi");
        
        // Ağda hiç değişiklik olmamışsa veya biz zaten güncelsek HİÇBİR ŞEY YAPMA, SİSTEMİ YORMA!
        if (!agSurumu || agSurumu === sdrSistemSurumu) return;

        // 2. ADIM: EĞER BURAYA GEÇTİYSE DİĞER BİLGİSAYAR BİR İŞLEM YAPMIŞTIR (Fiyat değişmiş, resim eklenmiş vs.)
        // Artık gönül rahatlığıyla yeni verileri çekebiliriz çünkü GERÇEKTEN bir şeyler değişmiş.
        const yeniUrunler = await dbGet("s_urunler");
        const yeniMusteriler = await dbGet("s_musteriler");
        const yeniSatislar = await dbGet("s_satislar");

        if (yeniUrunler === null || yeniMusteriler === null || yeniSatislar === null) return;
        if (loader && loader.style.display === 'flex') return;

        // Yeni verileri hafızaya alıyoruz
        urunler = yeniUrunler;
        musteriler = yeniMusteriler;
        satislar = yeniSatislar;
        
        // Kendi sürümümüzü ağdaki güncel sürüme eşitliyoruz ki sürekli tekrar çekmesin
        sdrSistemSurumu = agSurumu;

        const activeEl = document.activeElement;
        const isTyping = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA');
        
        const isModalOpen = (id) => {
            const m = document.getElementById(id);
            return m && (m.style.display === 'block' || m.style.display === 'flex');
        };

        const muhasebeAnaAcik = isModalOpen('modalMuhasebeAna');
        const cariDetayAcik = isModalOpen('modalMusteriDetay');
        const urunYonetimiAcik = isModalOpen('modalUrunYonetimi');

        // A) Müşteri Detay Ekranı Açıksa (Cari işlemler anında düşer)
        if (cariDetayAcik && aktifMusteriDetay) {
            if (!isTyping) musteriDetayAc(aktifMusteriDetay);
        }
        // B) Muhasebe Ana Ekranı Açıksa
        if (muhasebeAnaAcik) {
            if (!isTyping) {
                const muhDolu = document.getElementById("muhasebeDoluAlan");
                if (aktifMusteriDetay && muhDolu && muhDolu.style.display !== 'none') {
                    muhasebeDetayGetir(aktifMusteriDetay);
                } else {
                    if (typeof muhasebeListesiGetir === "function") muhasebeListesiGetir();
                }
            }
        }
        // C) Toplu Ürün Yönetimi Ekranı Açıksa
        if (urunYonetimiAcik) {
            if (!isTyping) urunListesiYenile(urunYonetimSayfa);
        }

        // D) ANA EKRAN (HİÇBİR PENCERE AÇIK DEĞİLSE EKRANI GÜNCELLE)
        let hicPencereYok = true;
        document.querySelectorAll('.modal').forEach(m => {
            if (m.style.display === 'block' || m.style.display === 'flex') {
                hicPencereYok = false;
            }
        });

        if (hicPencereYok) {
            arayuzGuncelle();
            musteriYenile();
        }

    } catch (e) {
        // Hata durumunda sessizce geç
    }
}, 3000); // SÜRE 3 SANİYEYE DÜŞTÜ: Artık kasma yapmadığı için her 3 saniyede bir tetiklenebilir, anında senkronize olur!

async function cekSenetKaydet() {
    const tur = document.getElementById("cs_tur").value; // Cek veya Senet
    const yon = document.getElementById("cs_yon").value; // Alinan veya Verilen
    const vade = document.getElementById("cs_vade").value;
    const banka = document.getElementById("cs_banka").value || "";
    const evrakNo = document.getElementById("cs_no").value || "";
    const tutar = parseFloat(document.getElementById("cs_tutar").value);

    if (isNaN(tutar) || tutar <= 0) return alert("Geçerli bir tutar girin.");
    if (!vade) return alert("Vade tarihi seçin.");

    // Yöne göre Tip belirleme (Bakiye matematiğine uyması için)
    // Alınan Çek = Tahsilat (Bakiye düşer)
    // Verilen Çek = Ödeme (Bakiye artar, biz borçlanırız)
    const islemTipi = yon === 'Alinan' ? 'Tahsilat' : 'Odeme';
    const aciklama = `${yon === 'Alinan' ? 'Alınan' : 'Verilen'} ${tur} - Vade: ${vade} | No: ${evrakNo} | Banka: ${banka}`;

    const yeniIslem = {
        Tarih: new Date().toLocaleString(),
        Musteri: aktifMusteriDetay,
        Tutar: tutar,
        Tip: islemTipi,
        Yontem: tur.toUpperCase(),
        Detay: aciklama,
        Vade: vade
    };

    satislar.push(yeniIslem);
    await dbSet("s_satislar", satislar);

    modalKapat("modalCekSenet");
    muhasebeDetayGetir(aktifMusteriDetay);
    muhasebeListesiGetir();
    alert("✅ Çek/Senet Kaydedildi.");
}
let df_kalemler = [];

function detayliFaturaAc(tur) {
    document.getElementById("df_tur").value = tur;
    document.getElementById("df_baslik").innerText = 
        tur === 'AlisFaturasi' ? '🚛 DETAYLI MAL ALIM FATURASI' : '📝 DETAYLI SATIŞ FATURASI';
    document.getElementById("df_evrakNo").value = "";
    document.getElementById("df_tarih").value = new Date().toISOString().split('T')[0];
    
    // YENİ: Alış Fiyatı kutusunu sadece Alım Faturasında göster, Satış Faturasında gizle
    const alisKutusu = document.getElementById("df_alisKutusu");
    if (alisKutusu) {
        if(tur === 'AlisFaturasi') {
            alisKutusu.style.display = "block";
        } else {
            alisKutusu.style.display = "none";
        }
    }

    // Görsel arama sistemi kullanıldığı için element varsa doldurur, yoksa sistemi çökertmez
    const dl = document.getElementById("df_urunListesi");
    if(dl) dl.innerHTML = urunler.map(u => `<option value="${u.Barkod}">${u.Urun}</option>`).join('');

    // Fiyat kutularını sıfırla
    if(document.getElementById("df_alisFiyat")) document.getElementById("df_alisFiyat").value = "";
    if(document.getElementById("df_satisFiyat")) document.getElementById("df_satisFiyat").value = "";
    if(document.getElementById("df_urunArama")) document.getElementById("df_urunArama").value = "";

    df_kalemler = [];
    df_TabloCiz();
    modalAc('modalDetayliFatura');
    
    // Açıldığında imleci arama yerine bırakır
    setTimeout(() => document.getElementById("df_urunArama").focus(), 100);
}

function cariDirektSatisAc() {
    document.getElementById("cds_CariAd").innerText = aktifMusteriDetay;
    cds_SepetData = [];
    cds_SepetCiz();
    
    const dl = document.getElementById("cds_UrunListesi");
    if(dl) dl.innerHTML = urunler.map(u => `<option value="${u.Barkod}">${u.Urun} - ${u.Fiyat} TL</option>`).join('');
    
    modalAc('modalCariDirektSatis');
    setTimeout(() => document.getElementById("cds_Barkod").focus(), 100);
}



window.df_GorselUrunSec = function(barkod) {
    const urun = urunler.find(u => {
        let bList = String(u.Barkod || "").split(',').map(b => b.trim());
        return bList.includes(barkod) || u.Barkod === barkod;
    });
    if(urun) {
        let input = document.getElementById("df_urunArama");
        input.value = urun.Urun;
        input.dataset.barkod = urun.Barkod; // ÇÖZÜM 1: Ürünün barkodunu hafızaya alıyoruz ki Ekle butonu ürünü tanısın
        
        if(document.getElementById("df_alisFiyat")) document.getElementById("df_alisFiyat").value = urun.AlisFiyati || 0;
        if(document.getElementById("df_satisFiyat")) document.getElementById("df_satisFiyat").value = urun.Fiyat || 0;
        
        document.getElementById("df_adet").value = 1;
        if(document.getElementById("df_aramaSonuc")) document.getElementById("df_aramaSonuc").innerHTML = ""; // Listeyi gizle
        document.getElementById("df_adet").focus();
    }
}

// ÇÖZÜM 3: Hata vermemesi için diziyi en başta global olarak güvenceye alıyoruz


async function df_SatirEkle() {
    const urunAramaInput = document.getElementById("df_urunArama");
    const urunAd = urunAramaInput ? urunAramaInput.value.trim() : "";
    
    const adetInput = document.getElementById("df_adet");
    const adet = adetInput ? parseFloat(adetInput.value) : 0;
    
    const alisFiyatInput = document.getElementById("df_alisFiyat");
    const alisFiyat = alisFiyatInput ? parseFloat(alisFiyatInput.value) || 0 : 0;
    
    const satisFiyatInput = document.getElementById("df_satisFiyat");
    const satisFiyat = satisFiyatInput ? parseFloat(satisFiyatInput.value) || 0 : 0;
    
    const iskInput = document.getElementById("df_isk");
    const isk = iskInput ? parseFloat(iskInput.value) || 0 : 0;
    
    const kdvInput = document.getElementById("df_kdv");
    const kdv = kdvInput ? parseFloat(kdvInput.value) || 0 : 0;
    
    const turInput = document.getElementById("df_tur");
    const isAlis = turInput ? turInput.value === 'AlisFaturasi' : false;
    
    if(!urunAd || isNaN(adet) || adet <= 0) return alert("Lütfen ürün ve geçerli adet girin.");
    
    // Hangi faturadaysak baz fiyatı o belirliyor
    const bazFiyat = isAlis ? alisFiyat : satisFiyat;

    // 1. Önce iskontolu birim fiyatı bulalım
    const iskontoluBirimFiyat = bazFiyat * (1 - (isk / 100));

    // 2. KDV'yi iskontolu fiyat üzerinden hesaplayalım
    const kdvDahilBirimFiyat = iskontoluBirimFiyat * (1 + (kdv / 100));

    // 3. Satır toplamını hesaplayalım
    const satirToplam = adet * kdvDahilBirimFiyat;
    
    
    if (typeof df_kalemler === 'undefined') df_kalemler = [];
    df_kalemler.push({ 
        Urun: urunAd, 
        Adet: adet, 
        KDVsizFiyat: iskontoluBirimFiyat, 
        Iskonto: isk, 
        KDV: kdv, 
        SatirToplam: satirToplam,
        Fiyat: kdvDahilBirimFiyat  // <-- EKSİK OLAN BUYDU, EKLENDİ
    });
    
    // Eklendikten sonra kutuları güvenli bir şekilde temizle
    if (urunAramaInput) {
        urunAramaInput.value = "";
        urunAramaInput.dataset.barkod = ""; // Barkod hafızasını da sil ki bir sonraki ürüne karışmasın
    }
    if (adetInput) adetInput.value = "";
    if (alisFiyatInput) alisFiyatInput.value = "";
    if (satisFiyatInput) satisFiyatInput.value = "";
    if (iskInput) iskInput.value = "0";
    
    if (urunAramaInput) urunAramaInput.focus();
    df_TabloCiz();
}

function df_SatirSil(index) {
    df_kalemler.splice(index, 1);
    df_TabloCiz();
}

function df_TabloCiz() {
    let genelToplam = 0;
    const tbody = document.getElementById("df_satirlar");
    
    tbody.innerHTML = df_kalemler.map((k, i) => {
        genelToplam += k.SatirToplam;
        return `<tr>
            <td style="text-align:left; font-weight:bold;">${k.Urun}</td>
            <td>${k.Adet}</td>
            <td style="text-align:right;">${k.KDVsizFiyat.toFixed(2)} TL</td>
            <td style="text-align:center; color:red;">%${k.Iskonto}</td> <td style="text-align:center;">%${k.KDV}</td>
            <td style="text-align:right; font-weight:bold;">${k.SatirToplam.toFixed(2)} TL</td>
            <td><button onclick="df_SatirSil(${i})" style="color:red; background:none; border:none; cursor:pointer;">🗑️</button></td>
        </tr>`;
    }).join('');
    
    document.getElementById("df_genelToplam").innerText = genelToplam.toFixed(2) + " TL";
}

async function df_FaturayiKaydet() {
    if(df_kalemler.length === 0) return alert("Faturaya hiç ürün eklenmedi!");
    
    let genelToplam = 0;
    df_kalemler.forEach(k => genelToplam += parseFloat(k.SatirToplam || 0));

    const evrakNo = document.getElementById("df_evrakNo").value;
    const tip = document.getElementById("df_tur").value;
    let aciklama = `${evrakNo ? 'Evrak: '+evrakNo : ''} Detaylı Fatura (${df_kalemler.length} Kalem)`;

    // Stokları Güvenli Matematik ile Güncelle
    df_kalemler.forEach(kalem => {
        let gercekUrun = urunler.find(u => u.Urun === kalem.Urun || (kalem.Barkod && u.Barkod === kalem.Barkod));
        if(gercekUrun) {
            // Hem mevcut stoğu hem de eklenecek adeti kesinlikle sayıya (Float) çeviriyoruz
            let mevcutStok = parseFloat(gercekUrun.Stok) || 0;
            let islemAdeti = parseFloat(kalem.Adet) || 0;
            
            // Eğer işlem tipi Mal Alım ise Stoğu ARTIR
            if(tip === 'AlisFaturasi' || tip.toLowerCase().includes('ali')) {
                gercekUrun.Stok = mevcutStok + islemAdeti;
            } 
            // Eğer işlem tipi Satış veya Veresiye ise Stoğu DÜŞ
            else if(tip === 'SatisFaturasi' || tip === 'Veresiye' || tip.toLowerCase().includes('sat')) {
                gercekUrun.Stok = mevcutStok - islemAdeti;
            }
        }
    });
    
    await dbSet("s_urunler", urunler); // Stokları başarıyla kaydet

    const yeniIslem = {
        Tarih: new Date().toLocaleString(), 
        Musteri: aktifMusteriDetay,
        Tutar: genelToplam,
        Tip: tip,
        Yontem: 'Belge',
        Detay: df_kalemler,
        Aciklama: aciklama,
        EvrakNo: evrakNo
    };

    satislar.push(yeniIslem);
    await dbSet("s_satislar", satislar);

    modalKapat('modalDetayliFatura');
    muhasebeDetayGetir(aktifMusteriDetay);
    muhasebeListesiGetir();
    arayuzGuncelle();
    alert("✅ Detaylı Fatura başarıyla kaydedildi ve stoklar hatasız şekilde güncellendi.");
}
let cds_SepetData = [];

function cds_ModalAc(cariAd) {
    aktifCari = cariAd;
    document.getElementById("cds_CariAdTitle").innerText = cariAd + " - Direkt Satış";
    cds_SepetData = [];
    cds_SepetCiz();
    // Eski liste doldurma kodu iptal edildi, görsel arama motoru devrede.
    document.getElementById("cds_Barkod").value = ""; 
    document.getElementById("cds_aramaSonuc").innerHTML = ""; 
    document.getElementById("cds_Modal").style.display = "flex";
    setTimeout(() => document.getElementById("cds_Barkod").focus(), 100); // Açılınca otomatik imleci arama kutusuna koy
}

// =========================================================================
// MUHASEBE, FATURA VE İŞLEM DETAYI İÇİN GÖRSEL ÜRÜN SEÇME MOTORU V2
// =========================================================================

// =========================================================================
// MUHASEBE, FATURA VE İŞLEM DETAYI İÇİN GÖRSEL ÜRÜN SEÇME MOTORU V2
// =========================================================================

function muhasebeGorselAramaCiz(kelime, divId, selectCallbackName) {
    let container = document.getElementById(divId);
    if (!container) return;

    // Arama kutusu boşsa sonuç ekranını temizle
    if (!kelime || kelime.trim() === "") {
        container.innerHTML = "";
        return;
    }

    // ÇÖZÜM 1: TÜRKÇE KARAKTER DESTEĞİ VE ÇOKLU KELİME ARAMA
    // JavaScript'in normal .toLowerCase() fonksiyonu "I", "İ" gibi harfleri bozar.
    // toLocaleLowerCase('tr-TR') kullanarak bunu çözüyoruz ve kelimeleri tek tek ayırıyoruz.
    const searchTerms = String(kelime).toLocaleLowerCase('tr-TR').split(' ').filter(t => t !== '');

    // ÇÖZÜM 2: LİMİTİ 100'E ÇIKARDIK (Eskiden 24'tü)
    let list = urunler.filter(u => {
        const productName = String(u.Urun || "").toLocaleLowerCase('tr-TR');
        const productBarkod = String(u.Barkod || "").toLocaleLowerCase('tr-TR');
        
        // Aranan HER kelimenin ürün adında veya barkodunda geçmesini zorunlu tut
        // (Böylece isim sırası karışık olsa bile bulur)
        return searchTerms.every(term => productName.includes(term) || productBarkod.includes(term));
    }).slice(0, 100);

    // Kutu (Grid) yapısının başlangıcı
    let html = `<div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap:10px; padding:15px;">`;

    // Ürün Kartları
    list.forEach(u => {
        let resimUrl = u.Resim || u.Gorsel;
        let gorsel = (resimUrl && resimUrl.length > 20) ? `<img src="${resimUrl}" style="width:100%; height:80px; object-fit:contain; border-radius:6px; margin-bottom:5px;">` : `<div style="width:100%; height:80px; background:#f1f5f9; display:flex; align-items:center; justify-content:center; font-size:30px; border-radius:6px; margin-bottom:5px;">📦</div>`;
        
        html += `
        <div onclick="${selectCallbackName}('${u.Barkod}')" style="background:#ffffff; border:2px solid #e2e8f0; border-radius:10px; padding:10px; cursor:pointer; text-align:center; transition:0.2s; position:relative;" onmouseover="this.style.borderColor='var(--primary)'; this.style.transform='scale(1.02)'" onmouseout="this.style.borderColor='#e2e8f0'; this.style.transform='scale(1)'">
            <button onclick="event.stopPropagation(); urunDuzenleAc(event, '${u.Barkod}')" title="Ürünü Düzenle" style="position:absolute; top:5px; left:5px; background:var(--warning); color:white; border:none; border-radius:6px; width:28px; height:28px; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 2px 5px rgba(0,0,0,0.3); z-index:10;">✏️</button>
            ${gorsel}
            <div style="font-size:12px; font-weight:800; color:var(--text-main); line-height:1.2; height:28px; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;">${u.Urun}</div>
            <div style="font-size:14px; font-weight:900; color:var(--success); margin-top:5px;">${parseFloat(u.Fiyat || 0).toFixed(2)} ₺</div>
        </div>`;
    });

    // YENİ ÜRÜN EKLE KUTUCUĞU
    html += `
        <div onclick="modalAc('modalUrunEkle'); document.getElementById('${divId}').innerHTML='';" style="background:#eff6ff; border:2px dashed #3b82f6; border-radius:10px; padding:10px; cursor:pointer; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:150px; transition:0.2s;" onmouseover="this.style.background='#dbeafe'; this.style.transform='scale(1.02)'" onmouseout="this.style.background='#eff6ff'; this.style.transform='scale(1)'">
            <div style="font-size:40px; line-height:1;">➕</div>
            <div style="font-size:13px; font-weight:900; color:#1d4ed8; margin-top:10px; line-height:1.2;">SİSTEME<br>YENİ ÜRÜN<br>EKLE</div>
        </div>
    `;

    html += `</div>`;
    
    // HTML'i ekrana bas
    container.innerHTML = html;
}

// ARKA PLANI KAPATMADAN ÜRÜN EKLEME MODALINI AÇAN FONKSİYON
window.hizliUrunEklePenceresiAc = function(arananDeger) {
    // Sisteminizdeki standart "Yeni Ürün" penceresini (modal) açar. Fatura sayfası arka planda açık kalır.
    let modal = document.getElementById('urunEkleModal') || document.getElementById('modalEkle');
    if(modal) {
        modal.style.display = 'flex';
        // Varsa inputlara otomatik yaz (Sisteminizdeki id'lere göre adapte olur)
        let adInput = document.getElementById('urunAdInput') || document.getElementById('yeniUrunAdi');
        let barkodInput = document.getElementById('urunBarkodInput') || document.getElementById('yeniUrunBarkod');
        
        if(/^\d+$/.test(arananDeger) && barkodInput) {
            barkodInput.value = arananDeger; 
        } else if (adInput) {
            adInput.value = arananDeger; 
        }
    } else {
        alert("Ürün ekleme penceresi bulunamadı.");
    }
}

// ------------------------------------------
// FİYATLARI VERİTABANINA KAYDETME VE SATIR EKLEME KÖPRÜSÜ
// ------------------------------------------
window.fiyatGuncelleVeSatiraEkle = function(tur) {
    let barkodInputId = tur === 'df' ? 'df_urunArama' : 'kd_yeniUrunArama';
    let alisInputId = tur === 'df' ? 'df_alisFiyat' : 'kd_yeniAlisFiyat';
    let satisInputId = tur === 'df' ? 'df_fiyat' : 'kd_yeniFiyat';
    
    let barkod = document.getElementById(barkodInputId).dataset.barkod;
    let yeniAlis = parseFloat(document.getElementById(alisInputId).value) || 0;
    let yeniSatis = parseFloat(document.getElementById(satisInputId).value) || 0;
    
    // 1. Yeni girilen fiyatları ürün kartına işle
    if(barkod) {
        let u = urunler.find(x => x.Barkod === barkod);
        if(u) {
            let guncellendi = false;
            if(yeniAlis > 0 && u.AlisFiyati !== yeniAlis) { u.AlisFiyati = yeniAlis; guncellendi = true; }
            if(yeniSatis > 0 && u.Fiyat !== yeniSatis) { u.Fiyat = yeniSatis; guncellendi = true; }
            
            if(guncellendi) {
                try { verileriKaydet(); } catch(e) { localStorage.setItem('urunler', JSON.stringify(urunler)); }
            }
        }
    }
    
    // 2. Sistemin orijinal satıra ekleme fonksiyonlarını tetikle (Böylece eski kodunuz sorunsuz çalışmaya devam eder)
    if(tur === 'df') {
        df_SatirEkle(); 
    } else {
        kasaDetayYeniUrunEkle(); 
    }
}

// ------------------------------------------
// 1. KASA DETAY / İŞLEM GÜNCELLEME 
// ------------------------------------------
function kd_GorselUrunAra() {
    muhasebeGorselAramaCiz(document.getElementById('kd_yeniUrunArama').value, 'kd_aramaSonuc', 'kd_GorselUrunSec');
}

window.kd_GorselUrunSec = function(barkod) {
    const urun = urunler.find(u => {
        let bList = String(u.Barkod || "").split(',').map(b => b.trim());
        return bList.includes(barkod) || u.Barkod === barkod;
    });
    if(urun) {
        let input = document.getElementById("kd_yeniUrunArama");
        input.value = urun.Urun;
        input.dataset.barkod = urun.Barkod; // Barkodu köprü fonksiyon için hafızaya al
        document.getElementById("kd_yeniAlisFiyat").value = urun.AlisFiyati || 0;
        document.getElementById("kd_yeniFiyat").value = urun.Fiyat || 0;
        document.getElementById("kd_yeniAdet").value = 1;
        document.getElementById("kd_aramaSonuc").innerHTML = ""; 
        document.getElementById("kd_yeniAdet").focus();
    }
}



// ------------------------------------------
// 3. CARİ DİREKT SATIŞ
// ------------------------------------------
function cds_GorselUrunAra() {
    muhasebeGorselAramaCiz(document.getElementById('cds_Barkod').value, 'cds_aramaSonuc', 'cds_GorselUrunSec');
}

window.cds_GorselUrunSec = function(barkod) {
    const urun = urunler.find(u => {
        let bList = String(u.Barkod || "").split(',').map(b => b.trim());
        return bList.includes(barkod) || u.Barkod === barkod;
    });
    if(urun) {
        const varmi = cds_SepetData.find(s => s.Barkod === urun.Barkod);
        if(varmi) {
            varmi.Adet++;
        } else {
            cds_SepetData.push({...urun, Adet: 1});
        }
        cds_SepetCiz();
        document.getElementById("cds_Barkod").value = "";
        document.getElementById("cds_aramaSonuc").innerHTML = ""; 
        document.getElementById("cds_Barkod").focus();
    }
}

// ------------------------------------------
// 1. KASA DETAY / İŞLEM GÜNCELLEME (Görsel Tetikleyiciler)
// ------------------------------------------
function kd_GorselUrunAra() {
    muhasebeGorselAramaCiz(document.getElementById('kd_yeniUrunArama').value, 'kd_aramaSonuc', 'kd_GorselUrunSec');
}

window.kd_GorselUrunSec = function(barkod) {
    const urun = urunler.find(u => {
        let bList = String(u.Barkod || "").split(',').map(b => b.trim());
        return bList.includes(barkod) || u.Barkod === barkod;
    });
    if(urun) {
        document.getElementById("kd_yeniUrunArama").value = urun.Urun;
        document.getElementById("kd_yeniFiyat").value = urun.Fiyat;
        document.getElementById("kd_yeniAdet").value = 1;
        document.getElementById("kd_aramaSonuc").innerHTML = ""; // Listeyi gizle
        document.getElementById("kd_yeniAdet").focus();
    }
}

// ------------------------------------------
// FİYATLARI VERİTABANINA KAYDETME VE SATIR EKLEME KÖPRÜSÜ
// ------------------------------------------
window.fiyatGuncelleVeSatiraEkle = function(tur) {
    let barkodInputId = tur === 'df' ? 'df_urunArama' : 'kd_yeniUrunArama';
    let alisInputId = tur === 'df' ? 'df_alisFiyat' : 'kd_yeniAlisFiyat';
    let satisInputId = tur === 'df' ? 'df_satisFiyat' : 'kd_yeniFiyat'; // <-- BURASI DÜZELTİLDİ (df_fiyat -> df_satisFiyat)

    let barkod = document.getElementById(barkodInputId).dataset.barkod;
    let yeniAlis = parseFloat(document.getElementById(alisInputId).value) || 0;
    let yeniSatis = parseFloat(document.getElementById(satisInputId).value) || 0;

    // 1. Yeni girilen fiyatları ürün kartına işle
    if(barkod) {
        let u = urunler.find(x => x.Barkod === barkod);
        if(u) {
            let guncellendi = false;
            if(yeniAlis > 0 && u.AlisFiyati !== yeniAlis) {
                u.AlisFiyati = yeniAlis;
                guncellendi = true;
            }
            if(yeniSatis > 0 && u.Fiyat !== yeniSatis) {
                u.Fiyat = yeniSatis;
                guncellendi = true;
            }
            if(guncellendi) {
                try {
                    verileriKaydet();
                } catch(e) {
                    localStorage.setItem('urunler', JSON.stringify(urunler));
                }
            }
        }
    }

    // 2. Sistemin orijinal satıra ekleme fonksiyonlarını tetikle
    if(tur === 'df') {
        df_SatirEkle();
    } else {
        kasaDetayYeniUrunEkle();
    }
}

// ------------------------------------------
// 2. DETAYLI FATURA (Görsel Tetikleyiciler)
// ------------------------------------------
function df_GorselUrunAra() {
    muhasebeGorselAramaCiz(document.getElementById('df_urunArama').value, 'df_aramaSonuc', 'df_GorselUrunSec');
}

window.df_GorselUrunSec = function(barkod) {
    const urun = urunler.find(u => {
        let bList = String(u.Barkod || "").split(',').map(b => b.trim());
        return bList.includes(barkod) || u.Barkod === barkod;
    });
    if(urun) {
        let input = document.getElementById("df_urunArama");
        input.value = urun.Urun;
        input.dataset.barkod = urun.Barkod; // Barkodu köprü fonksiyon için hafızaya al
        
        if(document.getElementById("df_alisFiyat")) document.getElementById("df_alisFiyat").value = urun.AlisFiyati || 0;
        // <-- BURASI DÜZELTİLDİ (df_fiyat -> df_satisFiyat)
        if(document.getElementById("df_satisFiyat")) document.getElementById("df_satisFiyat").value = urun.Fiyat || 0; 
        
        document.getElementById("df_adet").value = 1;
        if(document.getElementById("df_aramaSonuc")) document.getElementById("df_aramaSonuc").innerHTML = ""; // Listeyi gizle
        document.getElementById("df_adet").focus();
    }
}



// ------------------------------------------
// 3. CARİ DİREKT SATIŞ (Görsel Tetikleyiciler)
// ------------------------------------------
function cds_GorselUrunAra() {
    muhasebeGorselAramaCiz(document.getElementById('cds_Barkod').value, 'cds_aramaSonuc', 'cds_GorselUrunSec');
}

window.cds_GorselUrunSec = function(barkod) {
    const urun = urunler.find(u => {
        let bList = String(u.Barkod || "").split(',').map(b => b.trim());
        return bList.includes(barkod) || u.Barkod === barkod;
    });
    if(urun) {
        const varmi = cds_SepetData.find(s => s.Barkod === urun.Barkod);
        if(varmi) {
            varmi.Adet++;
        } else {
            cds_SepetData.push({...urun, Adet: 1});
        }
        
        cds_SepetCiz();
        document.getElementById("cds_Barkod").value = "";
        document.getElementById("cds_aramaSonuc").innerHTML = ""; // Listeyi gizle
        document.getElementById("cds_Barkod").focus();
    }
}

function cds_SatirSil(index) {
    cds_SepetData.splice(index, 1);
    cds_SepetCiz();
}

function cds_SepetCiz() {
    let top = 0;
    const tbody = document.getElementById("cds_Sepet");
    tbody.innerHTML = cds_SepetData.map((u, i) => {
        let satirTop = u.Adet * u.Fiyat;
        top += satirTop;
        return `<tr>
            <td style="font-weight:bold; vertical-align:middle;">${u.Urun}</td>
            <td style="text-align:center;">
                <input type="number" class="num-input" style="width:70px; margin:0; padding:5px; text-align:center;" value="${u.Adet}" onchange="cds_AdetDegisti(${i}, this.value)">
            </td>
            <td style="text-align:right;">
                <input type="number" class="num-input" style="width:90px; margin:0; padding:5px; text-align:right;" value="${u.Fiyat}" onchange="cds_FiyatDegisti(${i}, this.value)">
            </td>
            <td style="text-align:center; vertical-align:middle;">
                <button onclick="cds_SatirSil(${i})" style="color:red; background:none; border:none; cursor:pointer; font-size:20px;">🗑️</button>
            </td>
        </tr>`;
    }).join('');
    document.getElementById("cds_Toplam").innerText = top.toFixed(2) + " TL";
}

function cds_AdetDegisti(index, val) {
    let yeniAdet = parseFloat(val);
    if (!isNaN(yeniAdet) && yeniAdet > 0) {
        cds_SepetData[index].Adet = yeniAdet;
    }
    cds_SepetCiz();
}

function cds_FiyatDegisti(index, val) {
    let yeniFiyat = parseFloat(val);
    if (!isNaN(yeniFiyat) && yeniFiyat >= 0) {
        cds_SepetData[index].Fiyat = yeniFiyat;
    }
    cds_SepetCiz();
}

async function cds_SatisiTamamla() {
    if(cds_SepetData.length === 0) return alert("Sepete ürün eklemediniz!");
    
    let toplamTutar = 0;
    cds_SepetData.forEach(u => {
        toplamTutar += (u.Fiyat * u.Adet);
        // Stok düş
        let gercekUrun = urunler.find(x => x.Barkod === u.Barkod);
        if(gercekUrun) {
            if(typeof gercekUrun.Stok === 'undefined') gercekUrun.Stok = 0;
            gercekUrun.Stok -= u.Adet;
        }
    });

    await dbSet("s_urunler", urunler);

    const yeniSatis = { 
        Tarih: new Date().toLocaleString(), 
        Musteri: aktifMusteriDetay, 
        Tutar: toplamTutar, 
        Yontem: "Veresiye", 
        Tip: "Veresiye", 
        Detay: cds_SepetData 
    };

    satislar.push(yeniSatis);
    await dbSet("s_satislar", satislar);

    modalKapat('modalCariDirektSatis');
    muhasebeDetayGetir(aktifMusteriDetay);
    muhasebeListesiGetir();
    arayuzGuncelle();
    alert("✅ Satış başarıyla cari hesaba yazıldı ve stoklar düşüldü.");
}

async function kasaDetaySatirGuncelle(urunIndex) {
    const satis = satislar[seciliSatisIndex];
    const yeniAdet = parseFloat(document.getElementById(`kd_adet_${urunIndex}`).value);
    const yeniFiyat = parseFloat(document.getElementById(`kd_fiyat_${urunIndex}`).value);
    
    if(isNaN(yeniAdet) || isNaN(yeniFiyat) || yeniAdet < 0) return alert("Lütfen geçerli sayılar girin.");
    
    // --- STOK HESAPLAMASI İÇİN ESKİ ADETİ AL ---
    let eskiAdet = parseFloat(satis.Detay[urunIndex].Adet) || 0;
    let islemAdetiFarki = yeniAdet - eskiAdet;

    let eskiFiyat = satis.Detay[urunIndex].Fiyat !== undefined ? satis.Detay[urunIndex].Fiyat : (satis.Detay[urunIndex].SatirToplam / satis.Detay[urunIndex].Adet);
    const isNegative = eskiFiyat < 0; 
    
    // Fatura detayını güncelle
    satis.Detay[urunIndex].Adet = yeniAdet;
    satis.Detay[urunIndex].Fiyat = isNegative ? -Math.abs(yeniFiyat) : Math.abs(yeniFiyat);
    satis.Detay[urunIndex].SatirToplam = satis.Detay[urunIndex].Fiyat * yeniAdet; 
    
    let yeniTutar = 0;
    satis.Detay.forEach(u => {
        let gFiyat = u.Fiyat !== undefined ? u.Fiyat : (u.SatirToplam / u.Adet);
        let tutar = gFiyat * u.Adet;
        u.SatirToplam = tutar; 
        yeniTutar += tutar;
    });
    satis.Tutar = yeniTutar;
    
    // --- GERÇEK STOKLARI GÜNCELLEME MOTORU ---
    let gercekUrun = urunler.find(u => u.Urun === satis.Detay[urunIndex].Urun || (u.Barkod && u.Barkod === satis.Detay[urunIndex].Barkod));
    if (gercekUrun) {
        let mevcutStok = parseFloat(gercekUrun.Stok) || 0;
        let tip = (satis.Tip || "").toLowerCase();
        
        // Alış faturasında adedi artırırsan stok artar, azaltırsan azalır
        if (tip.includes('ali') || satis.Tip === 'AlisFaturasi') {
            gercekUrun.Stok = mevcutStok + islemAdetiFarki;
        } 
        // Satış faturasında adedi artırırsan stok düşer, azaltırsan stok geri gelir
        else if (tip.includes('sat') || satis.Tip === 'Veresiye' || satis.Tip === 'SatisFaturasi') {
            gercekUrun.Stok = mevcutStok - islemAdetiFarki;
        }
    }
    
    await dbSet("s_urunler", urunler); // Stokları kaydet
    await dbSet("s_satislar", satislar); // Faturayı kaydet
    
    kasaDetayAc(seciliSatisIndex);
    if(aktifMuhasebeModu === 'Kasa') gunlukKasaGetir();
    else if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
    
    alert("✅ Satır başarıyla kaydedildi, toplam ve STOKLAR güncellendi.");
}

async function kasaDetaySatirSil(urunIndex) {
    if(!confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
    const satis = satislar[seciliSatisIndex];
    
    // --- STOK İADESİ İÇİN SİLİNEN ÜRÜN BİLGİSİNİ AL ---
    let silinenUrun = satis.Detay[urunIndex];
    let iptalAdet = parseFloat(silinenUrun.Adet) || 0;
    
    let gercekUrun = urunler.find(u => u.Urun === silinenUrun.Urun || (u.Barkod && u.Barkod === silinenUrun.Barkod));
    if (gercekUrun) {
        let mevcutStok = parseFloat(gercekUrun.Stok) || 0;
        let tip = (satis.Tip || "").toLowerCase();
        
        // Alış faturasından silinirse mal geri çıkmış olur (Stok azalır)
        if (tip.includes('ali') || satis.Tip === 'AlisFaturasi') {
            gercekUrun.Stok = mevcutStok - iptalAdet;
        } 
        // Satış faturasından silinirse satılmaktan vazgeçilmiştir (Stok geri artar)
        else if (tip.includes('sat') || satis.Tip === 'Veresiye' || satis.Tip === 'SatisFaturasi') {
            gercekUrun.Stok = mevcutStok + iptalAdet;
        }
    }

    satis.Detay.splice(urunIndex, 1);
    
    let yeniTutar = 0;
    satis.Detay.forEach(u => {
        let gFiyat = u.Fiyat !== undefined ? u.Fiyat : (u.SatirToplam / u.Adet);
        yeniTutar += (gFiyat * u.Adet);
    });
    satis.Tutar = yeniTutar;

    if(satis.Detay.length === 0) {
        satislar.splice(seciliSatisIndex, 1);
        modalKapat('modalKasaDetay');
    }

    await dbSet("s_urunler", urunler); // Stokları kaydet
    await dbSet("s_satislar", satislar); // Faturayı kaydet
    
    if(satis.Detay && satis.Detay.length > 0) kasaDetayAc(seciliSatisIndex); 
    
    if(aktifMuhasebeModu === 'Kasa') gunlukKasaGetir();
    else if(aktifMuhasebeModu === 'Cari') muhasebeDetayGetir(aktifMusteriDetay);
    
    alert("✅ Ürün faturadan silindi ve STOK başarıyla iade edildi.");
}

// YENİ: Kasa Detayından Stüdyoya Akıllı Gönderim Yapan Fonksiyon
// YENİ VE AKILLI: Kasa Detayından Yazdırma (Fatura Korumalı)
function kasaDetayYazdir() {
    const satis = satislar[seciliSatisIndex];
    if(!satis) return;
    
    // Satışı "son işlem" hafızasına al (Fiş/Fatura seçimi için gerekli)
    sonIslem = satis;
    sonIslem.isHistory = true; 
    
    // Arkadaki kasa detay penceresini kapat
    modalKapat('modalKasaDetay'); 
    
    // 300ms gecikme vererek animasyon çakışmasını engelliyoruz
    setTimeout(() => {
        // Eğer işlemin içinde ürün listesi (dizi) varsa Fatura kesilebilir demektir, Seçim Ekranını Aç!
        if (Array.isArray(satis.Detay)) {
            modalAc('modalBelgeSecimi');
            belgeTimerBaslat(); // <-- BU SATIRI EKLE
        } 
        // Eğer ürün yoksa (Sadece açıklama yazan bir tahsilat/ödeme ise) direkt Makbuz Stüdyosunu aç
        else {
            gelismisYazdir(satis, 'makbuz');
        }
    }, 300); 
}
function cariDuzenleAc() {
    if(!aktifMusteriDetay) return;
    const cari = musteriler.find(m => m.ad === aktifMusteriDetay);
    if(!cari) return;
    
    // Eski bilgileri kutucuklara dolduruyoruz
    document.getElementById("duzenleMusteriEskiAd").value = cari.ad;
    document.getElementById("duzenleMusteriAdInput").value = cari.ad;
    document.getElementById("duzenleMusteriTip").value = cari.tip || "Müşteri";
    document.getElementById("duzenleMusteriTel").value = cari.telefon || "";
    document.getElementById("duzenleMusteriVKN").value = cari.vergiNo || "";
    document.getElementById("duzenleMusteriVD").value = cari.vergiDairesi || "";
    document.getElementById("duzenleMusteriAdres").value = cari.adres || "";
    
    modalAc("modalCariDuzenle");
}

async function cariDuzenleKaydet() {
    const eskiAd = document.getElementById("duzenleMusteriEskiAd").value;
    const yeniAd = document.getElementById("duzenleMusteriAdInput").value.trim();
    const tip = document.getElementById("duzenleMusteriTip").value;
    const tel = document.getElementById("duzenleMusteriTel").value.trim();
    const vkn = document.getElementById("duzenleMusteriVKN").value.trim();
    const vd = document.getElementById("duzenleMusteriVD").value.trim();
    const adres = document.getElementById("duzenleMusteriAdres").value.trim();

    if(!yeniAd) return alert("Cari adı zorunludur!");
    
    // İsim değiştiyse ve yeni isim başka bir cariyle aynıysa uyar
    if(eskiAd !== yeniAd && musteriler.find(m => m.ad === yeniAd)) {
        return alert("Bu isimde bir cari sistemde zaten kayıtlı!");
    }

    const musteriIndex = musteriler.findIndex(m => m.ad === eskiAd);
    if(musteriIndex === -1) return alert("Cari bulunamadı!");

    // Bilgileri güncelle
    musteriler[musteriIndex].ad = yeniAd;
    musteriler[musteriIndex].tip = tip;
    musteriler[musteriIndex].telefon = tel;
    musteriler[musteriIndex].vergiNo = vkn;
    musteriler[musteriIndex].vergiDairesi = vd;
    musteriler[musteriIndex].adres = adres;

    // Kritik Kısım: Eğer isim değiştiyse geçmiş satış, cari hareketleri ve faturalardaki ismini de yenisiyle değiştir
    if(eskiAd !== yeniAd) {
        satislar.forEach(s => {
            if(s.Musteri === eskiAd) s.Musteri = yeniAd;
        });
        await dbSet("s_satislar", satislar);
        aktifMusteriDetay = yeniAd; // Ekranda açık olan cariyi güncelle
    }

    await dbSet("s_musteriler", musteriler);

    modalKapat('modalCariDuzenle');
    muhasebeListesiGetir();           // Sol listeyi yenile
    muhasebeDetayGetir(aktifMusteriDetay); // Sağ tarafı yenile
    musteriYenile();                  // Satış ekranındaki müşteri listesini yenile
    
    alert("✅ Cari bilgileri başarıyla güncellendi.");
}
// Yükleme ekranını gösteren fonksiyon
function showLoader() {
    document.getElementById('loadingOverlay').style.display = 'flex';
}

// Yükleme ekranını gizleyen fonksiyon
function hideLoader() {
    document.getElementById('loadingOverlay').style.display = 'none';
}
// --- YEDEKLEME VE LİSTELEME DÜZELTMELERİ ---
// Diğer fonksiyonlarla çakışmaması için yerel veritabanı adını özel yaptık
function openLocalDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open('SerdarPOS_DB', 2);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains('store')) db.createObjectStore('store');
            if (!db.objectStoreNames.contains('backups')) db.createObjectStore('backups', { keyPath: 'timestamp' });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}
// 2. AYARLARDAKİ YENİ "ŞU ANIN YEDEĞİNİ AL" BUTONU (Hem Listeye Ekler Hem Tarih/Saat Formatıyla Bilgisayara İndirir)
async function ayarlarYedekOlustur() {
    // Veritabanını zorla kaydet
    await dbSet("s_urunler", urunler);
    await dbSet("s_satislar", satislar);
    await dbSet("s_musteriler", musteriler);
    await dbSet("s_katResimleri", katResimleri);
    await dbSet("s_marketAyarlari", marketAyarlari);
    await dbSet("s_katSirasi", kategoriSirasi);
    await dbSet("s_finans", finansalIslemler);
    if (typeof manuelEksikler !== 'undefined') await dbSet("s_manuelEksikler", manuelEksikler);

    const paket = await tumSistemiPaketle();
    
    // Ekranda (listede) görünmesi için yerel listeye ekle
    try {
        const db = await openLocalDB();
        const tx = db.transaction('backups', 'readwrite');
        const store = tx.objectStore('backups');
        store.put(paket);
        
        const allKeysReq = store.getAllKeys();
        allKeysReq.onsuccess = () => {
            const keys = allKeysReq.result;
            if (keys.length > 5) {
                keys.sort((a,b) => a - b);
                const silinecekler = keys.slice(0, keys.length - 5);
                silinecekler.forEach(k => store.delete(k));
            }
        };
        yerelYedekListele();
    } catch(e) {
        console.error("Listeye eklenemedi:", e);
    }

    // TARİH VE SAAT ile İsimlendirerek Dosyayı Bilgisayara (İndirilenler) İndirme İşlemi
    const jsonStr = JSON.stringify(paket);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    // İsim Formatı: TAM_YEDEK_24-10-2026_14-30.json
    const now = new Date();
    const tarih = now.toLocaleDateString('tr-TR').replace(/\./g, '-');
    const saat = now.getHours().toString().padStart(2, '0') + "-" + now.getMinutes().toString().padStart(2, '0');
    const dosyaAdi = "TAM_YEDEK_" + tarih + "_" + saat + ".json";

    const a = document.createElement('a');
    a.href = url;
    a.download = dosyaAdi;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000); // Tarayıcıyı yormamak için geçici linki sil
    
    alert("✅ ÖZEL YEDEKLEME BAŞARILI!\n\nŞu anın yedeği hem sisteme eklendi hem de bilgisayarınıza '" + dosyaAdi + "' ismiyle indirildi.");
}
/* --- DOKUNMATİK EKRAN ZOOM ENGELLEME --- */
// 1. İki parmakla (Pinch) yakınlaştırmayı engelle
document.addEventListener('gesturestart', function (e) {
    e.preventDefault();
});

// 2. Çift tıklama (Double-tap) ile yakınlaştırmayı kesin olarak engelle
;
/* -------------------------------------- */
// YENİ: Arayüzden sadece barkod geldiğinde, ürünü hafızadan bulup sepete atan fonksiyon.
// HTML'i şişirmemek ve karakter bozulmalarını önlemek için eklendi.
function urunEkleByBarkod(barkod) {
    const urun = urunler.find(u => u.Barkod === barkod);
    if (urun) akilliEkle(urun);
}
/* --- CARİ ARAMA MODALI FONKSİYONLARI --- */
function cariAramaAc() {
    const input = document.getElementById('cariAramaInput');
    if (!input) return; // HTML kodları eksikse hata vermesini önler
    
    input.value = '';
    cariAraFiltrele(); // Açılışta tüm listeyi getir
    modalAc('modalCariAra');
    
    // Kutucuğa otomatik odaklan
    setTimeout(() => input.focus(), 100);
}

function cariAramaAc2() {
    const input = document.getElementById('cariAramaInput');
    if (!input) return; 
    input.value = '';
    cariAraFiltrele(); 
    // ÇÖZÜM 1: Olmayan modalCariAra2 yerine ana arama modalını çağırıyoruz
    modalAc('modalCariAra'); 
    setTimeout(() => input.focus(), 100);
}

function cariAraFiltrele() {
    const input = document.getElementById('cariAramaInput');
    if (!input) return;
    const val = input.value.toLocaleUpperCase('tr-TR');
    
    const resDiv = document.getElementById('cariAramaSonuclar');
    
    const filtrelenmis = musteriler.filter(m => {
        if(m.tip === 'Toptancı') return false;
        const ad = m.ad ? m.ad.toLocaleUpperCase('tr-TR') : '';
        return ad.includes(val);
    });

    if (filtrelenmis.length === 0) {
        resDiv.innerHTML = '<div style="padding:15px; text-align:center; color:var(--text-sub); font-weight:bold;">Müşteri bulunamadı.</div>';
        return;
    }

    resDiv.innerHTML = filtrelenmis.map(m => {
        const safeAd = m.ad ? m.ad.replace(/'/g, "\\'").replace(/"/g, '&quot;') : '';
        return `
        <div style="padding: 15px; border-bottom: 1px solid var(--border-color); cursor: pointer; transition: 0.2s; color:var(--text-main); font-size:16px; font-weight:bold;"
             onmouseover="this.style.background='var(--selected-item)'"
             onmouseout="this.style.background='transparent'"
             onclick="cariHizliSec('${safeAd}')">
             👤 ${m.ad}
        </div>`;
    }).join('');
}

function cariHizliSec(ad) {
    // 1. Ana arka plandaki sepet seçimini güncelle
    const select = document.getElementById("musteriSec");
    if(select) {
        select.value = ad;
    }
    
    // ÇÖZÜM 2: Eğer ödeme ekranı (modalOdeme) açıksa oradaki listeyi de güncelle
    const odemeSelect = document.getElementById("odemeMusteriSec");
    const odemeModal = document.getElementById("modalOdeme");
    if(odemeSelect && odemeModal && odemeModal.style.display !== 'none') {
        odemeSelect.value = ad;
        // Cari seçilince butonların (veresiye, çek vs) aktif/pasif durumunu kontrol et
        if(typeof odemeYontemleriniKontrolEt === 'function') {
            odemeYontemleriniKontrolEt(); 
        }
    }

    modalKapat('modalCariAra');
}
// --- TARİH SIRALAMA MOTORU ---
function akilliTarihCevir(str) {
    if (!str) return 0;
    let cStr = String(str).replace(',', '').trim();
    let parts = cStr.split(' ');
    let dP = parts[0], tP = parts[1] || "00:00:00";
    let dE;
    if (dP.includes('.')) dE = dP.split('.');
    else if (dP.includes('/')) dE = dP.split('/');
    else if (dP.includes('-')) dE = dP.split('-');
    else return new Date(str).getTime() || 0;
    
    let day, month, year;
    if (dE.length === 3) {
        if (dE[0].length === 4) { year = dE[0]; month = dE[1]; day = dE[2]; }
        else { day = dE[0]; month = dE[1]; year = dE[2]; }
    } else return new Date(str).getTime() || 0;
    
    let tE = tP.split(':');
    return new Date(year, parseInt(month)-1, day, tE[0]||0, tE[1]||0, tE[2]||0).getTime();
}
// --- CARİ DETAY EKRANI MANUEL YENİLEME MOTORU ---
async function cariDetayYenile() {
    if (!aktifMusteriDetay) return;
    
    // 1. Butona basıldığında dönme animasyonu ekle (Tıklandığını belli etmek için)
    const btn = document.getElementById('btnCariYenile');
    if (btn) {
        btn.style.transform = 'rotate(180deg)';
    }

    try {
        // 2. Sunucudan o anki en güncel verileri çek (Satışlar ve Müşteriler)
        const yeniSatislar = (await dbGet("s_satislar")) || [];
        const yeniMusteriler = (await dbGet("s_musteriler")) || [];
        
        // 3. Veriler değişmişse (2. bilgisayardan işlem yapılmışsa) yerel hafızayı güncelle
        let degisiklikVar = false;
        if (JSON.stringify(satislar) !== JSON.stringify(yeniSatislar)) {
            satislar = yeniSatislar;
            degisiklikVar = true;
        }
        if (JSON.stringify(musteriler) !== JSON.stringify(yeniMusteriler)) {
            musteriler = yeniMusteriler;
            degisiklikVar = true;
        }

        // 4. Ekranı mevcut cari ile tekrar çiz (Flaşlamadan, sadece tabloyu ve bakiyeyi günceller)
        muhasebeDetayGetir(aktifMusteriDetay);
        
        // Eğer soldaki liste de güncellenmesi gerekiyorsa onu da tazele
        if (degisiklikVar) {
            muhasebeListesiGetir();
        }

    } catch (error) {
        
    }

    // 5. Buton animasyonunu 0.3 saniye sonra geri al
    setTimeout(() => {
        if (btn) {
            btn.style.transform = 'rotate(0deg)';
        }
    }, 300);
}
// --- BARKOD KOPYALAMA FONKSİYONU ---
function barkodKopyala(metin) {
    navigator.clipboard.writeText(metin).then(() => {
        alert("✅ Barkod kopyalandı: " + metin + "\n\nŞimdi herhangi bir ürünün düzenleme ekranına gidip yapıştırabilirsiniz.");
    }).catch(err => {
        alert("Kopyalama başarısız oldu. Lütfen yetkileri kontrol edin.");
    });
}

// =========================================================================
// --- MEVCUT ÜRÜNE BARKOD ATAMA FONKSİYONLARI (TAM VE FİNAL VERSİYON) ---
// =========================================================================

let atanacakBarkodGeçici = "";

function mevcutUruneBarkodAtaAc(barkod) {
    atanacakBarkodGeçici = barkod;
    
    // Eğer barkod gösterim alanı varsa güncelle
    const gosterimAlani = document.getElementById('mba_barkodGosterim');
    if(gosterimAlani) gosterimAlani.innerText = barkod;
    
    const aramaInput = document.getElementById('mba_urunArama');
    if(aramaInput) aramaInput.value = "";
    
    const modal = document.getElementById('modalMevcutBarkodAta');
    if (modal) {
        // 1. DIŞ ARKA PLANI tam ekrana ortalayarak sabitliyoruz
        modal.style.position = "fixed";
        modal.style.top = "0";
        modal.style.left = "0";
        modal.style.width = "100vw";
        modal.style.height = "100vh";
        modal.style.display = "flex";
        modal.style.alignItems = "center";
        modal.style.justifyContent = "center";
        modal.style.backgroundColor = "rgba(0,0,0,0.6)"; 
        modal.style.zIndex = "9999999";

        // 2. İÇERİDEKİ ASIL KÜÇÜK BEYAZ KUTUYU ZORLA BÜYÜTÜYORUZ (Sola kaymayı engeller)
        const icKutu = modal.querySelector('div');
        if (icKutu) {
            icKutu.style.setProperty('width', '95vw', 'important');
            icKutu.style.setProperty('max-width', '1200px', 'important');
            icKutu.style.setProperty('height', '90vh', 'important');
            icKutu.style.setProperty('background', '#f8fafc', 'important');
            icKutu.style.setProperty('border-radius', '24px', 'important');
            icKutu.style.setProperty('padding', '30px', 'important');
            icKutu.style.setProperty('display', 'flex', 'important');
            icKutu.style.setProperty('flex-direction', 'column', 'important');
            icKutu.style.setProperty('transform', 'none', 'important'); 
            icKutu.style.setProperty('margin', '0', 'important');
            icKutu.style.setProperty('box-sizing', 'border-box', 'important');
        }

        // 3. Arama Sonuçlarının döküleceği alanı kutuya tam yayıyoruz
        const resDiv = document.getElementById('mba_aramaSonuc');
        if(resDiv) {
            resDiv.style.setProperty('max-height', 'calc(90vh - 180px)', 'important');
            resDiv.style.setProperty('overflow-y', 'auto', 'important'); 
            resDiv.style.setProperty('width', '100%', 'important');
            resDiv.style.setProperty('margin-top', '20px', 'important');
        }
    }
    
    // Ekranda açılışta görünecek ferah mesaj alanı
    const resDiv = document.getElementById('mba_aramaSonuc');
    if(resDiv) {
        resDiv.innerHTML = `
            <div style="padding:60px 20px; text-align:center; color:var(--text-sub); display:flex; flex-direction:column; align-items:center; justify-content:center; width:100%;">
                <div style="font-size:70px; margin-bottom:20px;">📦</div>
                <h2 style="color:var(--text-main); font-weight:800; margin-bottom:10px; font-size:26px;">Ürün Arama</h2>
                <p style="font-size:18px;">Eşleştirmek istediğiniz ürünün adını veya markasını yazın...</p>
            </div>
        `;
    }
    
    modalAc('modalMevcutBarkodAta');
    setTimeout(() => {
        const input = document.getElementById('mba_urunArama');
        if(input) input.focus();
    }, 100);
}

function mba_urunAra() {
    const aramaInput = document.getElementById('mba_urunArama');
    if(!aramaInput) return;
    
    const val = aramaInput.value.trim();
    const resDiv = document.getElementById('mba_aramaSonuc');
    
    if(val.length < 2) {
        resDiv.innerHTML = `
            <div style="padding:40px; text-align:center; color:var(--text-sub); font-size:18px; font-weight:bold;">
                Arama yapmak için en az 2 harf girmelisiniz...
            </div>`;
        return;
    }

    try {
        // Aranacak kelimeleri güvenli bir şekilde küçültüp ayırıyoruz
        const searchTerms = String(val).toLocaleLowerCase('tr-TR').split(' ').filter(t => t !== '');

        let matches = urunler.filter(u => {
            // KESİN ÇÖZÜM: Veri undefined veya Sayı olsa bile çökmemesi için String() yapıyoruz
            const productName = String(u.Urun || "").toLocaleLowerCase('tr-TR');
            const productBarkod = String(u.Barkod || "").toLocaleLowerCase('tr-TR');
            
            // Kelime kelime arar.
            return searchTerms.every(term => productName.includes(term) || productBarkod.includes(term));
        }).slice(0, 15); // Ekranınıza tam oturması için 15 (3 sütun x 5 satır)
        
        if(matches.length > 0) {
            let htmlContent = `<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: 5px;">`;
            
            htmlContent += matches.map(u => {
                const gorselUrl = u.Resim || u.Gorsel || 'https://via.placeholder.com/150x150/ffffff/94a3b8?text=Gorsel+Yok';
                const fiyatGosterim = u.Fiyat ? `<div style="font-size:24px; color:var(--primary); font-weight:900; margin-top:5px;">${u.Fiyat} ₺</div>` : '';

                return `
                <div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:20px; padding:20px; display:flex; flex-direction:column; align-items:center; text-align:center; cursor:pointer; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);" 
                     onmouseover="this.style.transform='translateY(-6px)'; this.style.boxShadow='0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)'; this.style.borderColor='var(--success)';" 
                     onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 6px -1px rgba(0,0,0,0.05)'; this.style.borderColor='#cbd5e1';"
                     onclick="mba_barkoduKaydet('${u.Barkod}')">
                     
                    <div style="width: 100%; height: 160px; margin-bottom: 15px; display:flex; align-items:center; justify-content:center; overflow: hidden;">
                        <img src="${gorselUrl}" onerror="this.src='https://via.placeholder.com/150x150/ffffff/94a3b8?text=Gorsel+Yok'" style="max-width: 100%; max-height: 100%; object-fit: contain; filter: drop-shadow(0 6px 8px rgba(0,0,0,0.08));">
                    </div>

                    <div style="flex-grow: 1; display: flex; flex-direction: column; justify-content: center; width:100%; gap:8px;">
                        <div style="font-weight:800; color:var(--text-main); font-size:18px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; line-height:1.3;">${u.Urun}</div>
                        <div style="font-size:14px; color:var(--text-sub); font-weight:700; background:#f1f5f9; padding:6px 10px; border-radius:8px; display:inline-block; margin:0 auto; word-break: break-all;">Barkod: ${u.Barkod}</div>
                        ${fiyatGosterim}
                    </div>

                    <button style="width:100%; background:var(--success); color:white; border:none; padding:16px; border-radius:14px; font-weight:900; font-size:18px; margin-top:20px; text-transform:uppercase; letter-spacing:1px; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4); pointer-events:none;">
                        BUNA ATA
                    </button>
                </div>
            `}).join('');
            
            htmlContent += `</div>`;
            resDiv.innerHTML = htmlContent;

        } else {
            resDiv.innerHTML = `
                <div style="padding:60px 20px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                    <div style="font-size:70px; margin-bottom:15px; opacity:0.8;">🔍</div>
                    <h3 style="color:var(--text-main); font-weight:800; font-size:24px; margin-bottom:10px;">Ürün Bulunamadı</h3>
                    <p style="font-size:16px; color:var(--text-sub); max-width:400px; line-height:1.5;">Yazdığınız isme veya barkoda ait bir ürün sistemde yok. Lütfen kelimeleri kontrol edip tekrar deneyin.</p>
                </div>`;
        }
    } catch(err) {
        resDiv.innerHTML = `
            <div style="padding:40px; text-align:center; color:var(--danger); font-size:16px; font-weight:bold; background:#fee2e2; border-radius:12px; border:1px solid #ef4444;">
                Arama motoru bir engelle karşılaştı: <br><br> ${err.message}
            </div>`;
        console.error("Arama Hatası:", err);
    }
}

async function mba_barkoduKaydet(hedefUrunBarkodu) {
    const idx = urunler.findIndex(u => u.Barkod === hedefUrunBarkodu);
    if(idx === -1) return alert("Ürün bulunamadı!");

    const urun = urunler[idx];
    
    // Ürünün mevcut barkodlarını ayırıp kontrol et
    let mevcutBarkodlar = String(urun.Barkod || "").split(',').map(b => b.trim()).filter(b => b !== "");
    
    // Eğer bu barkod zaten varsa uyar
    if(mevcutBarkodlar.includes(atanacakBarkodGeçici)) {
        return alert("Bu barkod zaten bu ürüne kayıtlı!");
    }

    // Yeni okutulan barkodu mevcutların yanına ekle
    mevcutBarkodlar.push(atanacakBarkodGeçici);
    urun.Barkod = mevcutBarkodlar.join(',');
    
    // Arama motoru indexini yenile
    urun._searchIndex = (String(urun.Urun || "") + " " + String(urun.Barkod || "")).toLowerCase();

    // Veritabanına kaydet
    await dbSet("s_urunler", urunler);
    
    modalKapat('modalMevcutBarkodAta');
    
    // Ana arama çubuğunu temizle ve ekranı yenile
    const searchInput = document.getElementById("searchInput");
    if(searchInput) searchInput.value = "";
    
    if(typeof activeSearchQuery !== 'undefined') activeSearchQuery = "";
    if(typeof arayuzGuncelle === 'function') arayuzGuncelle();
    
    alert("✅ Başarılı!\n\n[" + atanacakBarkodGeçici + "] barkodu, '" + urun.Urun + "' isimli stok ürününe başarıyla atandı. Artık bu barkodu okuttuğunuzda da bu ürün sepete eklenecektir.");
}
/* =========================================
   WHATSAPP BİLGİLENDİRME MOTORU
   ========================================= */

// 1. CARİ HESAP DETAYI GÖNDERME
function cariWhatsappGonder() {
    if(!aktifMusteriDetay) return alert("Cari seçili değil!");
    
    // Cari Telefon Numarasını Bul
    const cari = musteriler.find(m => m.ad === aktifMusteriDetay);
    let tel = cari && cari.telefon ? cari.telefon.replace(/\D/g,'') : "";
    
    // Numarayı Uluslararası Formata Çevir
    if(tel.startsWith('0')) tel = tel.substring(1);
    if(tel && !tel.startsWith('90')) tel = '90' + tel;
    
    // Bakiye ve Son İşlemleri Hazırla
    const hareketler = satislar.filter(s => s.Musteri === aktifMusteriDetay).sort((a,b) => akilliTarihCevir(b.Tarih) - akilliTarihCevir(a.Tarih));
    let bakiye = 0;
    let sonIslemlerText = "";
    
    // Mesaj uzun olmasın diye sadece son 5 hareketi döküme ekliyoruz
    const son5 = hareketler.slice(0, 5);
    
    hareketler.forEach(h => {
        let t = parseFloat(h.Tutar) || 0;
        if(['Veresiye', 'Satis', 'SatisFaturasi', 'BorcDekont', 'Odeme'].includes(h.Tip)) { bakiye += t; } 
        else { bakiye -= t; }
    });
    
    son5.forEach(h => {
        let aciklama = Array.isArray(h.Detay) ? "Ürün Satışı" : (h.Detay || "-");
        sonIslemlerText += `- ${h.Tarih.split(' ')[0]} | ${h.Tip} | ${formatPara(h.Tutar)} TL\n`;
    });
    
    let durumText = bakiye > 0 ? "BORCUNUZ BULUNMAKTADIR" : (bakiye < 0 ? "ALACAĞINIZ BULUNMAKTADIR" : "BAKİYENİZ SIFIRDIR");
    let firmaAdi = marketAyarlari.ad || marketAyarlari.firmaAdi || "Firmamız";
    
    let mesaj = `📄 *CARİ HESAP BİLGİLENDİRMESİ*\n\n`;
    mesaj += `Sayın *${aktifMusteriDetay}*,\n`;
    mesaj += `*${firmaAdi}* nezdindeki güncel hesap durumunuz aşağıdadır:\n\n`;
    mesaj += `*GÜNCEL BAKİYE:* ${formatPara(Math.abs(bakiye))} TL\n`;
    mesaj += `*HESAP DURUMU:* ${durumText}\n\n`;
    
    if(sonIslemlerText) {
        mesaj += `*SON 5 İŞLEMİNİZ:*\n${sonIslemlerText}\n`;
    }
    mesaj += `Bizi tercih ettiğiniz için teşekkür ederiz.`;
    
    // Eğer kayıtlı numara varsa direkt o sohbete atar, yoksa WhatsApp'ta kişi seçtirir.
    let wpUrl = tel ? `https://wa.me/${tel}?text=${encodeURIComponent(mesaj)}` : `https://wa.me/?text=${encodeURIComponent(mesaj)}`;
    window.open(wpUrl, '_blank');
}

// 2. SATIŞ / İŞLEM SONRASI FİŞ DETAYI GÖNDERME
function satisWhatsappGonder() {
    clearTimeout(belgeTimer); // WhatsApp butonuna basılırsa süreyi DURDUR
    if(!sonIslem) return alert("Son işlem bulunamadı!");
    
    let musteriAd = sonIslem.Musteri || "Nakit";
    let tel = "";
    
    // Kayıtlı Cari İse Telefonunu Bul
    if (musteriAd !== "Nakit" && musteriAd !== "Peşin Müşteri") {
        const cari = musteriler.find(m => m.ad === musteriAd);
        if (cari && cari.telefon) {
            tel = cari.telefon.replace(/\D/g,'');
            if(tel.startsWith('0')) tel = tel.substring(1);
            if(tel && !tel.startsWith('90')) tel = '90' + tel;
        }
    }
    
    let firmaAdi = marketAyarlari.ad || marketAyarlari.firmaAdi || "Marketimiz";
    
    let mesaj = `🛍️ *İŞLEM BİLGİLENDİRMESİ*\n\n`;
    mesaj += `*${firmaAdi}*\n\n`;
    if(musteriAd !== "Nakit" && musteriAd !== "Peşin Müşteri") {
        mesaj += `Sayın *${musteriAd}*,\n`;
    }
    mesaj += `*Tarih:* ${sonIslem.Tarih}\n`;
    mesaj += `*İşlem Tipi:* ${sonIslem.Tip}\n\n`;
    
    if(Array.isArray(sonIslem.Detay)) {
        mesaj += `*ALINAN ÜRÜNLER:*\n`;
        sonIslem.Detay.forEach(u => {
            mesaj += `- ${u.Urun} (${u.Adet} Adet) : ${(u.Adet * u.Fiyat).toFixed(2)} TL\n`;
        });
    } else {
        mesaj += `*Açıklama:* ${sonIslem.Detay}\n`;
    }
    
    mesaj += `\n*GENEL TOPLAM:* ${parseFloat(sonIslem.Tutar).toFixed(2)} TL\n\n`;
    mesaj += `Bizi tercih ettiğiniz için teşekkür ederiz.`;
    
    let wpUrl = tel ? `https://wa.me/${tel}?text=${encodeURIComponent(mesaj)}` : `https://wa.me/?text=${encodeURIComponent(mesaj)}`;
    window.open(wpUrl, '_blank');
    
    // WhatsApp'a gittikten sonra işlemi tamamla ve sepeti temizleyip yeni satışa geç
    belgeSec('Yok');
}

// [DÜZELTME 2 - GÜNCEL] ZOOM ENGELLEME (Hatasız Versiyon)
(function() {
    // Çift tıklama ile yakınlaştırmayı engelle
    let sonDokunus = 0;
    document.addEventListener('touchend', function(event) {
        let simdi = new Date().getTime();
        if (simdi - sonDokunus <= 300) {
            event.preventDefault(); 
        }
        sonDokunus = simdi;
    }, { passive: false });

    // İki parmakla (pinch) yakınlaştırmayı engelle
    document.addEventListener('touchstart', function(event) {
        if (event.touches.length > 1) {
            event.preventDefault();
        }
    }, { passive: false });

    // Gesture (Safari) engelleme
    document.addEventListener('gesturestart', function(event) {
        event.preventDefault();
    });
})();

// --- ORTAK BİREBİR BAKİYE HESAPLAMA MOTORU ---
function cariGercekBakiyeHesapla(cariAd) {
    let bakiye = 0;
    satislar.forEach(s => {
        if (s.Musteri === cariAd) {
            let t = parseFloat(s.Tutar) || 0;
            let tip = String(s.Tip || "").trim();
            let tipKucuk = tip.toLowerCase();

            // Borçlandıran İşlemler (Müşteri borcu artar)
            if (['Veresiye', 'Satis', 'SatisFaturasi', 'BorcDekont', 'Odeme', 'SatisMakbuz', 'SatisMakbuzu', 'Satış Makbuz', 'Satis Makbuz', 'Satış Makbuzu'].includes(tip)) {
                bakiye += t;
            } 
            // Alacaklandıran İşlemler (Müşteri borcu azalır / Bizim borcumuz artar)
            else if (['Tahsilat', 'AlacakDekont', 'AlisFaturasi', 'Cek', 'Senet', 'Alim', 'Iade', 'İade', 'AlisMakbuz', 'AlisMakbuzu', 'Alış Makbuz', 'Alis Makbuz', 'Alış Makbuzu'].includes(tip)) {
                bakiye -= t;
            }
            // SİSTEME EKLENEN YENİ VEYA BİLİNMEYEN TÜRLER İÇİN OTOMATİK KURTARICI
            else {
                if(tipKucuk.includes('sat') || tipKucuk.includes('borc') || tipKucuk.includes('öde')) {
                    bakiye += t;
                } else {
                    bakiye -= t; // İade, Tahsilat, Alış vb. ne olduğu belirsizleri alacaktan düş.
                }
            }
        }
    });
    return bakiye;
}

// --- TEMEL DEĞİŞKENLER ---
let currentPrintData = { ad: "", fiyat: "", barkod: "", tumBarkodlar: [] };

// --- 1. MODAL AÇILIŞ VE VERİ ÇEKİMİ ---
function rafEtiketiYazdir() { gelismisYazdirModalAc("raf"); }
function barkodCiktisiAl() { gelismisYazdirModalAc("barkod"); }

function gelismisYazdirModalAc(mod) {
    // Inputlardan verileri çek
    let rawBarkodEski = document.getElementById("editEskiBar") ? document.getElementById("editEskiBar").value : "";
    let rawBarkodYeni = document.getElementById("editBar") ? document.getElementById("editBar").value : "";
    let rawBarkodVisual = document.getElementById("editBarVisual") ? document.getElementById("editBarVisual").value : "";
    
    // Tüm barkodları bir dizide topla (virgül, boşluk veya satır atlamaya göre böl)
    let tumBarkodMetni = [rawBarkodEski, rawBarkodYeni, rawBarkodVisual].join(" ");
    let barkodDizisi = tumBarkodMetni.split(/[, \n]+/).map(b => b.trim()).filter(b => b.length > 0);
    
    // Tekrarlayan barkodları sil (Benzersiz yap)
    barkodDizisi = [...new Set(barkodDizisi)];
    
    // İlk barkodu ana barkod olarak belirle
    let islenmisBarkod = barkodDizisi.length > 0 ? barkodDizisi[0] : "";

    let ad = document.getElementById("editAd") ? document.getElementById("editAd").value : "Bilinmeyen Ürün";
    let fiyat = document.getElementById("editFiyat") ? document.getElementById("editFiyat").value : "0.00";

    // Veriyi globale aktar
    currentPrintData = { ad: ad, fiyat: fiyat, barkod: islenmisBarkod, tumBarkodlar: barkodDizisi };

    // Modalı Göster
    document.getElementById("modalEtiketYazdir").style.display = "flex";

    // Önce kalıcı ayarları yükle, sonra select kutusunu doldur, sonra çiz
    etiketAyarlariniYukle();
    
    // Mod bazlı geçici müdahaleler (Kalıcı ayarları ezerse diye kontrol)
    if (mod === "barkod") {
        document.getElementById("chkAd").checked = false;
        document.getElementById("chkFiyat").checked = false;
        document.getElementById("chkBarkod").checked = true;
    }
    
    barkodSelectKutusunuDoldur();
    setTimeout(printOnizlemeGuncelle, 100);
}

// --- 2. AYARLARI YÜKLEME VE KAYDETME ---
function etiketAyarlariniYukle() {
    const kayitli = localStorage.getItem("posEtiketAyarlari");
    
    if (kayitli) {
        const ayarlar = JSON.parse(kayitli);
        document.getElementById("printWidth").value = ayarlar.w || 60;
        document.getElementById("printHeight").value = ayarlar.h || 25;
        document.getElementById("printSplit").value = ayarlar.split || "1";
        document.getElementById("printPageOrientation").value = ayarlar.orientation || "landscape";
        document.getElementById("printBqLayout").value = ayarlar.layout || "row";
        document.getElementById("printTextAlign").value = ayarlar.align || "center";
        document.getElementById("printFontFamily").value = ayarlar.font || "Arial, sans-serif";
        document.getElementById("printAdSize").value = ayarlar.adSize || "14";
        document.getElementById("printSkuSize").value = ayarlar.skuSize || "10";
        document.getElementById("printFiyatSize").value = ayarlar.fiyatSize || "22";
        document.getElementById("printBarkodWidth").value = ayarlar.barkodWidth || "1";
        document.getElementById("printBarkodHeight").value = ayarlar.barkodHeight || "30";
        document.getElementById("printQRSize").value = ayarlar.qrSize || "50";
        document.getElementById("printPadding").value = ayarlar.padding || "2";
        document.getElementById("printGap").value = ayarlar.gap || "2";
        document.getElementById("printExtraText").value = ayarlar.extraText || "";
        
        document.getElementById("chkAd").checked = ayarlar.showAd !== undefined ? ayarlar.showAd : true;
        document.getElementById("chkSku").checked = ayarlar.showSku !== undefined ? ayarlar.showSku : false;
        document.getElementById("chkFiyat").checked = ayarlar.showFiyat !== undefined ? ayarlar.showFiyat : true;
        document.getElementById("chkBarkod").checked = ayarlar.showBarkod !== undefined ? ayarlar.showBarkod : true;
        document.getElementById("chkQR").checked = ayarlar.showQR !== undefined ? ayarlar.showQR : false;
        document.getElementById("chkBarkodText").checked = ayarlar.showBarkodText !== undefined ? ayarlar.showBarkodText : true;
        document.getElementById("chkLogo").checked = ayarlar.showLogo !== undefined ? ayarlar.showLogo : false;
        document.getElementById("printLogoSize").value = ayarlar.logoSize || "40";
    } else {
        // HİÇ KAYIT YOKSA İLK AÇILIŞTA ZORLA 60x25 YAP
        document.getElementById("printWidth").value = 60;
        document.getElementById("printHeight").value = 25;
    }
}

function etiketAyarlariniKaydetVeBildir() {
    const ayarlar = {
        w: document.getElementById("printWidth").value,
        h: document.getElementById("printHeight").value,
        split: document.getElementById("printSplit").value,
        orientation: document.getElementById("printPageOrientation").value,
        layout: document.getElementById("printBqLayout").value,
        align: document.getElementById("printTextAlign").value,
        font: document.getElementById("printFontFamily").value,
        adSize: document.getElementById("printAdSize").value,
        skuSize: document.getElementById("printSkuSize").value,
        fiyatSize: document.getElementById("printFiyatSize").value,
        barkodWidth: document.getElementById("printBarkodWidth").value,
        barkodHeight: document.getElementById("printBarkodHeight").value,
        qrSize: document.getElementById("printQRSize").value,
        padding: document.getElementById("printPadding").value,
        gap: document.getElementById("printGap").value,
        extraText: document.getElementById("printExtraText").value,
        showAd: document.getElementById("chkAd").checked,
        showSku: document.getElementById("chkSku").checked,
        showFiyat: document.getElementById("chkFiyat").checked,
        showBarkod: document.getElementById("chkBarkod").checked,
        showQR: document.getElementById("chkQR").checked,
        showBarkodText: document.getElementById("chkBarkodText").checked,
        showLogo: document.getElementById("chkLogo").checked,
        logoSize: document.getElementById("printLogoSize").value
    };

    localStorage.setItem("posEtiketAyarlari", JSON.stringify(ayarlar));
    alert("💾 Ayarlar başarıyla kaydedildi! Bundan sonra etiketler her zaman bu boyut ve ayarlarla açılacak.");
}

// --- 3. BARKODLARI SELECT KUTUSUNA DOLDURMA ---
// --- 3. BARKODLARI SELECT KUTUSUNA DOLDURMA ---
function barkodSelectKutusunuDoldur() {
    const select = document.getElementById("printSeciliBarkod");
    if (!select) return;
    
    if (currentPrintData.tumBarkodlar && currentPrintData.tumBarkodlar.length > 0) {
        let geciciHTML = ""; // Verileri hafızada tutacak değişken
        currentPrintData.tumBarkodlar.forEach((b, index) => {
            geciciHTML += `<option value="${b}">Barkod ${index + 1}: ${b}</option>`;
        });
        select.innerHTML = geciciHTML; // Döngü bitti, tek seferde ekrana bas!
    } else {
        select.innerHTML = `<option value="">Üründe Barkod Yok</option>`;
    }
}

// --- 4. ANA ÖNİZLEME ÇİZİM FONKSİYONU ---
function printOnizlemeGuncelle() {
    const container = document.getElementById("printPreviewContainer");
    
    let w = parseFloat(document.getElementById("printWidth").value) || 60;
    let h = parseFloat(document.getElementById("printHeight").value) || 25;
    let split = parseInt(document.getElementById("printSplit").value) || 1;
    
    let font = document.getElementById("printFontFamily").value;
    let align = document.getElementById("printTextAlign").value;
    let verticalAlign = document.getElementById("printVerticalAlign") ? document.getElementById("printVerticalAlign").value : "center"; // YENİ EKLENEN SATIR
    let bqLayout = document.getElementById("printBqLayout").value; 
    
    let adSize = document.getElementById("printAdSize").value + "px";
    let fiyatSize = document.getElementById("printFiyatSize").value + "px";
    let padding = document.getElementById("printPadding").value + "mm";
    let gap = document.getElementById("printGap").value + "px";
    
    let barcodeWidth = parseFloat(document.getElementById("printBarkodWidth").value);
    let barcodeHeight = parseInt(document.getElementById("printBarkodHeight").value);
    let showBarcodeText = document.getElementById("chkBarkodText").checked;
    let qrSize = parseInt(document.getElementById("printQRSize").value);

    let showAd = document.getElementById("chkAd").checked;
    let showFiyat = document.getElementById("chkFiyat").checked;
    let showBarkod = document.getElementById("chkBarkod").checked;
    let showQR = document.getElementById("chkQR").checked;
    let extraText = document.getElementById("printExtraText").value;
    
    let showSku = document.getElementById("chkSku").checked;
    let skuSize = document.getElementById("printSkuSize").value + "px";

    let showLogo = document.getElementById("chkLogo").checked;
    let logoSize = document.getElementById("printLogoSize").value + "px";

    let seciliBarkodElement = document.getElementById("printSeciliBarkod");
    let seciliBarkod = seciliBarkodElement && seciliBarkodElement.value !== "" ? seciliBarkodElement.value : currentPrintData.barkod;

    container.style.width = (w * 3.78) + "px";
    container.style.height = (h * 3.78) + "px";
    container.style.display = "flex";
    container.style.flexDirection = "column"; // İçerikler alt alta dizilsin diye
    container.style.justifyContent = verticalAlign; // ÜST - ALT - ORTA HİZALAMA
    container.style.alignItems = align; // SAĞ - SOL - ORTA HİZALAMA
    container.style.boxSizing = "border-box";
    container.style.padding = padding;
    container.innerHTML = ""; 

    if (split === 2) {
        container.style.display = "grid";
        container.style.gridTemplateColumns = "1fr 1fr"; 
        container.style.gridTemplateRows = "1fr";
    } else if (split === 4) {
        container.style.display = "grid";
        container.style.gridTemplateColumns = "1fr 1fr";
        container.style.gridTemplateRows = "1fr 1fr"; 
    } else {
        container.style.display = "flex"; 
    }

    let logoSrc = "";
    const logoInput = document.getElementById("printLogoInput");
    if (showLogo && logoInput && logoInput.files && logoInput.files[0]) {
        if (!logoInput.dataset.previewUrl || logoInput.dataset.file !== logoInput.files[0].name) {
            if (logoInput.dataset.previewUrl) URL.revokeObjectURL(logoInput.dataset.previewUrl);
            logoInput.dataset.previewUrl = URL.createObjectURL(logoInput.files[0]);
            logoInput.dataset.file = logoInput.files[0].name;
        }
        logoSrc = logoInput.dataset.previewUrl;
    }

    let qrcodeBase64 = "";
    if (showQR && seciliBarkod) {
        document.getElementById("hiddenQRCode").innerHTML = "";
        try {
            // HD KALİTE İÇİN ÇÖZÜNÜRLÜĞÜ 4 KATINA ÇIKARIYORUZ
            new QRCode(document.getElementById("hiddenQRCode"), {
                text: seciliBarkod, width: qrSize * 4, height: qrSize * 4, correctLevel: QRCode.CorrectLevel.H
            });
            qrcodeBase64 = document.getElementById("hiddenQRCode").querySelector("canvas").toDataURL("image/png");
        } catch(e) {}
    }

    let barcodeBase64 = "";
    if (showBarkod && seciliBarkod) {
        let canvas = document.createElement("canvas");
        try {
            // HD KALİTE İÇİN BARKOD ÇİZGİLERİNİ VE YAZIYI BÜYÜTÜYORUZ
            JsBarcode(canvas, seciliBarkod, {
                format: "CODE128", 
                displayValue: showBarcodeText, 
                width: barcodeWidth * 3, 
                height: barcodeHeight * 3, 
                margin: 0,
                fontSize: 14 * 3,
                textMargin: 2 * 3
            });
            barcodeBase64 = canvas.toDataURL("image/png");
        } catch(e) {}
    }

    for (let i = 0; i < split; i++) {
        let cell = document.createElement("div");
        cell.style.width = "100%";
        cell.style.height = "100%";
        cell.style.display = "flex";
        cell.style.flexDirection = "column";
        
        cell.style.justifyContent = verticalAlign;
        cell.style.alignItems = align === "center" ? "center" : (align === "left" ? "flex-start" : "flex-end");
        cell.style.textAlign = align;
        cell.style.fontFamily = font;
        
        cell.style.boxSizing = "border-box";
        cell.style.padding = padding;
        cell.style.gap = gap;
        cell.style.overflow = "hidden"; 

        if (split > 1) {
            if (i % 2 !== 0) cell.style.borderLeft = "1px dashed #ccc";
            if (split === 4 && i > 1) cell.style.borderTop = "1px dashed #ccc";
        }

        let html = "";
        
        if (showLogo && logoSrc) {
            html += `<img src="${logoSrc}" style="max-width:100%; height:${logoSize}; object-fit:contain; margin-bottom:2px;">`;
        }

        if (showAd) {
            html += `<div style="font-weight:800; font-size:${adSize}; line-height:1; width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${currentPrintData.ad}</div>`;
        }

        if (showSku) {
            html += `<div style="font-size:${skuSize}; font-weight:600; color:#475569;">${currentPrintData.sku || ''}</div>`;
        }
        
        if (showBarkod || showQR) {
            let alignObj = align === "center" ? "center" : (align === "left" ? "flex-start" : "flex-end");
            html += `<div style="display:flex; flex-direction:${bqLayout}; justify-content:${alignObj}; align-items:center; gap:5px; max-width:100%; margin-top:3px;">`;
            
            if (showQR && qrcodeBase64) {
                html += `<img src="${qrcodeBase64}" style="width:${qrSize}px; height:${qrSize}px; object-fit:contain;">`;
            }
            if (showBarkod && barcodeBase64) {
                html += `<img src="${barcodeBase64}" style="max-width:100%; height:${barcodeHeight}px; object-fit:contain;">`;
            }
            html += `</div>`;
        }

        if (showFiyat) {
            html += `<div style="font-size:${fiyatSize}; font-weight:900; line-height:1; letter-spacing:-1px; margin-top:3px;">₺${fiyatFormatla(currentPrintData.fiyat)}</div>`;
        }

        if (extraText) {
            html += `<div style="font-size:10px; font-weight:bold; color:#333; margin-top:2px;">${extraText}</div>`;
        }

        cell.innerHTML = html;
        container.appendChild(cell);
    }
}

// --- 5. YAZICIYA GÖNDER (ULTRA GELİŞMİŞ MOTOR) ---
function etiketiYaziciyaGonder() {
    const container = document.getElementById("printPreviewContainer");
    let w = parseFloat(document.getElementById("printWidth").value);
    let h = parseFloat(document.getElementById("printHeight").value);
    let orientationSetting = document.getElementById("printPageOrientation").value;

    let pageRule = `@page { size: ${w}mm ${h}mm; margin: 0mm !important; }`;
    let bodyStyle = `width: ${w}mm; height: ${h}mm; max-height: ${h}mm; display: flex; justify-content: center; align-items: center; margin: 0; padding: 0; overflow: hidden;`;
    let wrapperStyle = `width: 100%; height: 100%; max-height: ${h}mm; display: ${container.style.display}; grid-template-columns: ${container.style.gridTemplateColumns}; grid-template-rows: ${container.style.gridTemplateRows}; box-sizing: border-box; overflow: hidden; page-break-inside: avoid;`;

    if (orientationSetting === "landscape") {
        pageRule = `@page { size: ${w}mm ${h}mm landscape; margin: 0mm !important; }`;
    } 
    else if (orientationSetting === "portrait") {
        pageRule = `@page { size: ${w}mm ${h}mm portrait; margin: 0mm !important; }`;
    } 
    else if (orientationSetting === "rotate90") {
        pageRule = `@page { size: ${h}mm ${w}mm; margin: 0mm !important; }`;
        bodyStyle = `width: ${h}mm; height: ${w}mm; max-height: ${w}mm; display: flex; justify-content: center; align-items: center; margin: 0; padding: 0; overflow: hidden;`;
        wrapperStyle += ` transform: rotate(-90deg); width: ${w}mm; height: ${h}mm; max-height: ${h}mm;`;
    }

    let printWindow = window.open('', '_blank', 'width=800,height=600');
    
    // YAZICI KOPMA SORUNU ÇÖZÜMÜ: setTimeout yerine onafterprint kullanılıyor!
    // GÖRÜNTÜ NETLİĞİ: image-rendering eklendi.
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Pos Print</title>
            <style>
                ${pageRule}
                html, body { 
                    margin: 0 !important; 
                    padding: 0 !important; 
                    background: #fff; 
                    overflow: hidden !important; 
                    ${bodyStyle} 
                }
                * {
                    -webkit-print-color-adjust: exact !important;
                    print-color-adjust: exact !important;
                }
                .print-wrapper { ${wrapperStyle} }
                .print-wrapper > div { border: none !important; overflow: hidden !important; }
                img { 
                    max-width: 100%; 
                    object-fit: contain; 
                    image-rendering: -webkit-optimize-contrast; 
                    image-rendering: crisp-edges; 
                }
            </style>
        </head>
        <body>
            <div class="print-wrapper">
                ${container.innerHTML}
            </div>
            <script>
                window.onload = function() {
                    // Yazdırma işlemi bittiğinde veya iptal edildiğinde pencereyi kapat
                    window.onafterprint = function() {
                        window.close();
                    };
                    
                    // Yazdırma komutunu ver
                    setTimeout(function() { 
                        window.print(); 
                    }, 200); // Tarayıcının CSS'i renderlaması için çok ufak bir süre tanıyoruz
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// --- 6. KLAVYE KISAYOLLARI (Enter Kaydetme İptali) ---
function urunDuzenleEnterKaydet(event) {
    if (event.key === 'Enter') {
        if (event.target.id === 'editBarVisual') {
            return; 
        }
        event.preventDefault(); 
        if (typeof urunGuncelle === "function") urunGuncelle();
    }
}

// 1. Kategorileri Toplayıp Açılır Menüye Ekleyen Fonksiyon
function yonetimKategorileriniDoldur() {
    const katSelect = document.getElementById("filtreKategori");
    if (!katSelect) return;
    
    // Zaten seçili olan bir kategori varsa liste yenilendiğinde kaybolmasın diye hafızaya al
    const seciliOlan = katSelect.value; 

    let tumKategoriler = new Set();
    
    // Ürünlerdeki tüm olası ana ve alt kategorileri topla
    urunler.forEach(u => {
        if (u.Kategori && u.Kategori.trim() !== "") tumKategoriler.add(u.Kategori.trim());
        if (u.Kategori1 && u.Kategori1.trim() !== "") tumKategoriler.add(u.Kategori1.trim());
        if (u.Kategori2 && u.Kategori2.trim() !== "") tumKategoriler.add(u.Kategori2.trim());
        if (u.Kategori3 && u.Kategori3.trim() !== "") tumKategoriler.add(u.Kategori3.trim());
        if (u.Kategori4 && u.Kategori4.trim() !== "") tumKategoriler.add(u.Kategori4.trim());
    });
    
    // Alfabetik olarak A'dan Z'ye sırala
const kategoriler = Array.from(tumKategoriler).sort((a, b) => a.localeCompare(b, 'tr'));

// Menüyü hafızada oluşturmaya başla
let katGeciciHTML = '<option value="">📁 Tüm Kategoriler</option>'; 
kategoriler.forEach(kat => {
    katGeciciHTML += `<option value="${kat}">${kat}</option>`;
});

// Tek seferde select kutusuna aktar
katSelect.innerHTML = katGeciciHTML;

    // Eskiden seçili olan kategoriyi tekrar işaretle
    if (kategoriler.includes(seciliOlan)) {
        katSelect.value = seciliOlan;
    }
}

// 2. Ana Listeleme, Filtreleme ve Tablo Oluşturma Fonksiyonu
function urunListesiYenile(sayfa = 1) {
    urunYonetimSayfa = sayfa;
    const listeDiv = document.getElementById("tumUrunlerListesi");
    const sayfalamaDiv = document.getElementById("urunYonetimSayfalama");
    const badge = document.getElementById("toplamUrunSayisiBadge");
    
    if (!listeDiv) return;

    // OTOMATİK OLARAK KATEGORİ MENÜSÜNÜ DOLDUR (Sorun Yaşatmaz)
    yonetimKategorileriniDoldur();

    // Filtre Değerlerini Oku
    const aramaMetni = document.getElementById("urunYonetimAra")?.value.toLocaleLowerCase('tr-TR') || "";
    const seciliKategori = document.getElementById("filtreKategori")?.value || "";
    const siralama = document.getElementById("filtreSiralama")?.value || "varsayilan";
    const stokKritik = document.getElementById("filtreStokKritik")?.checked || false;

    // Gerçek indexleri kaybetmemek için veriyi kopyala
    let filtrelenmis = urunler.map((u, index) => ({ ...u, realIdx: index }));

    // ARAMA FİLTRESİ
    if (aramaMetni) {
        filtrelenmis = filtrelenmis.filter(u => 
            (u.Urun || "").toLocaleLowerCase('tr-TR').includes(aramaMetni) || 
            (u.Barkod || "").toLocaleLowerCase('tr-TR').includes(aramaMetni)
        );
    }

    // ALT KATEGORİLER DAHİL FİLTRELEME
    if (seciliKategori) {
        filtrelenmis = filtrelenmis.filter(u => 
            (u.Kategori === seciliKategori) ||
            (u.Kategori1 === seciliKategori) || 
            (u.Kategori2 === seciliKategori) || 
            (u.Kategori3 === seciliKategori) || 
            (u.Kategori4 === seciliKategori)
        );
    }

    // STOK FİLTRESİ
    if (stokKritik) {
        filtrelenmis = filtrelenmis.filter(u => (parseFloat(u.Stok) || 0) <= 5);
    }

    // SIRALAMA
    if (siralama === "fiyatArtan") filtrelenmis.sort((a, b) => (parseFloat(a.Fiyat) || 0) - (parseFloat(b.Fiyat) || 0));
    else if (siralama === "fiyatAzalan") filtrelenmis.sort((a, b) => (parseFloat(b.Fiyat) || 0) - (parseFloat(a.Fiyat) || 0));
    else if (siralama === "isimAZ") filtrelenmis.sort((a, b) => (a.Urun || "").localeCompare(b.Urun || "", 'tr'));
    else if (siralama === "isimZA") filtrelenmis.sort((a, b) => (b.Urun || "").localeCompare(a.Urun || "", 'tr'));
    else if (siralama === "stokArtan") filtrelenmis.sort((a, b) => (parseFloat(a.Stok) || 0) - (parseFloat(b.Stok) || 0));
    else if (siralama === "stokAzalan") filtrelenmis.sort((a, b) => (parseFloat(b.Stok) || 0) - (parseFloat(a.Stok) || 0));

    if(badge) badge.innerText = `${filtrelenmis.length} Ürün`;

    // SAYFALAMA
    const limit = 50;
    const toplamSayfa = Math.ceil(filtrelenmis.length / limit) || 1;
    if (urunYonetimSayfa > toplamSayfa) urunYonetimSayfa = toplamSayfa;
    
    const baslangic = (urunYonetimSayfa - 1) * limit;
    const gosterilecekler = filtrelenmis.slice(baslangic, baslangic + limit);

    // TABLO HTML OLUŞTURMA - Sağa Sola Çekilebilir ve Genişletilebilir Tasarım
    let html = `
    <div style="width:100%; height:100%; overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; text-align:left; font-size:15px; white-space:nowrap;">
            <thead style="background:var(--primary); color:white; position:sticky; top:0; z-index:10;">
                <tr>
                    <th style="padding:15px; border-bottom:2px solid var(--border-color); resize:horizontal; overflow:hidden; min-width:120px;">Barkod</th>
                    <th style="padding:15px; border-bottom:2px solid var(--border-color); resize:horizontal; overflow:hidden; min-width:250px;">Ürün Adı</th>
                    <th style="padding:15px; border-bottom:2px solid var(--border-color); resize:horizontal; overflow:hidden; min-width:160px;">Kategori</th>
                    <th style="padding:15px; border-bottom:2px solid var(--border-color); text-align:center; resize:horizontal; overflow:hidden; min-width:100px;">Stok</th>
                    <th style="padding:15px; border-bottom:2px solid var(--border-color); text-align:right; resize:horizontal; overflow:hidden; min-width:120px;">Alış F.</th>
                    <th style="padding:15px; border-bottom:2px solid var(--border-color); text-align:right; resize:horizontal; overflow:hidden; min-width:120px;">Satış F.</th>
                    <th style="padding:15px; border-bottom:2px solid var(--border-color); text-align:center; min-width:80px;">İşlem</th>
                </tr>
            </thead>
            <tbody>`;

    if (gosterilecekler.length === 0) {
        html += `<tr><td colspan="7" style="padding:30px; text-align:center; color:var(--text-sub);">Aradığınız kriterlere uygun ürün bulunamadı.</td></tr>`;
    } else {
        gosterilecekler.forEach(u => {
            const realIdx = u.realIdx;
            const stokUyari = (parseFloat(u.Stok) || 0) <= 5 ? 'background:#fef2f2;' : '';

            // Ekrandaki kategori sütununda ürünün alt kategorilerini de (Örn: Gıda > Atıştırmalık) gösteriyoruz
            let katGosterim = [u.Kategori1, u.Kategori2, u.Kategori3].filter(k => k && k.trim() !== "").join(" > ");

            html += `
            <tr style="border-bottom:1px solid var(--border-color); transition:0.2s; ${stokUyari}" onmouseover="this.style.background='var(--item-hover)'" onmouseout="this.style.background='transparent'">
                <td style="padding:10px;"><input type="text" class="excel-input" value="${u.Barkod || ''}" onchange="hizliListeGuncelle(${realIdx}, 'Barkod', this.value)" style="width:100%; min-width:100px;"></td>
                <td style="padding:10px;"><input type="text" class="excel-input" value="${u.Urun || ''}" onchange="hizliListeGuncelle(${realIdx}, 'Urun', this.value)" style="width:100%; min-width:200px; font-weight:bold;"></td>
                <td style="padding:10px;"><input type="text" class="excel-input" value="${katGosterim || ''}" onchange="hizliListeGuncelle(${realIdx}, 'Kategori1', this.value)" style="width:100%; min-width:140px;" title="Ana Kategoriyi Değiştirir"></td>
                <td style="padding:10px; text-align:center;"><input type="number" class="excel-input" value="${u.Stok || 0}" onchange="hizliListeGuncelle(${realIdx}, 'Stok', this.value)" style="width:100%; min-width:80px; text-align:center; ${stokUyari ? 'color:red; font-weight:bold;' : ''}"></td>
                <td style="padding:10px; text-align:right;"><input type="number" class="excel-input" value="${u.AlisFiyati || 0}" onchange="hizliListeGuncelle(${realIdx}, 'AlisFiyati', this.value)" style="width:100%; min-width:90px; text-align:right; color:var(--text-sub);"></td>
                <td style="padding:10px; text-align:right;"><input type="number" class="excel-input" value="${u.Fiyat || 0}" onchange="hizliListeGuncelle(${realIdx}, 'Fiyat', this.value)" style="width:100%; min-width:90px; text-align:right; font-weight:bold; color:var(--success);"></td>
                <td style="padding:10px; text-align:center;">
                    <button onclick="urunSil(${realIdx})" style="background:var(--danger); color:white; border:none; padding:8px 12px; border-radius:6px; cursor:pointer;" title="Sil">🗑️</button>
                </td>
            </tr>`;
        });
    }

    html += `</tbody></table></div>`;
    listeDiv.innerHTML = html;

    // SAYFALAMA BUTONLARI
    let sayfaHtml = "";
    if (toplamSayfa > 1) {
        sayfaHtml += `<button onclick="urunListesiYenile(${urunYonetimSayfa - 1})" ${urunYonetimSayfa === 1 ? 'disabled' : ''} style="padding:8px 15px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-body); cursor:pointer;">Önceki</button>`;
        sayfaHtml += `<span style="font-weight:bold; color:var(--text-main);">Sayfa ${urunYonetimSayfa} / ${toplamSayfa}</span>`;
        sayfaHtml += `<button onclick="urunListesiYenile(${urunYonetimSayfa + 1})" ${urunYonetimSayfa === toplamSayfa ? 'disabled' : ''} style="padding:8px 15px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-body); cursor:pointer;">Sonraki</button>`;
    }
    if(sayfalamaDiv) sayfalamaDiv.innerHTML = sayfaHtml;
}
// 1. AYARLARI KAYDETME FONKSİYONU
function etiketAyarlariniKaydet() {
    const ayarlar = {
        width: document.getElementById('printWidth').value,
        height: document.getElementById('printHeight').value,
        orientation: document.getElementById('printPageOrientation').value,
        split: document.getElementById('printSplit').value,
        chkAd: document.getElementById('chkAd').checked,
        adSize: document.getElementById('printAdSize').value,
        chkFiyat: document.getElementById('chkFiyat').checked,
        fiyatSize: document.getElementById('printFiyatSize').value,
        chkBarkod: document.getElementById('chkBarkod').checked,
        barkodWidth: document.getElementById('printBarkodWidth').value,
        barkodHeight: document.getElementById('printBarkodHeight').value,
        chkBarkodText: document.getElementById('chkBarkodText').checked,
        chkQR: document.getElementById('chkQR').checked,
        qrSize: document.getElementById('printQRSize').value,
        padding: document.getElementById('printPadding').value,
        gap: document.getElementById('printGap').value,
        extraText: document.getElementById('printExtraText').value
    };
    localStorage.setItem('etiketTasarimAyarlari', JSON.stringify(ayarlar));
}

// 2. AYARLARI YÜKLEME FONKSİYONU
function etiketAyarlariniYukle() {
    const kayitli = localStorage.getItem('etiketTasarimAyarlari');
    if (kayitli) {
        const ayarlar = JSON.parse(kayitli);
        
        // Varsa eski ayarları inputlara doldur
        document.getElementById('printWidth').value = ayarlar.width || 50;
        document.getElementById('printHeight').value = ayarlar.height || 25;
        document.getElementById('printPageOrientation').value = ayarlar.orientation || 'landscape';
        document.getElementById('printSplit').value = ayarlar.split || '1';
        
        document.getElementById('chkAd').checked = ayarlar.chkAd ?? true;
        document.getElementById('printAdSize').value = ayarlar.adSize || 14;
        
        document.getElementById('chkFiyat').checked = ayarlar.chkFiyat ?? true;
        document.getElementById('printFiyatSize').value = ayarlar.fiyatSize || 22;
        
        document.getElementById('chkBarkod').checked = ayarlar.chkBarkod ?? true;
        document.getElementById('printBarkodWidth').value = ayarlar.barkodWidth || 1;
        document.getElementById('printBarkodHeight').value = ayarlar.barkodHeight || 30;
        document.getElementById('chkBarkodText').checked = ayarlar.chkBarkodText ?? true;
        
        document.getElementById('chkQR').checked = ayarlar.chkQR ?? false;
        document.getElementById('printQRSize').value = ayarlar.qrSize || 50;
        
        document.getElementById('printPadding').value = ayarlar.padding || 2;
        document.getElementById('printGap').value = ayarlar.gap || 2;
        document.getElementById('printExtraText').value = ayarlar.extraText || '';
    }
}
//---------------------------------------

// HER GÜN SAAT 00:00'DA OTOMATİK YEDEK İNDİRME FONKSİYONU
function otomatikSaatlikYedekKontrolu() {
    let yedekAlindi = false; // Aynı dakika içinde defalarca indirmesini engellemek için

    setInterval(() => {
        const simdi = new Date();
        const saat = simdi.getHours();
        const dakika = simdi.getMinutes();

        // Saat tam 00:00 ise ve o gün henüz yedek alınmadıysa
        if (saat === 00 && dakika === 0 && !yedekAlindi) {
            
            
            // Bilgisayara JSON dosyası olarak indirir (Satış ekranını dondurmaz)
            dosyaYedekIndir();
            
            // İsterseniz aynı anda yerel veritabanına da (tarayıcı içi) kaydedebilirsiniz:
            // yerelYedekOlustur(); 
            
            yedekAlindi = true; // Yedeği aldığımızı işaretliyoruz
        }
        
        // Saat 00:01 olduğunda sistemi ertesi gün için tekrar sıfırla
        if (saat === 00 && dakika === 1) {
            yedekAlindi = false;
        }

    }, 30000); // Sistemi yormamak için saati her 30 saniyede bir kontrol eder
}

//-------------------------------------


// --- GÜVENLİ KAPATMA VE SAATLİ YEDEKLEME SİSTEMİ ---
async function sistemiGuvenliKapat() {
    // 1. Kapatma ekranını (Sizin tasarladığınız siyah ekranı) göster
    const overlay = document.getElementById('shutdownOverlay');
    if(overlay) overlay.style.display = 'flex';
    
    try {
        // 2. Önce anlık verileri veritabanına kaydedip garantiye al
        await yerelYedekOlustur(); 

        // 3. Dosyayı paketle ve indir
        const paket = await tumSistemiPaketle();
        const jsonStr = JSON.stringify(paket);
        const blob = new Blob([jsonStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        
        // Tarih ve SAAT formatını oluştur
        const simdi = new Date();
        const tarih = simdi.toLocaleDateString('tr-TR').replace(/\./g, '-');
        const saat = simdi.getHours().toString().padStart(2, '0') + "-" + simdi.getMinutes().toString().padStart(2, '0');
        
        // Dosya adı: Örn: SerdarPOS_Kapanis_12-03-2026_18-30.json
        const dosyaAdi = `SerdarPOS_Kapanis_${tarih}_${saat}.json`;
        
        const a = document.createElement('a');
        a.href = url;
        a.download = dosyaAdi;
        document.body.appendChild(a);
        a.click(); // Yedeği indirir
        a.remove();
        URL.revokeObjectURL(url);

        // 4. Dosyanın inmesi için 2 saniye bekle, sonra programı kapat
        setTimeout(() => {
            window.close(); // Sekmeyi kapatmaya zorla
            
            // Eğer tarayıcı güvenliği sekmeyi kapatmaya izin vermezse ekranı güvenli halde dondur
            if(overlay) {
                overlay.innerHTML = `
                    <h1 style="color:#10b981; font-size:32px; margin-bottom:15px;">✅ YEDEK ALINDI</h1>
                    <p style="color:#94a3b8; font-size:18px;">Sistem durduruldu. Pencereyi sağ üstteki X tuşundan güvenle kapatabilirsiniz.</p>
                `;
            }
        }, 2000);
        
    } catch (error) {
        console.error("Kapanış yedeği alınırken hata:", error);
        alert("Kapanırken yedek alınamadı, lütfen manuel yedek alınız!");
        if(overlay) overlay.style.display = 'none'; // Hata olursa ekranı geri aç
    }
}

function sayfayiKapat() {
    // Tarayıcıya sekmeyi kapatma emri gönderiyoruz
    window.close();
    
    // Eğer tarayıcı sekmeyi kapatmayı reddederse (güvenlik sebebiyle), 
    // yarım saniye sonra kullanıcıya bilgi veriyoruz.
    setTimeout(function() {
        if (!window.closed) {
            alert("Tarayıcı güvenliği: Sadece bir bağlantı ile açılan sekmeler otomatik kapatılabilir. Lütfen sekmeyi çarpıdan (X) kapatın.");
        }
    }, 500);
}


function odemeYontemleriniKontrolEt() {
    const musteriSelect = document.getElementById('odemeMusteriSec');
    
    // Eğer liste henüz boşsa işlem yapma
    if(musteriSelect.selectedIndex === -1) return; 
    
    // Seçilen müşterinin adını alıyoruz
    const secilenMusteriAd = musteriSelect.options[musteriSelect.selectedIndex].text.toLowerCase();

    // Butonları değişkene atıyoruz
    const btnVeresiye = document.getElementById('btnVeresiye');
    const btnCek = document.getElementById('btnCek');
    const btnSenet = document.getElementById('btnSenet');

    // Eğer isimde "peşin" kelimesi geçiyorsa (veya varsayılan müşteri adınız tam olarak neyse onu yazın)
    if (secilenMusteriAd.includes("peşin")) {
        // Butonları Kapat
        btnVeresiye.disabled = true;
        btnCek.disabled = true;
        btnSenet.disabled = true;
        
        // Görsel olarak pasif olduklarını belli et
        btnVeresiye.style.opacity = '0.3';
        btnCek.style.opacity = '0.3';
        btnSenet.style.opacity = '0.3';
        btnVeresiye.style.cursor = 'not-allowed';
        btnCek.style.cursor = 'not-allowed';
        btnSenet.style.cursor = 'not-allowed';
    } else {
        // Cari müşteri seçildiyse butonları tekrar Aktif et
        btnVeresiye.disabled = false;
        btnCek.disabled = false;
        btnSenet.disabled = false;
        
        // Görselliği eski haline getir
        btnVeresiye.style.opacity = '1';
        btnCek.style.opacity = '1';
        btnSenet.style.opacity = '1';
        btnVeresiye.style.cursor = 'pointer';
        btnCek.style.cursor = 'pointer';
        btnSenet.style.cursor = 'pointer';
    }
}
// --- KADEMELİ KATEGORİ VERİTABANI ÖRNEĞİ ---
// Not: Bunu ileride kendi veritabanınızdan (DB) çekeceğiniz verilerle değiştirebilirsiniz.
const kategoriAgaci = {
    "HIRDAVAT": {
        "El Aletleri": {
            "Tornavidalar": ["Yıldız Tornavida", "Düz Tornavida", "Lokma Uçlu"],
            "Penseler": ["Kargaburun", "Yankeski", "Pense"],
            "Çekiçler": null
        },
        "Elektrikli Aletler": {
            "Matkaplar": ["Şarjlı", "Darbeli", "Kırıcı Delici"],
            "Taşlamalar": null
        },
        "Boya Malzemeleri": ["İç Cephe Boyaları", "Dış Cephe Boyaları", "Fırçalar ve Rulolar"]
    },
    "GIDA": {
        "Atıştırmalık": {
            "Bisküviler": ["Tatlı", "Tuzlu"],
            "Çikolatalar": ["Sütlü", "Biter", "Beyaz"]
        },
        "İçecekler": ["Su", "Meyve Suyu", "Gazlı İçecekler"]
    },
    "TEMİZLİK": {
        "Yüzey Temizleyiciler": ["Ahşap", "Fayans"],
        "Deterjanlar": ["Sıvı", "Toz", "Kapsül"]
    }
};

// Sayfa yüklendiğinde veya Modal açıldığında 1. Kategoriyi Dolduran Fonksiyon
function anaKategorileriYukle() {
    const kat1Select = document.getElementById('newKat1');
    kat1Select.innerHTML = '<option value="">-- Ana Kategori Seçin --</option>';
    
    // Kategori ağacındaki en üst başlıkları (Hırdavat, Gıda vb.) ekle
    for (let anaKatAd in kategoriAgaci) {
        kat1Select.add(new Option(anaKatAd, anaKatAd));
    }
}

// Herhangi bir listeden seçim yapıldığında alt listeleri yöneten tetikleyici
function kategoriZinciriniTetikle(degisenSeviye) {
    // 1. ADIM: Değişen seviyenin altındaki tüm select kutularını SIFIRLA ve KİLİTLE
    for (let i = degisenSeviye + 1; i <= 7; i++) {
        let altSelect = document.getElementById('newKat' + i);
        if (altSelect) {
            altSelect.innerHTML = `<option value="">${i}. Kategori Bekleniyor...</option>`;
            altSelect.disabled = true;
        }
    }

    // 2. ADIM: Ağacın içinde kullanıcının seçtiği yolda ilerle
    let seciliHedef = kategoriAgaci; // En baştan başla
    
    for (let i = 1; i <= degisenSeviye; i++) {
        let secimKutusu = document.getElementById('newKat' + i);
        let secilenDeger = secimKutusu.value;
        
        // Eğer boş bir "Seçiniz" alanı seçildiyse veya o yolda veri yoksa dur
        if (!secilenDeger || !seciliHedef[secilenDeger]) {
            seciliHedef = null;
            break; 
        }
        
        // Yolda bir adım derine in (Örn: Hırdavat -> El Aletleri)
        seciliHedef = seciliHedef[secilenDeger];
    }

    // 3. ADIM: Bulduğumuz derinlikte yeni veriler varsa, bir sonraki kutuyu AÇ ve DOLDUR
    let birSonrakiKutu = document.getElementById('newKat' + (degisenSeviye + 1));
    
    if (seciliHedef && birSonrakiKutu) {
        birSonrakiKutu.disabled = false;
        birSonrakiKutu.innerHTML = `<option value="">-- ${degisenSeviye + 1}. Seçimi Yapın --</option>`;
        
        // Veri Array (Liste) ise
        if (Array.isArray(seciliHedef)) {
            seciliHedef.forEach(veri => birSonrakiKutu.add(new Option(veri, veri)));
        } 
        // Veri Object (Alt dalları olan bir obje) ise
        else if (typeof seciliHedef === 'object') {
            for (let anahtar in seciliHedef) {
                birSonrakiKutu.add(new Option(anahtar, anahtar));
            }
        }
    }
}

// Sistemi Başlat: Modal'ı açan kodunuzun içine bu fonksiyonu eklerseniz liste hazır gelir
anaKategorileriYukle();

// --- DOKUNMATİK EKRAN SIFIR GECİKME (ZERO-LATENCY) YAMASI ---
document.addEventListener('DOMContentLoaded', () => {
    // Sistemdeki tüm ozelAdetYaz, fiyat, numpad vb. numarator tuşlarını otomatik bulur
    const numaratortuslari = document.querySelectorAll('button[onclick*="ozelAdetYaz"], .numpad-compact button, .payment-col-input button, button[onclick*="Fiyat"], button[onclick*="Num"]');
    
    numaratortuslari.forEach(btn => {
        // Parmağın ekrana DOKUNDUĞU AN (touchstart) tetiklenmesini sağla
        btn.addEventListener('touchstart', function(e) {
            e.preventDefault(); // Dokunmatik ekranın "kaydırma / bekleme" gecikmesini iptal et
            this.click();       // Parmağın kalkmasını beklemeden tuşa anında basılmış gibi tetikle
        }, { passive: false });
    });
});

// %100 UYUMLU ZİNCİRLEME KATEGORİ FİLTRELEME SİSTEMİ
function altKategoriFiltrele(prefix, tetikleyenSeviye) {
    if (tetikleyenSeviye >= 7) return; 

    let hedefSeviye = tetikleyenSeviye + 1;

    // Ürün veritabanındaki kategori değişkenlerini esnek yakalama fonksiyonu
    function getKat(urun, svy) {
        return (urun["Kat" + svy] || urun["kat" + svy] || urun["Kategori" + svy] || urun["kategori" + svy] || "").toString().trim();
    }

    // 1. İşlem: O anki seviyeye kadar seçilmiş tüm kategorileri topla
    let secimler = {};
    for (let i = 1; i <= tetikleyenSeviye; i++) {
        let input = document.getElementById(prefix + "Kat" + i);
        secimler[i] = input ? input.value.trim().toLowerCase() : "";
    }

    // 2. İşlem: Seçilenin ALTINDAKİ tüm kutuları ve açılır listeleri (datalist) sıfırla/temizle
    for (let i = hedefSeviye; i <= 7; i++) {
        let altInput = document.getElementById(prefix + "Kat" + i);
        if (altInput) altInput.value = ""; 
        
        // Datalistleri temizle, eğer HTML'de yoksa otomatik oluştur
        let dlID = "dl-kat" + i;
        let dataList = document.getElementById(dlID);
        if (!dataList) {
            dataList = document.createElement("datalist");
            dataList.id = dlID;
            document.body.appendChild(dataList);
        }
        dataList.innerHTML = ""; 
    }

    // 3. İşlem: Ürünleri seçilen ana yola göre süz (Örn: Sadece GIDA -> İÇECEK yolundaki ürünleri bırak)
    let uygunUrunler = urunler.filter(urun => {
        for (let i = 1; i <= tetikleyenSeviye; i++) {
            let urunKat = getKat(urun, i).toLowerCase();
            // Eğer ürünün kategorisi bizim seçimimizle eşleşmiyorsa bu ürünü çöpe at
            if (urunKat !== secimler[i]) {
                return false;
            }
        }
        // Ürünün bir sonraki seviyede (hedef seviyede) kategorisi yoksa onu da dahil etme
        if (getKat(urun, hedefSeviye) === "") return false;
        
        return true;
    });

    // 4. İşlem: Süzülen ürünlerden sadece BİR SONRAKİ seviyenin kategorilerini al (Aynıları tekrar etmesin diye Set kullandık)
    let altKategoriler = [...new Set(uygunUrunler.map(urun => getKat(urun, hedefSeviye)))];

    // 5. İşlem: Bulunan alt kategorileri açılır listeye (datalist) bas
    let hedefDataList = document.getElementById("dl-kat" + hedefSeviye);
    altKategoriler.forEach(kat => {
        if (kat !== "") {
            let opt = document.createElement("option");
            opt.value = kat;
            hedefDataList.appendChild(opt);
        }
    });

    // Tarayıcı konsoluna (F12) bilgi yaz (Çalışıp çalışmadığını test etmen için)
    
}


// === SİPARİŞ MODÜLÜ B PLAN YAKALAYICI (YENİ SİSTEM) === //
window.addEventListener('message', function(e) {
    if(e.data && e.data.type === 'SDR_AKTARIM_YENI') {
        let gelenUrunler = e.data.payload;
        if (!gelenUrunler || !gelenUrunler.length) return;
        
        // Ana sistemin kendi "sepeteEkle" fonksiyonunu kullanıyoruz!
        if (typeof sepeteEkle === 'function') {
            gelenUrunler.forEach(urun => {
                let eklenecek = {
                    Barkod: urun.Barkod,
                    Urun: urun.Urun,
                    Fiyat: parseFloat(urun.Fiyat),
                    Adet: parseInt(urun.Adet) || 1
                };
                
                // Miktarı kadar tek tek ana POS'un kendi fonksiyonuna gönderiyoruz
                for(let i=0; i < eklenecek.Adet; i++) {
                    sepeteEkle(eklenecek);
                }
            });
            
            // İşlem bitince açılır pencereyi (Modal) kapat
            if (typeof modalKapat === 'function') {
                modalKapat('modalSiparis');
            }
        } else {
            alert("Ana POS sisteminin sepeteEkle fonksiyonu bulunamadı!");
        }
    }
});


function buttonEfekt(btn, type) {
    btn.classList.add("pressed");

    if (type === "nakit") {
        btn.classList.add("nakit-pressed");
    } else {
        btn.classList.add("kart-pressed");
    }

    setTimeout(() => {
        btn.classList.remove("pressed", "nakit-pressed", "kart-pressed");
    }, 200);
}

// Otomatik Evrak Numarası Veren Fonksiyon
function otomatikEvrakNo(inputId) {
    let tarih = new Date();
    let rastgele = Math.floor(1000 + Math.random() * 9000);
    let numara = "EVR-" + tarih.getFullYear() + 
                 (tarih.getMonth()+1).toString().padStart(2, '0') + 
                 tarih.getDate().toString().padStart(2, '0') + "-" + rastgele;
                 
    document.getElementById(inputId).value = numara;
}

// --- YENİ EKLENEN: ZJIANG 58MM TERMAL YAZICI FİŞ MOTORU ---
function satisFisiYazdir(satisSepeti, toplamTutar, odemeYontemi) {
    // Görünmez bir yazdırma çerçevesi oluşturuyoruz
    let printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = '0';
    document.body.appendChild(printFrame);

    // Firma ayarları veritabanından alınır
    let fAdi = (typeof marketAyarlari !== 'undefined' && marketAyarlari.firmaAdi) ? marketAyarlari.firmaAdi : "SDR MARKET";
    let fAdres = (typeof marketAyarlari !== 'undefined' && marketAyarlari.firmaAdres) ? marketAyarlari.firmaAdres : "";
    let tarih = new Date().toLocaleString('tr-TR');

    // 58mm Termal Rulo İçin HTML/CSS Şablonu
    let html = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page { margin: 0; } /* Kenar boşluklarını sıfırla */
            body { 
                font-family: 'Courier New', Courier, monospace; /* Fiş fontu */
                font-size: 12px; 
                margin: 0; 
                padding: 10px 5px; /* Sadece üst/alt boşluk */
                width: 50mm; /* 58mm kağıdın yazdırılabilir alanı yaklaşık 48-50mm'dir */
                color: #000; 
            }
            .center { text-align: center; }
            .bold { font-weight: bold; }
            .line { border-top: 1px dashed #000; margin: 5px 0; }
            table { width: 100%; border-collapse: collapse; font-size: 11px; }
            td { padding: 2px 0; vertical-align: top; }
            .right { text-align: right; }
            .item-name { display: block; margin-bottom: 2px; }
        </style>
    </head>
    <body>
        <div class="center bold" style="font-size:14px;">${fAdi}</div>
        <div class="center">${fAdres}</div>
        <div class="line"></div>
        <div>Tarih: ${tarih}</div>
        <div>Ödeme: <span class="bold">${odemeYontemi}</span></div>
        <div class="line"></div>
        <table>
    `;

    // Sepetteki ürünleri döngüyle fişe ekle
    satisSepeti.forEach(urun => {
        let tutar = (urun.Fiyat * urun.Adet).toFixed(2);
        html += `
        <tr>
            <td colspan="2"><span class="item-name">${urun.Urun}</span></td>
        </tr>
        <tr>
            <td>${urun.Adet} x ${urun.Fiyat.toFixed(2)}</td>
            <td class="right bold">${tutar}</td>
        </tr>
        `;
    });

    html += `
        </table>
        <div class="line"></div>
        <div class="bold" style="font-size: 15px; text-align: right;">TOPLAM: ${parseFloat(toplamTutar).toFixed(2)} TL</div>
        <div class="line"></div>
        <div class="center" style="font-size:10px; margin-top:5px;">MALI DEGERI YOKTUR</div>
        <div class="center" style="font-size:10px;">Bizi tercih ettiginiz icin<br>tesekkur ederiz.</div>
        <br><br><br> </body>
    </html>
    `;

    // Çerçeveye HTML'i yaz ve yazdırma emri ver
    let doc = printFrame.contentWindow.document;
    doc.open();
    doc.write(html);
    doc.close();

    printFrame.onload = function() {
        printFrame.contentWindow.focus();
        printFrame.contentWindow.print();
        // Yazdırdıktan sonra çöp olmaması için iframe'i temizle
        setTimeout(() => { document.body.removeChild(printFrame); }, 1000);
    };
}

// --- YENİ EKLENEN: ARKA PLAN YAZICI HABERLEŞMESİ (AKILLI KONTROL) ---
// --- YAZICI HABERLEŞME MOTORU ---
async function donanimsalYaziciyaGonder(veri) {
    try {
        let sunucuAdresi = window.location.protocol === 'file:' ? 'http://localhost:8080' : window.location.origin;
        if(!sunucuAdresi.includes(":8080")) sunucuAdresi = "http://localhost:8080";
        
        await fetch(sunucuAdresi + "/api/yazici/ham-yazdir", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(veri)
        });
    } catch(e) {
        console.error("Yazıcı Köprü Hatası:", e);
    }
}

// ============================================================================
// --- INGENICO YAZAR KASA DONANIM HABERLEŞME MOTORU ---
// ============================================================================
async function ingenicoPosGonder(sepetData, toplamTutar, yontem) {
    // Sadece kredi kartı veya nakit ise kasaya yolla
    if (yontem !== 'Kredi Kartı' && yontem !== 'Nakit') return true; 

    let cihazIp = marketAyarlari.yazarkasa.ip || "";
    cihazIp = cihazIp.replace("http://", "").replace("https://", "").trim();

    if(!cihazIp) {
        alert("Lütfen ayarlar bölümünden Yazar Kasa IP adresini girin.");
        return false;
    }

    // Node.js köprüsünün adresi
    let sunucuAdresi = window.location.protocol === 'file:' ? 'http://localhost:8080' : window.location.origin;
    if(!sunucuAdresi.includes(":8080")) sunucuAdresi = "http://localhost:8080";

    const payload = {
        targetIp: cihazIp,
        islemTipi: yontem === "Kredi Kartı" ? "KREDI_KARTI" : "NAKIT",
        toplamTutar: parseFloat(toplamTutar),
        urunler: sepetData.map(u => ({
            urunAdi: u.Urun.substring(0, 15), 
            fiyat: u.Fiyat,
            adet: u.Adet,
            kdvOrani: marketAyarlari.kdv || 20
        }))
    };

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 saniye kasa onayı bekle

        const response = await fetch(sunucuAdresi + "/api/pos/odeme-al", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal
        });
        
        clearTimeout(timeoutId); 

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || "Yazarkasa işlemi reddetti.");
        }
        
        return true; 
    } catch (e) {
        console.warn("Yazarkasa POS İletişim Hatası:", e);
        return await sdrConfirm("Ingenico cihazından onay alınamadı veya bağlantı koptu!\n\nHata: " + e.message + "\n\nBuna rağmen işlemi web sistemine kaydedip fişi yazdırmak istiyor musunuz?", "POS İletişim Hatası");
    }
}

// ==========================================
// --- ZOOM VE EKRAN ÖLÇEKLENDİRME MOTORU ---
// ==========================================
function ekranOlcekleriniUygula() {
    // Slider'lardan değerleri al (eğer yoksa %100 varsay)
    const anaZ = document.getElementById("zoomAna") ? document.getElementById("zoomAna").value : 100;
    const yaziZ = document.getElementById("zoomYazi") ? document.getElementById("zoomYazi").value : 100;
    const mustZ = document.getElementById("zoomMusteri") ? document.getElementById("zoomMusteri").value : 100;

    // 1. Ana Ekranın Tümünü Büyütme/Küçültme (POS Kararlılığı İçin Zoom)
    document.body.style.zoom = (anaZ / 100);

    // 2. Genel Yazı Boyutlarını Oransal Büyütme
    document.body.style.fontSize = (14 * (yaziZ / 100)) + "px";

    // 3. Müşteri Ekranı Açık İse Oraya da Anında Uygula
    if (typeof musterWindow !== 'undefined' && musterWindow && !musterWindow.closed) {
        musterWindow.document.body.style.zoom = (mustZ / 100);
    }
}

// ===============================================
// --- DİREKT (SESSİZ) YAZDIRMA VE YAZICI MOTORU ---
// ===============================================

// 1. Ayarları Yükle (Sayfa açıldığında çalışır)
function yaziciAyarlariniYukle() {
    if(!marketAyarlari.yazici) marketAyarlari.yazici = { fis: "", fatura: "", etiket: "", sessizAktif: false };
    
    document.getElementById("chkSessizYazdirma").checked = marketAyarlari.yazici.sessizAktif;
    
    // Geçici olarak seçenekleri oluştur (Sistemden çekilmezse önceki isimleri korumak için)
    if(marketAyarlari.yazici.fis) document.getElementById("selFisYazici").innerHTML += `<option value="${marketAyarlari.yazici.fis}" selected>${marketAyarlari.yazici.fis}</option>`;
    if(marketAyarlari.yazici.fatura) document.getElementById("selFaturaYazici").innerHTML += `<option value="${marketAyarlari.yazici.fatura}" selected>${marketAyarlari.yazici.fatura}</option>`;
    if(marketAyarlari.yazici.etiket) document.getElementById("selEtiketYazici").innerHTML += `<option value="${marketAyarlari.yazici.etiket}" selected>${marketAyarlari.yazici.etiket}</option>`;
}

// 2. Ayarları Kaydet
function yaziciAyarlariKaydet() {
    if(!marketAyarlari.yazici) marketAyarlari.yazici = {};
    
    marketAyarlari.yazici.fis = document.getElementById("selFisYazici").value;
    marketAyarlari.yazici.fatura = document.getElementById("selFaturaYazici").value;
    marketAyarlari.yazici.etiket = document.getElementById("selEtiketYazici").value;
    marketAyarlari.yazici.sessizAktif = document.getElementById("chkSessizYazdirma").checked;
    
    localStorage.setItem("sdr_market_ayarlari", JSON.stringify(marketAyarlari));
    alert("Yazıcı ayarları başarıyla kaydedildi!");
}

// 3. Bilgisayardaki Yazıcıları Bul (Node.js Sunucusu Üzerinden)
async function sistemYazicilariniGetir() {
    let btn = event.target;
    let oldText = btn.innerText;
    btn.innerText = "Aranıyor...";
    
    try {
        let sunucu = window.location.origin;
        if(sunucu.includes("file:")) sunucu = "http://localhost:8080";
        
        // Sunucudan yazıcıları iste
        let res = await fetch(sunucu + "/api/yazicilar");
        if(!res.ok) throw new Error("Sunucu yanıt vermedi");
        
        let yazicilar = await res.json(); // Beklenen format: ["ZJ-58", "HP LaserJet", "Xprinter"]
        
        let opsHTML = `<option value="">-- Varsayılan Sistem Yazıcısı --</option>`;
        yazicilar.forEach(y => { opsHTML += `<option value="${y}">${y}</option>`; });
        
        document.getElementById("selFisYazici").innerHTML = opsHTML;
        document.getElementById("selFaturaYazici").innerHTML = opsHTML;
        document.getElementById("selEtiketYazici").innerHTML = opsHTML;
        
        // Eskiden seçili olanı geri seç
        yaziciAyarlariniYukle();
        alert(yazicilar.length + " adet yazıcı bulundu!");
        
    } catch(err) {
        console.error(err);
        alert("Yazıcılar bulunamadı! Lütfen arkaplan sunucunuzda (baslat.bat) API ayarlarının aktif olduğundan veya QZ Tray'in kurulu olduğundan emin olun.");
    } finally {
        btn.innerText = oldText;
    }
}

// Sayfa yüklendiğinde ayarları bas
document.addEventListener("DOMContentLoaded", () => {
    if(typeof marketAyarlari !== 'undefined') yaziciAyarlariniYukle();
});

// ===============================================
// --- DİREKT (SESSİZ) YAZDIRMA VE YAZICI MOTORU ---
// ===============================================
async function sdrAkilliYazdir(htmlIcerik, belgeTuru) { 
    // Sessiz yazdırma aktif değilse standart tarayıcı yazdırmasına geç
    if (!marketAyarlari.yazici || !marketAyarlari.yazici.sessizAktif) {
        let printWin = window.open('', '', 'width=800,height=800');
        printWin.document.write(htmlIcerik);
        printWin.document.close();
        setTimeout(() => { printWin.focus(); printWin.print(); printWin.close(); }, 500);
        return;
    }

    // Sessiz Yazdırma Aktifse, İşi Yerel Sunucuya Gönder
    let hedefYazici = "";
    if (belgeTuru === "fis") hedefYazici = marketAyarlari.yazici.fis;
    if (belgeTuru === "fatura") hedefYazici = marketAyarlari.yazici.fatura;
    if (belgeTuru === "etiket") hedefYazici = marketAyarlari.yazici.etiket;

    let sunucu = window.location.origin.includes("file:") ? "http://localhost:8080" : window.location.origin;

    try {
        const res = await fetch(sunucu + "/api/sessiz-yazdir", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                html: htmlIcerik,
                yaziciAdi: hedefYazici,
                tur: belgeTuru
            })
        });

        if(!res.ok) throw new Error("Yazdırma sunucusu reddetti.");
        console.log(belgeTuru + " Direkt yazdırıldı!");
    } catch(err) {
        alert("Direkt yazdırma başarısız oldu. Lütfen 'baslat.bat' sunucusunun açık olduğundan emin olun.");
        // Hata olursa yedek olarak ekranda normal diyaloğu göster
        let printWin = window.open('', '', 'width=800,height=800');
        printWin.document.write(htmlIcerik);
        printWin.document.close();
        setTimeout(() => { printWin.focus(); printWin.print(); printWin.close(); }, 500);
    }
}

// Kategorisiz ürünleri ana ekranda göstermek için
function anaEkranUrunleriFiltrele(urunler, aktifKategori) {
    // Eğer kategori seçilmemişse tümünü göster, seçilmişse eşleşenleri VEYA kategorisi boş olanları "Kategorisiz" sekmesinde göster
    return urunler.filter(urun => {
        if (!aktifKategori || aktifKategori === 'Tümü') return true;
        if (aktifKategori === 'Kategorisiz' && (!urun.kategori || urun.kategori.trim() === '')) return true;
        return urun.kategori === aktifKategori;
    });
}

// Sayfa yüklendiğinde daha önce izin verilmiş terazi portuna otomatik bağlanır
async function teraziOtomatikBaglan() {
    try {
        if ("serial" in navigator) {
            // Daha önce erişim izni alınmış cihaz portlarını listele (örn: COM1)
            const ports = await navigator.serial.getPorts();
            if (ports.length > 0) {
                const teraziPort = ports[0];
                await teraziPort.open({ baudRate: 9600 }); // Terazinin varsayılan hız ayarı
                console.log("Teraziye otomatik bağlantı sağlandı.");
                
                // Terazi veri okuma döngünü (listenToPort vb.) burada çağır
                // teraziVeriOku(teraziPort); 
            } else {
                console.warn("Otomatik bağlanılacak kayıtlı cihaz bulunamadı. Lütfen bir kez manuel bağlanın.");
            }
        }
    } catch (err) {
        console.error("Terazi otomatik bağlantı hatası:", err);
    }
}

// Sistemi açtığında teraziyi otomatik bağlamayı tetikler
window.addEventListener('load', teraziOtomatikBaglan);

// Ekran ölçeklendirme ve çözünürlük ayarı (Hem Ana Ekran hem Müşteri ekranı için)
function ekranCozunurlukAyarla(zoomYuzdesi) {
    document.getElementById('zoomYuzdeGosterge').innerText = zoomYuzdesi + '%';
    const scaleValue = zoomYuzdesi / 100;
    
    // Ana konteyneri ölçeklendir
    const mainContainer = document.querySelector('.main-container');
    if(mainContainer) {
        mainContainer.style.transform = `scale(${scaleValue})`;
        mainContainer.style.transformOrigin = 'top left';
        mainContainer.style.width = `${100 / scaleValue}%`;
        mainContainer.style.height = `${100 / scaleValue}%`;
    }
    
    // Müşteri ekranı (eğer açık bir pencereyse) ayarlarına sinyal gönderilebilir veya aynı css uygulanabilir
    if(window.musteriPenceresi && !window.musteriPenceresi.closed) {
        window.musteriPenceresi.document.body.style.zoom = scaleValue;
    }
}
// Teraziye tıklandığında uyarı vermeden otomatik bağlanan fonksiyon
async function teraziTiklayarakBaglan() {
    try {
        // Eğer zaten açık bir port varsa kapatmaya çalış (hata vermemesi için)
        if (window.teraziPort) {
            try { await window.teraziPort.close(); } catch(e) {}
        }

        // Tarayıcının daha önce izin verilmiş portları hafızasından al
        const ports = await navigator.serial.getPorts();
        
        let seciliPort;

        if (ports.length > 0) {
            // Eğer daha önce ayarlardan port seçilmişse, hiiiç soru sormadan İLK portu al
            seciliPort = ports[0];
        } else {
            // Sadece sisteme ilk defa giriliyorsa ve hiç port seçilmemişse 1 kereye mahsus sorar
            seciliPort = await navigator.serial.requestPort();
        }

        // Portu aç (Standart bağlantı hızı 9600 olarak ayarlandı)
        await seciliPort.open({ baudRate: 9600 });
        
        // Global değişkene ata ki başka fonksiyonlar da erişebilsin
        window.teraziPort = seciliPort;

        // Bağlantı başarılı olduğunda çerçevenin rengini parlatarak tepki ver
        const teraziKutusu = document.getElementById('anaEkranTerazi');
        if(teraziKutusu) {
            teraziKutusu.style.borderColor = '#38ff00';
            teraziKutusu.style.boxShadow = 'inset 0 0 40px rgba(56,255,0,0.4), 0 4px 10px rgba(0,0,0,0.5)';
        }

        // Gelen veriyi okumaya başla
        teraziVeriOkumayaBasla(seciliPort);

    } catch (error) {
        console.error("Teraziye otomatik bağlanılamadı:", error);
        // Hata olursa çerçeveyi kırmızı yap
        const teraziKutusu = document.getElementById('anaEkranTerazi');
        if(teraziKutusu) {
            teraziKutusu.style.borderColor = 'red';
        }
    }
}


function teraziAkiskanFiltrele(gelenVeri) {
    let sayi = parseFloat(gelenVeri);
    if (isNaN(sayi)) return sonGecerliAgirlik.toFixed(3);

    // CAS Terazilerde RS232'den gelen virgül hatasını engelleme (4000 sıçraması)
    if (sayi >= 1000 && (sayi % 1000 === 0 || sayi % 100 === 0)) {
        // Eğer sayı bir anda 4000 geldiyse aslında o 4.000 veya 0.400'dür.
        // POS'ta 1000 KG üzeri tartım ihtimali zayıfsa bunu otomatik böleriz.
        sayi = sayi / 10000; 
    }

    // Değer anlık olarak %50'den fazla saçma bir sıçrama yaptıysa ve 1 KG'den büyükse yoksay (opsiyonel koruma)
    if (Math.abs(sayi - sonGecerliAgirlik) > 50) {
        return sonGecerliAgirlik.toFixed(3);
    }

    sonGecerliAgirlik = sayi;
    // CSS tarafındaki font-family: 'Courier Prime' daha akışkan geçiş sağlar
    return sayi.toFixed(3); 
}

// Canlı terazi div'ine yansıtan fonksiyonunuzun içindeki kullanımı:
// document.getElementById('liveTeraziKg').innerText = teraziAkiskanFiltrele(comPorttanGelenVeri);
// document.getElementById('hfCanliAgirlik').innerText = teraziAkiskanFiltrele(comPorttanGelenVeri);

// Grid öğeleri yüklendikten sonra çalıştırılması gereken sürükle-bırak aktifleştirme kodu
document.addEventListener('DOMContentLoaded', function() {
    var el = document.getElementById('gridAlan');
    if(el) {
        Sortable.create(el, {
            animation: 150, // Sürüklerken yumuşak geçiş animasyonu
            ghostClass: 'blue-background-class', // Sürüklenen öğenin arkasında kalan gölge
            onEnd: function (evt) {
                // Sürükleme bittiğinde sıralamayı kaydetmek isterseniz AJAX/API kodunuzu buraya yazabilirsiniz.
                console.log("Yeni sıralama indeksi: ", evt.newIndex);
            }
        });
    }
});

