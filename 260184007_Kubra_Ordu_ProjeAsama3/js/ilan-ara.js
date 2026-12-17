// İLAN ARAMA İŞLEMLERİ

// ---------- GİRİŞ KONTROLÜ ----------
const girisYapanKullanici = localStorage.getItem("girisYapanKullanici"); // localStorage.getItem: hafızadan giriş yapan kullanıcıyı okur

if (girisYapanKullanici === null) {             // girisYapanKullanici: giriş yapan kullanıcının bilgisidir
    alert("Önce giriş yapmalısınız.");          // alert: ekrana uyarı penceresi açar
    window.location.href = "giris-yap.html";    // window.location.href: başka sayfaya götürür
}

// ---------- ELEMANLARI BULMA ----------
const aramaFormu = document.getElementById("arama-formu");       // getElementById: id'si verilen elemanı bulur (arama formunu)
const sonucMesaji = document.getElementById("sonuc-mesaji");   // "X ilan bulundu" yazısının yeri
const sonucListesi = document.getElementById("sonuc-listesi");     // bulunan ilanların listesinin yeri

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
function ilanlariGetir() {                                 // function: tekrar kullanılabilen kod parçası
    try {                                                  // try: hata çıkabilecek işi dener
        const kayitliYazi = localStorage.getItem("ilanlar"); // localStorage: Tarayıcı hafızasıdır. kayitliYazi: hafızadan okunan yazıyı tutar
        if (kayitliYazi === null) {                        // hafızada hiç ilan yoksa koşulunu sağlar
            return [];                                   
        }
        return JSON.parse(kayitliYazi);                    // JSON.parse: yazıyı listeye çevirir
    } catch (error) {                                      // catch: try'da hata çıkarsa burası çalışır
        return [];                                       
    }
}

// sonucSatiriOlustur: bulunan bir ilan için <li> elemanı oluşturur
function sonucSatiriOlustur(ilan, sira) {
    const li = document.createElement("li");               // createElement: yeni bir <li> elemanı oluşturur
    li.textContent = ilan.tur + " | " + ilan.kanGrubu + " | " +   // textContent: kullanıcının yazdığı metni güvenle yazar
        ilan.sehir + " / " + ilan.ilce + " | " + ilan.aciliyet + " | Tel: " +
        ilan.telefon + " | " + ilan.aciklama + " ";

    if (ilan.aciliyet === "Çok acil") {                    // aciliyete göre sınıf ekler (CSS ile renk verilebilir)
        li.classList.add("cok-acil");
    } else if (ilan.aciliyet === "Acil") {
        li.classList.add("acil");
    }

    const yanitlaButonu = document.createElement("button"); // yeni bir <button> oluşturur
    yanitlaButonu.type = "button";                         // formu göndermesin diye
    yanitlaButonu.textContent = "İlan Yanıtla";            // düğmenin yazısı
    yanitlaButonu.classList.add("yanitla-butonu");         // event delegation'da bu sınıfa bakılır
    yanitlaButonu.dataset.sira = sira;                     // dataset: düğmeye ilanın listedeki sırasını saklar

    li.appendChild(yanitlaButonu);                         // appendChild: düğmeyi <li> içine ekler
    return li;                                             // hazır elemanı verir
}

// ilanAra: seçilen bilgilere göre ilanları bulup ekranda gösterir
function ilanAra() {
    // .value: kutudan seçilen ya da yazılan değeri alır
    const turDegeri = document.getElementById("arama-turu").value;                 // turDegeri: seçilen ilan türünü tutar
    const kanGrubuDegeri = document.getElementById("arama-kan-grubu").value;     // kanGrubuDegeri: seçilen kan grubunu tutar
    const aciliyetDegeri = document.getElementById("arama-aciliyet").value;         // aciliyetDegeri: seçilen aciliyeti tutar
    // trim(): baştaki sondaki boşlukları siler. toLocaleLowerCase: küçük harfe çevirir (büyük küçük harf fark etmesin diye)
    const sehirDegeri = document.getElementById("arama-sehir").value.trim().toLocaleLowerCase("tr-TR");         // yazılan şehir
    const ilceDegeri = document.getElementById("arama-ilce").value.trim().toLocaleLowerCase("tr-TR");      // yazılan ilçe

    const ilanlar = ilanlariGetir();                       // bütün ilanları alır
    sonucListesi.textContent = "";                         // listenin içini boşaltır
    let ilanSayisi = 0;                                    // let: değişecek değer. ilanSayisi: bulunan ilan sayısını tutar

    for (let i = 0; i < ilanlar.length; i++) {             // for: listedeki her ilana sırayla bakan döngü. i < ilanlar.length: sayaç ilan sayısından küçük olduğu sürece devam eder
        let uyuyor = true;                                 // uyuyor: bu ilan aramaya uyuyor mu? Başta "evet" kabul ederiz

        if (turDegeri !== "" && ilanlar[i].tur !== turDegeri) {  // ilanlar[i]: o an kontrol edilen ilanı temsil eder
            uyuyor = false;                                // İlanın arama kriterlerine uymadığını belirtir
        }
        if (kanGrubuDegeri !== "" && ilanlar[i].kanGrubu !== kanGrubuDegeri) { // Kan grubu seçilmiş ve ilanınkinden farklıysa
            uyuyor = false;
        }
        if (aciliyetDegeri !== "" && ilanlar[i].aciliyet !== aciliyetDegeri) { // Aciliyet seçilmiş ve farklıysa
            uyuyor = false;
        }
        // includes: yazı, başka bir yazının içinde geçiyor mu diye arar
        if (ilanlar[i].sehir.toLocaleLowerCase("tr-TR").includes(sehirDegeri) === false) {   // şehir uymuyorsa
            uyuyor = false;
        }
        if (ilanlar[i].ilce.toLocaleLowerCase("tr-TR").includes(ilceDegeri) === false) {     // ilçe uymuyorsa
            uyuyor = false;
        }

        if (uyuyor === true) {                             // ilan bütün seçimlere uyuyorsa
            sonucListesi.appendChild(sonucSatiriOlustur(ilanlar[i], i)); // appendChild: hazırlanan satırı listeye ekler
            ilanSayisi = ilanSayisi + 1;                   // bulunan ilan sayısını bir artırır
        }
    }

    if (ilanSayisi === 0) {                                // hiç ilan bulunamadıysa
        mesajGoster(sonucMesaji, "Aradığınız ilan bulunamadı.", false);
    } else {
        mesajGoster(sonucMesaji, ilanSayisi + " ilan bulundu.", true);
    }
}

ilanAra();                                                 // sayfa açılınca bütün ilanları gösterir

// ---------- ARA BUTONU ----------                       // aramaFormu: HTML'deki arama formudur
aramaFormu.addEventListener("submit", function (event) {   // addEventListener: butona basılınca çalışacak kodu belirler
    event.preventDefault();                                // preventDefault: sayfanın yenilenmesini durdurur
    ilanAra();                                         
    window.location.hash = "sonuclar";                      // hash: sayfayı id'si sonuclar olan yere kaydırır

});

// Şehir ve ilçe kutusuna yazdıkça sonuçlar anında güncellenir
document.getElementById("arama-sehir").addEventListener("input", ilanAra); // input: kutuya her harf yazıldığında çalışır
document.getElementById("arama-ilce").addEventListener("input", ilanAra);

// ---------- İLANA YANIT VERME ----------

const yanitFormu = document.getElementById("yanit-formu");             // yanıt formu
const yanitIlanBilgisi = document.getElementById("yanit-ilan-bilgisi");    // yanıtlanan ilanın özetinin yeri
const yanitAdi = document.getElementById("yanit-adi");               // yanıtlayanın adının yeri
const yanitTelefonu = document.getElementById("yanit-telefonu");         // yanıtlayanın telefonunun yeri
const yanitVazgecButonu = document.getElementById("yanit-vazgec-butonu"); // "Vazgeç" butonu
const yanitMesaji = document.getElementById("yanit-mesaji");         // hata mesajının yeri

let secilenIlanSirasi = -1;                                // let: değişecek değer. Hangi ilana yanıt verildiğini tutar

// kullaniciGetir: e-postası verilen kullanıcının bilgilerini verir
function kullaniciGetir(eposta) {                          
    const kayitliYazi = localStorage.getItem("kullanicilar"); // hafızadaki kullanıcı yazısını okur
    if (kayitliYazi === null) {                            // kullanıcı var mı diye bakar
        return null;                                       // return: sonucu verir
    }
    const kullanicilar = JSON.parse(kayitliYazi);          // JSON.parse: yazıyı listeye çevirir
    for (let i = 0; i < kullanicilar.length; i++) {        // kullanıcı listesini sırayla kontrol eder
        if (kullanicilar[i].eposta === eposta) {           // e-posta aynı mı diye bakar
            return kullanicilar[i];                        // aynıysa o kullanıcıyı verir
        }
    }
    return null;                                          
}

// yanitlariGetir: kayıtlı yanıtların listesini verir
function yanitlariGetir() {
    try {                                                  // try: hata çıkabilecek işi dener
        const kayitliYazi = localStorage.getItem("yanitlar"); // localStorage.getItem(): tarayıcı hafızasından bilgi okur
        if (kayitliYazi === null) {                        // yanıt var mı kontrol eder
            return [];                                    
        }
        return JSON.parse(kayitliYazi);                    // yazıyı listeye çevirir
    } catch (error) {                                      // catch: try'da hata çıkarsa burası çalışır
        return [];                                       
    }
}

// yanitFormuAc: "İlan Yanıtla" düğmesine basılınca yanıt formunu açar
function yanitFormuAc(sira) {
    const ilanlar = ilanlariGetir();                       // bütün ilanları alır

    if (ilanlar[sira].sahibi === girisYapanKullanici) {    // ilanın sahibi giriş yapan kullanıcı mı diye bakar
        mesajGoster(sonucMesaji, "Kendi ilanınıza yanıt veremezsiniz.", false);
        return;
    }

    const kullanici = kullaniciGetir(girisYapanKullanici); // giriş yapan kullanıcının bilgilerini alır
    if (kullanici === null) {                              // kullanıcı bulunuyor mu diye bakar
        mesajGoster(sonucMesaji, "Kullanıcı bilgisi bulunamadı.", false);
        return;
    }

    secilenIlanSirasi = sira;                              // hangi ilan seçildiğini kaydeder
    yanitIlanBilgisi.textContent = "Yanıtlanan ilan: " + ilanlar[sira].tur + " | " + ilanlar[sira].kanGrubu + " | " + ilanlar[sira].sehir + " / " + ilanlar[sira].ilce; // textContent: elemanın yazısını değiştirir
    yanitAdi.textContent = kullanici.adSoyad;              // yanıtlayanın adını yazar
    yanitTelefonu.textContent = kullanici.telefon;         // yanıtlayanın telefonunu yazar
    yanitMesaji.textContent = "";                          // eski mesajı temizler
    yanitFormu.hidden = false;                             // hidden = false: formu görünür yapar
    window.location.hash = "yanit-formu";                   // hash: sayfayı id'si, yanit-formu olan yere kaydırır
}

// ---------- İLAN YANITLA DÜĞMESİ (Event Delegation) ----------
// Düğmeler sonradan eklendiği için her birine ayrı dinleyici yazmayız, tek dinleyici listeye eklenir
sonucListesi.addEventListener("click", function (event) {
    if (event.target.classList.contains("yanitla-butonu")) { // event.target: tıklanan eleman. İlan Yanıtla düğmesi mi diye bakar
        yanitFormuAc(Number(event.target.dataset.sira));   // düğmeye saklanan sırayı okuyup formu açar
    }
});

yanitVazgecButonu.addEventListener("click", function () {  // addEventListener: "Vazgeç"e tıklanınca çalışacak kodu belirler
    yanitFormu.hidden = true;                              // hidden = true: formu gizler
    yanitFormu.reset();                                    // reset: formdaki yazıları temizler
});

// Esc tuşuna basılınca yanıt formu kapanır
document.addEventListener("keydown", function (event) {    // keydown: klavyede bir tuşa basılınca çalışır
    if (event.key === "Escape" && yanitFormu.hidden === false) { // Esc tuşu ve form açıksa
        yanitFormu.hidden = true;
        yanitFormu.reset();
    }
});

yanitFormu.addEventListener("submit", function (event) {   // "Yanıtı Gönder"e basılınca çalışır
    event.preventDefault();                                // preventDefault: sayfanın yenilenmesini durdurur

    const yanitMetni = document.getElementById("yanit-metni").value.trim(); // yazılan açıklama, trim: boşlukları siler
    if (yanitMetni.length < 5) {                           // length: yazının uzunluğu. Çok kısaysa
        mesajGoster(yanitMesaji, "Açıklama en az 5 karakter olmalı.", false);
        return;
    }

    const ilanlar = ilanlariGetir();                       // bütün ilanları alır
    const kullanici = kullaniciGetir(girisYapanKullanici); // yanıtlayan kullanıcının bilgilerini alır
    const yanitlar = yanitlariGetir();                     // mevcut yanıt listesini alır
    const ilan = ilanlar[secilenIlanSirasi];               // yanıtlanan ilanı alır

    yanitlar.unshift({                                     // unshift: listenin başına ekler
        ilanSahibi: ilan.sahibi,                           // yanıtı alacak kişinin e-postası
        ilanOzeti: ilan.tur + " | " + ilan.kanGrubu + " | " + ilan.sehir + " / " + ilan.ilce, // ilanın kısa özeti
        yanitlayan: kullanici.adSoyad,                     // yanıtlayanın adı
        telefon: kullanici.telefon,                        // yanıtlayanın telefonu
        mesaj: yanitMetni,                                 // yazılan açıklama
        tarih: new Date().toLocaleDateString("tr-TR")      // bugünün tarihi
    });

    try {                                                  // try: hata çıkabilecek işi dener
        localStorage.setItem("yanitlar", JSON.stringify(yanitlar)); // setItem: hafızaya yazar. JSON.stringify: listeyi yazıya çevirir
        yanitFormu.reset();                                // formu temizler
        yanitFormu.hidden = true;                          // formu gizler
        mesajGoster(sonucMesaji, "Yanıtınız ilan sahibine iletildi!", true);
    } catch (error) {                                      // catch: try'da hata çıkarsa burası çalışır
        mesajGoster(yanitMesaji, "Yanıt kaydedilirken hata oluştu.", false);
    }
});