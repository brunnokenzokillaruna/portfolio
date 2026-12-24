// Core dependencies
import React from 'react';
import { useTranslation } from 'react-i18next';
import useRevealOnce from './useRevealOnce';
import './AboutSection.css';
import picture from './images/picture.webp';

// About section with scroll-based animations
function AboutSection() {
  const { t } = useTranslation();
  const { elementRef, isRevealed } = useRevealOnce(0.2);

  return (
    <section id="about" className="AboutSection d-flex flex-column justify-content-center align-items-center" ref={elementRef}>
      {/* Section title */}
      <h2 className="AboutTitle text-uppercase visible">{t('About')}</h2>
      
      {/* Two-column layout */}
      <div className="AboutContent row w-100">
        {/* Bio text with fade-in */}
        <div className={`AboutText col-lg-6 ${isRevealed ? 'visible' : ''}`}>
          <p>{t('Introducing myself in a nutshell: Who am I?')}</p>
          <p className="paragraph">{t('about_background')}</p>
          <p className="paragraph">{t('about_work')}</p>
        </div>
        
        {/* Profile image with fade-in */}
        <div className={`AboutImage col-lg-6 d-flex justify-content-center align-items-center ${isRevealed ? 'visible' : ''}`}>
          <img src={picture} alt={t('Profile')} />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
