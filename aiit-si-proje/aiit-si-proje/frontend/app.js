document.addEventListener("DOMContentLoaded", function () {
  const DEPO_ANAHTARI = "aiit_si_ilaclar";

  // 1. YENİ İLAÇ EKLEME SAYFASI (yeni-ilac.html)
  const ilacFormu = document.querySelector(".form-karti");
  const daraButonu = document.querySelector(".btn-dara");

  if (ilacFormu) {
    const mesajKutusu = document.createElement("div");
    mesajKutusu.setAttribute("role", "status");
    mesajKutusu.setAttribute("aria-live", "polite");
    mesajKutusu.style.marginTop = "1rem";
    mesajKutusu.style.fontWeight = "700";
    ilacFormu.appendChild(mesajKutusu);

    // Sensör Darasını Sıfırla butonu tıklanınca uyarı göster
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

    // Form gönderildiğinde ilacı kaydet ve ana panele dön
    ilacFormu.addEventListener("submit", function (olay) {
      olay.preventDefault();

      const ilacAdi = document.getElementById("ilac-adi").value.trim();
      const bolmeNo = document.getElementById("bolme-secim").value;
      const saat = document.getElementById("hatirlatma-saati").value;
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
        durum: durumMetni
      };

      const mevcutListe = JSON.parse(localStorage.getItem(DEPO_ANAHTARI) || "[]");
      mevcutListe.push(yeniKayit);
      localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(mevcutListe));

      mesajKutusu.style.padding = "0.85rem 1rem";
      mesajKutusu.style.borderRadius = "8px";
      mesajKutusu.style.backgroundColor = "#ECFDF5";
      mesajKutusu.style.border = "2px solid #15803D";
      mesajKutusu.style.color = "#14532D";
      mesajKutusu.textContent = "✔ İlaç planı kaydedildi ve istasyona gönderildi! Panele dönülüyor...";

      setTimeout(function () {
        window.location.href = "index.html";
      }, 900);
    });
  }

  // 2. ANA KONTROL PANELİ (index.html)
  const kartIzgara = document.querySelector(".kart-izgara");
  const tabloGovde = document.querySelector(".kayit-tablosu tbody");

  if (kartIzgara && tabloGovde) {
    const kayitliIlaclar = JSON.parse(localStorage.getItem(DEPO_ANAHTARI) || "[]");

    kayitliIlaclar.forEach(function (item) {
      // Yeni durum kartı oluştur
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

      // Tablonun en üstüne sistem kaydı satırı ekle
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
  }
});