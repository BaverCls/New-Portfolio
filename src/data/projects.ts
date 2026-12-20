export interface Project {
  aliases?: string[];
  translations?: { en?: Partial<Pick<Project, 'title' | 'shortDescription' | 'fullDescription' | 'category' | 'technologies'>> };
  previousVersion?: { title: string; fullDescription?: string; technologies?: string[]; liveDemoUrl?: string };
  id: string;
  slug: string;
  title: string;
  shortDescription?: string;
  fullDescription?: string;
  category?: string;
  technologies?: string[];
  coverImage?: string;
  coverFit?: 'cover' | 'contain';
  galleryImages?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  completionDate?: string;
  year?: number;
  featured?: boolean;
  displayOrder?: number;
  isDeveloping?: boolean;
}

// Recovered from the supplied PostgreSQL dump. Missing metadata stays optional.
const projectRecords: Project[] = [
  {
    "id": "1",
    "slug": "quiz-uygulamasi",
    "coverImage": "/images/OOP Quiz App.webp",
    "coverFit": "contain",
    "galleryImages": [
      "/images/Java_app1.jpg",
      "/images/Java_app2.jpg"
    ],
    "title": "Quiz Uygulaması",
    "fullDescription": "Nesne Yönelimli Programlama (OOP) mimarisine dayalı, Java Swing kütüphanesi ile geliştirilmiş grafiksel kullanıcı arayüzüne (GUI) sahip bir masaüstü uygulamasıdır. Dinamik soru-cevap mantığı ve otomatik puanlama sistemi barındırır.",
    "technologies": [
      "Java",
      "Swing"
    ],
    "githubUrl": "https://github.com/BaverCls/QuizApp",
    "isDeveloping": false,
    "displayOrder": 8,
    "translations": {
      "en": {
        "title": "Quiz Application",
        "fullDescription": "A desktop application built with Java Swing, using an object-oriented architecture and a graphical user interface. It includes dynamic question-and-answer logic and automatic scoring."
      }
    }
  },
  {
    "id": "2",
    "slug": "twitter-veritabani",
    "coverImage": "/images/x.jpg",
    "title": "Twitter (X) Tipi Veritabanı Tasarımı",
    "fullDescription": "Bir mikroblog platformu için PostgreSQL kullanarak kapsamlı bir ilişkisel veritabanı şeması ve detaylı Varlık-İlişki (ER) diyagramları tasarlanmıştır. Takipçi sistemi, dinamik tweet akışları; beğeni ve yeniden paylaşım (retweet) gibi etkileşim takibi süreçleri, veri bütünlüğünü koruyacak şekilde modellenmiştir.",
    "technologies": [
      "PostgreSQL",
      "ER Tasarımı"
    ],
    "isDeveloping": false,
    "displayOrder": 4,
    "translations": {
      "en": {
        "title": "Twitter (X) Database Design",
        "fullDescription": "A comprehensive relational database schema and detailed entity–relationship diagrams designed in PostgreSQL for a microblogging platform. Follower relationships, dynamic tweet feeds, likes, and retweets are modeled with data integrity in mind.",
        "technologies": [
          "PostgreSQL",
          "ER Design"
        ]
      }
    }
  },
  {
    "id": "3",
    "slug": "kot-yapi-kurumsal-web-sitesi",
    "coverImage": "/images/kot_yapı_kurumsal_web.webp",
    "coverFit": "contain",
    "title": "Kot Yapı — Kurumsal Web Sitesi",
    "fullDescription": "Kot Yapı için gerçek kullanım amacıyla geliştirdiğim modern kurumsal web sitesi. Önceki prototip çalışmadan farklı olarak, sürdürülebilir bir frontend mimarisi, yeniden kullanılabilir bileşenler ve modern web geliştirme teknolojileri kullanılarak hazırlanıyor.\n\nSite; firmanın inşaat, kentsel dönüşüm ve mimarlık alanlarındaki hizmetlerini, tamamlanan projelerini ve kurumsal kimliğini profesyonel şekilde sunmayı hedefliyor. Responsive tasarım, performans, kullanıcı deneyimi ve Türkçe/İngilizce içerik desteği geliştirme sürecinin önemli parçalarını oluşturuyor.\n\nProje gerçek kullanıma yönelik olarak geliştiriliyor ve henüz geliştirme sürecinde.",
    "technologies": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS"
    ],
    "isDeveloping": true,
    "displayOrder": 5,
    "shortDescription": "React, TypeScript ve modern frontend teknolojileriyle geliştirdiğim; Kot Yapı'nın hizmetlerini ve projelerini modern, hızlı ve mobil uyumlu bir arayüzle sunan kurumsal web sitesi.",
    "translations": {
      "en": {
        "title": "Kot Yapı — Corporate Website",
        "shortDescription": "A corporate website built with React, TypeScript, and modern frontend technologies, presenting Kot Yapı's services and projects through a modern, fast, and responsive interface.",
        "fullDescription": "A modern corporate website developed for Kot Yapı with real-world production use in mind. Unlike the previous prototype, this version focuses on a maintainable frontend architecture, reusable components, and modern web development practices.\n\nThe website is designed to professionally showcase the company's construction, urban renewal, and architectural services, completed projects, and corporate identity. Responsive design, performance, user experience, and bilingual content support are key priorities.\n\nThe project is currently under active development.",
        "category": "Web Development / Frontend"
      }
    },
    "aliases": [
      "web-sitesi-prototipi"
    ],
    "category": "Web Geliştirme / Frontend",
    "previousVersion": {
      "title": "Web Sitesi Prototipi",
      "fullDescription": "Bir inşaat firması için ASP.NET Core MVC, Bootstrap ve JavaScript kullanılarak modern ve duyarlı (responsive) bir web uygulaması prototipi tasarlanmıştır. İşlevsel uygulamanın Railway bulut platformunda barındırılmasıyla uçtan uca yayına alma (deployment) süreci yönetilmiş; bulut entegrasyonu ve üretim ortamı yetkinlikleri sergilenmiştir.",
      "technologies": [
        "HTML",
        "CSS",
        "JavaScript",
        "ASP.NET Core MVC",
        "C#",
        "Render"
      ],
      "liveDemoUrl": "https://kot-yapi.onrender.com/"
    }
  },
  {
    "id": "4",
    "slug": "muzik-turu-tespiti",
    "coverImage": "/images/ml_dl.jpg",
    "title": "Müzik Türü Tespiti",
    "fullDescription": "Ses sinyallerini analiz ederek müzik parçalarını otomatik olarak türlerine göre sınıflandırmayı amaçlayan bir makine öğrenmesi projesidir. Derin öğrenme/sınıflandırma algoritmaları üzerine odaklanılan bu çalışma, şu an aktif olarak geliştirilme aşamasındadır.",
    "technologies": [
      "Python",
      "Makine Öğrenmesi (Librosa  Scikit-learn)"
    ],
    "githubUrl": "https://github.com/BaverCls/MusicGenreDetection",
    "isDeveloping": false,
    "displayOrder": 6,
    "translations": {
      "en": {
        "title": "Music Genre Detection",
        "fullDescription": "A machine learning project that analyzes audio signals to automatically classify music by genre. The project focuses on deep learning and classification algorithms and is currently under active development.",
        "technologies": [
          "Python",
          "Machine Learning (Librosa, Scikit-learn)"
        ]
      }
    }
  },
  {
    "id": "5",
    "slug": "campusnote-pro",
    "coverImage": "/images/campusnote_son.webp",
    "coverFit": "contain",
    "title": "CampusNote Pro 🎓",
    "fullDescription": "CampusNote Pro, öğrenci gruplarında kaybolan ders notu sorununu çözmek için tasarlanmış yapay zeka destekli bir akademik arşiv platformudur. Öğrenciler materyallerini fakülte ve ders kodu hiyerarşisine göre düzenli bir şekilde sisteme yükleyebilirler.\n\nYüklenen belgelerin kalitesi harici bir yapay zeka servisiyle denetlenir ve onaylanan içerikler yayına alınır.",
    "technologies": [
      "React.js",
      "Tailwind CSS",
      "Java Spring Boot",
      "PostgreSQL"
    ],
    "githubUrl": "https://github.com/BaverCls/CampusNote-Pro",
    "isDeveloping": false,
    "displayOrder": 7,
    "translations": {
      "en": {
        "title": "CampusNote Pro 🎓",
        "fullDescription": "CampusNote Pro is an AI-assisted academic archive designed to solve the problem of course notes getting lost in student group chats. Students can upload materials in an organized hierarchy by faculty and course code.\n\nAn external AI service reviews the quality of uploaded documents, and approved content is published."
      }
    }
  },
  {
    "id": "6",
    "slug": "student-information-system",
    "coverImage": "/images/student-information-system.webp",
    "coverFit": "contain",
    "title": "Student Information System",
    "fullDescription": "Görsel tabanlı programlama dersim için yaptığım bu proje, öğrenci, eğitmen ve yönetici (admin) rolleri için özelleştirilmiş etkileşimli panellere sahip, rol tabanlı bir Üniversite Otomasyon Sistemidir. Geleneksel bir SQL veritabanı yerine yerel dosya sistemi (File I/O) mimarisi kullanılarak sıfırdan geliştirilmiş, modüler yapıda ve modern tasarımlı bir Java Swing masaüstü uygulamasıdır.",
    "technologies": [
      "Java",
      "Swing",
      "FlatLaf"
    ],
    "githubUrl": "https://github.com/BaverCls/Student-Information-System",
    "isDeveloping": false,
    "displayOrder": 1,
    "translations": {
      "en": {
        "title": "Student Information System",
        "fullDescription": "A role-based university management system built for my visual programming course, with dedicated interactive panels for students, instructors, and administrators. Developed from scratch as a modular Java Swing desktop application with a modern interface, it uses local file I/O instead of a traditional SQL database."
      }
    }
  },
  {
    "id": "7",
    "slug": "santiye-takip-ve-saha-yonetimi",
    "coverImage": "/images/Santiye_takip.webp",
    "coverFit": "contain",
    "title": "Şantiye Takip ve Saha Yönetim Sistemi",
    "shortDescription": "React Native, Spring Boot ve PostgreSQL kullanarak geliştirdiğim; inşaat projelerinde iş planlama, günlük saha kayıtları, ilerleme takibi ve problem yönetimini tek platformda birleştiren mobil bitirme projem.",
    "fullDescription": "İnşaat firmalarının şantiye süreçlerini dijital ortamda daha düzenli ve verimli yönetebilmesi amacıyla geliştirdiğim mobil uygulama ve aynı zamanda üniversite bitirme projem.\n\nSistem; projelerin, iş planlarının, günlük saha faaliyetlerinin, gerçekleşen iş miktarlarının, fotoğrafların ve saha problemlerinin merkezi olarak takip edilmesine odaklanıyor.\n\nMiktarlı işlerde gerçekleşen ilerlemenin otomatik hesaplanması, proje genelinde ağırlıklı ilerleme takibi, kullanıcı rollerine dayalı yetkilendirme ve raporlama uygulamanın önemli işlevleri arasında yer alıyor.\n\nMaliyet ve malzeme takibi de sistemin genişletilebilir kapsamı içerisinde değerlendiriliyor.\n\nMobil uygulama React Native ve Expo, backend Java Spring Boot, veritabanı ise PostgreSQL kullanılarak geliştiriliyor. REST API mimarisiyle mobil uygulama ve sunucu arasındaki veri iletişimi sağlanıyor.\n\nProje geliştirme aşamasındadır.",
    "translations": {
      "en": {
        "title": "Construction Site Management System",
        "shortDescription": "My graduation project, a mobile application built with React Native, Spring Boot, and PostgreSQL to centralize construction planning, daily site records, progress tracking, and issue management.",
        "fullDescription": "A mobile application and university graduation project designed to help construction companies manage on-site operations more efficiently through a centralized digital platform.\n\nThe system focuses on managing construction projects, work schedules, daily site activities, completed work quantities, site photographs, and reported issues.\n\nKey capabilities include automatic progress calculation for quantity-based tasks, weighted overall project progress tracking, role-based access control, and reporting.\n\nCost and material tracking are also considered within the system's extensible scope.\n\nThe mobile application is being developed with React Native and Expo, supported by a Java Spring Boot backend and PostgreSQL database. Communication between the mobile client and server follows a REST API architecture.\n\nThe project is currently under development.",
        "category": "Mobile Development / Full-Stack"
      }
    },
    "technologies": [
      "React Native",
      "Expo",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "REST API"
    ],
    "category": "Mobil Geliştirme / Full-Stack",
    "isDeveloping": true,
    "displayOrder": 2
  },
  {
    "id": "8",
    "slug": "retail-inventory",
    "coverImage": "/images/retail-inventory/01-overview.webp",
    "coverFit": "contain",
    "galleryImages": [
      "/images/retail-inventory/02-assortment.webp",
      "/images/retail-inventory/03-scenarios.webp",
      "/images/retail-inventory/04-ai-analyst.webp"
    ],
    "title": "RIOA — Perakende Envanter Karar Destek Sistemi",
    "shortDescription": "Tek bir otomatın geçmiş satış verilerinden yola çıkarak talep tahmini, ürün yerleşimi ve dolum sıklığı kararlarını destekleyen akademik prototip.",
    "fullDescription": "RIOA, bir otomatta hangi ürünün ne kadar satacağını, hangi ürüne kaç göz ayrılacağını ve makinenin ne sıklıkla doldurulacağını geçmiş veriler üzerinden inceleyen bir karar destek sistemidir. Ocak 2006 – Şubat 2009 arasında 781 ziyarette kaydedilen 49 ürünün verisini kullanır.\n\nGenel bakış ekranı satış, ciro, brüt kâr ve boş göz oranını, makinenin son ziyaretteki doluluk durumuyla birlikte gösterir.\n\nPlanlama bölümünde 32 gözün ürünlere dağılımı için dinamik programlama ve açgözlü (greedy) yöntemin sonuçları mevcut yerleşimle karşılaştırılır. Senaryo ekranı ise farklı ziyaret sıklıklarının karşılanan talebe, kaçan satışa ve net katkıya etkisini 1.000 tekrarlı simülasyon sonuçlarıyla sunar.\n\nAnalist ekranında kayıtlı satış, tahmin ve planlar hakkında soru sorulabilir; yanıtlar metin ve grafikle verilir. Arayüz Türkçe ve İngilizce kullanılabilir.",
    "category": "Veri Analizi / Karar Destek",
    "isDeveloping": false,
    "displayOrder": 3,
    "translations": {
      "en": {
        "title": "RIOA — Retail Inventory Decision Support",
        "shortDescription": "An academic prototype that uses the sales history of a single vending machine to support demand forecasting, slot allocation, and refill frequency decisions.",
        "fullDescription": "RIOA is a decision support system that uses historical data to explore how much each product in a vending machine will sell, how many slots it should get, and how often the machine should be refilled. It draws on records for 49 products over 781 visits between January 2006 and February 2009.\n\nThe overview shows units sold, revenue, gross profit, and the share of empty slots, alongside the machine's stock at the last recorded visit.\n\nIn the planning section, dynamic programming and greedy allocations of the 32 slots are compared with the current layout. The scenarios view shows how visit frequency affects demand served, lost sales, and net contribution, using results from 1,000 simulation replications.\n\nThe analyst view answers questions about saved sales, forecasts, and plans with text and charts. The interface is available in Turkish and English.",
        "category": "Data Analysis / Decision Support"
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
