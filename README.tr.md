# AISloop

![Çapraz bir cam ışık bandıyla ikiye ayrılmış bir tanıtım sayfası. Bandın gerisinde tipik yapay zekâ girişi: neon aurora, parıltılar, parlayan butonlar, birbirinin aynı kartlar. Bandın geçtiği yerde aynı sayfa rafine edilmiş: şafakta sisli dağlar, büyük beyaz AISloop yazısı, tek buton ve tek mavi anahtarlı sakin bir ayarlar kartı.](assets/hero.png)

**Claude Opus için tasarım dersleri; daha iyi bir tasarımcının çalışması izlenerek yazıldı.**

[English](README.md)

Codex'teki GPT-6.3 Astra, Claude Opus'tan gözle görülür biçimde daha iyi arayüzler tasarlıyor. AISloop bunu aktarma denemesi: Astra'nın adım adım ne yaptığını, Opus'un tasarlamadan önce okuyacağı bir rehbere döktük. Düz Markdown ve örnekler. Kurulum yok, çalışan bir program yok, bir çatıya bağımlılık yok.

```
Sen:    "Rezervasyon sayfasını AISloop'a (github.com/Asilturkmen/AISloop) bakarak Astra gibi tasarla."
Opus:   AGENTS.md'yi okur  →  Astra'nın nasıl çalıştığını okur, gerçek işlerine bakar
        →  ürününde sevilecek tek şeyi bulur ve özenle yapar
        →  çevresine tanıdık bir yerleşim kurar  →  tekrar tekrar bakıp düzeltir
```

> Kuralların asıl hâli İngilizcedir, çünkü onları okuyacak olan ajanlardır. Bu sayfa Türkçe tanıtımdır.

## Astra neyi farklı yapıyor

![Kilnbook adlı bir web uygulaması. Solda ahşap raflarda duran, elle çizilmiş on iki seramik kap. Sağda, bir sonraki fırın yüklemesinin sayfası ve fırının kalem çizimi.](astra/examples/kilnbook/shots/35-board.webp)

- **Yerleşim zaten bildiğin bir yerleşim.** Fikir, öğrenmen gereken bir şemaya değil; bir nesneye, kelimelere ve sıralamaya gidiyor.
- **Ekranda tek bir şey sevgiyle yapılmış**: cilasında pencere ışığı duran bir radyo, sırrı benekli çömlekler. Geri kalan her şey sakin.
- **Renk o şeyden geliyor** ve vurgu rengi yalnız üç dört küçük yerde tekrar ediyor.
- **Otuz kez bakıyor.** Çalışıyor mu diye değil; satırda tek başına kalan kelimeyi, iki anlama gelen yeşili, aslında en üstte olması gereken tarihi bulmak için.

Bunları önce Astra'yla görüşerek, sonra ona gerçek işler verip günlüğünü, kodunu ve her ekran görüntüsünü okuyarak öğrendik. Söylediği ile yaptığı her yerde aynı değildi; ayrıldıkları yerde rehber yaptığını izliyor. İşler [`astra/examples/`](astra/examples/) içinde.

## İşe yarıyor mu?

Tek istek: fatura kesmekten nefret eden serbest çalışanlar için bir uygulama. Birbirinin işini görmeyen üç ayrı tasarımcı.

| Rehbersiz Opus | Bu rehberle Opus | Astra |
|---|---|---|
| ![Her faturanın zaman ekseninde çentikli bir çubuk olduğu yeşil ekran](astra/examples/same-brief/tally-1-opus-alone.webp) | ![Sakin mavi bir alan, "£11,872 is really yours" cümlesi, tek bir ahşap çubuk ve altında sade bir liste](astra/examples/same-brief/tally-2-opus-guided.webp) | ![Üzerinde "Yours to keep $3,825" yazan sarı bir bilet, faturayla koşan çizgi film parası ve altında bir tablo](astra/examples/same-brief/tally-3-astra.webp) |

Rehber Opus'u zekice bir şemadan sakin bir ürüne taşıyor ama farkı kapatmıyor. Reponun sahibi dört işin dördünde de Astra'yı seçti; rehberli Opus'u bir kez onun yanında seçti, rehbersiz Opus'u hiç seçmedi. Rehber, bu tasarımların kaybettiği yerlerde düzeltildi. Beşinci işte seçmek zorlaştı, Astra yine de bir tık önde kaldı. Beş iş de yorumlarıyla [`astra/examples/same-brief/`](astra/examples/same-brief/) içinde. Her biri bir kez denendi; bunları ölçüm değil, örnek olarak oku.

## Bir projede kullanmak

1. Bu repoyu projene klasör ya da submodule olarak ekle, ya da ajana yalnız bağlantısını ver.
2. `CLAUDE.md` ya da `AGENTS.md` dosyasına, gerçek yolu yazarak tek satır ekle:
   `Before any design work, read <AISloop yolu>/AGENTS.md and design the way it says.`
3. Neye ihtiyacın varsa iste. Ajan projenin tasarım kararlarını bir `DESIGN.md` dosyasında tutar, böylece sonraki ekran da aynı ürüne ait olur.

Yalnız bağladığın yerde geçerlidir. Senin isteğin, markan ve var olan tasarımın her zaman önce gelir.

Opus görsel üretemez. Makinede Codex varsa rehber, ona nasıl görsel sipariş edeceğini gösterir. Yoksa kodla çizer ya da gerçek fotoğraf için işaretli bir yer bırakır.

## İçinde ne var

| Yol | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Ajanın başladığı yer |
| [`astra/README.md`](astra/README.md) | Yöntem |
| [`astra/making-things.md`](astra/making-things.md) | Nesne, amblem, ikonlar: görsel siparişi yazmak ve SVG ile hacimli çizim tarifi |
| [`astra/craft.md`](astra/craft.md) | Yazı, renk, yüzeyler, bileşenler, hareket ve metin; ölçülmüş değerlerle |
| [`astra/web-apps.md`](astra/web-apps.md) · [`astra/landing-pages.md`](astra/landing-pages.md) | İçinde çalışılan ekranlar ve birini ikna eden sayfalar |
| [`astra/looking.md`](astra/looking.md) | Kendi ekranına nasıl bakılır; Astra'nın günlüklerinden gerçek notlarla |
| [`astra/thinking.md`](astra/thinking.md) | Opus'un sıradanlaştığı altı iş ve sormadığı soru |
| [`astra/examples/`](astra/examples/) | Astra'nın işleri: kod, günlük ve ekran görüntüleri |

## İsteğe bağlı Apple bölümü

AISloop, özenle yapılmış Apple yazılımları gibi hissettiren arayüzler için bir kural kitabı olarak başladı. O bölüm tamam ve ayrı duruyor: temeller, token'lar, dokuz kalıp, kontrol listesi, canlı örnekler ve SwiftUI çevirisi. Apple görünümü istersen ajan [`APPLE.md`](APPLE.md) dosyasından başlar. İkisi asla karıştırılmaz.

| Yol | |
|---|---|
| [`APPLE.md`](APPLE.md) | Giriş kapısı: neyi hangi sırayla okuyacağı |
| [`preferences.md`](preferences.md) | Kuralların izlediği zevk profili |
| [`foundations/`](foundations/) · [`patterns/`](patterns/) · [`tokens/`](tokens/) | Kurallar, sık kullanılan ekranlar, bütün değerler CSS değişkeni olarak ve Tailwind ön ayarı |
| [`examples/`](examples/) · [`checklist.md`](checklist.md) | Yalnız token'larla yapılmış canlı sayfalar ve kontrol listesi |
| [`apple-native/`](apple-native/) | SwiftUI; yalnız Apple platformları için yapılan uygulamalara |
| [`research/`](research/) | Kanıtlar: 92 sayfa HIG özeti, ölçülmüş 89 ekran görüntüsü, oy sonuçları |

İki bölümün de her kararı ve gerekçesi [`decisions.md`](decisions.md) dosyasında.

## Uyarı

AISloop bağımsız bir projedir. OpenAI, Anthropic ya da Apple ile bağlantısı yoktur ve onlar tarafından onaylanmamıştır. Örneklerdeki ürünler, isimler ve veriler uydurmadır; bazı örnek görseller yapay zekâ ile üretilmiştir. Repoda Apple'a ait hiçbir dosya yoktur: logo, ikon, yazı tipi, UI kiti ya da ekran görüntüsü bulunmaz. Ürün adları yalnız ürünlere atıf için kullanılır.

## Lisans

[MIT](LICENSE). `astra/examples/` içindeki yazı tipleri kendi lisansını (SIL Open Font License) korur; lisanslar yanlarında durur.
