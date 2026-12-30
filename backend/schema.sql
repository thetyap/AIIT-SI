-- ============================================================================
-- AİİT-Sİ (Akıllı İlaç Takip ve Sesli Hatırlatma İstasyonu)
-- Veritabanı Şeması ve Sentetik Test Verileri (SQLite)
-- T.C. Bartın Üniversitesi - Bartın MYO | Robotik ve Yapay Zeka Programı
-- ============================================================================
-- Notlar:
-- 1. Veri bütünlüğü için SQLite foreign key desteği her bağlantıda açılmalıdır.
-- 2. Tarih-saat alanları ISO 8601 formatında zaman dilimiyle (+03:00) tutulur.
-- 3. Parolalar açık metin olarak saklanmaz; sadece parola özeti (hash) tutulur.
-- 4. Sağlık verisi niteliği ve KVKK veri minimizasyonu gereği tüm örnek
--    kayıtlar sentetiktir.
-- 5. Rapordaki Tablo 10.4 ve ER diyagramında agirlik_degisim_g alanı INTEGER
--    olarak tanımlanmıştır. Arayüz mockup'ındaki (-1,7 g) ve akış
--    diyagramındaki (±1,5 g) ondalıklı ölçümler için FastAPI entegrasyonunda
--    REAL tipine (veya miligram cinsinden INTEGER'a) geçilmesi değerlendirilebilir.
-- ============================================================================

PRAGMA foreign_keys = ON;

-- ----------------------------------------------------------------------------
-- 1. KULLANICILAR Tablosu
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS KULLANICILAR (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    ad_soyad      TEXT    NOT NULL,
    eposta        TEXT    NOT NULL UNIQUE,
    parola_hash   TEXT    NOT NULL,
    rol           TEXT    NOT NULL CHECK (rol IN ('patient', 'caregiver', 'admin')),
    olusturma_ts  TEXT    NOT NULL
);

-- ----------------------------------------------------------------------------
-- 2. HASTALAR Tablosu
-- ----------------------------------------------------------------------------
-- Not: Hasta yakınının erişim onayı ayrıca kayıt altına alınmalıdır.
CREATE TABLE IF NOT EXISTS HASTALAR (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    kullanici_id  INTEGER NOT NULL,
    dogum_yili    INTEGER,
    aktif         INTEGER NOT NULL DEFAULT 1 CHECK (aktif IN (0, 1)),
    FOREIGN KEY (kullanici_id) REFERENCES KULLANICILAR(id) ON DELETE RESTRICT
);

-- ----------------------------------------------------------------------------
-- 3. ILACLAR Tablosu
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ILACLAR (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    hasta_id      INTEGER NOT NULL,
    ilac_adi      TEXT    NOT NULL,
    doz_aciklama  TEXT,
    saatler       TEXT, -- JSON metni biçiminde hatırlatma saatleri, ör: ["09:00"]
    aktif         INTEGER NOT NULL DEFAULT 1 CHECK (aktif IN (0, 1)),
    FOREIGN KEY (hasta_id) REFERENCES HASTALAR(id) ON DELETE RESTRICT
);

-- ----------------------------------------------------------------------------
-- 4. ALIM_KAYITLARI Tablosu
-- ----------------------------------------------------------------------------
-- Not: Kullanıcı beyanı (user) ve sensör ölçümü (sensor) birbirinden ayrı
-- olay satırları olarak tutulur; sensör verisi kesin alım kanıtı sayılmaz.
CREATE TABLE IF NOT EXISTS ALIM_KAYITLARI (
    id                 INTEGER PRIMARY KEY AUTOINCREMENT,
    ilac_id            INTEGER NOT NULL,
    olay_ts            TEXT    NOT NULL,
    kullanici_beyani   TEXT,
    agirlik_degisim_g  INTEGER,
    kaynak             TEXT    NOT NULL CHECK (kaynak IN ('user', 'sensor', 'system')),
    FOREIGN KEY (ilac_id) REFERENCES ILACLAR(id) ON DELETE RESTRICT
);

-- ----------------------------------------------------------------------------
-- Performans İndeksleri (Sorgu ve API Yanıt Süresi İçin)
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_hastalar_kullanici_id ON HASTALAR(kullanici_id);
CREATE INDEX IF NOT EXISTS idx_ilaclar_hasta_id ON ILACLAR(hasta_id);
CREATE INDEX IF NOT EXISTS idx_alim_kayitlari_ilac_id ON ALIM_KAYITLARI(ilac_id);
CREATE INDEX IF NOT EXISTS idx_alim_kayitlari_olay_ts ON ALIM_KAYITLARI(olay_ts);

-- ============================================================================
-- SENTETİK TEST VERİLERİ (İsteğe Bağlı / Tekrar Çalıştırılabilir)
-- ============================================================================
-- Gerçek kimlik veya parola içermez. INSERT OR IGNORE sayesinde betik birden
-- fazla kez çalıştırıldığında aynı kayıtlar tekrar eklenmez.

INSERT OR IGNORE INTO KULLANICILAR (id, ad_soyad, eposta, parola_hash, rol, olusturma_ts) VALUES
    (1, 'Ahmet Yılmaz (Demo)', 'hasta.demo@example.com', 'DEMO_HASH_HASTA_GERCEK_PAROLA_DEGIL', 'patient',   '2026-12-22T08:00:00+03:00'),
    (2, 'Demo Hasta Yakını',   'yakin.demo@example.com', 'DEMO_HASH_YAKIN_GERCEK_PAROLA_DEGIL', 'caregiver', '2026-12-22T08:05:00+03:00'),
    (3, 'Demo Yönetici',       'admin.demo@example.com', 'DEMO_HASH_ADMIN_GERCEK_PAROLA_DEGIL', 'admin',     '2026-12-22T08:10:00+03:00');

INSERT OR IGNORE INTO HASTALAR (id, kullanici_id, dogum_yili, aktif) VALUES
    (1, 1, 1952, 1);

INSERT OR IGNORE INTO ILACLAR (id, hasta_id, ilac_adi, doz_aciklama, saatler, aktif) VALUES
    (1, 1, 'Coraspin 100 mg',    'Bölme 1 (Tansiyon) - 1 adet, tok karnına',  '["09:00"]', 1),
    (2, 1, 'D-Vitamini 1000 IU', 'Bölme 2 (Vitamin D) - 1 adet, tok karnına', '["13:30"]', 1),
    (3, 1, 'Beloc Zok 50 mg',    'Bölme 3 (Kalp) - 1 adet, aç karnına',       '["21:00"]', 1);

-- Hatırlatma, kullanıcı beyanı ve sensör olayı ayrı satırlarda kaydedilir.
-- Örnekte Dün 21:05 kaydındaki -1,7 g değer, INTEGER sütun kısıtı nedeniyle -2 g olarak girilmiştir.
INSERT OR IGNORE INTO ALIM_KAYITLARI (id, ilac_id, olay_ts, kullanici_beyani, agirlik_degisim_g, kaynak) VALUES
    (1, 1, '2026-12-22T09:00:00+03:00', NULL,     0,    'system'),
    (2, 1, '2026-12-22T09:04:00+03:00', 'ALINDI', NULL, 'user'),
    (3, 1, '2026-12-22T09:04:00+03:00', NULL,     -2,   'sensor'),
    (4, 3, '2026-12-21T21:05:00+03:00', NULL,     -2,   'sensor');
