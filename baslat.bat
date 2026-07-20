@echo off
:: Masaüstündeki SerdarPOS klasörüne git 
cd /d "%USERPROFILE%\Desktop\SerdarPOS_Server" 

:baslat
echo POS Sistemi Baslatiliyor... 
echo TUm Telif Haklari Serdar Demircioglu'na Aittir...
echo Sunucu aktif. Lutfen bu pencereyi KAPATMA....

:: Sunucuyu başlat 
node server.js 

:: Eğer kod buraya geldiyse server.js kapanmış demektir.
echo.
echo !!! UYARI: Sistem koptu veya kapandi. 5 saniye icinde yeniden baglaniliyor...
timeout /t 5 /nobreak

:: Başa dön ve tekrar çalıştır
goto baslat