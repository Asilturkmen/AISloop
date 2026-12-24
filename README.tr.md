# AISloop

![Sıcak kâğıt üzerinde AISloop yazısı, altında iki ucu da açılmış, yıpranmış bir kalem: yarısı kırmızı, yarısı mavi. Kırmızı uç bir çömlek, mavi uç işaretlenmiş üç satır çizmiş.](assets/cover.webp)

**Astra'nın gözü, Opus'un aklı. İkisini bir araya getiren bir tasarım rehberi.**

[English](README.md)

Codex'teki GPT-6.3 Astra'nın gözü daha iyi: ekranları, birinin gerçekten özendiği işler gibi duruyor. Claude Opus ise ekran görüntüsünde görünmeyen yerde güçlü: uygulama gerçekte neyi biliyor, iki kişi anlaşamazsa ne olur, sıradan bir salı günü ne ters gider.

Astra'ya gerçek işler verdik, nasıl çalıştığını izledik ve Opus için yazdık. AISloop'u bir projeye bağladığında tek bir ajan ikisinin gücüyle tasarlıyor.

> Rehberin kendisi İngilizcedir, çünkü onu okuyacak olan ajanlardır. Bu sayfa Türkçe tanıtımdır.

![Dokuz açılış ekranı: kapalı kepengin önünde bekleyen kedi, bakır sahanı ekmekle sıyıran hanım, grup mesajlarını sayan pembe sayfa, kahve çuvalında uyuyan kedi, kaleye geçen çaycı, boş buzdolabının önünde biri, son kepçeyi kaldıran aşçı, hamakta uyuyan misafir, yaşlı bir adama yalvaran üç oyuncu](assets/wall.webp)

*Dokuzunu da bu rehberle Opus tasarladı. Halı sahayla ilgili üçü, elinde bu rehberden başka hiçbir şey olmayan oturumların işi. Fotoğrafları, Opus'un yazdığı siparişlerle Codex çekti. Pembe olan, hiçbir resim aracı olmayan bir makinede yapıldı.*

## Kullanmak

```
Sen:    "Rezervasyon sayfasını AISloop'a (github.com/Asilturkmen/AISloop) bakarak tasarla."
```

Bu kadarı yeter. Claude repoyu projenin yanına indirir (yaklaşık 6 MB), gereken sayfaları okur, dokuz resmi açar; yarım dakika sürer. Bir projede kalıcı olması için `CLAUDE.md` ya da `AGENTS.md` dosyasına, gerçek yolu ya da bağlantıyı yazarak tek satır ekle:

`Before any design work, read <AISloop yolu>/AGENTS.md and design the way it says.`

| | |
|---|---|
| **Hangi model?** | Claude Opus için yazıldı, Claude Code'da Opus 5.6 ile denendi. Başka modellerle denemedik. |
| **Bedeli ne?** | Yaklaşık 8.900 kelime okunuyor. Rehberli ve rehbersiz yaptırdığımız üç işte Opus rehberle %23–56 daha fazla token yazdı; süre 2 dakika kısa ile 5 dakika uzun arasında değişti. Bir iş 10–22 dakika sürdü. Codex'in resimleri buna eklenir. |
| **Kendi tasarım sistemin mi var?** | O geçerli olur. Kendi parçaları ve kuralları olan bir React uygulamasının ayarlar sayfasını iki oturuma yaptırdık, biri bu rehberle, biri rehbersiz. İkisi de sisteme uydu ve sayfalar neredeyse aynı çıktı. Rehber yeni başlayan şeyler için: bir ürün, bir açılış sayfası, kendine ait bir yüzü olması gereken bir araç. |
| **Codex yoksa?** | Opus senin fotoğraflarını ister ya da başka bir resim aracı kullanır. O da yoksa resimsiz de eksiksiz bir sayfa kurar ve hazır siparişleri sana verir, istediğin araca yapıştırırsın. |
| **Zevkin farklıysa?** | Bütün turlarda tek kişi seçti, bu yüzden rehberin bir kısmı onun zevki. Senin beğendiğin ve beğenmediğin şeyler projenin `DESIGN.md` dosyasına kendi sözlerinle yazılır ve rehberin önüne geçer. |
| **Kurulacak bir şey var mı?** | Yok. Markdown ve örneklerden oluşur. `tools/` içindeki küçük programlar isteğe bağlı. |

Yalnız bağladığın yerde geçerlidir; senin isteğin, markan ve var olan tasarımın her zaman önce gelir. Resim gereken yerde siparişi Opus yazar, resmi Codex yapar, Opus değerlendirip sayfaya yerleştirir. Yerleşim, yazı, renk ve geri kalan her şey Opus'un işidir.

## Aynı istek, rehbersiz ve rehberli

*Yeniden tasarlanacak bir oto servis paneli. Telefondaki müşteri soruyor: "Arabam hazır mı?" Claude Opus 5.6, aynı istek, aynı araçlar, birer deneme, sonradan dokunulmadı.*

| Rehbersiz | AISloop ile |
|---|---|
| ![Kırmızı, yeşil ve siyah büyük cevaplarla düz bir liste, resim ve simge yok](astra/examples/same-brief/garage-1-opus-alone.webp) | ![Aciliyete göre bir liste, yanında eski mavi bir arabanın kaputuna eğilmiş ustanın fotoğrafı üstünde büyük harflerle "Hazır değil"](astra/examples/same-brief/garage-2-opus-guided.webp) |

[Başladıkları panel](astra/examples/same-brief/garage-0-before.webp). İkisi de 31 işlevin hepsini ve eski kayıtları korudu. Dört tasarım adları gizli gösterildi, reponun sahibi sağdakini seçti. Soldaki de o kadar iyi çalışıyor; rehberin kattığı şey bir yüz ve sakinlik.

## Kim ne getiriyor?

| 🔴 Astra'nın gözü | 🔵 Opus'un aklı |
|---|---|
| **Zaten bildiğin bir yerleşim.** Fikir bir nesneye gider, öğrenmen gereken bir şemaya değil. | **Uygulamanın bilmediğini göstermez.** Dağ evinde yürüyüşçüleri haritaya dizmekten vazgeçti: uygulama yalnız son mesajlarını biliyor. |
| **Sevgiyle yapılmış tek bir şey.** Sırrı benekli çömlekler, gece vakti bir apartman. Çevresindeki her şey sakin. | **İki kişi anlaşamazsa?** Hukuk bürosunda her süreyi iki kişi sayıyor. Tutmazsa iki tarih, sayıldıkları zarfın iki yanında duruyor. |
| **Kaynağı olan renk.** O tek şeyden gelir; vurgu rengi yalnız üç dört küçük yerde tekrar eder. | **İnsana ne ayıp gelir?** Apartmanda hatırlatma, yönetici komşudan değil apartmandan gidiyor. "Ödedim" diyene hiç gitmiyor. |
| **Otuz bakış.** Kendi ekranını tekrar tekrar açar, satırda tek başına kalan kelimeyi bulur. | **Sağlam mı?** Kendi uygulamasını tıklayarak dener. Süresi çoktan dolmuş bir işin fark edilmeden kaydedilebildiğini böyle buldu. |

Sağdaki sütun, Opus'un bu rehberle yaptığı işlerden. Soldaki ise rehberin ona öğrettiği.

## Aynı istek, iki el

*Otuz kişilik bir mahalle restoranı. Bir ana sayfa, bir de masadan telefonla sipariş ekranı.*

| Bu rehberle Opus | Astra |
|---|---|
| ![İnci küpeli yaşlı bir hanım bakır sahanı ekmekle sıyırıyor: "Ekmek banmak ayıp değil."](astra/examples/same-brief/restaurant-4-opus-bread.webp) | ![İki el, bir metrelik pidenin iki ucundan ilk dilimleri alıyor: "Sen bir uçtan, ben bir uçtan."](astra/examples/same-brief/restaurant-1-astra-pide.webp) |
| ![Garson tertemiz sahana bakıyor: "Bunu yıkamış mıydık?"](astra/examples/same-brief/restaurant-4-opus-bread-end.webp) | ![Son iki dilimde eller buluşuyor: "Ortada buluşuruz."](astra/examples/same-brief/restaurant-1-astra-pide-end.webp) |

Üstte sayfaların açılışı, altta bitişi. İkisi Opus'tan ikisi Astra'dan, adları kapalı dört site vardı. Reponun sahibi beğendiklerini seçecekti, dördünü de seçti.

O turda Opus, reponun sahibinin zevkiyle ilgili birkaç notu da görmüştü. Bir telefon uygulaması olan sonraki tur bu yüzden daha sıkı bir sınavdı: bu rehberden başka hiçbir şeyi olmayan iki yeni Opus oturumu, yanlarında Astra'nın iki tasarımı. Yine dördü de seçildi.

## Birlikte

*Opus tasarlar. Astra bakar. Opus düzeltir.*

| Kliniğin uygulaması önce | Astra baktıktan sonra Opus'un tasarımı |
|---|---|
| ![Koyu bir kenar menüsü, dört sayı kartı ve çizgili bir tablo](astra/examples/same-brief/clinic-0-before.webp) | ![Küçük portreli geniş bir hasta listesi, yanında bir golden retriever'ın büyük portresi ve randevusu](astra/examples/same-brief/clinic-3-after-astra-looked.webp) |

Astra, zaten beğendiğimiz bir tasarımda sekiz kusur buldu. En önemlisi: takvim randevuları yaklaşık 45 dakika uzunluğunda çiziyordu, oysa yalnız başlangıcı biliniyordu. Bilgisayarında Codex varsa rehber bu bakışı işin parçası yapıyor.

## Nasıl sınandı?

Her turda tek bir istek var, birbirinden habersiz ayrı oturumlar var, adlar kapalı ve tek kişi seçiyor. İlk dört işin hepsinde Astra seçildi, rehbersiz Opus hiç seçilmedi. Nedenine baktık ve rehberi düzelttik. O günden beri Opus, elinde yalnız bu rehber varken girdiği dört turun üçünde seçilenler arasındaydı. Dördüncüsünde, resim aracı olmayan bir makinede, seçilmedi. Her tasarım bir kez yapıldı ve tek kişi seçti; bunları ölçüm değil, örnek olarak oku. Hepsi yan yana ve yorumlarıyla burada: [`astra/examples/same-brief/`](astra/examples/same-brief/).

## İçinde ne var?

| | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Ajanın başladığı yer |
| [`astra/README.md`](astra/README.md) | Yöntem |
| [`pictures`](astra/pictures.md) | Bir resim nasıl seçilir, sipariş edilir, değerlendirilir ve yerleştirilir |
| [`craft`](astra/craft.md) | Yazı, renk, yüzeyler, hareket ve metin; Astra'nın gerçekten kullandığı değerlerle |
| [`web-apps`](astra/web-apps.md) · [`landing-pages`](astra/landing-pages.md) | İçinde çalışılan ekranlar ve birini ikna eden sayfalar |
| [`looking`](astra/looking.md) | Kendi ekranına nasıl bakılır; Astra'nın günlüklerinden notlarla |
| [`thinking`](astra/thinking.md) · [`drawing`](astra/drawing.md) | Takılınca: Opus'un sıradanlaştığı altı iş ve Astra'nın çizim tarifleri |
| [`lessons`](astra/lessons/) | Astra'nın Opus'a görmeyi öğrettiği dersler: ağırlık, yazı, renk, boşluk, kompozisyon, resim. Her birinde öncesi ve sonrasıyla bir alıştırma |
| [`examples`](astra/examples/) | Astra'nın altı işi: kod ve ekran görüntüleri |
| [`tools/`](tools/) | İsteğe bağlı: ekran görüntüsü alır, ekranı gözünü kısan birinin göreceği gibi gösterir, parçalarının ağırlığını ölçer, nesneleri zemininden keser (Mac) |
| [`decisions.md`](decisions.md) | Rehberle ilgili her karar ve nedeni |

## Uyarı

Bağımsız bir projedir; OpenAI ya da Anthropic ile bağlantısı yoktur ve onlar tarafından onaylanmamıştır. Örneklerdeki ürünler, isimler ve veriler uydurmadır. Bazı görseller yapay zekâ ile üretilmiştir, kapaktaki kalem de.

## Lisans

[MIT](LICENSE). `astra/examples/` içindeki yazı tipleri kendi lisansını (SIL Open Font License) korur; lisanslar yanlarında durur.
