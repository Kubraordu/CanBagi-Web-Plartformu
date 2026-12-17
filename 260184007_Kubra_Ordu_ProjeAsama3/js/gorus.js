// GÖRÜŞ ALANI: paylaşım yapma ve yorum yazma

// ---------- GİRİŞ KONTROLÜ ----------
const girisYapanKullanici = localStorage.getItem("girisYapanKullanici"); // localStorage.getItem: hafızadan giriş yapan kullanıcıyı okur. girisYapanKullanici: kullanıcının e-posta adresini tutan değişkendir

if (girisYapanKullanici === null) {                        // if: kullanıcı giriş yapmadıysa koşulunu sağlar
    alert("Önce giriş yapmalısınız.");                     // alert: ekrana uyarı penceresi açar
    window.location.href = "giris-yap.html";               // window.location.href: başka sayfaya götürür
}

// ---------- ELEMANLARI BULMA ----------
const formAcButonu = document.getElementById("paylasim-ac-butonu"); // getElementById: id'si verilen elemanı bulur ("+ Paylaşım Yap" butonu)
const paylasimFormu = document.getElementById("paylasim-formu");       // paylaşım formu
const vazgecButonu = document.getElementById("vazgec-butonu");    // "Vazgeç" butonu
const formMesaji = document.getElementById("form-mesaji");       // hata mesajının yeri
const paylasimListesi = document.getElementById("paylasim-listesi");     // paylaşımların listesinin yeri

const paylasimKutusu = document.getElementById("paylasim-metni");       // paylaşım yazı kutusu (karakter sayacı için)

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

// kullaniciAdiGetir: e-postası verilen kullanıcının adını verir
function kullaniciAdiGetir(eposta) {                       // function: tekrar kullanılabilen kod parçası
    const kayitliYazi = localStorage.getItem("kullanicilar"); // hafızadaki kullanıcı yazısını okur
    if (kayitliYazi === null) {                            // hafızada kullanıcı kaydı yoksa koşulunu sağlar
        return eposta;                                     // adı bulamadığı için e-postayı verir
    }
    const kullanicilar = JSON.parse(kayitliYazi);          // JSON.parse: metni JavaScript verisine dönüştürür
    for (let i = 0; i < kullanicilar.length; i++) {        // for: listedeki herkese sırayla bakar döngüdür
        if (kullanicilar[i].eposta === eposta) {           // kullanicilar[i]: O anda kontrol edilen kullanıcıdır
            return kullanicilar[i].adSoyad;                // kullanıcının adını verir
        }
    }
    return eposta;                                         // kullanıcı adı bulunamazsa e-postayı verir
}

// paylasimlariGetir: kayıtlı paylaşımların listesini verir
function paylasimlariGetir() {
    try {                                                  // try: hata çıkabilecek işi dener
        const kayitliYazi = localStorage.getItem("paylasimlar"); // hafızadaki paylaşım yazısını okur
        if (kayitliYazi === null) {                        // hafızada paylaşım var mı diye kontrol eder
            return [];                                    
        }
        return JSON.parse(kayitliYazi);                    // yazıyı js listesine çevirir
    } catch (error) {                                      // catch: try'da hata çıkarsa burası çalışır
        return [];                                        
    }
}

// paylasimlariKaydet: paylaşım listesini hafızaya kaydeder
function paylasimlariKaydet(paylasimlar) {
    try {                                                  // try: hata çıkabilecek işi dener
        localStorage.setItem("paylasimlar", JSON.stringify(paylasimlar)); // setItem: hafızaya yazar. JSON.stringify: listeyi yazıya çevirir
        return true;                                       
    } catch (error) {                                      // hata olursa
        return false;                                     
    }
}

// paylasimKutusuOlustur: bir paylaşım için kutu (div) oluşturur, yorumlarıyla birlikte
function paylasimKutusuOlustur(paylasim, sira) {
    const kutu = document.createElement("div");            // createElement: yeni bir <div> oluşturur
    kutu.classList.add("paylasim-kutusu");                 // classList.add: kutuya sınıf ekler

    const baslik = document.createElement("p");            // yazan kişi ve tarih satırı
    const kalin = document.createElement("b");
    kalin.textContent = paylasim.yazan;                    // textContent: kullanıcının yazdığı adı güvenle yazar
    baslik.appendChild(kalin);                             // appendChild: elemanı <p> içine ekler
    baslik.appendChild(document.createTextNode(" | " + paylasim.tarih));
    kutu.appendChild(baslik);

    const metin = document.createElement("p");             // paylaşımın metni
    metin.textContent = paylasim.metin;
    kutu.appendChild(metin);

    const yorumBasligi = document.createElement("p");
    yorumBasligi.textContent = "Yorumlar:";
    kutu.appendChild(yorumBasligi);

    const yorumListesi = document.createElement("ul");     // <ul>: Sırasız liste oluşturur
    for (let j = 0; j < paylasim.yorumlar.length; j++) {   // j: yorumların sırasını takip eden sayaçtır, length: yorum sayısını verir
        const yorumSatiri = document.createElement("li");
        yorumSatiri.textContent = paylasim.yorumlar[j].yazan + ": " + paylasim.yorumlar[j].metin;
        yorumListesi.appendChild(yorumSatiri);
    }
    if (paylasim.yorumlar.length === 0) {                  // yorum var mı diye kontrol eder
        const bosSatir = document.createElement("li");
        bosSatir.textContent = "Henüz yorum yok.";
        yorumListesi.appendChild(bosSatir);
    }
    kutu.appendChild(yorumListesi);

    const yorumKutusu = document.createElement("input");   // yorum yazma kutusu
    yorumKutusu.type = "text";
    yorumKutusu.id = "yorum-kutusu-" + sira;               // her paylaşımın kutusuna ayrı id verir
    yorumKutusu.placeholder = "Yorumunuzu yazın...";
    yorumKutusu.classList.add("yorum-kutusu");             // Enter tuşu dinlenirken bu sınıfa bakılır
    yorumKutusu.dataset.sira = sira;                       // dataset: paylaşımın sırasını saklar
    kutu.appendChild(yorumKutusu);

    const yorumButonu = document.createElement("button");  // "Yorum Yap" düğmesi
    yorumButonu.type = "button";
    yorumButonu.textContent = "Yorum Yap";
    yorumButonu.classList.add("yorum-butonu");             // event delegation'da bu sınıfa bakılır
    yorumButonu.dataset.sira = sira;
    kutu.appendChild(yorumButonu);

    kutu.appendChild(document.createElement("hr"));        // araya çizgi koyar
    return kutu;                                           // hazır kutuyu verir
}

// paylasimlariGoster: bütün paylaşımları ve yorumları ekranda gösterir
function paylasimlariGoster() {
    const paylasimlar = paylasimlariGetir();               // bütün paylaşımları alır
    paylasimListesi.textContent = "";                      // listenin içini boşaltır

    for (let i = 0; i < paylasimlar.length; i++) {         // i < paylasimlar.length: bütün paylaşımları kontrol eder
        paylasimListesi.appendChild(paylasimKutusuOlustur(paylasimlar[i], i)); // her paylaşımı listeye ekler
    }

    if (paylasimlar.length === 0) {                        // paylaşım olup olmadığını kontrol eder
        const bos = document.createElement("p");
        bos.textContent = "Henüz paylaşım yok.";
        paylasimListesi.appendChild(bos);
    }
}

// yorumEkle: verilen sıradaki paylaşıma yorum ekler
function yorumEkle(sira) {                                 // sira: kaçıncı paylaşıma yorum yazıldığı
    const yorumKutusu = document.getElementById("yorum-kutusu-" + sira); // o paylaşımın yorum kutusunu bulur
    const yorumMetni = yorumKutusu.value.trim();           // .value: kutuya yazılanı alır

    if (yorumMetni === "") {                               // yorum boş mu diye kontrol eder
        mesajGoster(formMesaji, "Yorum boş olamaz.", false);
        return;
    }

    const paylasimlar = paylasimlariGetir();               // paylaşım listesini alır
    paylasimlar[sira].yorumlar.push({                      // push: yorum listesinin sonuna yeni yorum ekler
        yazan: kullaniciAdiGetir(girisYapanKullanici),     // yorumu yazanın adını verir
        metin: yorumMetni                                  // metin: yorumun içeriğini tutar
    });

    if (paylasimlariKaydet(paylasimlar) === true) {        // kayıt başarılı mı diye bakar
        paylasimlariGoster();                              // listeyi yeniler
        mesajGoster(formMesaji, "Yorumunuz eklendi.", true);
    } else {
        mesajGoster(formMesaji, "Yorum kaydedilirken hata oluştu.", false);
    }
}

paylasimlariGoster();                                      // sayfa açılınca paylaşımları gösterir

// ---------- YORUM YAP (Event Delegation) ----------
// Yorum düğmeleri sonradan eklendiği için her birine ayrı dinleyici yazmayız, tek dinleyici listeye eklenir
paylasimListesi.addEventListener("click", function (event) {
    if (event.target.classList.contains("yorum-butonu")) { // event.target: tıklanan eleman. Yorum Yap düğmesi mi diye bakar
        yorumEkle(Number(event.target.dataset.sira));      // düğmeye saklanan sırayı okuyup yorumu ekler
    }
});

// Yorum kutusunda Enter tuşuna basınca da yorum eklenir
paylasimListesi.addEventListener("keydown", function (event) { // keydown: klavyede bir tuşa basılınca çalışır
    if (event.key === "Enter" && event.target.classList.contains("yorum-kutusu")) { // Enter tuşu ve yorum kutusundaysa
        yorumEkle(Number(event.target.dataset.sira));
    }
});

// ---------- BUTONLAR ----------

formAcButonu.addEventListener("click", function () {       // addEventListener: butona tıklanınca çalışacak kodu belirler
    paylasimFormu.hidden = false;                          // hidden: HTML elemanının gizli olup olmadığını belirler
});

vazgecButonu.addEventListener("click", function () {       // "Vazgeç"e tıklanınca
    paylasimFormu.hidden = true;                           //  hidden: HTML elemanının gizli olup olmadığını belirler
    paylasimFormu.reset();                                 // reset: formdaki yazıları temizler
    formMesaji.textContent = "";                           // mesajı temizler
});

// Paylaşım yazarken kaç karakter yazıldığını gösterir
paylasimKutusu.addEventListener("input", function () {     // input: kutuya her harf yazıldığında çalışır
    formMesaji.classList.remove("hata", "basarili");
    formMesaji.textContent = paylasimKutusu.value.length + " / 500 karakter"; // length: yazılan karakter sayısı
});

// ---------- PAYLAŞ ----------
paylasimFormu.addEventListener("submit", function (event) { // "Paylaş"a basılınca çalışır
    event.preventDefault();                                // preventDefault: sayfanın yenilenmesini durdurur

    const metin = document.getElementById("paylasim-metni").value.trim(); // yazılan paylaşım metni
    const anonimMi = document.getElementById("anonim").checked;   // checked: kutu işaretli mi diye bakar

    if (metin.length < 5) {                                // paylaşım çok kısaysa
        mesajGoster(formMesaji, "Paylaşım en az 5 karakter olmalı.", false);
        return;
    }

    let yazanAdi = kullaniciAdiGetir(girisYapanKullanici); // yazan kişinin adı
    if (anonimMi === true) {                               // Adımı gizle kutusunun işaretli olup olmadığını kontrol eder
        yazanAdi = "Anonim";                               // ad yerine Anonim yazılır
    }

    const paylasimlar = paylasimlariGetir();               // mevcut paylaşım listesini alır

    paylasimlar.unshift({                                  // unshift: listenin başına yeni eleman ekler
        yazan: yazanAdi,
        metin: metin,
        tarih: new Date().toLocaleDateString("tr-TR"),     // new Date(): bugünün tarihi. toLocaleDateString: Türkçe tarih yazısı yapar
        yorumlar: []                                       // yeni paylaşımın yorum listesini başlangıçta boş oluşturur
    });

    if (paylasimlariKaydet(paylasimlar) === true) {        // kayıt başarılı mı diye bakar
        paylasimFormu.reset();                             // formu temizler
        paylasimFormu.hidden = true;                       // formu gizler
        paylasimlariGoster();                              // listeyi yeniler
        mesajGoster(formMesaji, "Paylaşımınız yayınlandı.", true);
    } else {
        mesajGoster(formMesaji, "Paylaşım kaydedilirken hata oluştu.", false); // kullanıcıya hata mesajı gösterilir
    }
});