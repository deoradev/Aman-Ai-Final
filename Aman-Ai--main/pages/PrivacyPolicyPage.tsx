import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import SEOMeta from '../components/SEOMeta';

const PrivacyPolicyPage: React.FC = () => {
  const { t, language } = useLocalization();

  const PolicySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-3">{title}</h2>
      <div className="space-y-4 text-base-700 dark:text-base-300 leading-relaxed">{children}</div>
    </div>
  );

  const contactParts = String(t('legal.privacy.contact.body')).split('{email}');

  return (
    <>
      <SEOMeta
        title={t('seo.privacy_policy.title')}
        description={t('seo.privacy_policy.description')}
        noIndex={true}
      />
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-primary-600 dark:text-primary-400">{t('legal.privacy.title')}</h1>
            <p className="mt-4 text-lg text-base-600 dark:text-base-300">{t('legal.last_updated', { date: new Date().toLocaleDateString(language) })}</p>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <PolicySection title={t('legal.privacy.introduction.title')}>
              <p>{t('legal.privacy.introduction.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.privacy.information.title')}>
              <p>{t('legal.privacy.information.intro_before')}<strong>{t('legal.privacy.information.intro_strong')}</strong>{t('legal.privacy.information.intro_after')}</p>
              <ul>
                <li><strong>{t('legal.privacy.information.account_label')}</strong> {t('legal.privacy.information.account_body')}</li>
                <li><strong>{t('legal.privacy.information.program_label')}</strong> {t('legal.privacy.information.program_body')}</li>
                <li><strong>{t('legal.privacy.information.health_label')}</strong> {t('legal.privacy.information.health_body')}</li>
                <li><strong>{t('legal.privacy.information.ai_history_label')}</strong> {t('legal.privacy.information.ai_history_body')}</li>
              </ul>
            </PolicySection>

            <PolicySection title={t('legal.privacy.how_we_use.title')}>
              <p>{t('legal.privacy.how_we_use.intro')}</p>
              <ul>
                <li>{t('legal.privacy.how_we_use.save_progress')}</li>
                <li>{t('legal.privacy.how_we_use.ai_context')}</li>
                <li>{t('legal.privacy.how_we_use.offline_access')}</li>
                <li>{t('legal.privacy.how_we_use.display_progress')}</li>
              </ul>
            </PolicySection>

            <PolicySection title={t('legal.privacy.data_sharing.title')}>
                <p><strong>{t('legal.privacy.data_sharing.no_sale_strong')}</strong> {t('legal.privacy.data_sharing.no_sale_rest')}</p>
                <p>{t('legal.privacy.data_sharing.third_parties')}</p>
            </PolicySection>

            <PolicySection title={t('legal.privacy.rights.title')}>
              <p>{t('legal.privacy.rights.intro')}</p>
              <ul>
                <li><strong>{t('legal.privacy.rights.export_label')}</strong> {t('legal.privacy.rights.export_body')}</li>
                <li><strong>{t('legal.privacy.rights.delete_label')}</strong> {t('legal.privacy.rights.delete_body')}</li>
              </ul>
            </PolicySection>

            <PolicySection title={t('legal.privacy.children.title')}>
                <p>{t('legal.privacy.children.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.privacy.changes.title')}>
                <p>{t('legal.privacy.changes.body')}</p>
            </PolicySection>

            <PolicySection title={t('legal.privacy.contact.title')}>
                <p>{contactParts[0]}<a href="mailto:officialamanfoundation@gmail.com">officialamanfoundation@gmail.com</a>{contactParts[1]}</p>
            </PolicySection>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
