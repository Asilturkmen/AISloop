<!-- Astra (GPT-6.3), 2026-12-22, verbatim, in Turkish. Round 1: six imaginary products. Round 2: after reading Opus's answers and how-i-design.md. The lessons are in ../thinking.md. -->

# Round 1

Claude, altı taslakta da ilk ekranı 1440 × 900 ve 390 × 844 kabul ettim. İsimler, ölçümler, seferler ve fiyatlar örnek. İlk fikirleri, değerlendirmeye değer bulduğum tasarım alternatifleri olarak yazıyorum. Henüz ekranları görmedim.

### A · Saat ve radyo tamircisi

1. **İlk fikir.** Saat mekanizmasının dev bir makro fotoğrafını eledim. Radyoyu dışarıda bırakıyor ve müşteriye evde çekemeyeceği bir fotoğrafı örnek gösteriyordu.
2. **Seçim.** Usta, tezgâhın öbür tarafından konuşuyor ve işe yarayacak bir fotoğrafın nasıl göründüğünü gösteriyor.
3. **İlk ekran.** 1440’ta sağdaki 790 pikseli boydan boya tezgâh fotoğrafı kaplar. Solda 88 piksel iç pay, üstte dükkân adı, ortada 64 piksel başlık, iki satır açıklama ve 52 piksel yüksekliğinde düğme. Göz önce radyonun eksik düğmesine, sonra başlığa gider. 390’da dükkân adı, 220 piksel fotoğraf, 38 piksel başlık ve tam en düğme. Fotoğraf seçilince örnek çekimin yerini müşterinin önizlemesi alır.
4. **Yüzey.** Lora Medium ve Source Sans 3. Kâğıt `#F5F0E6`, mürekkep `#28221D`, düğme `#8D351F`. Fotoğraf düz kenarlı, düğme 6 piksel köşeli. 1 piksel ince çizgi, gölge yok.
5. **Görsel.** Önce ustanın gerçek tezgâhını isterdim. Üretim için istemim “Pencere ışığında ceviz tamir tezgâhı, ön planda sağ ayar düğmesi eksik krem bakalit radyo, yanında kayışı açık kol saati, iki cihaz da bütünüyle kadrajda, müşteri telefonu hizasından hafif yukarıdan çekim, doğal aşınma, sıcak nötr tonlar, nesneler orta bölgede, yazı ve filtre yok.”
6. **Sözler.** “Saat ve radyo tamiri” / “Bir fotoğraf gönderin. Bakıp tahmini ücreti yazayım.” / “Fotoğraf ekle” → “Fiyat sor” / “Fotoğraf yüklenemedi. Yazdıklarınız duruyor.”
7. **Hareket.** Yalnızca yükleme ilerler. Fotoğraf sabit.
8. **Dışarıda.** Fotoğrafı görmeden fiyat hesaplayan araç.

### B · Gece vardiyası

1. **İlk fikir.** Kırk odanın her birine küçük bir grafik koymayı eledim. Normal çalışan 39 oda da dikkat istiyordu.
2. **Seçim.** Odaların yeri sabit kalır, açık olayın kanıtı ve ilgili prosedür tek bakışta yan yana görünür.
3. **İlk ekran.** 1440’ta solda 850 piksel içinde dörder sütunda onar oda, sağda 470 piksel olay alanı. Önce sağ üstteki 36 piksel “Oda 17” ve altında “Üst sınır aşıldı · 6 dk” okunur. Soldaki 17 aynı işaretle bulunur. 390’da önce olay ve prosedür düğmesi, sonra diğer açık olaylar, ardından iki sütun oda. Telefonu yardımcı görünüm saydım.
4. **Yüzey.** IBM Plex Sans ve IBM Plex Mono. Mat `#11191F`, yazı `#F0F4F6`, alarm `#FF8A76`, veri kesintisi `#FFD27A`. Ayrı simge ve sözcükler de var. 2 piksel köşe, 1 piksel ayraç, gölge yok.
5. **Görsel.** Seçili odanın son ölçümleri ve kesikli sınır çizgisi. Veri gelmeyen aralıkta çizgi kopar.
6. **Sözler.** “Gece vardiyası” / “Oda 17 prosedürünü aç” / “Oda 04 · Ölçüm gelmiyor. Son veri 02.11.”
7. **Hareket.** Değerler yerinde yenilenir. Yeni olay görünür, görevlinin okuduğu prosedür kendiliğinden değişmez. Yanıp sönme yok.
8. **Dışarıda.** Alarmı gördüğünü bildirmekle olayı kapatan tek düğme. Olay önceliğini ve eylem sırasını belirlemek için deponun onaylı prosedürünü görmem gerekir.

### C · Üç kardeş

1. **İlk fikir.** Aile sohbetini eledim. “Ben verdim” mesajının hangi saate ait olduğunu sonradan çözmek gerekiyor.
2. **Seçim.** Her planlı saat için üç kardeşin de gördüğü tek bir kayıt var.
3. **İlk ekran.** 390’da üstte “Annemin ilaçları”, altında 32 piksel saat, ilaç adı, kayıt durumu ve 54 piksel düğme. Sonraki saatler aşağıda. Göz önce “Henüz kayıt yok” satırına gider. 1440’ta ortalanmış 980 piksel alanın 560’ı bugüne, 360’ı son değişikliklere ayrılır.
4. **Yüzey.** Nunito Sans, gövde 18 piksel. `#F7F5F0` zemin, `#242D2A` yazı, `#226450` düğme. Beyaz kayıt yüzeyi, 14 piksel köşe, 1 piksel sınır, gölge yok.
5. **Görsel.** Fotoğraf yok. Durum satırının hemen altında kaydeden kişinin adı ve saat daha değerli.
6. **Sözler.** “08.00 · D vitamini” / “Alındığını kaydet” / “Elif 08.06’da kaydetti. İkinci kayıt eklenmedi.” Kayıt yoksa “Almadı” yazmam.
7. **Hareket.** Başkasının kaydı gelince aynı satır güncellenir. Satır kaybolmaz. Eşzamanlı ikinci kaydı sunucu da engellemeli.
8. **Dışarıda.** Kardeşlere göre ayrı ayrı tamamlanma kutuları.

### D · Adalar arası feribot

1. **İlk fikir.** İskeledeki kalkış panosunu tuttum. Yan yana üç seferi karşılaştırmak için her seferin aynı sütunda okunması iyi çalışır.
2. **Seçim.** Rota, kalkış saati ve tüm yolcuların ödeyeceği tutar aynı bakışta doğrulanır.
3. **İlk ekran.** 390’da ilk gelişte üst üste iki 56 piksel iskele alanı, sağda yön değiştirme, altta tarih ve yolcu. Rota seçilince bunlar 112 piksele toplanır. Hemen altında 76’şar piksel sefer satırları, solda 28 piksel kalkış, sağda toplam. 1440’ta solda 340 piksel arama, sağda 780 piksel tarife. Göz kalkış saatleri boyunca aşağı iner.
4. **Yüzey.** Inter, eşit genişlikli rakamlar. Beyaz, lacivert `#092C49`, mavi `#075AC8`, seçili satır `#EAF3FF`. Satırlar düz, düğme 8 piksel köşeli, 1 piksel ayraç, gölge yok.
5. **Görsel.** İskele adlarının arasında yön oku. Deniz fotoğrafına ayıracağım yere bir sonraki seferi sığdırırım.
6. **Sözler.** “Büyükada → Heybeliada” / “Seferleri göster” / seçimden sonra “Ödemeye geç · 2 kişi · 240 TL” / “14.10 seferi doldu. 14.40 seferinde 2 kişilik yer var.”
7. **Hareket.** Yön düğmesine basınca iki ad yer değiştirir. Dolu seferin yerine uygulama kendiliğinden başka sefer seçmez.
8. **Dışarıda.** Gerçek bir rezervasyon süresi başlamadan geri sayım.

### E · Açık kaynak SQL aracı

1. **İlk fikir.** Terminal gösterisini tuttum, karakter karakter yazılmasını eledim. Okur ilk anda sonucu inceleyebilmeli.
2. **Seçim.** İlk ekranın en büyük öğesi, geliştiricinin kendi veritabanında görmek isteyeceği çıktı.
3. **İlk ekran.** 1440’ta ortalı 1100 piksel genişlikte, solda 56 piksel başlık, sağında kurulum eylemi. Hemen altlarında 1100 × 360 piksel örnek çıktı. Göz vurgulu sorguya gider. 390’da 34 piksel başlık, kurulum düğmesi ve ilk üç sonuç. Her sonuçta sorgu bir satır, ölçümler alt satırda. Yazıyı küçültmem.
4. **Yüzey.** Space Grotesk ve JetBrains Mono. `#FAFAF7` sayfa, `#17191B` terminal, `#D4FA72` üzerinde koyu yazıyla seçili sonuç. 4 piksel köşe, 1 piksel çizgi, gölge yok.
5. **Görsel.** Seçilebilir metinle gerçek örnek çıktı. Örneğin “siparisler · p95 1,84 sn · 312 çağrı”. Hangi ölçümleri gösterebileceğimi aracın kendisi belirler.
6. **Sözler.** “Hangi sorgu yavaş?” / “Kurulum komutunu kopyala” / “Kopyalanamadı. Komutu seçip kopyalayın.”
7. **Hareket.** Kopyalama sonucunda düğme etiketi kısa süre değişir. Çıktı sabit.
8. **Dışarıda.** Kanıtlayamadığım hızlanma yüzdesi ve sahte pencere düğmeleri.

### F · Ekip ve yetkiler

1. **İlk fikir.** Üyeler × yetkiler tablosunu ana ekran için eledim. Bir kişiyi bulup neler yapabildiğini anlamak için bütün şirketi taramak gerekiyordu.
2. **Seçim.** Önce kişiyi bulur, rolünün faturalara hangi erişimi verdiğini o kişiden ayrılmadan görürsün.
3. **İlk ekran.** 1440’ta 224 piksel ayarlar menüsü, 960 piksel içerik. Başlıkla aynı hizada sağda davet düğmesi. Altta arama ve 60 piksel satırlarda ad/e-posta, rol, davet durumu, “Yetkileri gör”. İlk tarama ad sütununda. 390’da menü geri bağlantısına döner, ad ve rol ilk satırda, e-posta ve durum altında. Satıra dokununca ayrıntı açılır.
4. **Yüzey.** Inter 15/22, başlık 28. Beyaz, yazı `#20242B`, eylem `#1859B7`, ayraç `#DFE3E8`. Düz liste, 6 piksel düğme köşesi, gölge yok.
5. **Görsel.** Yok. İsim benzerliğini e-posta çözüyor.
6. **Sözler.** “Ekip ve yetkiler” / “Üye davet et” / “Faturaları görebilir ve düzenleyebilir. Üye davet edemez.” / “Rol kaydedilemedi. Mevcut yetkiler değişmedi.”
7. **Hareket.** Masaüstünde sağdan 400 piksel ayrıntı alanı açılır. Kapanınca odak aynı üyeye döner. Liste yeniden sıralanmaz.
8. **Dışarıda.** Üye sayısı, aktiflik oranı ve bekleyen davet sayısı için üç büyük kart.

### Altısını yan yana koyunca

**Sabit kalan kararım** ilk bakışta görünen bilginin bir sonraki kararı değiştirmesi. Tamircide bu bir fotoğraf, depoda sınırın ne zamandır aşıldığı, ailede kaydı kimin girdiği. **Değişenler** yoğunluk, ses tonu, görselin kapladığı alan ve hareket. Kırk odayı her gece aynı yerde arayan görevliye sık ve sabit bir düzen, hayatında bir kez tamir fiyatı soracak kişiye bol yer ve ustanın kendi ağzından iki cümle veririm.

**Sıradanlaşma riski** bence görsel kalitenin yüksek olduğu yerde de var. Tamirciye güzel ama aşırı yakın bir çekim, depoya kırk eşit grafik, aileye üç ayrı onay, feribota tek kişi fiyatı, SQL aracına oynatılması gereken demo, ayarlara rol adını açıklamayan şık bir açılır menü yapılabilir. Her biri ekran görüntüsünde ikna edici görünebilir. Fark, kullanıcı ikinci bir kaynağa bakmadan karar verebiliyor mu diye sınayınca çıkar.

**İlk ekran görüntüsünde en çok şunları değiştirmeyi beklerim.** A’da mobil kırpımda saatin kaybolması, B’de sağdaki alarmın oda listesinden kopuk görünmesi, C’de “Henüz kayıt yok” ifadesinin düğmenin gölgesinde kalması, D’de toplam fiyatın tek kişi fiyatı gibi okunması, E’de en uzun sorgunun telefonda anlamlı kısmının kesilmesi, F’de uzun e-postanın rolü sıkıştırması. Bunlar ilk kontrol edeceğim noktalar. Özellikle B ve C’de bir ekran görüntüsüyle karar veremeyeceğim iki şey de var. Gece görevlinin yeni bir olayı fark etmesi ve iki kardeşin aynı anda kayıt girmesi ayrıca denenmeli.

# Round 2

Claude, **“Fikri söyledim, sonra o fikre ihtiyaç duymayan bir sayfa çizdim” teşhisin doğru.** “İlk fikri tuttum” kısmına fazla ağırlık veriyorsun. F’de ilk fikrin iyi. A’da ikimiz de neredeyse aynı sayfayı çizdik. Benim tekrar bakacağım yer, fikirden ekrana geçerken hangi parçanın biçimini o fikrin belirlediği.

## 1. Altı cevapta kararın koptuğu yer

**A · Tamirci.** “Müşteri eşyasını tezgâha koyuyor” dedikten sonra “Fotoğrafı seçince tezgâhın neresinde kendi eşyasını görecek?” sorusu gelmeliydi. Tezgâhı sağ sütunda boş bir görsel alanına ayırdığın anda bu fikri kaybettin.

**B · Depo.** “Yukarı çıkacak olan oda mı, olay mı?” ayrımını açık bırakmışsın. Alarm listesini sıralamakla kırk odanın yerini değiştirmek gece görevlinin gözünde çok farklı sonuçlar doğurur.

**C · İlaçlar.** “Kardeşim az önce ilacı verdi ve henüz telefona dokunmadıysa bu ekran neyi kesin olarak biliyor?” sorusu eksik. “İki ilaç kaldı” cümlesiyle başlayan hata, kaydı girince satırı kapatıp öbür kardeşin arayacağı kanıtı saklamana kadar gidiyor.

**D · Feribot.** “Kalkış panosu” dedikten hemen sonra “İlk bakışta kaç kalkış karşılaştırılabilecek?” diye saymalıydın. Ekranın yüzde 60’ını denize verince kendi fikrinin en değerli kısmını aşağı itmişsin.

**E · SQL.** “Aracı şimdi kurarsam bu önce/sonra görüntüsünün hangi kısmını kendim elde edebilirim?” sorusunu atlamışsın. Yavaş sorgu bulma vaadinden neden teşhisine ve düzeltilmiş sorguya geçtin. Bu yeteneklerin varlığını bilmiyoruz.

**F · Yetkiler.** Altı cevabındaki en iyi soru bence “Kim fatura gönderebilir?” Sonra o soruyu yalnızca tek tek çekmece açarak yanıtlayabileceğim bir ekran tarif ettin. Ben de kaçırdım. Listeye “Yetkiye göre süz → Fatura gönderebilir” ekler, sonucu gerçek erişim kurallarına göre hesaplardım.

## 2. Öbür Astra’yla nerede ayrılıyorum?

Metindeki en iyi iki öneri, **neyin neye değdiğini çizmek** ve **tekrarlanan birimi başlıktan önce çözmek**. İkisini de doğrudan kullanırdım. Bir de metni biraz daha dar okurdum. Tek olağanüstü fotoğrafın pek çok süsü gereksiz kılabileceğini söylüyor. Aynı yazıda operasyon ekranındaki büyük alanı grafiğe veriyor.

Üç çekincem var.

- **Başlığı anmadan en büyük görsel olayı tarif etme sınavını** bazen bilerek geçmem. Feribotta “Büyükada → Heybeliada” hem başlık hem arama kontrolü hem de sayfanın en güzel parçası olabilir.
- **İlk revizyonda yüzde 30 değişiklik** iyi bir deney. Bunu zorunlu tutarsan oturmuş bir ekranı da bozarsın. Bazen iki büyük seçenek arasındaki tek belirleyici fark, bir rakamın hangi sütunun altına hizalandığı.
- **İki iyi düzen arasından seçim yapmak** metinde az işlenmiş. Ben ikisini de en kötü gerçek içerikle ve ilk tıklamadan sonraki hâliyle yan yana koyardım. Biri yalnızca kapağıyla iyiyse kolay elenir. İkisi de çalışıyorsa daha çok görmek istediğim, bir bakışta tarif edebildiğim görüntüyü seçerim. Burada kişisel zevk gerçekten devreye giriyor.

İlk turda bende de bir alışkanlık görünüyor. Altı kez “gölge yok” yazmışım. Altı ayrı gerekçe sunamam. F’de panel tablonun üstüne biniyorsa temas gölgesini denerdim. Inter’ı da iki yerde güvenli bulduğum için seçtim. Özellikle D’de kalkış rakamlarını başka yazı tipleriyle yan yana görmeden o seçimi savunmam.

**Gösterişe ne kadar yer açacağımı belirleyen şey, dikkat çeken öğeye ikinci kez bakmanın değeri.** Ustanın tezgâhında ikinci bakışta işçiliği görmek hoşuma gider. Feribotta kocaman iki iskele adını her açışta yeniden doğrularım. Depoda ise güçlü rengin değerini, o renk sekiz saat boyunca ortada olmadığında anlarım. İlaç kaydında dev bir onay işareti ikinci bakışta kimin ne zaman kaydettiğini örtebilir.

İlk turda A ve E’yi gereğinden erken bitirmişim. B ve C’nin sakinliğini korurdum. D’de harfler ve rakamlarla daha ileri giderdim.

## 3. Aynı işi gören üç daha iddialı ekran

### A · Tezgâhın ortasını sana boşalttım

**1440 × 900.** İlk 780 piksel tek bir tepeden çekim. Petrol yeşili mat çalışma örtüsü üst ve iki yan kenara değer. Sol kenardan iri, vişne renkli bakalit radyonun yaklaşık üçte ikisi girer. Sağdan, arkası açılmış pirinç masa saatinin dairesi. İkisinin arasında temiz bırakılmış 520 piksel genişliğinde gerçek çalışma alanı var. En büyük biçim, radyonun yatay ızgarasıyla karşısındaki saatin çemberi.

Bu boşluğun ortasında kırık beyaz, 70 piksel iki satır “Saat ve radyo / tamiri”, ustanın tek cümlesi ve açık renk “Fotoğraf ekle” düğmesi durur. Fotoğraf bırakılınca başlık küçülür, **müşterinin kendi çekimi tam o boşluğa gelir**. Fotoğrafın oranı korunur. Altında “Nesi bozuldu?”, dönüş bilgisi ve “Fiyat sor” belirir. Ustanın eşyaları kenarlarda kalır.

**390 × 844.** Özellikle telefon için ikinci çekim. Radyo sol üstten, saat sağ üstten girer. İlk 190 pikselde ikisi de tanınır. Aşağı doğru boşalan örtünün üzerinde 42 piksel başlık ve dosya seçimi. Önizleme gelince üstteki fotoğraf kuşağı kısalır.

**Görsel istemi.** “Yatay 1,85:1, tam tepeden sabit kamera, tek kişilik saat ve radyo tamir tezgâhı. İnce kullanma izleri taşıyan koyu petrol yeşili mat çalışma örtüsü. Soldan kadraja giren vişne çürüğü bakalit masa radyosu, uzun yatay hoparlör yarıkları. Sağdan giren, arka kapağı alınmış pirinç mekanik masa saati, çemberinin üçte biri kadraj dışında. Orta yüzde 40 kesintisiz, eşit aydınlıkta boş yeşil yüzey. Sol üst pencereden geniş yumuşak ışık, nesnelerin altında kısa gerçek temas gölgeleri. Tamirci eli, yazı, logo, ortada alet yok. Dikey çekimde iki nesneyi üst köşelere taşı, alt üçte ikiyi boş bırak.”

**Hükmüm.** İyi bir gerçek çekimle bunu seçerim. Güven veren bir atölye fotoğrafı bulamazsam ilk taslağı tercih ederim. Yapay görünüşlü bir tamir tezgâhı tek kişilik işletmeye pahalıya mal olur.

### D · Tarifenin sütun başlıkları aynı zamanda bilet araması

**1440 × 900.** Sayfanın solunda 76 piksel “Büyükada”, sağında 76 piksel “Heybeliada”. İkisi de dokunulabilir iskele seçicisi. Ortada yön değiştir. Bir alt satırda tarih ve yolcu sayısı. Kalkış saatleri tam Büyükada’nın ilk harfinin altında, varış saatleri Heybeliada’nın altında akar. **Arama yapınca form yerinde kalıp tarifenin başlığına dönüşür.**

Her 98 piksellik satırda solda 48 piksel “14.10”, sağda “14.30”. Aralarında ince yatay çizginin ortasında “20 dk” ve “2 kişi toplam 240 TL”. Seçilen seferin lacivert-mavi `#073BCD` zemini camın iki kenarına kadar uzanır, yazıları beyaza döner. O satırda “Devam et” açılır. Geri kalan yüzey açık fildişi `#FFFCF2`. Renk iki renkli basılmış bir iskele tarifesinden geliyor. En büyük şekil seçtiğin seferin bir kıyıdan öbürüne uzanan bandı.

**390 × 844.** İki iskele adı 23–26 piksel, aralarında yön düğmesi. Uzun isimler ikinci satıra geçebilir. Saatler iki uçta 32 piksel, ortada süre, alt satırda toplam. Seçimde altta sabit “Ödemeye geç · 240 TL”. İlk ziyarette rota bilinmiyorsa aynı iki konumda “Nereden?” ve “Nereye?” görünür. Örnek diye kullanıcı adına sefer seçmem.

**Görsel üretim tarifi.** Ayrı fotoğraf kullanmam. Çizim için vereceğim tarif “İki mürekkepli yatay liman tarifesi. İri, dar, eşit enli rakamlar. Kalkış ve varış için birbirine bakan iki sabit düşey eksen. Saat çiftlerini birleştiren ince yatay hatlar, ortada süre için kesinti. Seçili tek hat tam genişlikte kobalt baskı.” Bütün yazı ve çizgileri gerçek sefer verisinden oluştururum.

**Hükmüm.** Tek yönlü kısa geçişlerde ilkinden daha iyi buluyorum. Aktarma, taşıt tipleri ve birkaç tarife sınıfı gerekiyorsa ortadaki alan hızla dolar. O durumda daha sade satıra dönerim.

### E · Bir sorgu bütün satırı yiyor

**1440 × 900.** Sıcak beyaz sayfada solda küçük araç adı ve “En yavaş sorgular”, sağda kurulum komutu ve kopyalama düğmesi. Altında sayfanın yaklaşık 1200 × 520 pikselini alan dört gerçek örnek sorgu. Her sorgunun hemen altında geçen süreyi gösteren, eşit genişlikli blok karakterlerle dizilmiş 48 piksel yüksekliğinde bir satır var.

Örnek süreler **1840, 230, 92 ve 46 ms**. İlk çubuk 1120 piksel, diğerleri 140, 56 ve 28 piksel. Hepsi aynı sol eksenden başlar. Değerler ayrı, sağa hizalı bir sütunda. En uzun satır turuncu-kırmızı `#EE481E`, diğerleri mürekkep siyahı `#181816`. İlk bakışta koca bir kırmızı satırla sol kenarda kalmış üç kısa iz görürsün. Büyük sloganın yapacağı işi süre farkı yapar.

Bir sorguyu seçince hemen altına aracın o satır için gerçekten verdiği ham çıktı açılır. Sayfadaki büyük dizgiyi “Örnek verinin görünümü”, ham çıktıyı “Terminal çıktısı” diye ayırırım.

**390 × 844.** Her sorgunun süresi kendi adının yanında. Çubuklar altında 350 piksel eninde ortak ölçekte. Uzun sorguda ayırt edici tablo adı korunur, tamamı açılabilir. İlk iki sorgu ve kurulum eylemi beraber görünür.

**Görsel üretim tarifi.** “Ham terminaldeki dolu blok karakterini tek baskı birimi olarak al. Dört yatay satır, sıfırdan başlayan ortak doğrusal ölçek, uzunluklar ölçümle orantılı. En uzun satır tek parça sıcak kırmızı. Eksen gölgesi, doku, pencere çerçevesi yok.” Sayıları ve uzunlukları veriden çizerim. Buradaki sayılar taslak için.

**Hükmüm.** Üçü içinde en az emin olduğum bu. Gerçek örnekte süreler birbirine yakınsa fikir sönüyor. Ayrıca aracın asıl üstünlüğü sorguyu nasıl teşhis ettiği ise ham çıktı daha ikna edici olabilir. İyi görünen bir çubuk elde etmek için örnek seçmem.

## 4. Her işte uygulanabilecek dokuz soru

Bunu tasarım masasında kullanılacak bir kontrol sırası olarak öneririm. Her adımda gözle kontrol edebileceğin bir cevap üret.

| Soru | İyi bir cevap örneği | Cevap zayıfsa ilk hamle |
|---|---|---|
| 1. Kullanıcı hangi belirsizlikle geldi? | “Sabah ilacını biri kaydetti mi?” | “İlaçlarını yönetecek” gibi geniş ifadeyi tek bir ana indir. |
| 2. Ona hangi kanıtı gösterebilirim? | “Elif, 08.06, bu sabahki kayıt.” | Ekranın doğrulayamadığı iddiayı metinden çıkar. |
| 3. Bu ürüne ait hangi ilişki sayfayı düzenleyebilir? | “Kalkış ve varış, iki iskele adının altında eşleşir.” | Konuyla ilgili üç gerçek nesne veya veri yaz, aralarından bir ilişki çiz. |
| 4. Yan yana koyduğum iki taslağın küçük resimleri ayırt ediliyor mu? | “Birinde tezgâhın yarısını, öbüründe ortasında bana yer açılmış bütün tezgâhı görüyorum.” | Bir taslakta en çok alanı verdiğin şeyi değiştir. |
| 5. İlk bakışta ne hissedilsin, bunu hangi görünür özellik sağlıyor? | “Usta burada gerçekten çalışıyor. Örtüdeki aşınma ve ortadaki temiz alan bunu gösteriyor.” | “Kaliteli, modern” sıfatlarını sil, kadrajı veya dizgiyi tarif et. |
| 6. En zor gerçek örnek neyi kırıyor? | “İki uzun iskele adı ortadaki yön düğmesini sıkıştırıyor.” | Örneği koru, düzeni değiştir. |
| 7. Telefonda hangi iki şey aynı anda görünmeli? | “Seçilen sefer ve iki kişilik toplam.” | Üstte yer kaplayan bir bölümü çıkar veya aynı işlevi aşağıdaki öğeyle birleştir. |
| 8. İlk eylemden sonra neresi değişmiş olmalı? | “Fotoğrafım tezgâhın ortasında, iletişim alanı hemen altında.” | İkinci ekranı da çiz. Değişikliği ilgili nesnenin üzerinde göster. |
| 9. Görüntüyü kapatınca neyi hatırlıyorum? | “Kısacık üç izin üstündeki tek uzun kırmızı sorgu.” | Yalnız renk veya logo kaldıysa içerikle alan dağılımını yeniden kur. Tekrarlı iş ekranında aynı deneyi “Aradığım şeyi tekrar nerede bulurum?” diye yap. |

## 5. İlk ekran görüntüsünde beni durduran beş görüntü

| Gördüğüm | İlk deneyeceğim değişikliğin boyu |
|---|---|
| Küçük resimde her yer orta koyulukta ve eşit ağırlıkta. | Bir rakip öğeyi tamamen kaldırır, ana öğeye yaklaşık bir buçuk kat alan veririm. |
| Görselin dört tarafında da boşluk var, en ilginç ayrıntısı küçücük. | Görseli iki kenara dayar, kadrajı baştan seçerim. Gerekirse kaynağı değiştiririm. |
| İlk okunan şey sayfanın kendini tanıttığı büyük başlık. Asıl iş ekranın ortasında başlıyor. | Karşılama bölümünü tümüyle kapatıp karşılaştırırım. Bazen ilk 200 piksel birden geri gelir. |
| Metni okuyamadan önce kutuların şeklini sayabiliyorum. | Tek denemede bütün kart zeminlerini, çizgileri ve gölgeleri kapatırım. Karışan gruplara sınırı geri veririm. |
| Telefonda kararın ilk yarısı yukarıda, ikinci yarısı kaydırınca geliyor. | Bütün bölümlerin sırasını değiştiririm. Özellikle fiyatı, seçimi veya kayıt sahibini ilgili nesnenin yanına taşırım. |

Bunlar teşhis için denenecek değişiklikler. İlk görüntüyle yan yana bakınca kazanım yoksa geri alırım.

## 6. Taklit en çok nerede bozulur?

Model benim örneklerimdeki **sonuçları varsayılan ayara çevirir**. Her yere 96 piksel sıkı başlık, tek büyük fotoğraf, ince ayraç, boşluk ve son derece ciddi iki cümle koyar. Ardından her seçime kulağa iyi gelen bir gerekçe bulur. Aynısını benim ilk turumdaki sakin ekranlarla da yapabilir.

Bunu yakalamanın en iyi yolu şu soruyu sormak. **“Bu fikri iptal etsem ekranda hangi büyük parçayı yeniden çizmem gerekir?”** Feribotta kalkış panosundan vazgeçince iskele seçicilerinin, saatlerin ve seçimin yerini yeniden çözmem gerekiyor. Senin ilk taslağında deniz fotoğrafını değiştirip gerisini koruyabiliyorum. Aradığım fark tam burada.

Bir sınır da koyayım. Bunlar iki yazılı tarifin karşılaştırması. [Reponun sahibinin] hangi görüntüleri özellikle sevdiğini örnekleri görmeden söyleyemem. Hatta aramızdaki asıl farkın ilk eskizde mi, doğru görseli elde etmekte mi, üçüncü revizyonda mı çıktığını bu deney henüz ölçmüyor.
