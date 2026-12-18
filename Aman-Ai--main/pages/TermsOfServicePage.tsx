import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import SEOMeta from '../components/SEOMeta';

const TermsOfServicePage: React.FC = () => {
  const { t, language } = useLocalization();

  const PolicySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-3">{title}</h2>
      <div className="space-y-4 text-base-700 dark:text-base-300 leading-relaxed">{children}</div>
    </div>
  );

  const privacyParts = String(t('legal.terms.privacy.body')).split('{link}');
  const contactParts = String(t('legal.terms.contact.body')).split('{email}');

  return (
    <>
      <SEOMeta
        title={t('seo.terms_of_service.title')}
        description={t('seo.terms_of_service.description')}
        noIndex={true}
      />
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-primary-600 dark:text-primary-400">{t('legal.terms.title')}</h1>
            <p className="mt-4 text-lg text-base-600 dark:text-base-300">{t('legal.last_updated', { date: new Date().toLocaleDateString(language) })}</p>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <p className="lead">{t('legal.terms.lead')}</p>

            <PolicySection title={t('legal.terms.description.title')}>
              <p>{t('legal.terms.description.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.terms.medical.title')}>
              <p className="p-4 bg-warning-50 dark:bg-warning-900/30 border-l-4 border-warning-500 rounded-r-lg">
                <strong>{t('legal.terms.medical.body_strong_1')}</strong> {t('legal.terms.medical.body_mid')} <strong>{t('legal.terms.medical.body_strong_2')}</strong>
              </p>
            </PolicySection>

            <PolicySection title={t('legal.terms.responsibilities.title')}>
              <ul>
                <li>{t('legal.terms.responsibilities.intended_purpose')}</li>
                <li>{t('legal.terms.responsibilities.account_confidentiality')}</li>
                <li>{t('legal.terms.responsibilities.unlawful_use')}</li>
                <li>{t('legal.terms.responsibilities.community_content')}</li>
              </ul>
            </PolicySection>

            <PolicySection title={t('legal.terms.privacy.title')}>
              <p>{privacyParts[0]}<a href="/privacy-policy">{t('legal.terms.privacy.link_text')}</a>{privacyParts[1]}</p>
            </PolicySection>

            <PolicySection title={t('legal.terms.intellectual_property.title')}>
              <p>{t('legal.terms.intellectual_property.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.terms.liability.title')}>
              <p>{t('legal.terms.liability.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.terms.termination.title')}>
                <p>{t('legal.terms.termination.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.terms.governing_law.title')}>
              <p>{t('legal.terms.governing_law.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.terms.changes.title')}>
              <p>{t('legal.terms.changes.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.terms.contact.title')}>
              <p>{contactParts[0]}<a href="mailto:officialamanfoundation@gmail.com">officialamanfoundation@gmail.com</a>{contactParts[1]}</p>
            </PolicySection>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfServicePage;
