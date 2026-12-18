
import React from 'react';
import { NavLink } from 'react-router-dom';
import Logo from '../components/Logo';
import { useLocalization } from '../hooks/useLocalization';
import SEOMeta from '../components/SEOMeta';

const AboutPage: React.FC = () => {
  const { t } = useLocalization();
  const baseUrl = "https://amandigitalcare.com";

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "Aman Digital Care",
    "parentOrganization": {
      "@type": "Organization",
      "name": "AMAN AI Foundation"
    },
    "founder": {
      "@type": "Person",
      "name": "Devanshu Deora"
    },
    "description": t('about.schema_description'),
    "url": baseUrl,
    "logo": `${baseUrl}/assets/icons/icon-512x512.png`
  };
  
  return (
    <>
    <SEOMeta
        title={t('about.seo_title')}
        description={t('about.seo_description')}
        keywords={t('about.seo_keywords')}
        canonicalUrl={`${baseUrl}/about`}
        schema={orgSchema}
    />
    <div className="bg-base-50 dark:bg-base-950 transition-colors duration-500">
      <section className="bg-primary-600 dark:bg-primary-700 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[12px] font-black uppercase tracking-[0.5em] mb-4 text-primary-200 dark:text-primary-100">{t('about.hero_eyebrow')}</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter">{t('about.hero_title')}</h1>
          <p className="mt-8 text-xl max-w-3xl mx-auto text-primary-100 dark:text-primary-50 font-medium">
            {t('about.hero_quote')}
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-20 items-center">
          <article>
            <h2 className="text-4xl font-black text-base-900 dark:text-white mb-6 tracking-tight">{t('about.vision_title')}</h2>
            <p className="text-xl text-base-700 dark:text-base-300 leading-relaxed mb-6">
              {t('about.vision_p1')}
            </p>
            <p className="text-xl text-base-700 dark:text-base-300 leading-relaxed">
              {t('about.vision_p2')}
            </p>
          </article>
          <div className="flex justify-center">
            <div className="p-16 bg-base-50 dark:bg-base-900 rounded-[4rem] shadow-2xl relative border border-base-100 dark:border-base-800">
                <div className="absolute -top-4 -right-4 bg-accent-500 text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">{t('about.legacy_badge')}</div>
                <Logo size="large" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-base-100 dark:bg-base-900/50">
        <div className="container mx-auto px-4 max-w-5xl text-center">
            <h2 className="text-4xl font-black text-base-900 dark:text-white mb-16 tracking-tight">{t('about.authority_title')}</h2>
            <div className="grid md:grid-cols-3 gap-12 text-left">
                <div className="p-10 bg-base-50 dark:bg-base-900 rounded-[3rem] border border-base-200 dark:border-base-800">
                    <h3 className="font-black text-primary-500 dark:text-primary-400 text-xl mb-4 uppercase tracking-tighter">{t('about.legacy_title')}</h3>
                    <p className="text-base-600 dark:text-base-400 leading-relaxed">{t('about.legacy_text')}</p>
                </div>
                <div className="p-10 bg-base-50 dark:bg-base-900 rounded-[3rem] border border-base-200 dark:border-base-800">
                    <h3 className="font-black text-primary-500 dark:text-primary-400 text-xl mb-4 uppercase tracking-tighter">{t('about.impact_title')}</h3>
                    <p className="text-base-600 dark:text-base-400 leading-relaxed">{t('about.impact_text')}</p>
                </div>
                <div className="p-10 bg-base-50 dark:bg-base-900 rounded-[3rem] border border-base-200 dark:border-base-800">
                    <h3 className="font-black text-primary-500 dark:text-primary-400 text-xl mb-4 uppercase tracking-tighter">{t('about.vision_card_title')}</h3>
                    <p className="text-base-600 dark:text-base-400 leading-relaxed">{t('about.vision_card_text')}</p>
                </div>
            </div>
        </div>
      </section>

      <section className="py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-black text-base-900 dark:text-white mb-8 tracking-tighter">{t('about.join_title')}</h2>
          <p className="text-xl text-base-600 dark:text-base-400 max-w-2xl mx-auto mb-12 font-medium">
            {t('about.join_text')}
          </p>
          <NavLink to="/programs" className="inline-block bg-primary-500 text-white font-black py-5 px-16 rounded-[2rem] text-xl hover:scale-105 transition-all shadow-2xl shadow-primary-500/30 uppercase tracking-widest">
            {t('about.join_cta')}
          </NavLink>
        </div>
      </section>
    </div>
    </>
  );
};

export default AboutPage;
