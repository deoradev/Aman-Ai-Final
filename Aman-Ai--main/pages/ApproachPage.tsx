
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';
import SEOMeta from '../components/SEOMeta';

const ApproachPage: React.FC = () => {
  const { t } = useLocalization();
  const baseUrl = "https://amandigitalcare.com";

  // High-authority FAQ Schema for Google Rich Snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": t('approach.faq1_q'),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": t('approach.faq1_a')
        }
      },
      {
        "@type": "Question",
        "name": t('approach.faq2_q'),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": t('approach.faq2_a')
        }
      }
    ]
  };

  return (
    <>
      <SEOMeta
        title={t('approach.seo_title')}
        description={t('approach.seo_description')}
        keywords={t('approach.seo_keywords')}
        canonicalUrl={`${baseUrl}/our-approach`}
        schema={faqSchema}
      />
      <div className="bg-base-50 dark:bg-base-900">
        <section className="bg-primary-500 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-extrabold">{t('approach_page.title')}</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-primary-100">{t('approach_page.subtitle')}</p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="space-y-16">
              
              <article>
                <h2 className="text-3xl font-bold text-primary-600 dark:text-primary-400 text-center mb-6">{t('approach.clinical_title')}</h2>
                <p className="text-center text-lg text-base-700 dark:text-base-300 leading-relaxed mb-10">{t('approach.clinical_intro')}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { title: t('approach.cbt_title'), text: t('approach.cbt_text') },
                    { title: t('approach.mindfulness_title'), text: t('approach.mindfulness_text') },
                    { title: t('approach.mi_title'), text: t('approach.mi_text') }
                  ].map(method => (
                    <div key={method.title} className="bg-white/60 dark:bg-base-800/60 p-6 rounded-xl shadow-soft border-t-4 border-primary-400">
                      <h3 className="text-xl font-semibold text-base-800 dark:text-base-100 mb-2">{method.title}</h3>
                      <p className="text-base-600 dark:text-base-400 text-sm">{method.text}</p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Semantic SEO Block for Google 'Freshness' and Context */}
              <div className="bg-white/40 dark:bg-base-800/40 p-10 rounded-3xl border border-base-200 dark:border-base-700">
                <h2 className="text-2xl font-bold text-primary-600 mb-6">{t('approach.alt_title')}</h2>
                <div className="grid md:grid-cols-2 gap-8 text-base-700 dark:text-base-300">
                  <div>
                    <h3 className="font-bold text-lg mb-2">{t('approach.anonymous_title')}</h3>
                    <p>{t('approach.anonymous_text')}</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{t('approach.availability_title')}</h3>
                    <p>{t('approach.availability_text')}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 dark:bg-base-800/60 p-8 rounded-xl shadow-soft text-center">
                <h2 className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-4">{t('approach.cta_title')}</h2>
                <p className="text-lg text-base-700 dark:text-base-300 max-w-2xl mx-auto mb-6">{t('approach.cta_text')}</p>
                <NavLink to="/programs" className="inline-block bg-primary-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-600 transition-transform hover:scale-105 shadow-soft-lg">
                    {t('approach.cta_button')}
                </NavLink>
              </div>

            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ApproachPage;