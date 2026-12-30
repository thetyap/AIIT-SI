# AİİT-Sİ — Akıllı İlaç Takip ve Sesli Hatırlatma İstasyonu

**Kurum:** T.C. Bartın Üniversitesi — Bartın MYO, Robotik ve Yapay Zeka Programı  
**Kapsam:** Yaşlı bireyler ve kronik hastalar için ESP32, ağırlık sensörü (Load Cell + HX711), DS3231 RTC, FastAPI, SQLite, insan onaylı OCR ve WCAG 2.2 AA uyumlu erişilebilir web arayüzü tabanlı tek istasyonlu ilaç takip prototipi.

> **Önemli Bilgilendirme:** AİİT-Sİ bir eğitim, hatırlatma ve kayıt destek prototipidir. Tıbbi tanı, tedavi veya doz ayarlama amacıyla kullanılmaz. Sensör ağırlık değişimi dolaylı bir göstergedir; hasta beyanı ile birlikte değerlendirilir ve ilacın yutulduğuna dair kesin tıbbi kanıt yerine geçmez.

---

## Özellikler

- **Hasta Yakını Kontrol Paneli (`frontend/index.html`):** ESP32 bağlantı durumu, Sabah/Öğle/Akşam ilaç uyum kartları (renk + ikon + metin) ve sensör ağırlık değişim tablosu.
- **Hasta İstasyonu Ekranı (`frontend/hasta.html`):** Büyük puntolu canlı saat, yüksek kontrastlı arayüz, tarayıcı tabanlı Türkçe sesli hatırlatma (`speechSynthesis`) ve en fazla 3 etkileşimle **"İlacı Aldım / 15 Dk Ertele"** onay akışı.
- **Yeni İlaç ve Hatırlatma Formu (`frontend/yeni-ilac.html`):** Bölme, saat, aç/tok seçimi, Türkçe sesli uyarı metni, sensör dara sıfırlama, **OCR ambalaj taslak tarama demosu** ve **zorunlu insan onayı** doğrulaması.
- **İlişkisel Veritabanı Şeması (`backend/schema.sql`):** `KULLANICILAR`, `HASTALAR`, `ILACLAR` ve `ALIM_KAYITLARI` tabloları, `FOREIGN KEY`/`CHECK` kısıtları ve sentetik test verileri.
- **Erişilebilirlik (WCAG 2.2 AA):** Yüksek kontrastlı renk paleti (`#003366`, `#00829B`, `#C59B27`), büyük yazı boyutu ve görünür klavye odağı.

---

## Proje Klasör Yapısı

```text
AIIT-SI/
├── frontend/
│   ├── index.html       # Hasta Yakını Ana Kontrol Paneli
│   ├── hasta.html       # Hasta İstasyonu (Sesli Uyarı & Onay Ekranı)
│   ├── yeni-ilac.html   # Yeni İlaç Tanımlama, OCR Taslak ve İnsan Onayı Formu
│   ├── style.css        # WCAG 2.2 AA uyumlu ortak stil dosyası
│   └── app.js           # Etkileşim, sesli okuma ve localStorage demo akışı
├── backend/
│   └── schema.sql       # SQLite veritabanı şeması ve sentetik test verileri
├── ROADMAP.md           # 4 haftalık genel proje yol haritası (donanım + yazılım)
├── APP_ROADMAP.md       # Yazılım ve uygulama geliştirme yol haritası
└── README.md            # Proje tanıtımı ve kullanım rehberi
