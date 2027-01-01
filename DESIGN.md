# Tasarım kuralları

Sitenin görünümü `src/index.css` içindedir. Yeni bir şey eklerken bu kurallara uyun.

## Fikir
Açılışta projeler soldan sağa çizimden gerçek ekrana dönüşür. Aynı fikir iletişim bölümündeki çizimde ve footer'daki yarı çizgi, yarı dolu "Baver Çalış" imzasında tekrar eder. Başka süs yoktur; rengi projeler verir.

## Renk
| Değişken | Açık | Koyu | Kullanım |
|---|---|---|---|
| `--paper` | `#ffffff` | `#14191f` | Zemin |
| `--raise` | `#f0f3f4` | `#1f262e` | İkincil yüzey, rengi olmayan kart |
| `--ink` | `#14171a` | `#f1f4f6` | Yazı, ana buton |
| `--soft` | `#535b62` | `#adb7c0` | İkincil yazı |
| `--line` | `#d9dee1` | `#323b45` | Ayraç |
| `--red` | `#6d0f1b` | `#6a101c` | Yalnızca iletişim bölümü |

Her projenin kendi zemin ve yazı rengi vardır: `.t-<slug> { --bg; --fg }`. Kart, proje sayfası ve "sıradaki proje" aynı renkleri kullanır. Renk geçişi (gradient), parlama ve mor-mavi tonlar kullanılmaz.

## Yazı
Tek aile: Archivo, sitenin kendisinden sunulur. Başlıklar hafif geniş (`font-stretch: 112%`), 580 kalınlıkta ve sıkı aralıklı. Gövde 17 px, mobilde 16 px. Satır en çok 62 karakter. Tamamı büyük harf yazı ve başlık üstü etiket kullanılmaz.

## Boşluk ve köşe
- Sayfa kenarı `--pad` (20–52 px), kartlar arası `--gut` (10–16 px).
- Köşeler: büyük bölüm 36, büyük kart 30, küçük kart 24, form alanı 14 px; butonlar tam yuvarlak.

## Kartlar
- İlk dört proje büyük karttır, ikişerli iki satır. Üzerine gelinen ya da klavyeyle seçilen kart yana açılır: tür, teknolojiler ve bir ekran daha görünür. Satır yüksekliği ve yazıların yeri değişmez.
- 1100 px ve altında kartlar açılmaz, alt alta gelir.
- Durum etiketi sağ üsttedir: Tamamlandı, Canlı beta, Geliştiriliyor, Okul projesi, Hobi projesi, Planlanıyor.
- Kartta gerçek ekran görüntüsü kullanılır; tanıtım afişi kullanılmaz.

## Form
Yerel `<dialog>`. Etiket alanın üstünde, hata alanın altındadır ve ne yapılacağını söyler. Gönderilemeyen mesaj silinmez, e-posta seçeneği çıkar. "Gönderildi" yalnızca sunucu onaylayınca görünür; yeşil daire ve tik çizilir, yazı ardından gelir. Aydınlatma metni aynı pencerede açılır, yurt dışına aktarım onayı ondan ayrı bir kutudur ve önceden işaretli gelmez.

## Hareket
- Eğri `cubic-bezier(.2, .75, .15, 1)`; tepki 0,2–0,3 sn, açılma 0,6 sn.
- Kendiliğinden hareket eden tek şey açılış görselidir ve durdurulabilir. Pencere açıkken veya ekran dışındayken durur.
- Zayıf cihazda bulanıklık ve çözünürlük kendiliğinden azalır (`html.lite`).
- "Hareketi azalt" ayarında bütün geçişler kapanır.

## Mobil ve erişilebilirlik
- Görsel hiçbir genişlikte metnin üstüne gelmez: 760 px ve altında kart görselleri metnin altından akar, açılış görseli metnin bittiği yerde başlar.
- 760 px ve altında menü ekranın altındadır. Dokunma alanları en az 40 px.
- Klavye odağı her yerde görünür, yazı kontrastı en az 4,5:1.
- TR ve EN aynı yerleşimi kullanır; yeni metin iki dilde denenir.
