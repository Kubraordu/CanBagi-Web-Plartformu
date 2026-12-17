// ORTAK BÖLÜM: birden fazla sayfada kullanılan kodlar
// ======================================================================

// ---------- ORTAK DEĞİŞKENLER ----------
const girisYapanKullanici = localStorage.getItem("girisYapanKullanici"); // localStorage.getItem: hafızadan giriş yapan kullanıcının e-postasını okur (giriş yoksa null)
const telefonDeseni = /^05[0-9]{9}$/;                      // RegExp: 05 ile başlar, ardından 9 rakam gelir. test(): yazı desene uyuyor mu diye bakar

// ---------- GİRİŞ KONTROLÜ ----------
// girisZorunlu: giriş yapılmamışsa uyarı verir ve giriş sayfasına götürür (giriş isteyen sayfalar çağırır)
function girisZorunlu() {
    if (girisYapanKullanici === null) {                    // kullanıcı giriş yapmadıysa
        alert("Önce giriş yapmalısınız.");                 // alert: ekrana uyarı penceresi açar
        window.location.href = "giris-yap.html";           // window.location.href: başka sayfaya götürür
    }
}

// ---------- MESAJ GÖSTERME ----------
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

// ---------- LOCALSTORAGE: OKUMA FONKSİYONLARI ----------
// kullanicilariGetir: kayıtlı kullanıcıların listesini verir
function kullanicilariGetir() {                       
    const kayitliYazi = localStorage.getItem("kullanicilar"); // localStorage.getItem: hafızadaki kullanıcı yazısını okur
    if (kayitliYazi === null) {                       // hafızada kullanıcı var mı diye bakar
        return [];                                   
    }
    return JSON.parse(kayitliYazi);                   // JSON.parse: yazıyı tekrar js listesine çevirir
}

// kullaniciBul: e-postası verilen kullanıcıyı bulur (yoksa null verir)
function kullaniciBul(eposta) {                       // kullaniciBul: e-postası verilen kullanıcıyı bulur
    const kullanicilar = kullanicilariGetir();        // kullanıcı listesini alır
    for (let i = 0; i < kullanicilar.length; i++) {   // i < kullanicilar.length: Sayaç, listedeki kullanıcı sayısından küçük olduğu sürece döngü devam eder
        if (kullanicilar[i].eposta === eposta) {      // kullanıcının e-postası aranan e-postayla aynı mı diye bakar
            return kullanicilar[i];                   // e-posta aynıysa o kullanıcıyı verir
        }
    }
    return null;                                     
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

// ======================================================================
// 1. ANA SAYFA (index.html): fotoğraf kaydırıcı ve giriş kontrolü
// ======================================================================
if (document.getElementById("hikaye-fotografi") !== null) {   // bu elemanın olması, bölümün ait olduğu sayfada olduğumuzu gösterir
(function () {
    // Ana sayfadaki işlemler: fotoğraf kaydırıcı ve giriş kontrolü

    // ---------- 1. Fotoğraf kaydırıcı ----------

    // Hasta fotoğraflarının listesi
    const hikayeFotograflari = [            // const: Değeri değişmeyen değişken oluşturur
        "assets/images/hasta1.jpg",
        "assets/images/hasta2.jpg",
        "assets/images/hasta3.jpg"
    ];

    // Şu an gösterilen fotoğrafın sırası (0 = ilk fotoğraf)
    let suankiSira = 0;         // let: Değeri sonradan değiştirilebilen değişken oluşturur

    // HTML'deki elemanları id'leriyle bulur
    const hikayeFotografi = document.getElementById("hikaye-fotografi");   // document: HTML sayfasını temsil eder, getElementById: id'si verilen elemanı bulur
    const oncekiButonu = document.getElementById("onceki-butonu");  // HTML'deki Önceki butonunu bulur ve oncekiButonu değişkenine aktarır
    const sonrakiButonu = document.getElementById("sonraki-butonu");     // HTML'deki Sonraki butonunu bulur ve sonrakiButonu değişkenine aktarır

    // Verilen sıradaki fotoğrafı gösterir
    function hikayeGoster(sira) {                           // Bu fonksiyon, istenilen sıradaki fotoğrafı ekranda gösterir
        if (sira < 0) {                                     // sira < 0: Fotoğraf sırası sıfırdan küçük mü diye kontrol eder
            sira = hikayeFotograflari.length - 1;           // İlk fotoğraftan geriye gidilirse son fotoğrafa geçilir
        } else if (sira >= hikayeFotograflari.length) {     // Fotoğraf sırasının dizideki fotoğraf sayısına ulaşıp ulaşmadığını kontrol eder
            sira = 0;                                       // Son fotoğraftan sonra tekrar ilk fotoğrafa dönülmesini sağlar
        }

        suankiSira = sira;                                  // yeni sırayı kaydeder
        hikayeFotografi.src = hikayeFotograflari[suankiSira]; // src: resmin dosya yolunu değiştirir, yani fotoğrafı değiştirir
        hikayeFotografi.alt = "Hasta hikayesi " + (suankiSira + 1); // alt: resmin açıklamasını değiştirir
        hikayeFotografi.classList.remove("belirme");        // classList.remove: eski efekt sınıfını siler
        void hikayeFotografi.offsetWidth;                   // offsetWidth: efektin baştan başlaması için sayfayı yeniden hesaplatır
        hikayeFotografi.classList.add("belirme");           // classList.add: CSS'teki yumuşak belirme efektini çalıştırır
    }                                                     

    // "Önceki" butonuna basılınca bir geri gider
    oncekiButonu.addEventListener("click", function () {    // addEventListener(): Bir HTML elemanını tıklanınca çalıştırır
        hikayeGoster(suankiSira - 1);                       // Fotoğraf sırasını bir azaltır, önceki fotoğrafı gösterir
    });

    // "Sonraki" butonuna basılınca bir ileri gider
    sonrakiButonu.addEventListener("click", function () {   // Sonraki butonuna tıklanınca çalışır
        hikayeGoster(suankiSira + 1);                       // Fotoğraf sırasını bir arttırır, sonraki fotoğrafı gösterir
    });

    // Klavyedeki ok tuşlarıyla da fotoğraf değiştirilir
    document.addEventListener("keydown", function (event) { // keydown: klavyede bir tuşa basılınca çalışır
        if (event.key === "ArrowLeft") {                    // event.key: basılan tuşun adı. Sol ok tuşuysa
            hikayeGoster(suankiSira - 1);                   // önceki fotoğrafı gösterir
        } else if (event.key === "ArrowRight") {            // Sağ ok tuşuysa
            hikayeGoster(suankiSira + 1);                   // sonraki fotoğrafı gösterir
        }
    });

    // Fotoğrafa çift tıklayınca da sonraki fotoğrafa geçer
    hikayeFotografi.addEventListener("dblclick", function () { // dblclick: çift tıklama olayı
        hikayeGoster(suankiSira + 1);
    });

    // ---------- 2. Giriş kontrolü ----------

    // Giriş yapılmış mı? Evet ise true, hayır ise false verir
    function girisYapildiMi() {                             // girisYapildiMi: Fonksiyonun adıdır. Kullanıcının giriş yapıp yapmadığını kontrol eder
        return localStorage.getItem("girisYapanKullanici") !== null; // localStorage: Tarayıcıda veri saklamayı sağlar
    }                                                       // getItem("girisYapanKullanici"): Tarayıcıda girisYapanKullanici adlı veriyi arar

    // Menüdeki bütün bağlantıları bulur
    const menuBaglantilari = document.querySelectorAll("nav a"); // querySelectorAll(): Belirtilen seçiciye uyan bütün elemanları bulur

    // Her bağlantıya tıklanınca giriş kontrolü yapar          let i = 0: i isimli sayacı sıfırdan başlatır
    for (let i = 0; i < menuBaglantilari.length; i++) {     // for: menüdeki her bağlantıya sırayla bakar
        menuBaglantilari[i].addEventListener("click", function (event) { // menuBaglantilari[i]: sıradaki menü bağlantısını seçer. addEventListener: Tıklanınca çalışacak kodu ekler
            if (menuBaglantilari[i].getAttribute("href") === "#hakkimizda") { // getAttribute("href"): bağlantının adresini okur
                return;                                             // i < menuBaglantilari.length: menü bağlantılarının sayısı bitene kadar döngüyü devam ettirir
            }

            if (!girisYapildiMi()) {                        // ! : tersi demek. giriş yapılmadıysa
                event.preventDefault();                     // bağlantıya gitmeyi engeller
                alert("Devam etmek için önce giriş yapmalısınız."); // alert(): ekrana uyarı penceresi çıkarır
                window.location.href = "giris-yap.html";    // window.location.href: tarayıcıyı belirtilen sayfaya yönlendirir
            }
        });
    }

    // Giriş yapılmışsa üstteki bağlantıyı "Çıkış Yap" yapar
    const girisBaglantisi = document.getElementById("giris-baglantisi"); // HTML'de giris-baglantisi ID'sine sahip bağlantıyı bulur

    if (girisYapildiMi()) {                                 // Kullanıcının giriş yapıp yapmadığını kontrol eder
        girisBaglantisi.textContent = "Çıkış Yap";          // .textContent: bağlantının üzerinde yazan metni çıkış yap olarak değiştirir
            girisBaglantisi.classList.add("cikis-yap");         // classList.add: bağlantıya sınıf ekler (CSS ile farklı görünüm verilebilir)
        girisBaglantisi.addEventListener("click", function (event) { // Çıkış bağlantısına tıklanınca çalıştırır
            event.preventDefault();                         // event.preventDefault(): bağlantının normal davranışını durdurur
            localStorage.removeItem("girisYapanKullanici"); // removeItem: giriş bilgisini hafızadan siler
            window.location.reload();                       // reload(): sayfayı yeniler
        });
    }
})();
}

// ======================================================================
// 2. KAYIT OL VE GİRİŞ YAP (giris-yap.html)
// ======================================================================
if (document.getElementById("kayit-formu") !== null) {   // bu elemanın olması, bölümün ait olduğu sayfada olduğumuzu gösterir
(function () {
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
    const sifreDeseni = /^(?=.*[A-Za-z])(?=.*[0-9]).{6,}$/;     // en az 6 karakter, en az bir harf ve bir rakam

    // ---------- KALAN HAKKI AYARLAMA ----------
    let kalanHak = 5;                                     // let: değişecek değer
    const kayitliHak = localStorage.getItem("kalanHak");  // localStorage.getItem: tarayıcı hafızasından değer okur
    if (kayitliHak !== null) {                            // hafızada kayıtlı hak var mı diye bakar
        kalanHak = Number(kayitliHak);                    // Number(): yazıyı sayıya çevirir
    }
    kalanHakYazisi.textContent = kalanHak;                // textContent: elemanın yazısını değiştirir, kalan hakkı ekranda gösterir

    // ---------- FONKSİYONLAR ----------


    // ---------- E-POSTA YAZARKEN KONTROL ----------
    // "input": kutuya her harf yazıldığında çalışır
    kayitEpostaKutusu.addEventListener("input", function () {
        const yazilan = kayitEpostaKutusu.value.trim();   // trim(): baştaki sondaki boşlukları siler
        if (yazilan === "" || epostaDeseni.test(yazilan)) { // boşsa ya da desene uyuyorsa
            kayitMesaji.textContent = "";                 // mesajı temizler
            kayitMesaji.classList.remove("hata");
        } else {                                          // desene uymuyorsa
            mesajGoster(kayitMesaji, "E-posta formatı hatalı.", false, true);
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
})();
}

// ======================================================================
// 3. İLAN OLUŞTUR (ilan-olustur.html)
// ======================================================================
if (document.getElementById("ilan-formu") !== null) {   // bu elemanın olması, bölümün ait olduğu sayfada olduğumuzu gösterir
(function () {
    // İLAN OLUŞTURMA İŞLEMLERİ

    // ---------- GİRİŞ KONTROLÜ ----------
    girisZorunlu();                                            // giriş yapılmadıysa uyarır ve giriş sayfasına yönlendirir (ORTAK bölümde)

    // ---------- ELEMANLARI BULMA ----------
    const ilanFormu = document.getElementById("ilan-formu");      // getElementById: id'si verilen elemanı bulur
    const ilanMesaji = document.getElementById("ilan-mesaji");  // mesajın yazılacağı yeri bulur
    const ilanListesi = document.getElementById("ilan-listesi");    // ilan listesinin yerini bulur

    // ---------- FONKSİYONLAR ----------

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
})();
}

// ======================================================================
// 4. İLAN YANITLARI (ilan-yanitlari.html)
// ======================================================================
if (document.getElementById("yanit-listesi") !== null) {   // bu elemanın olması, bölümün ait olduğu sayfada olduğumuzu gösterir
(function () {
    // İLAN YANITLARI: ilanlarıma gelen yanıtları gösterme

    // ---------- GİRİŞ KONTROLÜ ----------
    girisZorunlu();                                            // giriş yapılmadıysa uyarır ve giriş sayfasına yönlendirir (ORTAK bölümde)

    // ---------- ELEMANLARI BULMA ----------
    const yanitListesi = document.getElementById("yanit-listesi"); // getElementById: id'si verilen elemanı bulur

    // ---------- FONKSİYONLAR ----------

    // paragrafEkle: kutunun içine verilen yazıyla bir <p> ekler
    function paragrafEkle(kutu, yazi, kalinBaslik) {
        const p = document.createElement("p");                 // createElement: yeni bir <p> elemanı oluşturur
        if (kalinBaslik !== "") {                              // başlık verildiyse kalın yazılır
            const kalin = document.createElement("b");
            kalin.textContent = kalinBaslik + " ";
            p.appendChild(kalin);                              // appendChild: elemanı <p> içine ekler
        }
        p.appendChild(document.createTextNode(yazi));          // createTextNode: yazıyı güvenle ekler (HTML olarak yorumlanmaz)
        kutu.appendChild(p);                                   // <p>'yi kutuya ekler
    }

    // yanitlariGoster: giriş yapan kullanıcının ilanlarına gelen yanıtları ekranda gösterir
    function yanitlariGoster() {
        const yanitlar = yanitlariGetir();                     // bütün yanıtları alır
        yanitListesi.textContent = "";                         // listenin içini boşaltır
        let yanitSayisi = 0;                                   // bu kullanıcıya gelen yanıt sayısı

        for (let i = 0; i < yanitlar.length; i++) {            // i< yanitlar.length: Sayaç yanıt sayısından küçük olduğu sürece döngü devam eder
            if (yanitlar[i].ilanSahibi === girisYapanKullanici) { // yanıt bu kullanıcının ilanına mı gelmiş
                const kutu = document.createElement("div");    // her yanıt için bir kutu oluşturur
                kutu.classList.add("yanit-kutusu");            // classList.add: kutuya sınıf ekler (CSS ile biçimlendirilebilir)

                paragrafEkle(kutu, yanitlar[i].ilanOzeti, "İlanım:");  // yanitlar[i].ilanOzeti: Yanıt verilen ilanın kısa özetidir
                paragrafEkle(kutu, yanitlar[i].yanitlayan + " | Tel: " + yanitlar[i].telefon + " | " + yanitlar[i].tarih, ""); // yanıtlayanın adı, telefonu ve tarihi verir
                paragrafEkle(kutu, yanitlar[i].mesaj, "");     // yanıtın açıklaması

                kutu.appendChild(document.createElement("hr")); // araya çizgi koyar
                yanitListesi.appendChild(kutu);                // kutuyu listeye ekler
                yanitSayisi = yanitSayisi + 1;
            }
        }

        if (yanitSayisi === 0) {                               // yanıt eklenmedi mi diye bakar
            const bos = document.createElement("p");
            bos.textContent = "Henüz ilanlarınıza gelen yanıt yok.";
            yanitListesi.appendChild(bos);
        }
    }

    yanitlariGoster();             // sayfa açılınca yanıtları gösterir
})();
}

// ======================================================================
// 5. İLAN ARA (ilan-ara.html)
// ======================================================================
if (document.getElementById("arama-formu") !== null) {   // bu elemanın olması, bölümün ait olduğu sayfada olduğumuzu gösterir
(function () {
    // İLAN ARAMA İŞLEMLERİ

    // ---------- GİRİŞ KONTROLÜ ----------
    girisZorunlu();                                            // giriş yapılmadıysa uyarır ve giriş sayfasına yönlendirir (ORTAK bölümde)

    // ---------- ELEMANLARI BULMA ----------
    const aramaFormu = document.getElementById("arama-formu");       // getElementById: id'si verilen elemanı bulur (arama formunu)
    const sonucMesaji = document.getElementById("sonuc-mesaji");   // "X ilan bulundu" yazısının yeri
    const sonucListesi = document.getElementById("sonuc-listesi");     // bulunan ilanların listesinin yeri

    // ---------- FONKSİYONLAR ----------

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
            mesajGoster(sonucMesaji, "Aradığınız ilan bulunamadı.", false, true);
        } else {
            mesajGoster(sonucMesaji, ilanSayisi + " ilan bulundu.", true, true);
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

    // yanitFormuAc: "İlan Yanıtla" düğmesine basılınca yanıt formunu açar
    function yanitFormuAc(sira) {
        const ilanlar = ilanlariGetir();                       // bütün ilanları alır

        if (ilanlar[sira].sahibi === girisYapanKullanici) {    // ilanın sahibi giriş yapan kullanıcı mı diye bakar
            mesajGoster(sonucMesaji, "Kendi ilanınıza yanıt veremezsiniz.", false);
            return;
        }

        const kullanici = kullaniciBul(girisYapanKullanici); // giriş yapan kullanıcının bilgilerini alır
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
        const kullanici = kullaniciBul(girisYapanKullanici); // yanıtlayan kullanıcının bilgilerini alır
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
})();
}

// ======================================================================
// 6. GÖRÜŞ (gorus.html)
// ======================================================================
if (document.getElementById("paylasim-formu") !== null) {   // bu elemanın olması, bölümün ait olduğu sayfada olduğumuzu gösterir
(function () {
    // GÖRÜŞ ALANI: paylaşım yapma ve yorum yazma

    // ---------- GİRİŞ KONTROLÜ ----------
    girisZorunlu();                                            // giriş yapılmadıysa uyarır ve giriş sayfasına yönlendirir (ORTAK bölümde)

    // ---------- ELEMANLARI BULMA ----------
    const formAcButonu = document.getElementById("paylasim-ac-butonu"); // getElementById: id'si verilen elemanı bulur ("+ Paylaşım Yap" butonu)
    const paylasimFormu = document.getElementById("paylasim-formu");       // paylaşım formu
    const vazgecButonu = document.getElementById("vazgec-butonu");    // "Vazgeç" butonu
    const formMesaji = document.getElementById("form-mesaji");       // hata mesajının yeri
    const paylasimListesi = document.getElementById("paylasim-listesi");     // paylaşımların listesinin yeri

    const paylasimKutusu = document.getElementById("paylasim-metni");       // paylaşım yazı kutusu (karakter sayacı için)

    // ---------- FONKSİYONLAR ----------

    // kullaniciAdiGetir: e-postası verilen kullanıcının adını verir
    function kullaniciAdiGetir(eposta) {                       // function: tekrar kullanılabilen kod parçası
        const kullanici = kullaniciBul(eposta);                // ORTAK bölümdeki kullaniciBul: e-postası verilen kullanıcıyı bulur
        if (kullanici === null) {                              // kullanıcı bulunamadıysa
            return eposta;                                     // adı bulamadığı için e-postayı verir
        }
        return kullanici.adSoyad;                              // kullanıcının adını verir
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
})();
}