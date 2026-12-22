# Karakaya Dağ Evi

## Bir gece, iki bakış

Derya vardiyayı devraldığında önce kimi araması gerektiğini görsün istedim. Günlük, beklenen saati en çok geçen kişiyle başlıyor. Ece’nin satırına basınca ne zaman yola çıktığı, ne zaman beklendiği, son mesajı ve telefon bağlantısı birlikte açılıyor. “Geldi” tek dokunuşla giriş saatini kaydediyor. Yanlış giriş hem bildirimden hem de kayıttan geri alınabiliyor.

32 yatağın hepsi masaya sığıyor. Dört odaya sekizer yatak koydum. İsmin üstüne gelince planda yatağı, numaranın üstüne gelince listede ismi belirginleşiyor. Boş numara o yatak için rezervasyon açıyor. Dolu numara sahibini gösteriyor. Mutfak aynı kayıtlardan porsiyon sayısını, vejetaryen listesini ve kişiye bağlı notları alıyor.

Telefonda dağ evinin resimli konaklama kartı var. Yolda en çok gereken işlem başparmak hizasında. Yürüyüşçü 15 dakikalık adımlarla varışını değiştirebiliyor, isterse son geçtiği yeri yazabiliyor. Yeni bir kayıt “Beklenen” durumunda kalıyor. Yürüyüşçü o gün “Yola çıktım” diyerek saatini bildirdiğinde “Yolda” oluyor. Saat geçer ve giriş yapılmazsa gecikenler arasına geçiyor. Durumlar beyana ve giriş kaydına dayanıyor. Konum izlenmiyor.

## Ekranları görünce değiştirdiklerim

- İlk telefon görüntüsünde güneş soldan kesiliyordu. Manzarayı biraz küçültünce hem turuncu güneş hem de kulübeye çıkan patika kadraja girdi. Aynı turuncuyu çatı, amblem ve yemek tenceresinde kullandım.
- Tarayıcının saat seçicisi 12 saat biçimine geçip ilk rakamı kırpıyordu. Saati iki ekranda da 24 saat biçimine aldım. Tarihi ay adıyla gösterdim.
- 1280 × 800’de vejetaryen porsiyon sayısı ekran dışında kalıyordu. Kısa laptop ekranlarında manzaranın yüksekliğini, yatak aralıklarını ve satır boşluklarını azalttım. 1440 × 900’de 20 kişilik mutfak listesi ve iki not kaydırmadan görünüyor.
- Telefon formunda üst üste yaklaşan başlıkları ayırdım. Başarı iletisi sonraki işlemi kapattığı için onu resmin üzerine taşıdım. Boş yatak numaralarını ve sütun başlıklarını koyulaştırdım.

## Deneme

[Görevli günlüğünü](index.html?ekran=defter) ve [Ece’nin kartını](index.html?ekran=telefon&id=20260912-07) aynı tarayıcıda iki sekmede açın. Ece’nin varışını 17:30’a alın. Gecikenler 2’den 1’e iner ve Çam 07 renk değiştirir. Yemekten vazgeçerse 20 porsiyon 19’a iner. Derya menüsündeki “Örneği sıfırla” başlangıç kayıtlarını geri yükler.

Örnek saati 12 Eylül 2026 Cumartesi 16:45’te sabit. Başlangıçta 16 kişi kulübede, 6 kişi yolda, 2 kişi gecikmiş. Akşam için 15 standart ve 5 vejetaryen porsiyon var. Her rezervasyon bir kişi ve bir gece için. İsimler, telefonlar ve hava bilgisi kurgusal.

- [Sekiz ekranın adres ve ölçüleri](screens.json) ile [ekran görüntüleri](shots/) aynı kısa adları kullanıyor. Son görüntü, Selin’in 17:15’ten 18:00’e geçişini örnekliyor. Bu adresi doğrudan açmak kayıtları değiştirmiyor.
- Diğer girişler arasında [takvim](index.html?ekran=takvim), [yürüyüşçü rezervasyonu](index.html?ekran=konakla) ve [yemek tercihi](index.html?ekran=yemek&id=20260912-12) var.
- Chromium’da iki sekmeden aynı anda aynı yatak seçildiğinde tek kaydın oluştuğunu doğruladım. 32 yatak dolunca başka tarih seçimini, açık bir formun daha yeni kaydı ezmemesini, girişin geri alınmasını, yemek değişikliğini ve iptali de denedim.

## Statik sürümün sınırı

index.html doğrudan açılır. Derleme, uzak yazı tipi veya ağ bağlantısı gerekmez. Tarayıcı yerel depolaması kayıtları saklar. Web Locks desteği olan tarayıcılarda aynı kaynağı kullanan sekmeler yazma sırasını paylaşır. Bu sürüm ayrı cihazları eşitlemez. Gerçek kullanım için sunucuda ortak kayıt, tarih ve yatak için benzersizlik denetimi, erişim yetkileri ve canlı saat gerekir. Örnek bağlantılar kimlik doğrulaması yapmaz.

Fraunces ve DM Sans yazı tipleri lisanslarıyla birlikte assets içinde. İki çizim yerleşik ImageGen aracıyla üretildi ve WebP olarak paketlendi. [Görsel dosyaları ve üretim metinleri](assets/gorseller.md).
