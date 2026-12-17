// KAYIT OLMA VE GİRİŞ YAPMA İŞLEMLERİ

// ---------- ELEMANLARI BULMA ----------
// document.getElementById("..."): id'si verilen HTML elemanını bulur
const kayitFormu = document.getElementById("kayit-formu");         // kayıt formunu bulur
const kayitMesaji = document.getElementById("kayit-mesaji");     // kayıt mesajının yazılacağı yeri bulur
const girisFormu = document.getElementById("giris-formu");            // giriş formunu bulur
const girisMesaji = document.getElementById("giris-mesaji");        // giriş mesajının yazılacağı yeri bulur
const kalanHakYazisi = document.getElementById("kalan-hak"); // kalan hak sayısının yazılacağı yeri bulur

const kayitEpostaKutusu = document.getElementById("kayit-eposta"); // kayıt e-posta kutusunu bulur (yazarken kontrol için)

// ---------- DESENLER (RegExp) ----------
// RegExp: yazının belirli bir biçime uyup uymadığını kontrol eden desendir. desen.test(yazi) true ya da false verir
const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;          // boşluksuz + @ + boşluksuz + nokta + boşluksuz
const telefonDeseni = /^05[0-9]{9}$/;                       // 05 ile başlar, ardından 9 rakam gelir
const sifreDeseni = /^(?=.*[A-Za-z])(?=.*[0-9]).{6,}$/;     // en az 6 karakter, en az bir harf ve bir rakam

// ---------- KALAN HAKKI AYARLAMA ----------
let kalanHak = 5;                                     // let: değişecek değer
const kayitliHak = localStorage.getItem("kalanHak");  // localStorage.getItem: tarayıcı hafızasından değer okur
if (kayitliHak !== null) {                            // hafızada kayıtlı hak var mı diye bakar
    kalanHak = Number(kayitliHak);                    // Number(): yazıyı sayıya çevirir
}
kalanHakYazisi.textContent = kalanHak;                // textContent: elemanın yazısını değiştirir, kalan hakkı ekranda gösterir

// ---------- FONKSİYONLAR ----------

// mesajGoster: verilen yere mesaj yazar. Başarılıysa "basarili", hataysa "hata" sınıfı ekler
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

// kullanicilariGetir: kayıtlı kullanıcıların listesini verir
function kullanicilariGetir() {                       
    const kayitliYazi = localStorage.getItem("kullanicilar"); // localStorage.getItem: hafızadaki kullanıcı yazısını okur
    if (kayitliYazi === null) {                       // hafızada kullanıcı var mı diye bakar
        return [];                                   
    }
    return JSON.parse(kayitliYazi);                   // JSON.parse: yazıyı tekrar js listesine çevirir
}


function kullaniciBul(eposta) {                       // kullaniciBul: e-postası verilen kullanıcıyı bulur
    const kullanicilar = kullanicilariGetir();        // kullanıcı listesini alır
    for (let i = 0; i < kullanicilar.length; i++) {   // i < kullanicilar.length: Sayaç, listedeki kullanıcı sayısından küçük olduğu sürece döngü devam eder
        if (kullanicilar[i].eposta === eposta) {      // kullanıcının e-postası aranan e-postayla aynı mı diye bakar
            return kullanicilar[i];                   // e-posta aynıysa o kullanıcıyı verir
        }
    }
    return null;                                     
}

// ---------- E-POSTA YAZARKEN KONTROL ----------
// "input": kutuya her harf yazıldığında çalışır
kayitEpostaKutusu.addEventListener("input", function () {
    const yazilan = kayitEpostaKutusu.value.trim();   // trim(): baştaki sondaki boşlukları siler
    if (yazilan === "" || epostaDeseni.test(yazilan)) { // boşsa ya da desene uyuyorsa
        kayitMesaji.textContent = "";                 // mesajı temizler
        kayitMesaji.classList.remove("hata");
    } else {                                          // desene uymuyorsa
        mesajGoster(kayitMesaji, "E-posta formatı hatalı.", false);
    }
});

// ---------- KAYIT OL ----------
// addEventListener("submit", ...): form gönderilince çalışacak kodu belirler
kayitFormu.addEventListener("submit", function (event) {
    event.preventDefault();                           // preventDefault: sayfanın otomatik yenilenmesini durdurur

    // value: kutuya yazılan değeri alır, trim: boşlukları siler
    const adSoyad = document.getElementById("ad-soyad").value.trim();        // yazılan ad soyad
    const eposta = document.getElementById("kayit-eposta").value.trim();     // yazılan e-posta
    const telefon = document.getElementById("telefon").value.trim();         // yazılan telefon
    const cinsiyet = document.getElementById("cinsiyet").value;              // seçilen cinsiyet
    const sifre = document.getElementById("kayit-sifre").value;              // yazılan şifre
    const sifreTekrar = document.getElementById("sifre-tekrar").value;       // tekrar yazılan şifre

    if (adSoyad.length < 3 || adSoyad.includes(" ") === false) { // length: harf sayısı, includes: yazının içinde boşluk var mı (ad ve soyad)
        mesajGoster(kayitMesaji, "Lütfen adınızı ve soyadınızı yazın.", false);
        return;
    }

    if (epostaDeseni.test(eposta) === false) {        // test: yazı desene uymuyorsa false verir
        mesajGoster(kayitMesaji, "E-posta formatı hatalı.", false);
        return;
    }

    if (telefonDeseni.test(telefon) === false) {      // telefon 05XXXXXXXXX biçiminde değilse
        mesajGoster(kayitMesaji, "Telefon 05 ile başlayan 11 haneli olmalı.", false);
        return;
    }

    if (cinsiyet === "") {                            // cinsiyet seçilmediyse
        mesajGoster(kayitMesaji, "Lütfen cinsiyet seçin.", false);
        return;
    }

    if (sifreDeseni.test(sifre) === false) {          // şifre kurala uymuyorsa
        mesajGoster(kayitMesaji, "Şifre en az 6 karakter olmalı, en az bir harf ve bir rakam içermeli.", false);
        return;
    }

    if (sifre !== sifreTekrar) {                      // iki şifre de aynı mı diye bakar
        mesajGoster(kayitMesaji, "Şifreler aynı değil.", false);
        return;
    }

    if (kullaniciBul(eposta) !== null) {              // bu e-postada kayıtlı kullanıcı var mı diye bakar
        mesajGoster(kayitMesaji, "Bu e-posta ile zaten kayıt olunmuş.", false);
        return;
    }

    const kullanicilar = kullanicilariGetir();        // mevcut kullanıcı listesini alır

    kullanicilar.push({                               // push: listenin sonuna yeni eleman ekler
        adSoyad: adSoyad,                             // ad soyad
        eposta: eposta,                               // e-posta
        telefon: telefon,                             // telefon
        cinsiyet: cinsiyet,                           // cinsiyet
        sifre: sifre                                  // şifre
    });

    try {                                             // try: hata çıkabilecek işi dener
        localStorage.setItem("kullanicilar", JSON.stringify(kullanicilar)); // setItem: hafızaya yazar. JSON.stringify: listeyi yazıya çevirir
        kayitFormu.reset();                           // reset: formdaki yazıları temizler
        mesajGoster(kayitMesaji, "Kayıt başarılı! Şimdi giriş yapabilirsiniz.", true);
    } catch (error) {                                 // catch: try'da hata çıkarsa burası çalışır
        mesajGoster(kayitMesaji, "Kayıt sırasında bir hata oluştu.", false); // kullanıcıya haber verir
    }
});



// ---------- GİRİŞ YAP ----------
girisFormu.addEventListener("submit", function (event) { // "Giriş Yap"a basılınca çalışır
    event.preventDefault();                           // sayfanın yenilenmesini durdurur

    if (kalanHak <= 0) {                              // kalan hak sıfır veya sıfırdan küçük mü diye kontrol eder
        mesajGoster(girisMesaji, "Giriş hakkınız bitti.", false);
        return;
    }

    const eposta = document.getElementById("giris-eposta").value.trim();   // yazılan e-posta
    const sifre = document.getElementById("giris-sifre").value;            // yazılan şifre

    if (epostaDeseni.test(eposta) === false) {        // e-posta biçimi hatalıysa hak düşürmeden uyarır
        mesajGoster(girisMesaji, "E-posta formatı hatalı.", false);
        return;
    }

    const kullanici = kullaniciBul(eposta);           // kullaniciBul: bu e-postadaki kullanıcıyı arar

    if (kullanici === null) {                         // kullanıcı var mı diye kontrol eder
        mesajGoster(girisMesaji, "Bu e-posta kayıtlı değil. Önce kayıt olun.", false);
        return;
    }

    if (kullanici.sifre === sifre) {                  // kayıtlı şifre ile yazılan şifre aynı mı diye bakar
        localStorage.setItem("girisYapanKullanici", eposta); // giriş yapıldığını hafızaya yazar
        localStorage.setItem("kalanHak", 5);          // hakkı tekrar 5 yapar
        window.location.href = "index.html";          // window.location.href: tarayıcıyı başka sayfaya götürür
    } else {
        kalanHak = kalanHak - 1;                      // bir hak düşürür
        localStorage.setItem("kalanHak", kalanHak);   // kalan hakkı hafızaya yazar
        kalanHakYazisi.textContent = kalanHak;        // kalan hakkı ekranda günceller

        if (kalanHak > 0) {                           // hâlâ hak var mı diye bakar
            mesajGoster(girisMesaji, "Şifre yanlış. Kalan hakkınız: " + kalanHak, false); // + : yazıları birleştirir
        } else {
            mesajGoster(girisMesaji, "Giriş hakkınız bitti.", false);
        }
    }
});