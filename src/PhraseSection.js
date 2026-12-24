// React and translation dependencies
import React from 'react';
import { useTranslation } from 'react-i18next';
import './PhraseSection.css';

function PhraseSection() {
  // Initialize translations
  const { t } = useTranslation();

  return (
    // Hero section with centered content
    <section className="PhraseSection d-flex justify-content-center align-items-center text-center">
      <div className="container">
        {/* Tagline */}
        <p>
          {t('phrase')}
        </p>
      </div>
    </section>
  );
}

export default PhraseSection;
