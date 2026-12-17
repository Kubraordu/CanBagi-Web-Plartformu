// İLAN OLUŞTURMA İŞLEMLERİ

// ---------- GİRİŞ KONTROLÜ ----------
const girisYapanKullanici = localStorage.getItem("girisYapanKullanici"); // localStorage.getItem: hafızadan giriş yapan kullanıcıyı okur. girisYapanKullanici: kullanıcının e-postasını tutar

if (girisYapanKullanici === null) {                        // if: kullanıcı giriş yapmadıysa koşuluna bakar
    alert("Önce giriş yapmalısınız.");                     // alert: ekrana uyarı penceresi açar
    window.location.href = "giris-yap.html";               // window.location.href: başka sayfaya götürür
}

// ---------- ELEMANLARI BULMA ----------
const ilanFormu = document.getElementById("ilan-formu");      // getElementById: id'si verilen elemanı bulur
const ilanMesaji = document.getElementById("ilan-mesaji");  // mesajın yazılacağı yeri bulur
const ilanListesi = document.getElementById("ilan-listesi");    // ilan listesinin yerini bulur

// ---------- DESENLER (RegExp) ----------
const telefonDeseni = /^05[0-9]{9}$/;                      // RegExp: 05 ile başlar, ardından 9 rakam gelir. test(): yazı desene uyuyor mu diye bakar

// ---------- FONKSİYONLAR ----------

function mesajGoster(eleman, yazi, basariliMi, sessiz) {
    eleman.textContent = yazi;                             // textContent: elemanın yazısını değiştirir
    eleman.classList.remove("basarili", "hata");           // classList.remove: eski sınıfları siler
    if (basariliMi === true) {
        eleman.classList.add("basarili");                  // classList.add: elemana sınıf ekler
    } else {
        eleman.classList.add("hata");
    }

    if (sessiz === true) {                                 // sessiz: true ise bildirim kutusu açılmaz
        return;
    }
    const bildirim = document.createElement("div");        // createElement: köşede görünecek bildirim kutusu
    bildirim.textContent = yazi;
    bildirim.classList.add("bildirim");
    bildirim.classList.add(basariliMi === true ? "bildirim-basarili" : "bildirim-hata");
    document.body.appendChild(bildirim);                   // appendChild: kutuyu sayfaya ekler
    setTimeout(function () {                               // setTimeout: 3 saniye sonra çalışır
        bildirim.remove();                                 // remove: kutuyu sayfadan siler
    }, 3000);
}

// ilanlariGetir: kayıtlı ilanların listesini verir
function ilanlariGetir() {                                
    const kayitliYazi = localStorage.getItem("ilanlar");   // hafızadaki ilan yazısını okur
    if (kayitliYazi === null) {                            // hiç ilan yoksa koşuluna bakar
        return [];                                         // return: sonucu verir. [] boş liste demek
    }
    return JSON.parse(kayitliYazi);                        // JSON.parse: metni js verisine çevirir
}

// ilanSatiriOlustur: bir ilan için <li> elemanı oluşturur (HTML'e elle yazmak yerine JavaScript ile)
function ilanSatiriOlustur(ilan, sira) {
    const li = document.createElement("li");               // createElement: yeni bir <li> elemanı oluşturur
    li.textContent = ilan.tur + " | " + ilan.kanGrubu + " | " +   // textContent: kullanıcının yazdığı metni güvenle ekrana yazar
        ilan.sehir + " / " + ilan.ilce + " | " + ilan.aciliyet + " | " +
        ilan.donorSayisi + " donör | Tel: " + ilan.telefon + " | Son tarih: " +
        ilan.sonTarih + " | " + ilan.aciklama + " ";

    if (ilan.aciliyet === "Çok acil") {                    // aciliyete göre sınıf ekler (CSS ile renk verilebilir)
        li.classList.add("cok-acil");
    } else if (ilan.aciliyet === "Acil") {
        li.classList.add("acil");
    }

    const silButonu = document.createElement("button");    // yeni bir <button> elemanı oluşturur
    silButonu.type = "button";                             // formu göndermesin diye
    silButonu.textContent = "Sil";                         // düğmenin yazısı
    silButonu.classList.add("sil-butonu");                 // event delegation'da bu sınıfa bakılır
    silButonu.dataset.sira = sira;                         // dataset: düğmeye bu ilanın listedeki sırasını saklar

    li.appendChild(silButonu);                             // appendChild: düğmeyi <li> içine ekler
    return li;                                             // hazır elemanı verir
}

// ilanlarimiGoster: giriş yapan kullanıcının ilanlarını ekranda gösterir
function ilanlarimiGoster() {
    const ilanlar = ilanlariGetir();                       // kayıtlı ilanları getiren fonksiyonu çalıştırır
    ilanListesi.textContent = "";                          // listenin içini boşaltır
    let ilanSayisi = 0;                                    // kullanıcının kaç ilanı var

    for (let i = 0; i < ilanlar.length; i++) {       // for: listedeki her ilana sırayla bakar. i<ilanlar.length: ilan sayısı bitene kadar döngüyü sürdürür
        if (ilanlar[i].sahibi === girisYapanKullanici) {   // ilanlar[i].sahibi: ilanın sahibini verir
            ilanListesi.appendChild(ilanSatiriOlustur(ilanlar[i], i)); // appendChild: hazırlanan satırı listeye ekler
            ilanSayisi = ilanSayisi + 1;
        }
    }

    if (ilanSayisi === 0) {                                // hiç ilan yoksa
        const bos = document.createElement("li");
        bos.textContent = "Henüz ilan oluşturmadınız.";
        ilanListesi.appendChild(bos);
    }
}

ilanlarimiGoster();                                        // sayfa açılınca ilanları gösterir

// ---------- İLAN SİL (Event Delegation) ----------
// Silme düğmeleri sonradan eklendiği için her birine ayrı dinleyici yazmayız, tek dinleyici listeye eklenir
ilanListesi.addEventListener("click", function (event) {
    if (event.target.classList.contains("sil-butonu")) {   // event.target: tıklanan eleman. Sil düğmesi mi diye bakar
        if (confirm("Bu ilanı silmek istiyor musunuz?") === false) { // confirm: Tamam / İptal sorar
            return;
        }

        const sira = Number(event.target.dataset.sira);    // düğmeye saklanan sırayı okur
        const ilanlar = ilanlariGetir();                   // bütün ilanları alır
        ilanlar.splice(sira, 1);                           // splice: listeden o sıradaki ilanı siler

        try {
            localStorage.setItem("ilanlar", JSON.stringify(ilanlar)); // değişen listeyi kaydeder
            mesajGoster(ilanMesaji, "İlan başarıyla silindi.", true);
            ilanlarimiGoster();                            // listeyi yeniler
        } catch (error) {
            mesajGoster(ilanMesaji, "İlan silinirken hata oluştu.", false);
        }
    }
});

// ---------- İLAN YAYINLA ----------
ilanFormu.addEventListener("submit", function (event) {    // addEventListener: butona basılınca çalışacak kodu belirler
    event.preventDefault();                                // preventDefault: sayfanın yenilenmesini durdurur

    const sehir = document.getElementById("sehir").value.trim();         // trim: baştaki sondaki boşlukları siler
    const ilce = document.getElementById("ilce").value.trim();
    const telefon = document.getElementById("ilan-telefonu").value.trim();
    const aciklama = document.getElementById("aciklama").value.trim();
    const sonTarih = document.getElementById("son-tarih").value;

    if (sehir.length < 2 || ilce.length < 2) {             // length: yazının uzunluğu
        mesajGoster(ilanMesaji, "Şehir ve ilçe en az 2 harf olmalı.", false);
        return;
    }

    if (telefonDeseni.test(telefon) === false) {           // telefon 05XXXXXXXXX biçiminde değilse
        mesajGoster(ilanMesaji, "Telefon 05 ile başlayan 11 haneli olmalı.", false);
        return;
    }

    if (aciklama.length < 10) {                            // açıklama çok kısaysa
        mesajGoster(ilanMesaji, "Açıklama en az 10 karakter olmalı.", false);
        return;
    }

    const bugun = new Date();                              // bugünün tarihi
    bugun.setHours(0, 0, 0, 0);                            // saati sıfırlar, sadece gün karşılaştırılsın diye
    if (new Date(sonTarih) < bugun) {                      // seçilen tarih geçmişteyse
        mesajGoster(ilanMesaji, "Son geçerlilik tarihi geçmişte olamaz.", false);
        return;
    }

    const ilanlar = ilanlariGetir();                       // mevcut ilan listesini alır

    ilanlar.push({                                         // push: listenin sonuna yeni ilan ekler
        sahibi: girisYapanKullanici,                       // ilanı veren kullanıcı
        tur: document.getElementById("ilan-turu").value,            // .value: kutuya yazılan değeri alır
        kanGrubu: document.getElementById("kan-grubu").value,   // kan grubu
        sehir: sehir,                                      // şehir
        ilce: ilce,                                        // ilçe
        aciliyet: document.getElementById("aciliyet").value,       // aciliyet
        donorSayisi: document.getElementById("donor-sayisi").value, // donör sayısı
        telefon: telefon,                                  // telefon
        sonTarih: sonTarih,                                // son tarih
        aciklama: aciklama                                 // açıklama
    });

    try {                                                  // try: hata çıkabilecek işi dener
        localStorage.setItem("ilanlar", JSON.stringify(ilanlar)); // setItem: hafızaya yazar. JSON.stringify: listeyi metne çevirir
        ilanFormu.reset();                                 // reset: formu temizler
        mesajGoster(ilanMesaji, "İlanınız yayınlandı!", true);
        ilanlarimiGoster();
    } catch (error) {                                      // catch: try'da hata çıkarsa burası çalışır
        mesajGoster(ilanMesaji, "İlan kaydedilirken hata oluştu.", false);
    }
});