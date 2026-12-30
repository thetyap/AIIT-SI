# AİİT-Sİ — 4 Haftalık Detaylı Proje Yol Haritası (Roadmap)

**Proje Adı:** Akıllı İlaç Takip ve Sesli Hatırlatma İstasyonu (AİİT-Sİ)  
**Kurum:** T.C. Bartın Üniversitesi — Bartın MYO, Robotik ve Yapay Zeka Programı  
**Kapsam:** Yaşlı bireyler ve kronik hastalar için ESP32, ağırlık sensörü (Load Cell + HX711), DS3231 RTC, FastAPI, SQLite, insan onaylı OCR ve WCAG 2.2 AA uyumlu web arayüzü tabanlı tek istasyonlu eğitim prototipi.

> **Önemli Sınır Notu:** AİİT-Sİ bir hatırlatma ve kayıt destek prototipidir; tanı, tedavi, doz ayarlama veya klinik karar üretmez. Sensör ağırlık değişimi tek başına ilacın yutulduğunun kesin tıbbi kanıtı olarak sunulmaz.

---

## 1. Ekip Yapısı ve İş Paketi Sorumlulukları

| Ekip Üyesi | Okul No | Görev ve Sorumluluk Alanı |
| :--- | :--- | :--- |
| **Talha Yiğit Altıparmak** | 25019909003 | Proje Lideri; Gömülü Sistemler (ESP32, HX711, RTC), Backend (FastAPI, SQLite), AI/OCR |
| **Uygar Taylan Eraslan** | 25019909011 | Frontend Geliştirici; Erişilebilir UI/UX (HTML5, CSS3, JS, WCAG 2.2 AA) |
| **Bekir Berkay Uyar** | 25019909027 | Saha Analisti; Malzeme Tedariki, Kutu Montajı, Kablolama ve Kabul Testleri |

---

## 2. Haftalık Detaylı Sprint Planı

### 1. Hafta — Gereksinim Analizi, Mimari ve İlk Taslaklar
**Hedef Çıktı (Kilometre Taşı):** Ham veri okuyan sensör düzeneği, onaylı malzeme/kablolama planı ve erişilebilir arayüz iskeleti.

* **Talha (Mimari & Gömülü Sistem Kurulumu)**
  - [ ] İstasyon–API–Veritabanı–Web Paneli veri akış mimarisinin kesinleştirilmesi
  - [ ] ESP32 geliştirme ortamının (Arduino framework / C++) kurulması
  - [ ] HX711 + 5 kg Load Cell bağlantısı ile ilk ham ağırlık okuma denemesi
* **Uygar (Frontend & Erişilebilirlik Temeli)**
  - [x] Proje klasör yapısının (`frontend/`, `backend/`, `firmware/`, `docs/`) hazırlanması
  - [x] Renk ve erişilebilirlik sisteminin tanımlanması (`#003366` lacivert, `#00829B` turkuaz, `#C59B27` altın sarısı; yüksek kontrast, görünür klavye odağı, büyük yazı tipi — *NFR-03*)
  - [x] Hasta Yakını Ana Kontrol Paneli iskeletinin (`index.html`, `style.css`) kodlanması
* **Bekir (Saha & Donanım Hazırlığı)**
  - [ ] Laboratuvar envanterinin kontrol edilip mevcut parçaların ayrılması
  - [ ] Tahmini 2.400 TL'lik malzeme listesinin (BOM; %15 yedekle ~2.760 TL) güncellenmesi
  - [ ] Prototip kutusu / 3B baskı ölçülerinin ve kablolama şemasının çıkarılması

---

### 2. Hafta — Çekirdek Geliştirme (Veritabanı, API, Kalibrasyon ve Montaj)
**Hedef Çıktı (Kilometre Taşı):** Kalibre edilmiş istasyondan FastAPI sunucusuna ve SQLite veritabanına örnek veri aktarımı; çalışan web formları.

* **Talha (Backend, SQLite & Sensör Kalibrasyonu)**
  - [ ] HX711 sıfır ve tam yük kalibrasyonunun yapılması (±1,5 g ağırlık değişimi algılama eşiği — *FR-03*)
  - [ ] SQLite veritabanı şemasının (`KULLANICILAR`, `HASTALAR`, `ILACLAR`, `ALIM_KAYITLARI`) ayağa kaldırılması (`backend/schema.sql`)
  - [ ] FastAPI + Pydantic ile ilaç tanımlama ve kayıt listeleme REST API uçlarının yazılması (*FR-01, FR-04*)
* **Uygar (Dashboard, İlaç Formu & Etkileşim)**
  - [x] Sabah/Öğle/Akşam durum kartları ve sensör ağırlık değişim tablosunun eklenmesi (`index.html`)
  - [x] Yeni İlaç ve Hatırlatma Tanımlama ekranının (`yeni-ilac.html`: ilaç adı, bölme seçimi, saat, aç/tok, Türkçe sesli uyarı metni, dara sıfırlama) kodlanması
  - [x] Backend hazır olana kadar tarayıcı üzerinde çalışan demo veri akışının (`app.js` / `localStorage`) eklenmesi
  - [ ] FastAPI uçları hazır olduğunda `fetch()` tabanlı API bağlantı taslağının hazırlanması
* **Bekir (Fiziksel Montaj & Güvenlik)**
  - [ ] Prototip kutusunun mekanik montajının tamamlanması (sürtünmesiz Load Cell yerleşimi)
  - [ ] Buzzer, LED, fiziksel onay butonu, OLED/LCD ekran ve 5V güç adaptörü bağlantılarının yapılması
  - [ ] Güç ve kablo güvenliği kontrol listesinin doldurulması

---

### 3. Hafta — Çevrimdışı Dayanıklılık, OCR Prototipi ve Alfa Entegrasyon
**Hedef Çıktı (Kilometre Taşı):** Donanım, API, veritabanı ve web arayüzünün bir arada çalıştığı uçtan uca alfa prototip.

* **Talha (Yerel Zamanlayıcı, Kuyruk & OCR)**
  - [ ] DS3231 RTC ile yerel ilaç saati kontrolü: yeşil LED + Türkçe sesli uyarı, 15. dk tekrar uyarısı, 30. dk kırmızı acil uyarı ve "KAÇIRILDI" statüsü (*FR-02*)
  - [ ] Wi-Fi kesintisinde olayları yerel kuyrukta saklayıp bağlantı gelince senkronize eden mekanizmanın yazılması (*NFR-05*)
  - [ ] OpenCV + OCR (Tesseract vb.) ile ilaç ambalajı metin taslağı çıkaran prototipin yazılması (*FR-05 — insan onayı zorunlu*)
* **Uygar (Dinamik Panel, OCR Onayı & Hata Durumları)**
  - [ ] Gerçek API verilerinin Dashboard kartlarına ve sensör hareket tablosuna bağlanması (kullanıcı beyanı ile sensör verisinin ayrı gösterilmesi)
  - [ ] Yeni ilaç formuna OCR taslak alanı ve zorunlu kullanıcı onay kutusunun eklenmesi (*FR-05*)
  - [ ] Bağlantı kopması, boş kayıt listesi ve form doğrulama hata mesajlarının tasarlanması
* **Bekir (Saha & Dayanıklılık Testleri)**
  - [ ] Bilinen referans ağırlıklarla 10 tekrarlı sensör doğruluk/tekrarlanabilirlik testlerinin yapılması (hedef hata ≤ %2)
  - [ ] Wi-Fi kesintisi ve güç kesintisi senaryolarının test edilip kayıt altına alınması

---

### 4. Hafta — Güvenlik, KVKK/Kullanılabilirlik Doğrulaması, Kabul Testleri ve Demo
**Hedef Çıktı (Kilometre Taşı):** Kabul testlerinden geçmiş çalışan nihai prototip, test raporu ve canlı demo teslimi.

* **Talha (Güvenlik & Hata Giderme)**
  - [ ] Rol tabanlı yetki kontrolü (`patient`, `caregiver`, `admin`), parola hashleme ve erişim loglarının doğrulanması (*NFR-01*)
  - [ ] Uçtan uca entegrasyon hatalarının giderilmesi ve API sağlık/performans kontrolü (*NFR-02*)
* **Uygar (Kullanılabilirlik & Demo Akışı)**
  - [ ] Küçük örneklemle görev bazlı kullanılabilirlik gözlemi (hedef görev başarısı > %85, hasta etkileşimi ≤ 3 adım — *NFR-04*)
  - [ ] Geri bildirimlere göre yazı boyutu, kontrast ve gezinme iyileştirmeleri
  - [ ] Sunum sırasında izlenecek uçtan uca canlı demo senaryosunun hazırlanması
* **Bekir (Kabul Testleri & Nihai Rapor)**
  - [ ] 10 hatırlatmalık zamanlama testi (en az 9'unun ±30 sn içinde tetiklenmesi — *FR-02*)
  - [ ] Montaj son kontrolü ve tüm ölçümlerin tarih/ortam bilgisiyle test raporuna işlenmesi
* **Tüm Ekip (KVKK, Etik Kontrol & Teslim)**
  - [ ] KVKK veri minimizasyonu, sentetik test verisi kullanımı ve aydınlatma/etik bilgilendirme kontrolü
  - [ ] Nihai dönem sunumu ve canlı prototip demosu

---

## 3. İş Paketleri Zaman Çizelgesi (Gantt Özeti)

| No | İş Paketi | Sorumlu | 1. Hf | 2. Hf | 3. Hf | 4. Hf |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | Gereksinim ve sistem mimarisi | Talha | ■ | | | |
| 2 | Donanım, sensör ve saha montajı | Bekir | ■ | ■ | ■ | ■ |
| 3 | Backend (FastAPI) ve veritabanı (SQLite) | Talha | | ■ | ■ | ■ |
| 4 | Frontend ve erişilebilir UI/UX | Uygar | ■ | ■ | ■ | ■ |
| 5 | Etiket okuma (OCR) prototipi | Talha | | | ■ | ■ |
| 6 | Uçtan uca entegrasyon ve test | Tüm Ekip | | | ■ | ■ |
| 7 | Final raporu ve canlı demo | Tüm Ekip | | | | ■ |

---

## 4. Başarı Ölçütleri (KPI) ve Risk Önlemleri

| Alan | Hedef Ölçüt (KPI) | İlgili Risk ve Önleyici Tedbir |
| :--- | :--- | :--- |
| **Sensör Doğruluğu** | Kalibrasyon aralığında mutlak bağıl hata ≤ %2 (10 tekrar) | Load Cell kayması/sürtünme → Sabit montaj, sıfır/tam yük kalibrasyonu ve eşik filtresi |
| **Hatırlatma Zamanlaması** | Testlerin > %90'ı planlanan saatten ±30 sn içinde | Wi-Fi/güç kesintisi → DS3231 RTC yerel zamanlayıcı ve yerel olay kuyruğu |
| **API ve Panel Hızı** | API yanıtı < 1 sn, panel açılışı < 3 sn, erişilebilirlik ≥ %99 | Sunucu erişim sorunu → Yerel ağda hafif SQLite + FastAPI kurulumu ve sağlık kontrolü |
| **Kullanılabilirlik** | Temel panel görevi başarısı > %85; hasta etkileşimi ≤ 3 adım | Yaşlı kullanıcının zorlanması → Büyük yazı, yüksek kontrast, ikon+metin, fiziksel buton |
| **Güvenlik ve Etik** | Kritik yetkisiz erişim bulgusu: 0 | Yetkisiz erişim / yanlış yorum → Rol kontrolü, parola hash, sensör ve beyan ayrımı, insan onaylı OCR |