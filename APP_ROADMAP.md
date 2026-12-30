# AİİT-Sİ — Yazılım ve Uygulama Yol Haritası (App Roadmap)

**Uygulama:** AİİT-Sİ Web Paneli, REST API ve OCR Modülü  
**Teknoloji Yığını:** HTML5 / CSS3 / JavaScript (Frontend) • Python 3 / FastAPI / Pydantic (Backend) • SQLite (Veritabanı) • OpenCV + Tesseract (OCR)

> **Tasarım ve Etik İlke:** Uygulama; hatırlatma planlama ve kayıt takibi içindir. Doz önermez, reçete değiştirmez ve sensör ağırlık değişimini kesin tıbbi alım kanıtı olarak sunmaz. Kullanıcı beyanı (`user`) ile sensör ölçümü (`sensor`) veritabanında ve arayüzde ayrı tutulur.

---

## Faz 1 — Erişilebilir Arayüz (Frontend) ve Veri Modeli Temeli
**Odak:** WCAG 2.2 AA standartlarına uygun ekran iskeletleri ve ilişkisel SQLite şeması.

* **Web Arayüzü (HTML5, CSS3, JavaScript)**
  - [x] Erişilebilir renk paleti (`#003366`, `#00829B`, `#C59B27`), yüksek kontrast, büyük yazı boyutu ve görünür klavye odağı (`style.css` — *NFR-03*)
  - [x] Hasta Yakını Ana Kontrol Paneli (`index.html`): ESP32 bağlantı durumu, Sabah/Öğle/Akşam durum kartları (renk + ikon + metin) ve sensör ağırlık değişim tablosu
  - [x] Yeni İlaç ve Hatırlatma Tanımlama ekranı (`yeni-ilac.html`): İlaç adı, istasyon bölmesi, saat, aç/tok durumu, Türkçe sesli uyarı metni ve sensör dara sıfırlama butonu
  - [x] Backend öncesi etkileşimli demo için tarayıcı tabanlı (`localStorage`) kayıt akışı (`app.js`)
* **Veritabanı Tasarımı (SQLite)**
  - [x] `backend/schema.sql` ile 4 temel tablonun (`KULLANICILAR`, `HASTALAR`, `ILACLAR`, `ALIM_KAYITLARI`), `FOREIGN KEY` / `CHECK` kısıtlarının, ISO 8601 zaman damgası düzeninin ve sentetik test verilerinin hazırlanması

---

## Faz 2 — REST API (FastAPI) ve Arayüz Entegrasyonu
**Odak:** Tarayıcıdaki geçici `localStorage` yapısını gerçek FastAPI + SQLite sunucusuna bağlamak.

* **Backend Servisleri (Python 3 / FastAPI / Pydantic)**
  - [ ] FastAPI proje iskeleti (`main.py`), SQLite bağlantı katmanı ve `PRAGMA foreign_keys = ON` yapılandırması
  - [ ] İlaç planı oluşturma, güncelleme ve listeleme uçları (`POST/GET /medications` — *FR-01, FR-04*)
  - [ ] Sensör ve kullanıcı onay olaylarını ayrı kaynak (`user` / `sensor` / `system`) olarak kaydeden uç (`POST/GET /events` — *FR-03*)
  - [ ] Cihaz kimliği ve zaman damgası ile yinelenen kayıtları engelleyen senkronizasyon kontrolü
* **Frontend – API Bağlantısı**
  - [ ] `app.js` içindeki veri okuma/yazma işlemlerinin `fetch()` ile FastAPI uçlarına bağlanması
  - [ ] Sunucu erişim hatası, boş kayıt listesi ve form doğrulama mesajlarının alan yanında gösterilmesi

---

## Faz 3 — İnsan Onaylı OCR Modülü ve Çevrimdışı Senkronizasyon
**Odak:** İlaç ambalajından taslak metin okuma ve cihaz-sunucu kesinti dayanıklılığı.

* **OCR Prototipi (OpenCV + Tesseract)**
  - [ ] Ambalaj fotoğrafı yükleme ucu (`POST /ocr/parse`) ve görüntü ön işleme (OpenCV)
  - [ ] Çıkarılan ilaç adı/doz metnini yalnızca **taslak** olarak döndürme; düşük güven skorunda otomatik doldurmama (*FR-05*)
* **Arayüz ve Senkronizasyon İyileştirmeleri**
  - [ ] Yeni ilaç formuna fotoğraf yükleme, OCR taslak alanı ve zorunlu "İnsan Onayı" onay kutusunun eklenmesi (onaysız kayıt oluşmaz)
  - [ ] ESP32'nin Wi-Fi kesintisi sonrası yerel kuyruktan gönderdiği geçmiş olayların panelde zaman sırasına göre doğru listelenmesi (*NFR-05*)
  - [ ] 15. dakika tekrar uyarısı ve 30. dakika "KAÇIRILDI" kırmızı uyarı durumlarının panelde anlık gösterilmesi

---

## Faz 4 — Güvenlik, KVKK, Performans ve Kullanılabilirlik Doğrulaması
**Odak:** Rol tabanlı erişim güvenliği, hız hedefleri ve kullanıcı testi.

* **Güvenlik ve KVKK (NFR-01)**
  - [ ] Parolaların hashlenerek saklanması (açık metin parola yok) ve güvenli oturum açma
  - [ ] Sunucu tarafında rol tabanlı yetki matrisi doğrulaması (`patient`, `caregiver`, `admin`) — yalnızca arayüzde gizleme yapılmaz
  - [ ] Erişim olaylarının loglanması (hassas sağlık alanları loglara yazılmaz) ve HTTPS destekli dağıtım hazırlığı
  - [ ] Demo ortamında yalnızca sentetik/anonimleştirilmiş verilerin kullanılması
* **Kalite ve Kabul Kriterleri**
  - [ ] Performans testi: Yerel ağda API yanıtlarının %95'i < 1 sn, panel ilk görünümü < 3 sn, demo süresince API erişilebilirliği ≥ %99 (*NFR-02*)
  - [ ] Kullanılabilirlik testi: Temel panel görevlerini tamamlama oranı > %85; hasta hatırlatma/erteleme etkileşimi ≤ 3 adım (*NFR-04*)
  - [ ] Güvenlik testi: Rol denetimlerinde kritik yetkisiz erişim bulgusu 0

---

## Gelecek Sürümler (Prototip Sonrası Vizyon)

* **Kısa Vade (0–6 Ay):** Tek istasyon kararlılık iyileştirmeleri, genişletilmiş kullanıcı testleri ve erişilebilirlik düzenlemeleri.
* **Orta Vade (6–18 Ay):** Çoklu hasta/cihaz desteği, SQLite'tan MySQL/PostgreSQL'e geçiş, mobil uyumlu panel ve uzaktan güncelleme altyapısı.
* **Uzun Vade (18+ Ay):** Evde bakım kurumlarıyla izinli pilot uygulama, ölçeklenebilir sunucu ve mevzuata uygunluk fizibilitesi.