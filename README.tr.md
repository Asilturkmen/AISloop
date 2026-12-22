# AISloop

![Sıcak kâğıt üzerinde AISloop yazısı, altında iki ucu da açılmış, yıpranmış bir kalem: yarısı kırmızı, yarısı mavi. Kırmızı uç bir çömlek, mavi uç işaretlenmiş üç satır çizmiş.](assets/cover.webp)

**Astra'nın gözü, Opus'un aklı. İkisini bir araya getiren bir tasarım rehberi.**

[English](README.md)

Codex'teki GPT-6.3 Astra'nın gözü daha iyi: ekranları, birinin gerçekten özendiği işler gibi duruyor. Claude Opus ise ekran görüntüsünde görünmeyen yerde güçlü: uygulama gerçekte neyi biliyor, iki kişi anlaşamazsa ne olur, sıradan bir salı günü ne ters gider.

Astra'ya gerçek işler verdik, nasıl çalıştığını izledik ve Opus için yazdık. AISloop'u bir projeye bağladığında tek bir ajan ikisinin gücüyle tasarlıyor.

> Rehberin kendisi İngilizcedir, çünkü onu okuyacak olan ajanlardır. Bu sayfa Türkçe tanıtımdır.

## Kim ne getiriyor?

| 🔴 Astra'nın gözü | 🔵 Opus'un aklı |
|---|---|
| **Zaten bildiğin bir yerleşim.** Fikir bir nesneye gider, öğrenmen gereken bir şemaya değil. | **Uygulamanın bilmediğini göstermez.** Dağ evinde yürüyüşçüleri haritaya dizmekten vazgeçti: uygulama yalnız son mesajlarını biliyor. |
| **Sevgiyle yapılmış tek bir şey.** Sırrı benekli çömlekler, gece vakti bir apartman. Çevresindeki her şey sakin. | **İki kişi anlaşamazsa?** Hukuk bürosunda her süreyi iki kişi sayıyor. Tutmazsa iki tarih, sayıldıkları zarfın iki yanında duruyor. |
| **Kaynağı olan renk.** O tek şeyden gelir; vurgu rengi yalnız üç dört küçük yerde tekrar eder. | **İnsana ne ayıp gelir?** Apartmanda hatırlatma, yönetici komşudan değil apartmandan gidiyor. "Ödedim" diyene hiç gitmiyor. |
| **Otuz bakış.** Kendi ekranını tekrar tekrar açar, satırda tek başına kalan kelimeyi bulur. | **Sağlam mı?** Kendi uygulamasını tıklayarak dener. Süresi çoktan dolmuş bir işin fark edilmeden kaydedilebildiğini böyle buldu. |

Sağdaki sütun, Opus'un bu rehberle yaptığı işlerden. Soldaki ise rehberin ona öğrettiği.

## Aynı istek, iki el

*Yirmi dört daire. Aidatlar defterde, duyurular WhatsApp grubunda, her toplantıda "bu para nereye gidiyor" kavgası.*

| Bu rehberle Opus | Astra |
|---|---|
| ![Selamlamanın arkasında akşam vakti bir sokak, renkli durum etiketli daire listesi, kedili ve sepetli kasa kartı](astra/examples/same-brief/flats-1-opus-guided.webp) | ![Gece vakti bir apartman; ışığı yanan pencereler aidatını ödeyen daireler, yanında iki sakin kart](astra/examples/same-brief/flats-2-astra.webp) |

Reponun sahibi ikisini de beğendi, seçmekte zorlandı ve Astra'yı bir tık öne koydu. İlk bakışta Astra'nınkini Opus'un sanmıştı. Sonraki üç işte, bir kliniğin uygulamasında, bir fırının sabah panelinde ve bir tanıtım sayfasında, Opus'u seçti.

## Birlikte

*Opus tasarlar. Astra bakar. Opus düzeltir.*

| Kliniğin uygulaması önce | Astra baktıktan sonra Opus'un tasarımı |
|---|---|
| ![Koyu bir kenar menüsü, dört sayı kartı ve çizgili bir tablo](astra/examples/same-brief/clinic-0-before.webp) | ![Küçük portreli geniş bir hasta listesi, yanında bir golden retriever'ın büyük portresi ve randevusu](astra/examples/same-brief/clinic-3-after-astra-looked.webp) |

Astra, zaten beğendiğimiz bir tasarımda sekiz kusur buldu. En önemlisi: takvim randevuları yaklaşık 45 dakika uzunluğunda çiziyordu, oysa yalnız başlangıcı biliniyordu. Bilgisayarında Codex varsa rehber bu bakışı işin parçası yapıyor.

## Buraya nasıl geldi?

Başlangıç böyle değildi. İlk dört işin hepsinde Astra seçildi, rehberli Opus bir kez onun yanında, rehbersiz Opus hiç. Sonra nedenine baktık ve rehberi düzelttik. Sekiz iş de yan yana ve yorumlarıyla burada: [`astra/examples/same-brief/`](astra/examples/same-brief/). Her biri bir kez denendi; bunları ölçüm değil, örnek olarak oku.

## Kullanmak

```
Sen:    "Rezervasyon sayfasını AISloop'a (github.com/Asilturkmen/AISloop) bakarak tasarla."
```

Bir projede kalıcı olması için:

1. Bu repoyu projene klasör ya da submodule olarak ekle, ya da ajana bağlantısını ver.
2. `CLAUDE.md` ya da `AGENTS.md` dosyasına, gerçek yolu yazarak tek satır ekle:
   `Before any design work, read <AISloop yolu>/AGENTS.md and design the way it says.`
3. Neye ihtiyacın varsa iste. Kararlar bir `DESIGN.md` dosyasında tutulur, böylece sonraki ekran da aynı ürüne ait olur.

Düz Markdown ve örneklerden oluşur: kurulum yok, bağımlılık yok. Yalnız bağladığın yerde geçerlidir; senin isteğin, markan ve var olan tasarımın her zaman önce gelir.

Resimleri Codex yapar. Resim gereken yerde siparişi Opus yazar, resmi Codex yapar, Opus değerlendirip sayfaya yerleştirir. Makinede Codex yoksa Opus, içinde hazır sipariş olan işaretli bir yer bırakır. Yerleşim, yazı, renk ve geri kalan her şey Opus'un işidir.

## İçinde ne var?

| | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Ajanın başladığı yer |
| [`astra/README.md`](astra/README.md) | Yöntem |
| [`making-things`](astra/making-things.md) | Sevilecek o tek şey: bir resim nasıl sipariş edilir, değerlendirilir ve yerleştirilir |
| [`craft`](astra/craft.md) | Yazı, renk, yüzeyler, hareket ve metin; Astra'nın gerçekten kullandığı değerlerle |
| [`web-apps`](astra/web-apps.md) · [`landing-pages`](astra/landing-pages.md) | İçinde çalışılan ekranlar ve birini ikna eden sayfalar |
| [`looking`](astra/looking.md) | Kendi ekranına nasıl bakılır; Astra'nın günlüklerinden notlarla |
| [`thinking`](astra/thinking.md) | Opus'un sıradanlaştığı altı iş ve sormadığı soru |
| [`lessons`](astra/lessons/) | Astra'nın Opus'a görmeyi öğrettiği dersler: ağırlık, yazı, renk, boşluk, kompozisyon, resim. Her birinde öncesi ve sonrasıyla bir alıştırma |
| [`examples`](astra/examples/) | Astra'nın altı işi: kod ve ekran görüntüleri |
| [`tools/squint.mjs`](tools/squint.mjs) | Ekranı gözünü kısan birinin göreceği gibi gösterir, parçalarının ağırlığını ölçer |
| [`decisions.md`](decisions.md) | Rehberle ilgili her karar ve nedeni |

## Uyarı

Bağımsız bir projedir; OpenAI ya da Anthropic ile bağlantısı yoktur ve onlar tarafından onaylanmamıştır. Örneklerdeki ürünler, isimler ve veriler uydurmadır. Bazı görseller yapay zekâ ile üretilmiştir, kapaktaki kalem de.

## Lisans

[MIT](LICENSE). `astra/examples/` içindeki yazı tipleri kendi lisansını (SIL Open Font License) korur; lisanslar yanlarında durur.
