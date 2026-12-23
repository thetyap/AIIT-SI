# AİİT-Sİ — 4 Haftalık Proje Yol Haritası (Roadmap)

**Proje Adı:** Akıllı İlaç Takip ve Sesli Hatırlatma İstasyonu (AİİT-Sİ)  
**Kurum:** T.C. Bartın Üniversitesi — Bartın MYO, Robotik ve Yapay Zeka Programı  
**Amaç:** Yaşlı bireyler ve kronik hastalar için ESP32, ağırlık sensörü (Load Cell + HX711), FastAPI, OCR ve erişilebilir web arayüzü tabanlı ilaç takip prototipi geliştirmek.

---

## Ekip ve Görev Dağılımı

| Ekip Üyesi | Okul No | Sorumluluk Alanı |
| :--- | :--- | :--- |
| **Talha Yiğit Altıparmak** | 25019909003 | Proje Lideri, Gömülü Sistemler (ESP32), Backend (FastAPI/SQLite), AI/OCR |
| **Uygar Taylan Eraslan** | 25019909011 | Frontend Geliştirici, Erişilebilir UI/UX (WCAG 2.2 AA) |
| **Bekir Berkay Uyar** | 25019909027 | Saha Analisti, Donanım Montajı, Kablolama ve Test |

---

## 1. Hafta — Gereksinim, Mimari ve İlk Taslaklar
**Hafta Sonu Hedef Çıktısı:** İşleyen sensör denemesi ve ekran taslağı

- [ ] **Talha:** Sistem veri akış mimarisinin netleştirilmesi, ESP32 kurulumu, HX711 + Load Cell ilk ham veri okuma denemesi
- [ ] **Uygar:** Kullanıcı akışlarının çıkarılması, panel iskeleti ve renk/erişilebilirlik sisteminin (`#003366`, `#00829B`, `#C59B27`) kurulması
- [ ] **Bekir:** Laboratuvar envanter kontrolü, malzeme listesi (BOM), kutu ölçüsü ve kablolama planının hazırlanması

---

## 2. Hafta — Çekirdek Geliştirme (API, Veritabanı, Kalibrasyon ve Montaj)
**Hafta Sonu Hedef Çıktısı:** Cihazdan API'ye örnek veri aktarımı

- [ ] **Talha:** HX711 sıfır/tam yük kalibrasyonu (±1,5 g algılama eşiği), SQLite tabloları (`KULLANICILAR`, `HASTALAR`, `ILACLAR`, `ALIM_KAYITLARI`) ve FastAPI uçları
- [ ] **Uygar:** Hasta yakını ana kontrol paneli (Dashboard), yeni ilaç tanımlama formu ve API bağlantı taslağı
- [ ] **Bekir:** Fiziksel kutu montajı, LED/buzzer/buton bağlantıları, güç ve kablo güvenliği kontrolleri

---

## 3. Hafta — Dayanıklılık, OCR Prototipi ve Alfa Entegrasyon
**Hafta Sonu Hedef Çıktısı:** Uçtan uca çalışan alfa prototip

- [ ] **Talha:** DS3231 RTC yerel zamanlayıcı (15. dk tekrar, 30. dk kırmızı uyarı), Wi-Fi kesintisi için yerel kuyruk ve insan onaylı OpenCV/Tesseract OCR prototipi
- [ ] **Uygar:** Dinamik hatırlatma durumları, sensör hareket kayıt listesi, OCR onay alanı ve hata/boş ekran durumları
- [ ] **Bekir:** Referans ağırlıklarla 10 tekrarlı sensör tekrarlanabilirlik testleri ve Wi-Fi kesinti senaryosu denemesi

---

## 4. Hafta — Güvenlik, Kullanılabilirlik, Kabul Testleri ve Demo
**Hafta Sonu Hedef Çıktısı:** Canlı demo, dokümantasyon ve teslim

- [ ] **Talha:** Uçtan uca entegrasyon, rol tabanlı erişim/parola hash güvenliği kontrolleri ve hata düzeltmeleri
- [ ] **Uygar:** Görev bazlı kullanılabilirlik düzeltmeleri ve canlı demo sunum akışının hazırlanması
- [ ] **Bekir:** Kabul testlerinin tamamlanması, montaj son kontrolü ve test raporunun yazılması
- [ ] **Tüm Ekip:** KVKK veri minimizasyonu/etik bilgilendirme kontrolü ve final demosu

---

## İş Paketleri Zaman Çizelgesi (Gantt Özeti)

| No | İş Paketi | Sorumlu | 1. Hf | 2. Hf | 3. Hf | 4. Hf |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | Gereksinim ve mimari | Talha | ■ | | | |
| 2 | Donanım / sensör | Bekir | ■ | ■ | ■ | ■ |
| 3 | Backend / veritabanı | Talha | | ■ | ■ | ■ |
| 4 | Frontend / UI | Uygar | ■ | ■ | ■ | ■ |
| 5 | OCR prototipi | Talha | | | ■ | ■ |
| 6 | Entegrasyon ve test | Tüm Ekip | | | ■ | ■ |
| 7 | Rapor ve demo | Tüm Ekip | | | | ■ |

---

## Başarı Ölçütleri (KPI)

- **Sensör Doğruluğu:** Kalibrasyon aralığında mutlak bağıl hata ≤ %2 (10 tekrarlı ölçüm)
- **Hatırlatma Zamanlaması:** Testlerin > %90'ı planlanan saatten ±30 sn içinde
- **Performans ve API:** API yanıtı < 1 sn, panel açılışı < 3 sn, demo süresince erişilebilirlik ≥ %99
- **Kullanılabilirlik:** Temel panel görevlerini tamamlama oranı > %85; hasta etkileşimi ≤ 3 adım
- **Güvenlik:** Kritik yetkisiz erişim bulgusu 0