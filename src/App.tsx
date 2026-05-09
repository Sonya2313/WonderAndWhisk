import logo from './assets/logo.svg';
import './App.css';
import { useState } from 'react';
import heroBg from './assets/hero-background.svg';
import personImg from './assets/human.svg';

function App() {
  const [openLang, setOpenLang] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('ENG');
  type Language = 'en' | 'ru';
  const [language, setLanguage] = useState<Language>('en');
  const translations = {
    en: {
      about: 'ABOUT US',
      profile: 'PROFILE',
      heroTop: 'FROM TASTES & TEXTURES TO',
      heroTitle: 'PROFESSIONALS',
      heroBottom: 'explore gastronomy sphere with us.',
      masterClasses: 'master-classes',
      shop: 'pastry-shop',
    },
    ru: {
      about: 'О НАС',
      profile: 'ПРОФИЛЬ',
      heroTop: 'ОТ ВКУСОВ И ТЕКСТУР К',
      heroTitle: 'ПРОФЕССИОНАЛАМ',
      heroBottom: 'исследуйте мир гастрономии вместе с нами.',
      masterClasses: 'мастер-классы',
      shop: 'кондитерская',
    },
  };
  const t = translations[language];
  return (
    <div className="root">
      <header className="header">
        <img src={logo} alt="Wonder & Whisk logo" className="logo" />

        <nav className="nav">
          <a href="/">{t.about}</a>
          <a href="/" className="profile-link">
            <span>{t.profile}</span>
            <svg
              className="profile-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.8-3.5 5-5 8-5s6.2 1.5 8 5" />
            </svg>
          </a>
          <div className="language-switcher">
            <button
              className="language"
              type="button"
              onClick={() => setOpenLang(!openLang)}
            >
              {selectedLanguage} ▾
            </button>

            {openLang && (
              <div className="language-menu">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLanguage('ENG');
                    setOpenLang(false);
                    setLanguage('en');
                  }}
                >
                  ENG
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLanguage('RU');
                    setOpenLang(false);
                    setLanguage('ru');
                  }}
                >
                  RU
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>
      <main>
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
          {/*<img className="hero-image" src="{heroBg}" alt="" />*/}
          <img className="hero-person" src={personImg} alt="Chef" />
          <div className="hero-overlay">
            <div className="hero-text-block">
              <p className="hero-top-text">{t.heroTop}</p>
              <h1 className="hero-main-text">{t.heroTitle}</h1>
              <p className="hero-bottom-text">{t.heroBottom}</p>
            </div>
          </div>
        </section>
        <div className="hero-actions">
          <a className="master-classes-button" href="/">
            {t.masterClasses}
          </a>
          <span className="hero-actions-divider"></span>
          <a className="shop-button" href="/">
            {t.shop}
          </a>
        </div>
      </main>
    </div>
  );
}

export default App;
