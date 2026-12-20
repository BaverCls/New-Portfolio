# İçerik düzenleme

## Projeler

`src/data/projects.ts` içindeki `projectRecords` listesini düzenleyin. `Project` tipi eksik veya hatalı alanları `npm run typecheck` sırasında kontrol eder. Bileşen koduna dokunmanız gerekmez.

Yeni kayıt için benzersiz `id`, URL için küçük harfli ve tireli `slug`, bir `title` ekleyin. Diğer alanlar opsiyoneldir:

```ts
{
  id: 'benzersiz-id',
  slug: 'projenin-adresi',
  title: 'Gerçek proje başlığı',
  shortDescription: 'Slaytta görünecek kısa açıklama.',
  fullDescription: 'Detay sayfasındaki açıklama.\n\nBirden fazla paragraf kullanılabilir.',
  technologies: ['Kullandığınız teknoloji'],
  coverImage: '/images/proje-kapak.jpg',
  galleryImages: ['/images/proje-ekran-1.jpg'],
  featured: true,
  displayOrder: 7,
}
```

Bu örnek yalnızca belgededir; sitede örnek proje yayımlanmaz. Kayıtları düzenledikten sonra `npm test` ve `npm run build` çalıştırın.

- Görselleri `public/images/` içine koyun, veri dosyasında `/images/dosya.jpg` kullanın. Dosya adlarının büyük/küçük harfi aynı olmalı.
- `aliases` eski proje slug adreslerini aynı kayda bağlar. Slug değiştirirken eski değeri bu listeye ekleyebilirsiniz.
- `galleryImages` birden fazla görsel destekler. Quiz'in ikinci görseli çalışan örnektir.
- `githubUrl` ve `liveDemoUrl` eklenirse detay sayfasında görünür; eksik bağlantı gizlenir.
- `featured: false` projeyi ana sayfa slaydından gizler; detay URL'si çalışır. Alan verilmezse slaytta görünür.
- Küçük `displayOrder` önce gösterilir. Kaldırmak için ilgili kaydı listeden çıkarın.
- `category`, `year`, `completionDate`, `isDeveloping` isteğe bağlıdır. Bilmediğiniz alanı boş bırakın.
- `coverFit: 'contain'` kapak görselini kırpmadan gösterir; başlık veya cihaz çerçevesi içeren tanıtım görselleri için kullanılabilir. Alan verilmezse slaytta mevcut `cover` davranışı korunur. Detay sayfasında görseller her zaman oranları korunarak gösterilir.
- Kapak yoksa veya görsel yüklenemezse yerel yer tutucu gösterilir.
- Proje adresi `/projects/slug` biçimindedir. Slug değişirse eski bağlantı bulunamadı ekranına gider.

## Kişisel bilgiler ve iletişim

`src/data/profile.ts`: ad, unvan, baş harfler, konum ve mevcut siteden korunan istatistikler. `contactLinks` listesindeki gerçek sosyal bağlantılar navbar, iletişim ve footer tarafından ortak kullanılır. E-posta doğrulanmadığı için eklenmedi; isterseniz gerçek adresinizle `{ label: 'E-posta', url: 'mailto:adresiniz' }` ekleyin. Bir bağlantıyı listeden kaldırmak tüm ilgili alanlarda gizler.

Hero metni `components/Hero.jsx`, eğitim/deneyim ve ilgi alanları `components/About.jsx`, iletişim metni `components/ContactSection.jsx` içindedir. Mevcut iddialar yeni bilgi eklenmeden korunmuştur; yayın öncesi tarihleri, 2+ yıl ve 10+ proje ifadelerini kontrol edin.

## Kurtarılanlar ve eksikler

Veritabanı yedeğindeki altı proje, tam açıklamaları, teknoloji listeleri ve var olan bağlantılarıyla aktarıldı. Boş bağlantı ve tarihler uydurulmadı. Orijinal `is_developing` değerleri aynen korundu; Müzik Türü Tespiti açıklamasında geliştirme sürdüğü yazsa da yedekte bu bayrak false idi.

- Quiz Uygulaması: kapak `OOP Quiz App.webp`; iki özgün ekran görüntüsü galeride.
- Twitter (X) Tipi Veritabanı Tasarımı: `x.jpg`.
- Kot Yapı — Kurumsal Web Sitesi: kapak `kot_yapı_kurumsal_web.webp`.
- Müzik Türü Tespiti: `ml_dl.jpg`.
- CampusNote Pro: kapak `campusnote_son.webp`.
- Student Information System: kapak `student-information-system.webp`; yatay düzenlenmiş sürümde öğretim üyesi bilgileri temsili adla değiştirilmiştir.
- Şantiye Takip ve Saha Yönetim Sistemi: kapak `Santiye_takip.webp`.
- RIOA (Retail Inventory): görseller `public/images/retail-inventory/` içinde; kapak `01-overview.webp`, diğer üç ekran galeride.

Twitter projesinin GitHub adresi hâlâ eksiktir. Güncel Kot Yapı ve şantiye takip projelerine doğrulanmış GitHub/demo adresleri verilmedi; link butonları gizlidir. Eski Kot Yapı prototipinin açıklaması, teknolojileri ve demo bağlantısı aynı kaydın `previousVersion` alanında korunur. Bu bağlantı yeni kurumsal sitenin demosu olarak gösterilmez.

## İki dilde içerik

Türkçe proje başlığı/açıklaması ana alanlarda kalır. İngilizce karşılıklarını aynı kaydın `translations.en` nesnesine ekleyin: `title`, `shortDescription`, `fullDescription`, `category` ve gerekirse `technologies`. Görseller, durum, ID ve slug ortak kullanılır; dil için ayrı proje kaydı oluşturmayın. Eksik İngilizce alanlar Türkçe karşılıklarına döner.

Arayüz çevirileri `src/i18n/messages.ts` içindedir. TR ve EN alan yapıları tip kontrolü ve otomatik testlerle karşılaştırılır. Konum ve eğitim/deneyim metinleri de bu dosyada iki dilde tutulur. Yeni metin eklerken her iki dile ekleyin. `/en/` öneki dışında proje slug adreslerini çevirmeyin.


## Saklanan yedek

Orijinal veritabanı yedeği `backups/portfoliodb bakcup` konumunda korunur. Taşıma öncesi ve sonrası SHA-256 değeri karşılaştırılmıştır. Uygulama bu dosyayı kullanmaz; Git ve Vercel dışında tutulur. Kullanılmayan backend, eski admin/API/form dosyaları, Python/Docker yapısı ve tekrar eden görseller kaldırılmıştır.
