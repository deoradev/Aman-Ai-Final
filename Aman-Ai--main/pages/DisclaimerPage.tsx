import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import SEOMeta from '../components/SEOMeta';

const DisclaimerPage: React.FC = () => {
  const { t, language } = useLocalization();

  return (
    <>
      <SEOMeta
        title={t('seo.disclaimer.title')}
        description={t('seo.disclaimer.description')}
        noIndex={true}
      />
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-warning-600">{t('legal.disclaimer.title')}</h1>
            <p className="mt-4 text-lg text-base-600 dark:text-base-300">{t('legal.last_updated', { date: new Date().toLocaleDateString(language) })}</p>
          </div>

          <div className="space-y-8 text-lg text-base-800 dark:text-base-200 leading-relaxed">
            <div className="p-6 bg-warning-50 dark:bg-warning-900/30 border-l-4 border-warning-500 rounded-r-lg">
                <h2 className="text-2xl font-bold text-warning-700 dark:text-warning-200 mb-3">{t('legal.disclaimer.not_medical.title')}</h2>
                <p>{t('legal.disclaimer.not_medical.body_before')}<strong>{t('legal.disclaimer.not_medical.body_strong')}</strong>{t('legal.disclaimer.not_medical.body_after')}</p>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-3">{t('legal.disclaimer.informational.title')}</h2>
                <p>{t('legal.disclaimer.informational.body')}</p>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-3">{t('legal.disclaimer.professional_advice.title')}</h2>
                <p><strong>{t('legal.disclaimer.professional_advice.body_strong')}</strong> {t('legal.disclaimer.professional_advice.body_rest')}</p>
            </div>

             <div className="p-6 bg-warning-50 dark:bg-warning-900/30 border-l-4 border-warning-500 rounded-r-lg">
                <h2 className="text-2xl font-bold text-warning-700 dark:text-warning-200 mb-3">{t('legal.disclaimer.emergency.title')}</h2>
                <p>{t('legal.disclaimer.emergency.body_before')}<strong>{t('legal.disclaimer.emergency.body_strong_1')}</strong>{t('legal.disclaimer.emergency.body_mid')}<strong>{t('legal.disclaimer.emergency.body_strong_2')}</strong>{t('legal.disclaimer.emergency.body_after')}</p>
            </div>

            <div className="text-center pt-8">
                <p className="text-base-600 dark:text-base-400">{t('legal.disclaimer.acknowledgment')}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DisclaimerPage;
