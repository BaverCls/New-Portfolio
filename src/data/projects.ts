export type ProjectStatus = 'done' | 'beta' | 'dev' | 'school' | 'hobby' | 'plan';
export interface Picture { src: string; width: number; height: number; }
export interface Screen extends Picture { kind: 'wide' | 'phone'; label?: { tr: string; en: string }; }

export interface Project {
  id: string;
  slug: string;
  aliases?: string[];
  /** Short name for the cards; the title is used when it is missing. */
  name?: string;
  title: string;
  /** One or two lines on the card and at the top of the project page. */
  cardText?: string;
  /** Search result description; cardText is used when it is missing. */
  shortDescription?: string;
  fullDescription?: string;
  category?: string;
  technologies?: string[];
  status?: ProjectStatus;
  /** Card size on the wall. The first four projects are the big, opening cards. */
  size?: 'big' | 'mid' | 'small';
  /** Card pictures. "extra" appears when a big card opens. */
  art?: { main: Picture; second?: Picture; extra?: Picture };
  screens?: Screen[];
  githubUrl?: string;
  liveDemoUrl?: string;
  completionDate?: string;
  year?: number;
  featured?: boolean;
  displayOrder?: number;
  translations?: { en?: Partial<Pick<Project, 'name' | 'title' | 'cardText' | 'shortDescription' | 'fullDescription' | 'category' | 'technologies'>> };
  previousVersion?: { title: string; fullDescription?: string; technologies?: string[]; liveDemoUrl?: string };
}

const projectRecords: Project[] = [
  {
    "id": "1",
    "slug": "quiz-uygulamasi",
    "title": "Quiz Uygulaması",
    "cardText": "Nesne yönelimli tasarlanmış, otomatik puanlayan Java masaüstü quiz’i.",
    "status": "school",
    "size": "mid",
    "fullDescription": "Nesne Yönelimli Programlama (OOP) mimarisine dayalı, Java Swing kütüphanesi ile geliştirilmiş grafiksel kullanıcı arayüzüne (GUI) sahip bir masaüstü uygulamasıdır. Dinamik soru-cevap mantığı ve otomatik puanlama sistemi barındırır.",
    "technologies": ["Java", "Swing"],
    "githubUrl": "https://github.com/BaverCls/QuizApp",
    "displayOrder": 9,
    "screens": [
      { "src": "/images/Java_app1.jpg", "width": 732, "height": 613, "kind": "wide" },
      { "src": "/images/Java_app2.jpg", "width": 732, "height": 611, "kind": "wide" }
    ],
    "translations": {
      "en": {
        "title": "Quiz Application",
        "cardText": "An object-oriented Java desktop quiz with automatic scoring.",
        "fullDescription": "A desktop application built with Java Swing, using an object-oriented architecture and a graphical user interface. It includes dynamic question-and-answer logic and automatic scoring."
      }
    }
  },
  {
    "id": "2",
    "slug": "twitter-veritabani",
    "name": "Twitter (X) Veritabanı",
    "title": "Twitter (X) Tipi Veritabanı Tasarımı",
    "cardText": "Bir mikroblog platformu için PostgreSQL şeması ve ER diyagramları.",
    "status": "school",
    "size": "mid",
    "fullDescription": "Bir mikroblog platformu için PostgreSQL kullanarak kapsamlı bir ilişkisel veritabanı şeması ve detaylı Varlık-İlişki (ER) diyagramları tasarlanmıştır. Takipçi sistemi, dinamik tweet akışları; beğeni ve yeniden paylaşım (retweet) gibi etkileşim takibi süreçleri, veri bütünlüğünü koruyacak şekilde modellenmiştir.",
    "technologies": ["PostgreSQL", "ER Tasarımı"],
    "displayOrder": 7,
    "translations": {
      "en": {
        "name": "Twitter (X) Database",
        "title": "Twitter (X) Database Design",
        "cardText": "A PostgreSQL schema and ER diagrams for a microblogging platform.",
        "fullDescription": "A comprehensive relational database schema and detailed entity–relationship diagrams designed in PostgreSQL for a microblogging platform. Follower relationships, dynamic tweet feeds, likes, and retweets are modeled with data integrity in mind.",
        "technologies": ["PostgreSQL", "ER Design"]
      }
    }
  },
  {
    "id": "3",
    "slug": "kot-yapi-kurumsal-web-sitesi",
    "aliases": ["web-sitesi-prototipi"],
    "name": "Kot Yapı",
    "title": "Kot Yapı — Kurumsal Web Sitesi",
    "cardText": "Bir inşaat firmasının hizmetlerini ve projelerini anlatan iki dilli kurumsal web sitesi.",
    "status": "dev",
    "size": "big",
    "fullDescription": "Kot Yapı için gerçek kullanım amacıyla geliştirdiğim modern kurumsal web sitesi. Önceki prototip çalışmadan farklı olarak, sürdürülebilir bir frontend mimarisi, yeniden kullanılabilir bileşenler ve modern web geliştirme teknolojileri kullanılarak hazırlanıyor.\n\nSite; firmanın inşaat, kentsel dönüşüm ve mimarlık alanlarındaki hizmetlerini, tamamlanan projelerini ve kurumsal kimliğini profesyonel şekilde sunmayı hedefliyor. Responsive tasarım, performans, kullanıcı deneyimi ve Türkçe/İngilizce içerik desteği geliştirme sürecinin önemli parçalarını oluşturuyor.\n\nProje gerçek kullanıma yönelik olarak geliştiriliyor ve henüz geliştirme sürecinde.",
    "technologies": ["React", "TypeScript", "Vite", "Tailwind CSS"],
    "displayOrder": 4,
    "shortDescription": "React, TypeScript ve modern frontend teknolojileriyle geliştirdiğim; Kot Yapı'nın hizmetlerini ve projelerini modern, hızlı ve mobil uyumlu bir arayüzle sunan kurumsal web sitesi.",
    "category": "Web Geliştirme / Frontend",
    "previousVersion": {
      "title": "Web Sitesi Prototipi",
      "fullDescription": "Bir inşaat firması için ASP.NET Core MVC, Bootstrap ve JavaScript kullanılarak modern ve duyarlı (responsive) bir web uygulaması prototipi tasarlanmıştır. İşlevsel uygulamanın Railway bulut platformunda barındırılmasıyla uçtan uca yayına alma (deployment) süreci yönetilmiş; bulut entegrasyonu ve üretim ortamı yetkinlikleri sergilenmiştir.",
      "technologies": ["HTML", "CSS", "JavaScript", "ASP.NET Core MVC", "C#", "Render"],
      "liveDemoUrl": "https://kot-yapi.onrender.com/"
    },
    "art": {
      "main": { "src": "/images/projects/kot-1.webp", "width": 2160, "height": 1350 },
      "extra": { "src": "/images/projects/kot-m.webp", "width": 828, "height": 1736 }
    },
    "screens": [
      { "src": "/images/projects/kot-1.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Ana sayfa", "en": "Home" } },
      { "src": "/images/projects/kot-2.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Projeler", "en": "Projects" } },
      { "src": "/images/projects/kot-3.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Hizmetler", "en": "Services" } },
      { "src": "/images/projects/kot-m.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "Telefonda", "en": "On a phone" } }
    ],
    "translations": {
      "en": {
        "name": "Kot Yapı",
        "title": "Kot Yapı — Corporate Website",
        "cardText": "A bilingual corporate website presenting a construction company’s services and projects.",
        "shortDescription": "A corporate website built with React, TypeScript, and modern frontend technologies, presenting Kot Yapı's services and projects through a modern, fast, and responsive interface.",
        "fullDescription": "A modern corporate website developed for Kot Yapı with real-world production use in mind. Unlike the previous prototype, this version focuses on a maintainable frontend architecture, reusable components, and modern web development practices.\n\nThe website is designed to professionally showcase the company's construction, urban renewal, and architectural services, completed projects, and corporate identity. Responsive design, performance, user experience, and bilingual content support are key priorities.\n\nThe project is currently under active development.",
        "category": "Web Development / Frontend"
      }
    }
  },
  {
    "id": "4",
    "slug": "muzik-turu-tespiti",
    "title": "Müzik Türü Tespiti",
    "cardText": "Ses sinyalinden müzik türünü tahmin eden makine öğrenmesi projesi.",
    "status": "school",
    "size": "mid",
    "fullDescription": "Ses sinyallerini analiz ederek müzik parçalarını otomatik olarak türlerine göre sınıflandıran bir makine öğrenmesi projesi. Derin öğrenme ve sınıflandırma algoritmalarına odaklanan bu çalışmayı tamamladım.",
    "technologies": ["Python", "Makine Öğrenmesi (Librosa, Scikit-learn)"],
    "githubUrl": "https://github.com/BaverCls/MusicGenreDetection",
    "displayOrder": 8,
    "translations": {
      "en": {
        "title": "Music Genre Detection",
        "cardText": "A machine learning project that predicts genre from audio signals.",
        "fullDescription": "A machine learning project that analyzes audio signals to automatically classify music by genre. It focuses on deep learning and classification algorithms, and it is complete.",
        "technologies": ["Python", "Machine Learning (Librosa, Scikit-learn)"]
      }
    }
  },
  {
    "id": "5",
    "slug": "campusnote-pro",
    "title": "CampusNote Pro",
    "cardText": "Ders notlarını fakülte ve ders koduna göre toplayan, yapay zekâ denetimli arşiv.",
    "status": "school",
    "size": "mid",
    "fullDescription": "CampusNote Pro, öğrenci gruplarında kaybolan ders notu sorununu çözmek için tasarlanmış yapay zeka destekli bir akademik arşiv platformudur. Öğrenciler materyallerini fakülte ve ders kodu hiyerarşisine göre düzenli bir şekilde sisteme yükleyebilirler.\n\nYüklenen belgelerin kalitesi harici bir yapay zeka servisiyle denetlenir ve onaylanan içerikler yayına alınır.",
    "technologies": ["React.js", "Tailwind CSS", "Java Spring Boot", "PostgreSQL"],
    "githubUrl": "https://github.com/BaverCls/CampusNote-Pro",
    "displayOrder": 5,
    "art": {
      "main": { "src": "/images/projects/campusnote-screen.webp", "width": 1228, "height": 712 }
    },
    "screens": [
      { "src": "/images/projects/campusnote-screen.webp", "width": 1228, "height": 712, "kind": "wide", "label": { "tr": "Belgeler", "en": "Documents" } }
    ],
    "translations": {
      "en": {
        "title": "CampusNote Pro",
        "cardText": "An archive that sorts course notes by faculty and course code, with AI review.",
        "fullDescription": "CampusNote Pro is an AI-assisted academic archive designed to solve the problem of course notes getting lost in student group chats. Students can upload materials in an organized hierarchy by faculty and course code.\n\nAn external AI service reviews the quality of uploaded documents, and approved content is published."
      }
    }
  },
  {
    "id": "6",
    "slug": "student-information-system",
    "title": "Student Information System",
    "cardText": "Öğrenci, eğitmen ve yönetici panelleri olan Java Swing masaüstü uygulaması.",
    "status": "school",
    "size": "mid",
    "fullDescription": "Görsel tabanlı programlama dersim için yaptığım bu proje, öğrenci, eğitmen ve yönetici (admin) rolleri için özelleştirilmiş etkileşimli panellere sahip, rol tabanlı bir Üniversite Otomasyon Sistemidir. Geleneksel bir SQL veritabanı yerine yerel dosya sistemi (File I/O) mimarisi kullanılarak sıfırdan geliştirilmiş, modüler yapıda ve modern tasarımlı bir Java Swing masaüstü uygulamasıdır.",
    "technologies": ["Java", "Swing", "FlatLaf"],
    "githubUrl": "https://github.com/BaverCls/Student-Information-System",
    "displayOrder": 6,
    "art": {
      "main": { "src": "/images/projects/sis-admin.webp", "width": 1162, "height": 530 }
    },
    "screens": [
      { "src": "/images/projects/sis-admin.webp", "width": 1162, "height": 530, "kind": "wide", "label": { "tr": "Kullanıcı yönetimi", "en": "User management" } },
      { "src": "/images/projects/sis-stats.webp", "width": 1132, "height": 560, "kind": "wide", "label": { "tr": "Raporlar", "en": "Reports" } }
    ],
    "translations": {
      "en": {
        "title": "Student Information System",
        "cardText": "A Java Swing desktop app with student, instructor and admin panels.",
        "fullDescription": "A role-based university management system built for my visual programming course, with dedicated interactive panels for students, instructors, and administrators. Developed from scratch as a modular Java Swing desktop application with a modern interface, it uses local file I/O instead of a traditional SQL database."
      }
    }
  },
  {
    "id": "7",
    "slug": "santiye-takip-ve-saha-yonetimi",
    "name": "Şantiye Takip",
    "title": "Şantiye Takip ve Saha Yönetim Sistemi",
    "cardText": "İş planı, günlük saha kaydı, ilerleme ve problem takibini tek yerde toplayan mobil uygulama. Bitirme projem.",
    "status": "done",
    "size": "big",
    "shortDescription": "React Native, Spring Boot ve PostgreSQL kullanarak geliştirdiğim; inşaat projelerinde iş planlama, günlük saha kayıtları, ilerleme takibi ve problem yönetimini tek platformda birleştiren mobil bitirme projem.",
    "fullDescription": "İnşaat firmalarının şantiye süreçlerini dijital ortamda daha düzenli ve verimli yönetebilmesi amacıyla geliştirdiğim mobil uygulama ve aynı zamanda üniversite bitirme projem.\n\nSistem; projelerin, iş planlarının, günlük saha faaliyetlerinin, gerçekleşen iş miktarlarının, fotoğrafların ve saha problemlerinin merkezi olarak takip edilmesine odaklanıyor.\n\nMiktarlı işlerde gerçekleşen ilerlemenin otomatik hesaplanması, proje genelinde ağırlıklı ilerleme takibi, kullanıcı rollerine dayalı yetkilendirme ve raporlama uygulamanın önemli işlevleri arasında yer alıyor.\n\nMobil uygulamayı React Native ve Expo, backend'i Java Spring Boot, veritabanını ise PostgreSQL ile geliştirdim. Mobil uygulama ile sunucu arasındaki veri iletişimi REST API üzerinden sağlanıyor.",
    "technologies": ["React Native", "Expo", "Java", "Spring Boot", "PostgreSQL", "REST API"],
    "category": "Mobil Geliştirme / Full-Stack",
    "displayOrder": 1,
    "art": {
      "main": { "src": "/images/projects/san-1.webp", "width": 828, "height": 1736 },
      "second": { "src": "/images/projects/san-2.webp", "width": 828, "height": 1736 },
      "extra": { "src": "/images/projects/san-5.webp", "width": 828, "height": 1736 }
    },
    "screens": [
      { "src": "/images/projects/san-1.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "Ana sayfa", "en": "Home" } },
      { "src": "/images/projects/san-2.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "Proje detayı", "en": "Project details" } },
      { "src": "/images/projects/san-3.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "İş planı", "en": "Work plan" } },
      { "src": "/images/projects/san-4.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "İş detayı", "en": "Task details" } },
      { "src": "/images/projects/san-5.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "Maliyet takibi", "en": "Cost tracking" } }
    ],
    "translations": {
      "en": {
        "name": "Site Management",
        "title": "Construction Site Management System",
        "cardText": "A mobile app that brings work plans, daily site records, progress and issues together. My graduation project.",
        "shortDescription": "My graduation project, a mobile application built with React Native, Spring Boot, and PostgreSQL to centralize construction planning, daily site records, progress tracking, and issue management.",
        "fullDescription": "A mobile application and university graduation project designed to help construction companies manage on-site operations more efficiently through a centralized digital platform.\n\nThe system focuses on managing construction projects, work schedules, daily site activities, completed work quantities, site photographs, and reported issues.\n\nKey capabilities include automatic progress calculation for quantity-based tasks, weighted overall project progress tracking, role-based access control, and reporting.\n\nI built the mobile application with React Native and Expo, the backend with Java Spring Boot, and the database with PostgreSQL. The mobile client and the server communicate through a REST API.",
        "category": "Mobile Development / Full-Stack"
      }
    }
  },
  {
    "id": "8",
    "slug": "retail-inventory",
    "name": "Retail Inventory",
    "title": "RIOA — Perakende Envanter Karar Destek Sistemi",
    "cardText": "Bir otomatın satış geçmişinden talep tahmini, ürün yerleşimi ve dolum sıklığı kararı çıkaran sistem.",
    "status": "done",
    "size": "big",
    "shortDescription": "Tek bir otomatın geçmiş satış verilerinden yola çıkarak talep tahmini, ürün yerleşimi ve dolum sıklığı kararlarını destekleyen akademik prototip.",
    "fullDescription": "RIOA, bir otomatta hangi ürünün ne kadar satacağını, hangi ürüne kaç göz ayrılacağını ve makinenin ne sıklıkla doldurulacağını geçmiş veriler üzerinden inceleyen bir karar destek sistemidir. Ocak 2006 – Şubat 2009 arasında 781 ziyarette kaydedilen 49 ürünün verisini kullanır.\n\nGenel bakış ekranı satış, ciro, brüt kâr ve boş göz oranını, makinenin son ziyaretteki doluluk durumuyla birlikte gösterir.\n\nPlanlama bölümünde 32 gözün ürünlere dağılımı için dinamik programlama ve açgözlü (greedy) yöntemin sonuçları mevcut yerleşimle karşılaştırılır. Senaryo ekranı ise farklı ziyaret sıklıklarının karşılanan talebe, kaçan satışa ve net katkıya etkisini 1.000 tekrarlı simülasyon sonuçlarıyla sunar.\n\nAnalist ekranında kayıtlı satış, tahmin ve planlar hakkında soru sorulabilir; yanıtlar metin ve grafikle verilir. Arayüz Türkçe ve İngilizce kullanılabilir.\n\nBir grup projesiydi. Benim görevim verinin ön işlenmesi, belirlenen tahmin ve optimizasyon yöntemlerinin kodlanması ve veritabanının yönetimiydi; backend ve frontend geliştirmesine de destek verdim.",
    "technologies": ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
    "githubUrl": "https://github.com/BaverCls/retail-inventory-optimization",
    "category": "Veri Analizi / Karar Destek",
    "displayOrder": 3,
    "art": {
      "main": { "src": "/images/projects/retail-machine.webp", "width": 750, "height": 658 },
      "extra": { "src": "/images/projects/retail-chart.webp", "width": 1100, "height": 790 }
    },
    "screens": [
      { "src": "/images/retail-inventory/01-overview.webp", "width": 2160, "height": 1455, "kind": "wide", "label": { "tr": "Genel bakış", "en": "Overview" } },
      { "src": "/images/retail-inventory/02-assortment.webp", "width": 2160, "height": 1455, "kind": "wide", "label": { "tr": "Ürün yerleşimi", "en": "Assortment" } },
      { "src": "/images/retail-inventory/03-scenarios.webp", "width": 2160, "height": 1455, "kind": "wide", "label": { "tr": "Senaryolar", "en": "Scenarios" } },
      { "src": "/images/retail-inventory/04-ai-analyst.webp", "width": 2160, "height": 1455, "kind": "wide", "label": { "tr": "Analist", "en": "Analyst" } }
    ],
    "translations": {
      "en": {
        "name": "Retail Inventory",
        "title": "RIOA — Retail Inventory Decision Support",
        "cardText": "A system that turns a vending machine’s sales history into forecasts, slot plans and refill decisions.",
        "shortDescription": "An academic prototype that uses the sales history of a single vending machine to support demand forecasting, slot allocation, and refill frequency decisions.",
        "fullDescription": "RIOA is a decision support system that uses historical data to explore how much each product in a vending machine will sell, how many slots it should get, and how often the machine should be refilled. It draws on records for 49 products over 781 visits between January 2006 and February 2009.\n\nThe overview shows units sold, revenue, gross profit, and the share of empty slots, alongside the machine's stock at the last recorded visit.\n\nIn the planning section, dynamic programming and greedy allocations of the 32 slots are compared with the current layout. The scenarios view shows how visit frequency affects demand served, lost sales, and net contribution, using results from 1,000 simulation replications.\n\nThe analyst view answers questions about saved sales, forecasts, and plans with text and charts. The interface is available in Turkish and English.\n\nThis was a group project. I was responsible for preprocessing the data, implementing the agreed forecasting and optimization methods, and managing the database; I also supported backend and frontend development.",
        "category": "Data Analysis / Decision Support"
      }
    }
  },
  {
    "id": "9",
    "slug": "project-aevum",
    "title": "Project Aevum",
    "cardText": "Tarih ve genel kültürü portre, harita ve zaman çizelgesiyle oynatan mini oyunlar.",
    "status": "beta",
    "size": "big",
    "shortDescription": "Tarih ve genel kültürü portreler, haritalar, bayraklar ve zaman çizelgeleri üzerinden oynatan mini oyunlar.",
    "fullDescription": "Project Aevum, tarih ve genel kültür üzerine mini oyunları tek bir web uygulamasında toplar. Portreden kişiyi tanımak, haritada parlayan topraklardan imparatorluğu bulmak ya da olayları doğru sıraya dizmek bu oyunlardan birkaçı.\n\nOyunlar herkese aynı soruların geldiği günlük meydan okuma veya serbest oyun olarak oynanabilir. Oynadıkça karşılaşılan kişi, olay ve yapılar bilgi kartı olarak arşive eklenir. Arayüz Türkçe ve İngilizce kullanılabilir.\n\nProje canlı beta aşamasında. Buradaki bağlantı şu an demo adresine gider.",
    "technologies": ["React", "TypeScript", "Tailwind CSS"],
    "category": "Web Uygulaması / Oyun",
    "liveDemoUrl": "https://aevum.bavdev.workers.dev/",
    "displayOrder": 2,
    "art": {
      "main": { "src": "/images/projects/aevum-tile.webp", "width": 1620, "height": 1170 },
      "extra": { "src": "/images/projects/aevum-m.webp", "width": 828, "height": 1736 }
    },
    "screens": [
      { "src": "/images/projects/aevum-1.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Ana sayfa", "en": "Home" } },
      { "src": "/images/projects/aevum-2.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Oyunlar", "en": "Games" } },
      { "src": "/images/projects/aevum-3.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Kayıp İmparatorluklar", "en": "Lost Empires" } },
      { "src": "/images/projects/aevum-m.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "Telefonda", "en": "On a phone" } }
    ],
    "translations": {
      "en": {
        "title": "Project Aevum",
        "cardText": "Mini games that turn history and general knowledge into play.",
        "shortDescription": "Mini games that turn history and general knowledge into play through portraits, maps, flags, and timelines.",
        "fullDescription": "Project Aevum brings mini games about history and general knowledge together in one web application. Naming a figure from a portrait, finding an empire from the territory glowing on a map, and putting events in the right order are a few of them.\n\nGames can be played as a daily challenge, with the same questions for everyone, or in free play. The people, events, and buildings you come across are added to an archive as knowledge cards. The interface is available in Turkish and English.\n\nThe project is in live beta. The link here currently leads to a demo address.",
        "category": "Web Application / Games"
      }
    }
  },
  {
    "id": "10",
    "slug": "planner",
    "title": "Planner",
    "cardText": "Planları ve harcamaları tek yerde tutan kişisel ajanda. Henüz başında.",
    "status": "dev",
    "size": "small",
    "shortDescription": "Bilgisayarda ve telefonda tarayıcıdan kullanılan, plan ve harcamaları bir arada tutan kişisel ajanda. Geliştirme aşamasında.",
    "fullDescription": "Planner, günlük planları ve harcamaları bir arada tutan kişisel bir ajanda. Bir yanda günün akışı ve boş saatler, diğer yanda hafta görünümü, henüz günü belli olmayan işler ve harcamalar yer alıyor.\n\nBilgisayarda tarayıcıdan, telefonda ise ana ekrana eklenerek kullanılması için tasarlıyorum. Geliştirmenin henüz başındayım; buradaki ekranlar örnek veriyle çekildi ve ileride değişecek.",
    "category": "Kişisel Proje",
    "technologies": ["React", "TypeScript", "Supabase"],
    "displayOrder": 10,
    "screens": [
      { "src": "/images/projects/planner-1.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Hafta", "en": "Week" } },
      { "src": "/images/projects/planner-2.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Takvim", "en": "Calendar" } },
      { "src": "/images/projects/planner-3.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Harcama", "en": "Expenses" } },
      { "src": "/images/projects/planner-m.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "Telefonda", "en": "On a phone" } }
    ],
    "translations": {
      "en": {
        "title": "Planner",
        "cardText": "A personal agenda for plans and expenses in one place. Still at an early stage.",
        "shortDescription": "A personal agenda that keeps plans and expenses together, used in the browser on computers and phones. In development.",
        "fullDescription": "Planner is a personal agenda that keeps daily plans and expenses together. One side shows the flow of the day and its free hours; the other holds the week, tasks without a day yet, and expenses.\n\nI am designing it to run in the browser on a computer and from the home screen on a phone. Development has only just started; the screens here use sample data and will change.",
        "category": "Personal Project"
      }
    }
  },
  {
    "id": "11",
    "slug": "friendship-quiz",
    "title": "Friendship Quiz",
    "cardText": "Arkadaşların seni ne kadar tanıyor? Hesap gerektirmeyen küçük bir quiz prototipi.",
    "status": "hobby",
    "size": "small",
    "shortDescription": "Arkadaşlarının seni ne kadar tanıdığını ölçen, hesap gerektirmeyen küçük bir quiz.",
    "fullDescription": "Kendin hakkında on soruluk bir quiz hazırlayıp bağlantısını paylaşıyorsun; arkadaşların çözüyor, isterlerse sana özel bir mektup bırakıyor. Hobi olarak kısa sürede yaptığım küçük bir proje.\n\nProje şu an prototip aşamasında; geliştirmeye devam edip etmeyeceğim ileride belli olacak. Buradaki bağlantı demo adresine gider.",
    "technologies": ["React", "TypeScript", "Cloudflare Workers"],
    "category": "Web Uygulaması",
    "liveDemoUrl": "https://friendshipquiz.bavdev.workers.dev/",
    "githubUrl": "https://github.com/BaverCls/FriendshipQuiz",
    "displayOrder": 11,
    "screens": [
      { "src": "/images/projects/friend-1.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Ana sayfa", "en": "Home" } },
      { "src": "/images/projects/friend-2.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Davet hazırlama", "en": "Preparing the invitation" } },
      { "src": "/images/projects/friend-3.webp", "width": 2160, "height": 1350, "kind": "wide", "label": { "tr": "Mektuplar", "en": "Letters" } },
      { "src": "/images/projects/friend-m.webp", "width": 828, "height": 1736, "kind": "phone", "label": { "tr": "Telefonda", "en": "On a phone" } }
    ],
    "translations": {
      "en": {
        "title": "Friendship Quiz",
        "cardText": "How well do your friends know you? A small quiz prototype, no account needed.",
        "shortDescription": "A small quiz, no account needed, that shows how well your friends know you.",
        "fullDescription": "You write a ten-question quiz about yourself and share the link; your friends take it and can leave you a private letter. A small hobby project I built in a short time.\n\nIt is a prototype for now, and I have not decided yet whether to take it further. The link here goes to the demo address.",
        "category": "Web Application"
      }
    }
  }
];

export const projects = [...projectRecords].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
export const featuredProjects = projects.filter(project => project.featured !== false);

export function localizeProject(project: Project, language: 'tr' | 'en'): Project {
  const translation = language === 'en' ? project.translations?.en : undefined;
  const defined = Object.fromEntries(Object.entries(translation || {}).filter(([, value]) => value !== undefined && value !== ''));
  return { ...project, ...defined };
}
