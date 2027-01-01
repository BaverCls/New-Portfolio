const tr = {
  nav: {
    projects: "Projeler",
    about: "Hakkımda",
    contact: "İletişim",
    label: "Ana gezinme",
    skip: "İçeriğe geç",
    theme: "Karanlık tema"
  },
  language: {
    label: "Dil seçimi",
    tr: "Türkçe seç",
    en: "İngilizce seç"
  },
  hero: {
    title: "Fikirden çalışan ürüne",
    description: "Web ve mobil uygulamalar geliştiriyor, projelerimde arayüzden veritabanına kadar farklı katmanlarda çalışıyorum.",
    cv: "CV’yi indir",
    pause: "Animasyonu durdur",
    play: "Animasyonu oynat"
  },
  states: {
    done: "Tamamlandı",
    beta: "Canlı beta",
    dev: "Geliştiriliyor",
    school: "Okul projesi",
    hobby: "Hobi projesi",
    plan: "Planlanıyor"
  },
  projects: {
    all: "Tüm projeler",
    source: "Kaynak kodu",
    demo: "Canlı demo",
    technologies: "Teknolojiler",
    status: "Durum",
    category: "Alan",
    next: "Sıradaki proje",
    screen: "ekran görüntüsü",
    enlarge: "büyüt",
    previousScreen: "Önceki ekran",
    nextScreen: "Sonraki ekran",
    missingDescription: "Bu projenin açıklaması henüz eklenmedi."
  },
  about: {
    heading: "Hakkımda",
    bio: [
      "Bugün özellikle web ve mobil teknolojilere ilgi duyuyor, bir fikri tasarımından iş mantığına kadar çalışan bir ürüne dönüştürmekten keyif alıyorum.",
      "Yapay Zeka araçlarından yararlanarak daha modern, estetik ve kullanıcı odaklı ürünler geliştirmeye ilgi duyuyorum. Yeni teknolojileri araştırarak ve gerçek projelerde uygulayarak kendimi geliştirmeye devam ediyorum."
    ],
    timeline: [
      {
        year: "2022-2027",
        title: "Bilgisayar Mühendisliği",
        subtitle: "İstanbul Arel Üniversitesi",
        description: "Ocak 2027'de mezun oldum. Eğitimim boyunca yazılımın farklı alanlarında temel edindim ve bunu web, mobil ve veri projelerinde uyguladım."
      },
      {
        year: "2023",
        title: "Web Development",
        subtitle: "Frontend’den full-stack geliştirmeye",
        description: "Web geliştirmeye temel frontend teknolojilerini öğrenerek başladım. Sonraki aşamalarda backend ve veritabanı teknolojileriyle çalışarak uçtan uca full-stack web uygulamaları geliştirmeye yöneldim."
      },
      {
        year: "2026",
        title: "Mobil Geliştirme",
        subtitle: "React Native ve Expo ile uçtan uca geliştirme",
        description: "React Native ve Expo ile mobil uygulama geliştirmeye yöneldim. Mobil arayüzün yanında uygulamanın Spring Boot backend'ini ve PostgreSQL veritabanını da kendim hazırladım."
      }
    ],
    skills: [
      {
        name: "Web",
        detail: "React, JavaScript, Tailwind CSS"
      },
      {
        name: "Backend ve veri",
        detail: "Java, Spring Boot, Python, SQL"
      },
      {
        name: "Mobil",
        detail: "React Native, Expo"
      },
      {
        name: "Dil",
        detail: "İngilizce (C1)"
      }
    ]
  },
  contact: {
    heading: "Bir proje fikriniz mi var?",
    description: "Bir web ya da mobil uygulama fikriniz varsa, bana yazın. Üzerine birlikte konuşalım.",
    write: "Mesaj yaz",
    ideasLabel: "Ne yaptırmak istiyorsunuz?",
    ideas: {
      web: {
        label: "Web sitesi",
        start: "Bir web sitesi fikrim var. "
      },
      app: {
        label: "Mobil uygulama",
        start: "Bir mobil uygulama fikrim var. "
      },
      panel: {
        label: "Yönetim paneli",
        start: "Bir yönetim paneli fikrim var. "
      },
      open: {
        label: "Henüz net değil"
      }
    }
  },
  form: {
    title: "Mesaj yazın",
    intro: "Projenizi, sorunuzu ya da iş teklifinizi kısaca anlatın.",
    name: "Adınız",
    email: "E-posta adresiniz",
    message: "Mesajınız",
    send: "Gönder",
    sending: "Gönderiliyor",
    close: "Kapat",
    privacyLink: "Aydınlatma metni",
    privacyLead: "Bilgileriniz yalnızca size yanıt vermek için kullanılır.",
    consent: "Mesajımın yurt dışındaki hizmetler (Vercel, Resend, Gmail) üzerinden iletilmesine açık rıza veriyorum.",
    consentRisk: "Bu ülkelerde verilere Türkiye'dekiyle aynı koruma sağlanmayabilir.",
    consentError: "Göndermek için bu onay gerekiyor. Dilerseniz doğrudan e-posta da yazabilirsiniz.",
    starterHint: "Böyle de gönderebilirsiniz; birkaç ayrıntı eklerseniz daha net yanıt veririm.",
    backToForm: "Mesaja dön",
    notice: {
      title: "Aydınlatma metni",
      sections: [
        ["Veri sorumlusu", "Mustafa Baver Çalış. Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca hazırlanmıştır."],
        ["Hangi bilgiler, neden", "Adınız, e-posta adresiniz ve mesajınız, size yanıt verebilmek için kullanılır. Art arda gönderimi sınırlamak için IP adresiniz de kısa süre sunucu belleğinde tutulur. Bilgileriniz reklam için kullanılmaz."],
        ["Nasıl ve hangi sebeple", "Bilgiler bu formu doldurduğunuzda elektronik olarak alınır. Hukuki sebep, size yanıt verme konusundaki meşru menfaat (KVKK md. 5/2-f), iş görüşmelerinde ise sözleşmenin kurulması için gerekli olmasıdır (md. 5/2-c)."],
        ["Kimlere aktarılır", "Mesaj; siteyi barındıran Vercel, e-postayı ileten Resend ve e-posta kutusunu sağlayan Google (Gmail) üzerinden bana ulaşır. Bu hizmetler bilgileri yurt dışında işler. Aktarım, formda ayrıca verdiğiniz açık rızaya dayanır (md. 9/6-a)."],
        ["Ne kadar saklanır", "Mesajınız, görüşmemiz için gerekli olduğu sürece e-posta kutumda kalır; istediğinizde silerim. Resend gönderim kayıtlarını 30 gün saklar."],
        ["Haklarınız", "KVKK md. 11 uyarınca bilgilerinizin işlenip işlenmediğini, amacını ve aktarıldığı kişileri öğrenebilir; düzeltilmesini, silinmesini ve bunun aktarılan kişilere bildirilmesini isteyebilir, yalnızca otomatik analizle çıkan aleyhinize sonuca itiraz edebilir ve hukuka aykırı işleme nedeniyle zararınızın giderilmesini talep edebilirsiniz. Rızanızı dilediğiniz zaman geri alabilirsiniz. Başvuru için:"]
      ]
    },
    nameError: "Adınızı yazın.",
    emailError: "Geçerli bir e-posta yazın. Örnek: ad@ornek.com",
    messageError: "Mesajınız en az 10 karakter olmalı.",
    sentTitle: "Mesajınız gönderildi",
    sent: "Yanıtı şu adrese göndereceğim:",
    failed: "Mesaj gönderilemedi. Yazdıklarınız duruyor; tekrar deneyebilir ya da e-postayla gönderebilirsiniz.",
    tooMany: "Kısa sürede çok fazla mesaj gönderildi. Biraz sonra tekrar deneyin ya da e-postayla yazın.",
    byEmail: "E-postayla gönder",
    orEmail: "E-postayı tercih ederseniz:",
    trap: "Bu alanı boş bırakın"
  },
  footer: {
    credit: "Tasarım ve geliştirme"
  },
  notFound: {
    title: "Sayfa bulunamadı",
    description: "Bu adres mevcut değil veya proje kaldırılmış olabilir.",
    back: "Ana sayfaya dön"
  },
  seo: {
    title: "Mustafa Baver Çalış | Full-Stack Developer",
    description: "Mustafa Baver Çalış'ın web ve mobil projeleri, deneyimi ve iletişim bilgileri."
  }
};

const en: typeof tr = {
  nav: {
    projects: "Projects",
    about: "About",
    contact: "Contact",
    label: "Main navigation",
    skip: "Skip to content",
    theme: "Dark theme"
  },
  language: {
    label: "Select language",
    tr: "Switch to Turkish",
    en: "Switch to English"
  },
  hero: {
    title: "From ideas to working products",
    description: "I build web and mobile applications and work across different layers, from the interface to the database.",
    cv: "Download CV",
    pause: "Pause animation",
    play: "Play animation"
  },
  states: {
    done: "Completed",
    beta: "Live beta",
    dev: "In development",
    school: "School project",
    hobby: "Hobby project",
    plan: "Planned"
  },
  projects: {
    all: "All projects",
    source: "Source code",
    demo: "Live demo",
    technologies: "Technologies",
    status: "Status",
    category: "Field",
    next: "Next project",
    screen: "screenshot",
    enlarge: "enlarge",
    previousScreen: "Previous screen",
    nextScreen: "Next screen",
    missingDescription: "A description has not been added for this project yet."
  },
  about: {
    heading: "About",
    bio: [
      "Today, I am particularly interested in web and mobile technologies, and I enjoy turning an idea into a working product, from its design to its business logic.",
      "I am interested in using AI tools to build more modern, visually refined, and user-focused products. I continue to develop my skills by exploring new technologies and applying them in real projects."
    ],
    timeline: [
      {
        year: "2022-2027",
        title: "Computer Engineering",
        subtitle: "Istanbul Arel University",
        description: "I graduated in January 2027. During my studies I built a foundation across different areas of software and applied it in web, mobile, and data projects."
      },
      {
        year: "2023",
        title: "Web Development",
        subtitle: "From frontend to full-stack development",
        description: "I started with the fundamentals of frontend development. As I began working with backend systems and databases, I moved into building full-stack web applications from end to end."
      },
      {
        year: "2026",
        title: "Mobile Development",
        subtitle: "End-to-end development with React Native and Expo",
        description: "I moved into mobile app development with React Native and Expo. Alongside the mobile interface, I also built the app's Spring Boot backend and PostgreSQL database."
      }
    ],
    skills: [
      {
        name: "Web",
        detail: "React, JavaScript, Tailwind CSS"
      },
      {
        name: "Backend and data",
        detail: "Java, Spring Boot, Python, SQL"
      },
      {
        name: "Mobile",
        detail: "React Native, Expo"
      },
      {
        name: "Language",
        detail: "English (C1)"
      }
    ]
  },
  contact: {
    heading: "Have a project in mind?",
    description: "If you have an idea for a web or mobile app, write to me. We can talk it through.",
    write: "Write a message",
    ideasLabel: "What would you like to build?",
    ideas: {
      web: {
        label: "Website",
        start: "I have an idea for a website. "
      },
      app: {
        label: "Mobile app",
        start: "I have an idea for a mobile app. "
      },
      panel: {
        label: "Admin panel",
        start: "I have an idea for an admin panel. "
      },
      open: {
        label: "Not sure yet"
      }
    }
  },
  form: {
    title: "Write a message",
    intro: "Tell me briefly about your project, question or job offer.",
    name: "Your name",
    email: "Your email",
    message: "Your message",
    send: "Send",
    sending: "Sending",
    close: "Close",
    privacyLink: "Privacy notice",
    privacyLead: "Your details are only used to reply to you.",
    consent: "I give my explicit consent for my message to be delivered through services abroad (Vercel, Resend, Gmail).",
    consentRisk: "Data may not have the same protection there as in Türkiye.",
    consentError: "This consent is needed to send the form. You can also write an email directly.",
    starterHint: "You can send it like this; a few details would help me give a clearer answer.",
    backToForm: "Back to the message",
    notice: {
      title: "Privacy notice",
      sections: [
        ["Data controller", "Mustafa Baver Çalış. This notice is given under the Turkish Personal Data Protection Law No. 6698 (KVKK)."],
        ["Which details and why", "Your name, email address and message are used to reply to you. Your IP address is also kept in server memory for a short time to limit repeated sending. Your details are not used for advertising."],
        ["How and on what basis", "The details are collected electronically when you fill in this form. The legal basis is the legitimate interest in replying to you (KVKK art. 5/2-f) and, for work enquiries, steps needed to enter into a contract (art. 5/2-c)."],
        ["Who receives them", "The message reaches me through Vercel, which hosts the site, Resend, which delivers the email, and Google (Gmail), which provides the mailbox. These services process the details outside Türkiye. The transfer is based on the explicit consent you give separately in the form (art. 9/6-a)."],
        ["How long they are kept", "Your message stays in my mailbox as long as our conversation needs it, and I delete it when you ask. Resend keeps delivery records for 30 days."],
        ["Your rights", "Under KVKK art. 11 you can learn whether your details are processed, why, and who receives them; ask for them to be corrected or deleted and for recipients to be told; object to an unfavourable result based only on automated analysis; and claim compensation for damage caused by unlawful processing. You can withdraw your consent at any time. To apply, write to:"]
      ]
    },
    nameError: "Enter your name.",
    emailError: "Enter a valid email. Example: name@example.com",
    messageError: "Your message needs at least 10 characters.",
    sentTitle: "Your message was sent",
    sent: "I will reply to:",
    failed: "The message could not be sent. Your text is still here; try again or send it by email.",
    tooMany: "Too many messages in a short time. Try again in a little while, or write by email.",
    byEmail: "Send by email",
    orEmail: "If you prefer email:",
    trap: "Leave this field empty"
  },
  footer: {
    credit: "Design and development"
  },
  notFound: {
    title: "Page not found",
    description: "This address does not exist, or the project may have been removed.",
    back: "Back to home"
  },
  seo: {
    title: "Mustafa Baver Çalış | Full-Stack Developer",
    description: "Web and mobile projects, experience, and contact information for Mustafa Baver Çalış."
  }
};

export const messages = { tr, en };
