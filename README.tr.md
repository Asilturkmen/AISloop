# Claude Codex Design

![İki yapay zekâ, tek kalem. Claude ve Codex site ve uygulamaları birlikte tasarlıyor. İki ucu açılmış eski bir kalem: yarısı kırmızı, üstünde Codex yazıyor; yarısı mavi, üstünde Claude yazıyor. Altında bitmiş üç tasarım duruyor.](assets/cover.tr.webp)

## Kurulum

Projenizde [Claude Code](https://claude.com/claude-code)'u açın, bunu kopyalayıp yapıştırın:

```text
Claude Codex Design'ı bu projeye kur:
https://github.com/Asilturkmen/claude-codex-design
Depoyu indir, SETUP.md'yi izle.
Codex'i chatgpt.com/codex'ten kur.
```

Gerisini Claude yapar, siz yalnız ChatGPT'ye girersiniz. Sonra ne istediğinizi söyleyin: **"Randevu sayfasını tasarla."**

<sub>İkisi için de ücretli plan gerekir: Claude (Pro ya da üstü) ve ChatGPT (Plus ya da üstü).</sub>

## Ne yapar?

**Claude Codex Design, Claude ile Codex'i birbirine bağlar. Web uygulamalarını ve siteleri birlikte tasarlarlar, her biri en iyi bildiği işi yapar.** Fikirleri ikisi de getirir, üzerinde tartışırlar. Claude sözü yazar, sayfayı kurar. Codex fotoğrafı çeker, biten işi dener. Sonra ikisi birbirinin işini düzeltir. Siz yalnız ne istediğinizi Claude Code'a söylersiniz.

[Birlikte nasıl çalışıyorlar](#birlikte-nasıl-çalışıyorlar) · [Sorular](#sorular) · [English](README.md) · Yapan: [Asil Türkmen](https://asilturkmen.com)

## Bu hâlden bu hâle

| Önce | Sonra |
|---|---|
| ![Bir oto servisin paneli: koyu yan menü, renkli dört sayı kutusu, çubuk grafik, çizgili tablo](astra/examples/same-brief/garage-0-before.webp) | ![Aynı oto servis: araçlar aciliyet sırasında, her birinin küçük resmi var, mavi bir arabanın kaputuna eğilmiş ustanın fotoğrafında iri harflerle "Hazır değil"](astra/examples/same-brief/garage-5-finished.webp) |
| ![Bir veterinerin paneli: koyu yan menü, dört sayı kutusu, her satırında açılır liste olan tablo](astra/examples/same-brief/clinic-0-before.webp) | ![Aynı klinik: bugünün hastaları küçük portreleriyle, yanda randevusuyla birlikte büyük bir golden retriever](astra/examples/same-brief/clinic-3-after-astra-looked.webp) |

Servisi arayan müşteri "Arabam hazır mı?" diye soruyor. Artık ekrandaki en büyük şey bunun cevabı. Eski panelin 31 işlevi yerinde duruyor, eski kayıtlar da açılıyor.

## Birlikte nasıl çalışıyorlar

![Altı adım. Claude fotoğrafın siparişini yazıyor: bütün kolu kanepenin içinde kaybolmuş bir adam. Codex çekiyor, Claude soruyor: kolu nerede? Codex yeniden çekiyor. Claude sayfayı kuruyor. Codex kullanıp deniyor: 1.250,50 yazdım, uygulama 1,25 gösteriyor. Claude düzeltiyor.](assets/how.tr.webp)

Gerçek bir iş: bir ailenin ev bütçesi. Fotoğraftaki kusuru Claude gördü: babanın elini kanepenin içine soktuğu anlaşılmıyordu. Uygulamadaki kusuru Codex gördü: 1.250,50 yazınca 1,25 oluyordu. İkisi de kendi işindeki kusuru kaçırmıştı. [İşin tamamı](astra/examples/together/) (İngilizce): siparişler, bütün notlar ve uygulamanın kendisi.

| 🔵 Claude (Opus) | 🔴 Codex (GPT-6.3 Astra) |
|---|---|
| Kurmadan önce fikirlerini yazar | Kendi fikirlerini yazar, sonra Claude'unkilerden hangisi atılsın, neden, söyler |
| O tek cümleyi bulur, resmi sipariş eder | Claude'un siparişiyle fotoğrafı çeker |
| Hikâyesi eksikse fotoğrafı geri gönderir | Biten ekrana bakar, neyin fazla bağırdığını söyler |
| Sayfayı ve uygulamayı düzenler, yazar, kurar | Uygulamayı insan gibi kullanır, testlerin bulmadığını bulur |

Claude işe başlamadan önce Astra'nın ona öğrettiklerini okur. Astra'yı tur tur tasarım yaparken izledik; nasıl seçtiğini, neyi öne çıkardığını, nasıl baktığını yazdık. [Rehber](astra/README.md) bu.

## Dokuz açılış

![Dokuz açılış: kapalı mavi kepenğin önünde bekleyen kedi, parmağı çorabından bakan misafir, kaleye geçmiş çaycı, bakır tavaya ekmek banan hanım, kahve çuvalında uyuyan kedi, kolu kanepede baba, elleri poşet dolu biri, son kepçeyi kaldıran aşçı, yaşlı bir adama yalvaran üç oyuncu](assets/wall.webp)

Dokuzunu da bu rehberle Claude tasarladı, fotoğrafları Codex çekti.

## Sorular

### Hem Claude hem Codex şart mı?

Yukarıdaki gibi sayfalar için evet. Neredeyse hepsi bir fotoğrafla ayakta duruyor ve Claude fotoğraf üretemiyor. Yalnız Claude'unuz varsa rehber yine işler: Claude sizin fotoğraflarınızı ister ya da başka bir görsel aracını kullanır. İkisi de yoksa resimsiz de tamam duran bir sayfa kurar, hazır siparişleri size bırakır. En zayıf yol bu. İki kez denedik, ikisi de beğenilmedi.

### Kurulum bilgisayarımda neyi değiştiriyor?

Claude Codex Design'ı projenize, `.claude/skills/codex-design` klasörüne koyar ve git'inize karıştırmaz. Codex CLI yoksa onu da kurar. Yalnız bu projede çalışır. Güncellemek için mesajı yeniden yapıştırın, kaldırmak için klasörü silin.

### Maliyeti ne?

Claude Codex Design ücretsiz. Kendi Claude ve Codex aboneliğinizle çalışır. Üç işi hem rehberle hem rehbersiz yaptırdık: Claude rehberle %23 ile %56 arasında daha çok token yazdı, bir iş 10 ile 22 dakika sürdü. Bir fotoğraf, ChatGPT Plus'ın 5 saatlik sınırının yaklaşık %2'sini kullandı.

### Hangi modellerle çalışıyor?

Claude Opus için yazıldı. Claude Code'da Opus 5.6, Codex'te GPT-6.3 Astra ile denendi. Başka modelleri doğru dürüst denemedik.

### Kendi tasarım sistemim varsa?

O kazanır. Uygulamanıza bir ekran daha eklerken Claude sizin bileşenlerinize, renklerinize ve kurallarınıza uyar. Rehber, bir yüze ihtiyacı olan işler için: yeni bir ürün, bir tanıtım sayfası, bütün öbürlerine benzeyen bir araç.

### Zevkimiz uyuşmazsa?

Bütün turlarda seçimi tek kişi yaptı, yani rehberin bir kısmı o kişinin zevki. Neyi sevip neyi sevmediğinizi söyleyin. Claude bunu projenizin `DESIGN.md` dosyasına sizin sözlerinizle yazar, ondan sonra sizin sözünüz rehberden önce gelir.

### Claude için yazılmış öbür tasarım becerilerinden farkı ne?

Çoğu, içinden seçilen bir stil, renk ve yazı tipi kataloğu. Claude Codex Design bir çalışma biçimi. Başka bir modelden, gerçek tasarımlar yan yana konarak öğrenildi. O modeli de işe katıyor: fotoğraf için ve ikinci bir göz olarak.

### OpenAI'ye ne gidiyor?

Fotoğraf siparişleri, örnek resimler ve Claude'un Codex'e gösterdiği ekranlar. Rehber, gerçek kişilerin bilgilerini ve özel ekranları göndermeyi yasaklıyor.

## Nasıl denendi

Her turda tek bir iş tarifi, birbirinden habersiz oturumlar, gizli isimler ve seçimi yapan tek kişi var. İlk dört işte her seferinde Astra seçildi, rehbersiz Claude hiç seçilmedi. Nedenine baktık ve yazdık. O günden beri elinde yalnız bu rehber olan Claude altı tura girdi, beşinde seçilenler arasındaydı: halı saha uygulaması, ev bütçesi, oto servis, çorap dükkânı, kuaförler için randevu programı. Sonuncusunda favori oldu, Astra'yı geçti. Beşinde de fotoğrafları Codex çekti. Kaybettiği turda görsel aracı yoktu.

Her tasarım bir kez yapıldı ve tek kişi seçti. Bunları ölçüm değil, örnek olarak okuyun. [Hepsi yan yana](astra/examples/same-brief/) (İngilizce), seçilenler ve seçilmeyenlerle.

## İçinde ne var

| | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Claude'un başladığı yer |
| [`SETUP.md`](SETUP.md) | Mesajı yapıştırınca Claude'un yaptıkları |
| [`astra/README.md`](astra/README.md) | Yöntem |
| [`web-apps`](astra/web-apps.md) · [`landing-pages`](astra/landing-pages.md) | İnsanların içinde çalıştığı ekranlar ve birini kazanan sayfalar |
| [`pictures`](astra/pictures.md) · [`craft`](astra/craft.md) · [`looking`](astra/looking.md) | Resim nasıl sipariş edilir ve seçilir; yazı, renk, yüzey ve sözler; insan kendi ekranına nasıl bakar |
| [`lessons`](astra/lessons/) | Astra'nın Claude'a görmeyi öğrettiği altı ders, öncesi ve sonrasıyla |
| [`examples`](astra/examples/) | Baştan sona tek bir iş, bütün turlar yan yana, Astra'nın altı işi koduyla |
| [`decisions.md`](decisions.md) | Rehber neden böyle |

Rehber İngilizce, ama Claude arayüzü projenizin dilinde yazar.

Claude Codex Design daha yeni, her turda büyüyor. Bir sayfanızı güzelleştirdiyse bir yıldız, başkalarının da bulmasına yardım eder. Sayfayı da bir [issue](https://github.com/Asilturkmen/claude-codex-design/issues) açıp gösterin; rehber böyle öğreniyor.

## Kim yapıyor

**[Asil Türkmen](https://asilturkmen.com)**. Öbür projelerim [asilturkmen.com/projects](https://asilturkmen.com/projects) adresinde. Claude Codex Design bir işinizi güzelleştirdiyse bana [bir kahve ısmarlayabilirsiniz](https://buymeacoffee.com/turkmenasil).

<p>
  <a href="https://asilturkmen.com"><img src="assets/asilturkmen.svg" height="44" alt="asilturkmen.com"></a>
  &nbsp;
  <a href="https://buymeacoffee.com/turkmenasil"><img src="assets/buy-me-a-coffee.png" height="44" alt="Bana bir kahve ısmarla"></a>
</p>

## Açıklama

Bağımsız bir projedir; Anthropic ve OpenAI ile bir bağı yoktur, onlar tarafından desteklenmez. Örneklerdeki ürünler, adlar ve veriler uydurmadır. Fotoğrafları yapay zekâ üretti, kapaktaki kalem de öyle.

## Lisans

© 2026 [Asil Türkmen](https://asilturkmen.com). Claude Codex Design'ı [CC BY 4.0](LICENSE) ile özgürce kullanabilir, değiştirebilir ve paylaşabilirsiniz, ticari işlerde de. Tek bir şartı var: **Claude Codex Design'ı ya da bir parçasını paylaşan, sahibi olarak Asil Türkmen'in adını yazar ve [asilturkmen.com](https://asilturkmen.com) adresine link verir.** Rehber, örnekler, resimler ve programlar buna dahildir, değiştirilmiş hâlleri de. Şu satır yeter:

```html
<a href="https://github.com/Asilturkmen/claude-codex-design">Claude Codex Design</a>, <a href="https://asilturkmen.com">Asil Türkmen</a>, CC BY 4.0
```

Bir şeyi değiştirdiyseniz onu da belirtin. Claude Codex Design ile tasarladığınız sayfalar ve uygulamalar sizindir. Oraya da aynı linklerle küçük bir "Claude Codex Design ile tasarlandı" koyarsanız seviniriz.

`astra/examples/` içindeki yazı tipleri kendi lisansıyla gelir (SIL Open Font License), lisansları yanlarında.
