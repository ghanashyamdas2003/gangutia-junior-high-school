
import { useEffect, useState } from "react";
import "./App.css";

const schoolAddress = {
  en: "Gangutia, Belda, Paschim Medinipur, West Bengal – 721451, India",
  bn: "গাঙ্গুটিয়া, বেলদা, পশ্চিম মেদিনীপুর, পশ্চিমবঙ্গ – ৭২১৪৫১, ভারত",
};

const googleMapsUrl =
  "https://maps.app.goo.gl/BwuoddrZTRoEjjm67";

const schoolFacts = {
  students: 79,
  teachers: 5,
  classes: "V–VIII",
  established: 2009,
  medium: "Bengali",
};

// All 20 school photographs
// Assumes the files are named GJHS_1.jpg through GJHS_20.jpg
const galleryImages = Array.from({ length: 20 }, (_, index) => ({
  url: `/images/GJHS_${index + 1}.jpg`,
  alt: `Gangutia Junior High School photograph ${index + 1}`,
}));

const facilities = [
  { icon: "💧", en: "Drinking Water", bn: "পানীয় জল" },
  { icon: "🚻", en: "Toilets", bn: "শৌচাগার" },
  { icon: "🧼", en: "Handwashing Facility", bn: "হাত ধোয়ার ব্যবস্থা" },
  { icon: "💡", en: "Electricity", bn: "বিদ্যুৎ" },
  { icon: "⚽", en: "Playground", bn: "খেলার মাঠ" },
  { icon: "📚", en: "Books Library", bn: "বইয়ের লাইব্রেরি" },
  { icon: "♿", en: "Accessible Ramps", bn: "প্রবেশযোগ্য র‍্যাম্প" },
  { icon: "🛤️", en: "Ramp Handrails", bn: "র‍্যাম্পে হাতল" },
  { icon: "🩺", en: "Medical Check-up", bn: "স্বাস্থ্য পরীক্ষা" },
];

const content = {
  en: {
    top: "School Information | West Bengal, India",
    location: "Gangutia, Belda, Paschim Medinipur, West Bengal",
    menu: [
      "Home", "About Us", "Teachers", "Students",
      "Facilities", "Notices", "Gallery", "Contact",
    ],
    welcome: "WELCOME TO OUR SCHOOL",
    title: "Gangutia Junior High School",
    subtitle: "Education • Discipline • Knowledge • A Brighter Future",
    explore: "Explore Our School",
    about: "About Our School",
    aboutText:
      "Gangutia Junior High School is located in Gangutia, Belda, Paschim Medinipur, West Bengal. The school provides education in Bengali medium for Classes V to VIII. We aim to create a positive learning environment where every student can develop knowledge, confidence, creativity and good values.",
    students: "Total Students",
    teachers: "Teaching Staff",
    classes: "School Classes",
    notice: "Latest Notices",
    noticeText:
      "School announcements and important notices will be published here.",
    teachersTitle: "Our Teachers",
    teachersText:
      "Our school has 5 teachers who support students in their learning and development.",
    studentsTitle: "Our Students",
    studentsText:
      "We encourage every student to learn, participate and grow.",
    facilities: "School Facilities",
    facilitiesText: "Facilities reported for the school include:",
    gallery: "School Gallery",
    galleryText:
      "Explore photographs and special moments from Gangutia Junior High School.",
    contact: "Contact Our School",
    contactText:
      "We welcome parents, students and visitors to connect with our school.",
    address: "School Address",
    map: "Find on Google Maps",
    established: "Established",
    medium: "Medium of Instruction",
    footer: "Learning today, leading tomorrow.",
    rights: "All Rights Reserved.",
    photoNote: "Photographs of Gangutia Junior High School.",
    close: "Close image",
    previous: "Previous image",
    next: "Next image",
  },

  bn: {
    top: "বিদ্যালয়ের তথ্য | পশ্চিমবঙ্গ, ভারত",
    location: "গাঙ্গুটিয়া, বেলদা, পশ্চিম মেদিনীপুর, পশ্চিমবঙ্গ",
    menu: [
      "হোম", "আমাদের বিদ্যালয়", "শিক্ষক-শিক্ষিকা", "ছাত্র-ছাত্রী",
      "পরিকাঠামো", "বিজ্ঞপ্তি", "ছবির গ্যালারি", "যোগাযোগ",
    ],
    welcome: "আমাদের বিদ্যালয়ে স্বাগতম",
    title: "গাঙ্গুটিয়া জুনিয়র হাই স্কুল",
    subtitle: "শিক্ষা • শৃঙ্খলা • জ্ঞান • উজ্জ্বল ভবিষ্যৎ",
    explore: "বিদ্যালয় সম্পর্কে জানুন",
    about: "আমাদের বিদ্যালয় সম্পর্কে",
    aboutText:
      "গাঙ্গুটিয়া জুনিয়র হাই স্কুল পশ্চিমবঙ্গের পশ্চিম মেদিনীপুর জেলার বেলদার গাঙ্গুটিয়ায় অবস্থিত। বিদ্যালয়ে পঞ্চম থেকে অষ্টম শ্রেণি পর্যন্ত বাংলা মাধ্যমে শিক্ষাদান করা হয়। প্রত্যেক শিক্ষার্থীর জ্ঞান, আত্মবিশ্বাস, সৃজনশীলতা ও ভালো মূল্যবোধ গড়ে তোলাই আমাদের লক্ষ্য।",
    students: "মোট ছাত্র-ছাত্রী",
    teachers: "শিক্ষক-শিক্ষিকা",
    classes: "বিদ্যালয়ের শ্রেণি",
    notice: "সাম্প্রতিক বিজ্ঞপ্তি",
    noticeText:
      "বিদ্যালয়ের ঘোষণা ও গুরুত্বপূর্ণ বিজ্ঞপ্তি এখানে প্রকাশ করা হবে।",
    teachersTitle: "আমাদের শিক্ষক-শিক্ষিকা",
    teachersText:
      "আমাদের বিদ্যালয়ে ৫ জন শিক্ষক-শিক্ষিকা শিক্ষার্থীদের পড়াশোনা ও বিকাশে সহায়তা করেন।",
    studentsTitle: "আমাদের ছাত্র-ছাত্রী",
    studentsText:
      "আমরা প্রত্যেক শিক্ষার্থীকে শেখা, অংশগ্রহণ ও এগিয়ে যাওয়ার জন্য উৎসাহিত করি।",
    facilities: "বিদ্যালয়ের পরিকাঠামো",
    facilitiesText: "বিদ্যালয়ের সুযোগ-সুবিধাগুলি:",
    gallery: "বিদ্যালয়ের ছবির গ্যালারি",
    galleryText:
      "গাঙ্গুটিয়া জুনিয়র হাই স্কুলের ছবি ও বিশেষ মুহূর্তগুলি দেখুন।",
    contact: "বিদ্যালয়ে যোগাযোগ",
    contactText:
      "অভিভাবক, শিক্ষার্থী ও দর্শনার্থীদের আমাদের বিদ্যালয়ে যোগাযোগ করার জন্য স্বাগত।",
    address: "বিদ্যালয়ের ঠিকানা",
    map: "গুগল ম্যাপে দেখুন",
    established: "প্রতিষ্ঠিত",
    medium: "শিক্ষার মাধ্যম",
    footer: "আজকের শিক্ষা, আগামী দিনের নেতৃত্ব।",
    rights: "সর্বস্বত্ব সংরক্ষিত।",
    photoNote: "গাঙ্গুটিয়া জুনিয়র হাই স্কুলের ছবি।",
    close: "ছবি বন্ধ করুন",
    previous: "আগের ছবি",
    next: "পরের ছবি",
  },
};

function SchoolLogo() {
  return (
    <div className="school-logo">
      <svg viewBox="0 0 120 120" role="img"
        aria-label="Gangutia Junior High School emblem">
        <circle cx="60" cy="60" r="56"
          fill="#fff" stroke="#174a83" strokeWidth="4" />
        <circle cx="60" cy="60" r="48"
          fill="none" stroke="#e4ae24" strokeWidth="1.5" />
        <path d="M60 13V30" stroke="#e4ae24" strokeWidth="3" />
        <path d="M60 17C43 24 46 35 60 39C74 35 77 24 60 17Z"
          fill="#e4ae24" />
        <path d="M24 47Q42 36 60 49Q78 36 96 47V81Q77 70 60 85Q43 70 24 81Z"
          fill="#174a83" />
        <path d="M29 51Q45 43 57 52V77Q43 69 29 75Z"
          fill="white" />
        <path d="M63 52Q75 43 91 51V75Q77 69 63 77Z"
          fill="white" />
        <path d="M60 49V84" stroke="#e4ae24" strokeWidth="2" />
        <path d="M17 88Q60 110 103 88"
          fill="none" stroke="#26834d" strokeWidth="5" />
      </svg>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const t = content[language];

  const sectionIds = [
    "home", "about", "teachers", "students",
    "facilities", "notices", "gallery", "contact",
  ];

  useEffect(() => {
    document.title =
      "Gangutia Junior High School | গাঙ্গুটিয়া জুনিয়র হাই স্কুল";
  }, []);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);

      if (event.key === "ArrowRight") {
        setSelectedImage((current) =>
          (current + 1) % galleryImages.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) =>
          (current - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <div className="website">

      {/* TOP BAR */}
      <div className="topbar">
        <span>✦ {t.top}</span>

        <div className="language-switch">
          <button
            type="button"
            className={language === "en" ? "active" : ""}
            onClick={() => setLanguage("en")}
          >
            EN
          </button>

          <button
            type="button"
            className={language === "bn" ? "active" : ""}
            onClick={() => setLanguage("bn")}
          >
            বাংলা
          </button>
        </div>
      </div>

      {/* SCHOOL HEADER */}
      <header className="school-header">
        <SchoolLogo />

        <div className="school-heading">
          <h1>GANGUTIA JUNIOR HIGH SCHOOL</h1>
          <h2>গাঙ্গুটিয়া জুনিয়র হাই স্কুল</h2>
          <p>📍 {t.location} – 721451, India</p>
        </div>

        <div className="header-book">📖</div>
      </header>

      {/* NAVIGATION */}
      <nav className="navbar">
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="school-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰ {language === "en" ? "MENU" : "মেনু"}
        </button>

        <div
          id="school-navigation"
          className={`nav-links ${menuOpen ? "open" : ""}`}
        >
          {t.menu.map((item, index) => (
            <a
              key={sectionIds[index]}
              href={`#${sectionIds[index]}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="hero-label">{t.welcome}</span>

            <h2>{t.title}</h2>
            <h3>গাঙ্গুটিয়া জুনিয়র হাই স্কুল</h3>

            <p>{t.subtitle}</p>

            <a href="#about" className="primary-button">
              {t.explore} <span>→</span>
            </a>
          </div>

          <div className="hero-decoration">✦</div>
        </section>

        {/* STATISTICS */}
        <section className="stats-section">
          <div className="stat-card">
            <span className="stat-icon">🎓</span>
            <div>
              <strong>{schoolFacts.students}</strong>
              <p>{t.students}</p>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">👩‍🏫</span>
            <div>
              <strong>{schoolFacts.teachers}</strong>
              <p>{t.teachers}</p>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📚</span>
            <div>
              <strong>{schoolFacts.classes}</strong>
              <p>{t.classes}</p>
            </div>
          </div>
        </section>

        {/* ABOUT AND NOTICES */}
        <section className="two-column">
          <article className="info-card" id="about">
            <span className="section-kicker">OUR SCHOOL</span>

            <h2>🏫 {t.about}</h2>
            <p>{t.aboutText}</p>

            <p style={{ marginTop: "12px" }}>
              <strong>{t.established}:</strong>{" "}
              {schoolFacts.established}
              <br />
              <strong>{t.medium}:</strong>{" "}
              {language === "en" ? "Bengali" : "বাংলা"}
            </p>

            <a href="#contact" className="text-link">
              {language === "en" ? "Contact Us" : "যোগাযোগ করুন"} →
            </a>
          </article>

          <article className="info-card notice-card" id="notices">
            <span className="section-kicker">ANNOUNCEMENTS</span>

            <h2>📢 {t.notice}</h2>

            <div className="notice-item">
              <span className="notice-date">NOTICE</span>
              <p>{t.noticeText}</p>
            </div>
          </article>
        </section>

        {/* TEACHERS */}
        <section className="section-block" id="teachers">
          <div className="section-heading">
            <span className="section-kicker">OUR GUIDES</span>
            <h2>👩‍🏫 {t.teachersTitle}</h2>
            <p>{t.teachersText}</p>
          </div>

          <div className="simple-feature">
            <span>👩‍🏫</span>
            <strong>{schoolFacts.teachers}</strong>
            <p>{t.teachers}</p>
          </div>
        </section>

        {/* STUDENTS */}
        <section className="section-block student-section" id="students">
          <div className="section-heading">
            <span className="section-kicker">OUR FUTURE</span>
            <h2>🎓 {t.studentsTitle}</h2>
            <p>{t.studentsText}</p>
          </div>

          <div className="student-highlight">
            <strong>{schoolFacts.students}</strong>
            <span>{t.students}</span>
          </div>
        </section>

        {/* FACILITIES */}
        <section className="section-block" id="facilities">
          <div className="section-heading">
            <span className="section-kicker">LEARNING ENVIRONMENT</span>
            <h2>🏫 {t.facilities}</h2>
            <p>{t.facilitiesText}</p>
          </div>

          <div className="facilities-grid">
            {facilities.map((facility) => (
              <div className="facility-card" key={facility.en}>
                <span>{facility.icon}</span>
                <h3>
                  {language === "en" ? facility.en : facility.bn}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* GALLERY - ALL 20 PHOTOS */}
        <section className="section-block" id="gallery">
          <div className="section-heading">
            <span className="section-kicker">SCHOOL MEMORIES</span>
            <h2>📸 {t.gallery}</h2>
            <p>{t.galleryText}</p>
          </div>

          <div className="gallery-grid">
            {galleryImages.map((photo, index) => (
              <button
                type="button"
                className="gallery-image"
                key={photo.url}
                onClick={() => setSelectedImage(index)}
                aria-label={`Open school photograph ${index + 1}`}
              >
                <img
                  src={photo.url}
                  alt={photo.alt}
                  loading="lazy"
                />
                <span className="gallery-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <p className="photo-note">{t.photoNote}</p>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <span className="section-kicker">GET IN TOUCH</span>

          <h2>📍 {t.contact}</h2>
          <p>{t.contactText}</p>

          <div className="contact-address">
            <span>📌</span>
            <div>
              <strong>{t.address}</strong>
              <p>{schoolAddress[language]}</p>
            </div>
          </div>

          <a
            className="map-button"
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            📍 {t.map}
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <SchoolLogo />

        <div className="footer-content">
          <h2>GANGUTIA JUNIOR HIGH SCHOOL</h2>
          <h3>গাঙ্গুটিয়া জুনিয়র হাই স্কুল</h3>

          <p>{schoolAddress[language]}</p>
          <p className="footer-motto">{t.footer}</p>

          <div className="footer-line" />

          <small>
            © {new Date().getFullYear()} Gangutia Junior High School.{" "}
            {t.rights}
          </small>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <button
        type="button"
        className="back-to-top"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
        aria-label="Back to top"
      >
        ↑
      </button>

      {/* IMAGE LIGHTBOX */}
      {selectedImage !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="School photo viewer"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label={t.close}
          >
            ×
          </button>

          <button
            type="button"
            className="lightbox-arrow lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedImage(
                (selectedImage - 1 + galleryImages.length) %
                  galleryImages.length
              );
            }}
            aria-label={t.previous}
          >
            ‹
          </button>

          <img
            src={galleryImages[selectedImage].url}
            alt={galleryImages[selectedImage].alt}
            className="lightbox-photo"
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedImage(
                (selectedImage + 1) % galleryImages.length
              );
            }}
            aria-label={t.next}
          >
            ›
          </button>

          <p className="lightbox-caption">
            {selectedImage + 1} / {galleryImages.length}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
