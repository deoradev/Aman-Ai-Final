import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import SEOMeta from '../components/SEOMeta';

const CookiePolicyPage: React.FC = () => {
  const { t, language } = useLocalization();

  const PolicySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-3">{title}</h2>
      <div className="space-y-4 text-base-700 dark:text-base-300 leading-relaxed">{children}</div>
    </div>
  );

  return (
    <>
      <SEOMeta
        title={t('seo.cookie_policy.title')}
        description={t('seo.cookie_policy.description')}
        noIndex={true}
      />
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-primary-600 dark:text-primary-400">{t('legal.cookie.title')}</h1>
            <p className="mt-4 text-lg text-base-600 dark:text-base-300">{t('legal.last_updated', { date: new Date().toLocaleDateString(language) })}</p>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <PolicySection title={t('legal.cookie.what_we_use.title')}>
              <p>{t('legal.cookie.what_we_use.body_before')}<strong>{t('legal.cookie.what_we_use.body_strong')}</strong>{t('legal.cookie.what_we_use.body_after')}</p>
            </PolicySection>

            <PolicySection title={t('legal.cookie.how_we_use.title')}>
              <p>{t('legal.cookie.how_we_use.intro')}</p>
              <ul>
                <li><strong>{t('legal.cookie.how_we_use.user_identification_label')}</strong> {t('legal.cookie.how_we_use.user_identification_body')}</li>
                <li><strong>{t('legal.cookie.how_we_use.program_progress_label')}</strong> {t('legal.cookie.how_we_use.program_progress_body')}</li>
                <li><strong>{t('legal.cookie.how_we_use.user_content_label')}</strong> {t('legal.cookie.how_we_use.user_content_body')}</li>
                <li><strong>{t('legal.cookie.how_we_use.preferences_label')}</strong> {t('legal.cookie.how_we_use.preferences_body')}</li>
                <li><strong>{t('legal.cookie.how_we_use.session_data_label')}</strong> {t('legal.cookie.how_we_use.session_data_body')}</li>
              </ul>
            </PolicySection>

            <PolicySection title={t('legal.cookie.third_party.title')}>
               <p>{t('legal.cookie.third_party.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.cookie.your_control.title')}>
              <p>{t('legal.cookie.your_control.body')}</p>
              <p><strong>{t('legal.cookie.your_control.warning_label')}</strong> {t('legal.cookie.your_control.warning_body')}</p>
            </PolicySection>
          </div>
        </div>
      </div>
    </>
  );
};

export default CookiePolicyPage;
