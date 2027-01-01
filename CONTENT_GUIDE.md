# İçerik düzenleme

## Projeler

`src/data/projects.ts` içindeki `projectRecords` listesini düzenleyin. Zorunlu alanlar `id`, `slug` ve `title`; diğerleri isteğe bağlıdır. Alanların açıklaması dosyanın başındaki `Project` tipindedir, `npm run typecheck` hataları gösterir.

- `cardText`: karttaki ve proje sayfasının başındaki kısa açıklama. `fullDescription`: sayfa metni; paragrafları `\n\n` ayırır.
- `status`: `done`, `beta`, `dev`, `school`, `hobby` veya `plan`. `size`: `big`, `mid` veya `small`.
- `displayOrder`: küçük olan önce gelir. İlk dört proje açılan büyük kartlardır; `art` görselleri ister.
- `art`: kart görselleri. `screens`: proje sayfasındaki ekranlar; `kind` bilgisayar için `wide`, telefon için `phone`.
- Görseller `public/images/` içinde durur, yolu `/images/...` diye yazılır; gerçek genişlik ve yükseklik girilir.
- Kart rengi: `src/index.css` içinde `.t-<slug>`. Yazılmazsa nötr renk kullanılır.
- `featured: false` projeyi ana sayfadan gizler, adresi çalışmaya devam eder. `aliases` eski adresleri aynı projeye bağlar.
- Bilmediğiniz bağlantıyı boş bırakın; butonu görünmez.

## Kişisel bilgiler ve iletişim

`src/data/profile.ts`: ad, unvan, konum, e-posta, CV yolu ve sosyal bağlantılar. CV butonu `cvUrl` boşken gizlidir; PDF'i `public/cv/` içine koyup yolunu (`/cv/dosya.pdf`) yazınca görünür. PDF herkese açık olacağı için telefon numarası içermediğinden emin olun.

Açılış, hakkımda, iletişim ve form metinleri `src/i18n/messages.ts` içindedir.

## Mesaj formu

Form `/api/contact` adresine gider (`api/contact.js`), oradan Resend ile e-posta olarak gelir. Vercel'de **Settings → Environment Variables** altında:

- `RESEND_API_KEY`: zorunlu ve gizli, repoya yazılmaz.
- `CONTACT_TO`: isteğe bağlı, mesajların geleceği adres. Alan adı doğrulanmadan yalnızca Resend hesabının kendi adresi çalışır.
- `CONTACT_FROM`: isteğe bağlı, Resend'de doğrulanmış alan adından bir gönderen.

Değişken eklendikten sonra siteyi yeniden yayınlayın. Yerelde denemek için aynı değişkenleri `.env.local` dosyasına yazın. Koruma: gizli alan, süre kontrolü, yalnızca sitenin kendisinden istek ve kişi başına 10 dakikada 3 mesaj.

## İki dilde içerik

Türkçe proje başlığı/açıklaması ana alanlarda kalır. İngilizce karşılıklarını aynı kaydın `translations.en` nesnesine ekleyin: `name`, `title`, `cardText`, `shortDescription`, `fullDescription`, `category` ve gerekirse `technologies`. Görseller, durum, ID ve slug ortak kullanılır; dil için ayrı proje kaydı oluşturmayın. Eksik İngilizce alanlar Türkçe karşılıklarına döner.

Arayüz çevirileri `src/i18n/messages.ts` içindedir. TR ve EN alan yapıları tip kontrolü ve otomatik testlerle karşılaştırılır. Konum ve eğitim/deneyim metinleri de bu dosyada iki dilde tutulur. Yeni metin eklerken her iki dile ekleyin. `/en/` öneki dışında proje slug adreslerini çevirmeyin.


## Saklanan yedek

Orijinal veritabanı yedeği `backups/portfoliodb bakcup` konumunda korunur. Taşıma öncesi ve sonrası SHA-256 değeri karşılaştırılmıştır. Uygulama bu dosyayı kullanmaz; Git ve Vercel dışında tutulur. Kullanılmayan backend, eski admin/API dosyaları, Python/Docker yapısı ve tekrar eden görseller kaldırılmıştır.
