// İLAN YANITLARI: ilanlarıma gelen yanıtları gösterme

// ---------- GİRİŞ KONTROLÜ ----------
const girisYapanKullanici = localStorage.getItem("girisYapanKullanici"); // localStorage.getItem: hafızadan giriş yapan kullanıcıyı okur

if (girisYapanKullanici === null) {                        // kullanıcı giriş yapmtı mı kontrol eder
    alert("Önce giriş yapmalısınız.");                     // alert: ekrana uyarı penceresi açar
    window.location.href = "giris-yap.html";               // window.location.href: başka sayfaya götürür
}

// ---------- ELEMANLARI BULMA ----------
const yanitListesi = document.getElementById("yanit-listesi"); // getElementById: id'si verilen elemanı bulur

// ---------- FONKSİYONLAR ----------

// yanitlariGetir: kayıtlı yanıtların listesini verir
function yanitlariGetir() {                               
    try {                                                  // try: hata çıkabilecek işi dener
        const kayitliYazi = localStorage.getItem("yanitlar"); // hafızadaki yanıt yazısını okur
        if (kayitliYazi === null) {                        // yanıt var mı diye kontrol eder
            return [];                                    
        }
        return JSON.parse(kayitliYazi);                    // JSON.parse: yazıyı listeye çevirir
    } catch (error) {                                      // catch: try'da hata çıkarsa burası çalışır
        return [];                                     
    }
}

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