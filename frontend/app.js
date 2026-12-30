document.addEventListener("DOMContentLoaded", function () {
  const DEPO_ANAHTARI = "aiit_si_ilaclar";
  const OLAY_ANAHTARI = "aiit_si_hasta_olaylari";

  // =========================================================================
  // 1. YENİ İLAÇ EKLEME SAYFASI (yeni-ilac.html) — OCR TASLAK & İNSAN ONAYI
  // =========================================================================
  const ilacFormu = document.querySelector(".form-karti");
  const daraButonu = document.querySelector(".btn-dara");

  if (ilacFormu) {
    const mesajKutusu = document.createElement("div");
    mesajKutusu.setAttribute("role", "status");
    mesajKutusu.setAttribute("aria-live", "polite");
    mesajKutusu.style.marginTop = "1rem";
    mesajKutusu.style.fontWeight = "700";
    ilacFormu.appendChild(mesajKutusu);

    // OCR Demo Elemanları
    const ocrDosyaGirdi = document.getElementById("ocr-dosya");
    const btnOcrTara = document.getElementById("btn-ocr-tara");
    const ocrSonucKutusu = document.getElementById("ocr-sonuc-kutusu");
    const ocrGuvenRozet = document.getElementById("ocr-guven-rozet");
    const ocrTaslakMetin = document.getElementById("ocr-taslak-metin");
    const btnTaslakAktar = document.getElementById("btn-taslak-aktar");

    const ilacAdiGirdi = document.getElementById("ilac-adi");
    const saatGirdi = document.getElementById("hatirlatma-saati");
    const sesliMetinGirdi = document.getElementById("sesli-metin");
    const insanOnayiKutusu = document.getElementById("insan-onayi");

    let sonOcrTaslak = "";

    // OCR Demo Taraması (Otomatik kaydetmez, yalnızca taslak üretir — FR-05)
    if (btnOcrTara && ocrSonucKutusu) {
      const ornekTaslaklar = [
        { ad: "Beloc Zok 50 mg", guven: "%94" },
        { ad: "Glifor 1000 mg", guven: "%91" },
        { ad: "Ecopirin 100 mg", guven: "%96" }
      ];
      let demoIndeks = 0;

      btnOcrTara.addEventListener("click", function () {
        const seciliDosya = ocrDosyaGirdi && ocrDosyaGirdi.files && ocrDosyaGirdi.files[0];
        const secilen = ornekTaslaklar[demoIndeks % ornekTaslaklar.length];
        demoIndeks += 1;

        sonOcrTaslak = secilen.ad;
        ocrGuvenRozet.textContent = "Güven: " + secilen.guven;
        ocrTaslakMetin.textContent = seciliDosya
          ? 'Seçilen görsel ("' + seciliDosya.name + '") → Okunan Taslak: ' + sonOcrTaslak
          : "Demo Ambalaj Taraması → Okunan Taslak: " + sonOcrTaslak;

        ocrSonucKutusu.hidden = false;
      });
    }

    // Taslağı İlaç Adı Alanına Aktar (İnsan onayını sıfırlar ki kullanıcı tekrar kontrol etsin)
    if (btnTaslakAktar && ilacAdiGirdi) {
      btnTaslakAktar.addEventListener("click", function () {
        if (!sonOcrTaslak) return;
        ilacAdiGirdi.value = sonOcrTaslak;
        ilacAdiGirdi.classList.remove("girdi-hatali");
        const hataIlac = document.getElementById("hata-ilac-adi");
        if (hataIlac) hataIlac.textContent = "";

        if (insanOnayiKutusu) {
          insanOnayiKutusu.checked = false;
        }

        mesajKutusu.style.padding = "0.85rem 1rem";
        mesajKutusu.style.borderRadius = "8px";
        mesajKutusu.style.backgroundColor = "#F0F9FF";
        mesajKutusu.style.border = "2px solid #00829B";
        mesajKutusu.style.color = "#003366";
        mesajKutusu.textContent =
          "ℹ OCR taslağı forma aktarıldı. Kaydetmeden önce bilgileri kontrol edip İnsan Onayı kutusunu işaretleyin.";
      });
    }

    // Sensör Darasını Sıfırla butonu
    if (daraButonu) {
      daraButonu.addEventListener("click", function () {
        mesajKutusu.style.padding = "0.85rem 1rem";
        mesajKutusu.style.borderRadius = "8px";
        mesajKutusu.style.backgroundColor = "#FFFBEB";
        mesajKutusu.style.border = "2px solid #C59B27";
        mesajKutusu.style.color = "#78350F";
        mesajKutusu.textContent = "⚖️ Seçili bölme için sensör darası 0,0 g olarak sıfırlandı.";
      });
    }

    // Alan bazlı hata temizleme yardımcı fonksiyonu
    function hatalariTemizle() {
      const hataAlanlari = [
        "hata-ilac-adi",
        "hata-saat",
        "hata-sesli-metin",
        "hata-insan-onayi"
      ];
      hataAlanlari.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
      });
      [ilacAdiGirdi, saatGirdi, sesliMetinGirdi].forEach(function (girdi) {
        if (girdi) girdi.classList.remove("girdi-hatali");
      });
    }

    // Form gönderme ve doğrulama
    ilacFormu.addEventListener("submit", function (olay) {
      olay.preventDefault();
      hatalariTemizle();

      const ilacAdi = ilacAdiGirdi ? ilacAdiGirdi.value.trim() : "";
      const bolmeNo = document.getElementById("bolme-secim").value;
      const saat = saatGirdi ? saatGirdi.value.trim() : "";
      const sesliMetin = sesliMetinGirdi ? sesliMetinGirdi.value.trim() : "";
      const onaylandiMi = insanOnayiKutusu ? insanOnayiKutusu.checked : true;

      let ilkHataliEleman = null;

      if (ilacAdi.length < 2) {
        const hataEl = document.getElementById("hata-ilac-adi");
        if (hataEl) hataEl.textContent = "⚠ Lütfen geçerli bir ilaç adı ve dozu girin.";
        if (ilacAdiGirdi) {
          ilacAdiGirdi.classList.add("girdi-hatali");
          ilkHataliEleman = ilkHataliEleman || ilacAdiGirdi;
        }
      }

      if (!saat) {
        const hataEl = document.getElementById("hata-saat");
        if (hataEl) hataEl.textContent = "⚠ Lütfen hatırlatma saatini seçin.";
        if (saatGirdi) {
          saatGirdi.classList.add("girdi-hatali");
          ilkHataliEleman = ilkHataliEleman || saatGirdi;
        }
      }

      if (sesliMetin.length < 5) {
        const hataEl = document.getElementById("hata-sesli-metin");
        if (hataEl) hataEl.textContent = "⚠ Lütfen hastaya okunacak Türkçe uyarı metnini yazın.";
        if (sesliMetinGirdi) {
          sesliMetinGirdi.classList.add("girdi-hatali");
          ilkHataliEleman = ilkHataliEleman || sesliMetinGirdi;
        }
      }

      if (!onaylandiMi) {
        const hataEl = document.getElementById("hata-insan-onayi");
        if (hataEl) {
          hataEl.textContent =
            "⚠ Kayıt oluşturmak için bilgileri kontrol ettiğinizi belirten İnsan Onayı kutusunu işaretlemelisiniz.";
        }
        ilkHataliEleman = ilkHataliEleman || insanOnayiKutusu;
      }

      if (ilkHataliEleman) {
        mesajKutusu.style.padding = "0.85rem 1rem";
        mesajKutusu.style.borderRadius = "8px";
        mesajKutusu.style.backgroundColor = "#FEF2F2";
        mesajKutusu.style.border = "2px solid #B91C1C";
        mesajKutusu.style.color = "#991B1B";
        mesajKutusu.textContent = "✖ Lütfen kırmızı ile işaretlenen eksik alanları tamamlayın.";
        ilkHataliEleman.focus();
        return;
      }

      const durumSecili = document.querySelector('input[name="kullanim_durumu"]:checked');
      const durumMetni = durumSecili && durumSecili.value === "ac" ? "Aç" : "Tok";

      const saatSayi = parseInt(saat.split(":")[0], 10);
      let vakit = "GÜNDÜZ";
      if (saatSayi < 12) vakit = "SABAH";
      else if (saatSayi < 18) vakit = "ÖĞLE";
      else vakit = "AKŞAM";

      const yeniKayit = {
        ilacAdi: ilacAdi,
        bolmeNo: bolmeNo,
        saat: saat,
        vakit: vakit,
        durum: durumMetni,
        insanOnayi: true
      };

      const mevcutListe = JSON.parse(localStorage.getItem(DEPO_ANAHTARI) || "[]");
      mevcutListe.push(yeniKayit);
      localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(mevcutListe));

      mesajKutusu.style.padding = "0.85rem 1rem";
      mesajKutusu.style.borderRadius = "8px";
      mesajKutusu.style.backgroundColor = "#ECFDF5";
      mesajKutusu.style.border = "2px solid #15803D";
      mesajKutusu.style.color = "#14532D";
      mesajKutusu.textContent = "✔ İnsan onaylı ilaç planı kaydedildi ve istasyona gönderildi! Panele dönülüyor...";

      setTimeout(function () {
        window.location.href = "index.html";
      }, 900);
    });
  }

  // =========================================================================
  // 2. HASTA İSTASYONU EKRANI (hasta.html)
  // =========================================================================
  const canliSaat = document.getElementById("canli-saat");
  const canliTarih = document.getElementById("canli-tarih");
  const sesButonu = document.getElementById("btn-sesli-oku");
  const aldimButonu = document.getElementById("btn-ilaci-aldim");
  const erteleButonu = document.getElementById("btn-ertele");

  if (canliSaat && canliTarih) {
    function saatiGuncelle() {
      const simdi = new Date();
      canliSaat.textContent = simdi.toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      canliTarih.textContent = simdi.toLocaleDateString("tr-TR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }
    saatiGuncelle();
    setInterval(saatiGuncelle, 1000);

    function sesliOku(metin) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const anons = new SpeechSynthesisUtterance(metin);
        anons.lang = "tr-TR";
        anons.rate = 0.92;
        window.speechSynthesis.speak(anons);
      }
    }

    const aktifKart = document.getElementById("aktif-hatirlatma");
    const ledIsik = document.getElementById("led-isik");
    const ledMetin = document.getElementById("led-metin");
    const baslik = document.getElementById("hatirlatma-baslik");
    const durumMesaj = document.getElementById("hasta-durum-mesaj");

    if (sesButonu) {
      sesButonu.addEventListener("click", function () {
        const anonsMetni =
          "İlaç saatiniz geldi. Yeşil ışıklı ikinci bölmedeki D Vitamini ilacınızdan bir adet, tok karnına alınız.";
        sesliOku(anonsMetni);
        durumMesaj.style.color = "#003366";
        durumMesaj.textContent = "🔊 Türkçe sesli hatırlatma çalınıyor...";
      });
    }

    function hastaOlayiKaydet(beyan) {
      const simdi = new Date();
      const saatStr = simdi.toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit"
      });

      const olaylar = JSON.parse(localStorage.getItem(OLAY_ANAHTARI) || "[]");
      olaylar.push({
        zaman: "Bugün " + saatStr,
        bolme: "Bölme 2 (Vitamin D)",
        beyan: beyan,
        kaynak: "user"
      });
      localStorage.setItem(OLAY_ANAHTARI, JSON.stringify(olaylar));
    }

    if (aldimButonu) {
      aldimButonu.addEventListener("click", function () {
        hastaOlayiKaydet("ALINDI");

        aktifKart.classList.remove("kart-durum-ertelendi");
        aktifKart.classList.add("kart-durum-tamam");
        ledIsik.className = "led-nokta led-kapali";
        ledMetin.textContent = "LED SÖNDÜRÜLDÜ • ONAY KAYDEDİLDİ";
        baslik.textContent = "Teşekkürler, İlaç Onayınız Alındı";
        durumMesaj.style.color = "#14532D";
        durumMesaj.textContent = "✔ Onay beyanınız hasta yakını paneline iletildi.";

        aldimButonu.disabled = true;
        erteleButonu.disabled = true;

        sesliOku("Teşekkür ederiz. İlaç alım onayınız kaydedildi ve hasta yakını paneline iletildi.");
      });
    }

    if (erteleButonu) {
      erteleButonu.addEventListener("click", function () {
        hastaOlayiKaydet("15_DK_ERTELENDI");

        aktifKart.classList.remove("kart-durum-tamam");
        aktifKart.classList.add("kart-durum-ertelendi");
        ledIsik.className = "led-nokta led-sari";
        ledMetin.textContent = "SARI UYARI • 15 DAKİKA ERTELENDİ";
        baslik.textContent = "Hatırlatma 15 Dakika Ertelendi";
        durumMesaj.style.color = "#78350F";
        durumMesaj.textContent = "⏰ 15 dakika sonra sesli hatırlatma yeniden çalacaktır.";

        sesliOku("Hatırlatma on beş dakika ertelendi. On beş dakika sonra tekrar hatırlatılacaktır.");
      });
    }
  }

  // =========================================================================
  // 3. ANA KONTROL PANELİ (index.html)
  // =========================================================================
  const kartIzgara = document.querySelector(".kart-izgara");
  const tabloGovde = document.querySelector(".kayit-tablosu tbody");

  if (kartIzgara && tabloGovde) {
    const kayitliIlaclar = JSON.parse(localStorage.getItem(DEPO_ANAHTARI) || "[]");

    kayitliIlaclar.forEach(function (item) {
      const kart = document.createElement("article");
      kart.className = "ilac-kart kart-planli";

      const kartUst = document.createElement("div");
      kartUst.className = "kart-ust";

      const vakitSpan = document.createElement("span");
      vakitSpan.className = "vakit";
      vakitSpan.textContent = item.vakit + " (" + item.saat + ")";

      const rozetSpan = document.createElement("span");
      rozetSpan.className = "rozet rozet-planli";
      rozetSpan.textContent = "📅 YENİ PLAN";

      kartUst.appendChild(vakitSpan);
      kartUst.appendChild(rozetSpan);

      const baslik = document.createElement("h3");
      baslik.className = "bolme-baslik";
      baslik.textContent = "Bölme " + item.bolmeNo + ": Yeni İlaç";

      const detay = document.createElement("p");
      detay.className = "ilac-detay";
      detay.textContent = item.ilacAdi + " (" + item.durum + ")";

      const altBilgi = document.createElement("p");
      altBilgi.className = "kart-alt-bilgi";
      altBilgi.innerHTML = "<strong>Planlı Saat:</strong> ";
      altBilgi.appendChild(document.createTextNode(item.saat));

      kart.appendChild(kartUst);
      kart.appendChild(baslik);
      kart.appendChild(detay);
      kart.appendChild(altBilgi);
      kartIzgara.appendChild(kart);

      const satir = document.createElement("tr");
      const hucreler = [
        "Az önce",
        "Bölme " + item.bolmeNo + " (" + item.ilacAdi + ")",
        "Dara bekleniyor",
        "0,0 g",
        "📅 YENİ HATIRLATMA TANIMLANDI"
      ];

      hucreler.forEach(function (metin, indeks) {
        const td = document.createElement("td");
        if (indeks === 4) {
          const span = document.createElement("span");
          span.className = "durum-metin durum-basarili";
          span.textContent = metin;
          td.appendChild(span);
        } else {
          td.textContent = metin;
        }
        satir.appendChild(td);
      });

      tabloGovde.insertBefore(satir, tabloGovde.firstChild);
    });

    const hastaOlaylari = JSON.parse(localStorage.getItem(OLAY_ANAHTARI) || "[]");
    const ogleKart = document.querySelector(".kart-bekleniyor");

    hastaOlaylari.forEach(function (olay) {
      const satir = document.createElement("tr");
      const alindiMi = olay.beyan === "ALINDI";

      const hucreler = [
        olay.zaman,
        olay.bolme,
        "Sensör ölçümü bekleniyor",
        "—",
        alindiMi ? "✔ ALINDI (Hasta Beyanı)" : "⏰ 15 DK ERTELENDİ (Hasta Beyanı)"
      ];

      hucreler.forEach(function (metin, indeks) {
        const td = document.createElement("td");
        if (indeks === 4) {
          const span = document.createElement("span");
          span.className = alindiMi ? "durum-metin durum-basarili" : "durum-metin durum-uyari";
          span.textContent = metin;
          td.appendChild(span);
        } else {
          td.textContent = metin;
        }
        satir.appendChild(td);
      });

      tabloGovde.insertBefore(satir, tabloGovde.firstChild);

      if (alindiMi && ogleKart) {
        ogleKart.classList.remove("kart-bekleniyor");
        ogleKart.classList.add("kart-alindi");
        const rozet = ogleKart.querySelector(".rozet");
        if (rozet) {
          rozet.className = "rozet rozet-alindi";
          rozet.textContent = "✔ ALINDI (Hasta Beyanı)";
        }
        const alt = ogleKart.querySelector(".kart-alt-bilgi");
        if (alt) {
          alt.textContent = "Hasta istasyondan onay verdi (" + olay.zaman + ")";
        }
      }
    });
  }
});