import React, { useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';

interface SEOMetaProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  schema?: object;
  noIndex?: boolean;
  type?: 'website' | 'article' | 'profile';
  image?: string;
}

const SITE = 'https://www.amandigitalcare.com';
const OG_IMAGE = `${SITE}/assets/hero-poster.jpg`;
const OG_ALT = 'A man breathing calmly at dawn — Aman Digital Care, free AI companion for addiction recovery';

/** Alias routes canonicalise to one primary URL per intent. */
const CANONICAL_PATH: Record<string, string> = {
  '/live-talk': '/talk',
  '/programs': '/journey',
  '/resources': '/support',
  '/dashboard': '/today',
};

/** Per-route keyword intent (used when a page passes no keywords). */
const ROUTE_KEYWORDS: Record<string, string> = {
  '/': 'addiction recovery AI, de-addiction support India, nasha mukti, quit alcohol support, quit smoking help, craving help at night, Hindi mental health companion, free confidential AI companion, Aman Digital Care',
  '/talk': 'talk to AI companion, AI voice companion Hindi, craving help 2 AM, anxiety support chat, addiction recovery chat, free mental health chat India, Aman Talk',
  '/journey': '90 day addiction recovery program, quit alcohol program, quit smoking program, relapse prevention program, de-addiction program India, sobriety journey, Aman programs',
  '/support': 'addiction recovery resources India, crisis helpline India, Tele-MANAS 14416, mental health helpline, de-addiction counsellor, craving tools, Aman support',
  '/about': 'Aman Digital Care about, AMAN AI Foundation, addiction recovery mission India, free mental wellness companion',
  '/our-approach': 'addiction recovery approach, relapse prevention approach, compassionate de-addiction support, Aman approach',
  '/contact': 'contact Aman Digital Care, de-addiction support contact, addiction counsellor contact India',
  '/toolkit': 'craving toolkit, breathing exercises for anxiety, grounding techniques, urge surfing, mindfulness timer, addiction recovery tools',
  '/privacy-policy': 'Aman Digital Care privacy policy, private addiction recovery app, data stays on device',
  '/terms-of-service': 'Aman Digital Care terms of service',
  '/disclaimer': 'Aman Digital Care disclaimer, not a therapist, crisis help Tele-MANAS 14416',
  '/cookie-policy': 'Aman Digital Care cookie policy',
  '/policies': 'Aman Digital Care policies, privacy, terms, disclaimer',
};

const CRUMB_NAMES: Record<string, string> = {
  '/talk': 'Talk to Aman', '/journey': 'Recovery Programs', '/support': 'Support & Resources',
  '/about': 'About', '/our-approach': 'Our Approach', '/contact': 'Contact',
  '/toolkit': 'Craving Toolkit', '/privacy-policy': 'Privacy Policy',
  '/terms-of-service': 'Terms of Service', '/disclaimer': 'Disclaimer',
  '/cookie-policy': 'Cookie Policy', '/policies': 'Policies & Legal',
};

const SEOMeta: React.FC<SEOMetaProps> = ({
  title,
  description,
  keywords,
  canonicalUrl,
  schema,
  noIndex,
  type = 'website',
  image = OG_IMAGE,
}) => {
  const { t, language } = useLocalization();
  useEffect(() => {
    document.title = title;

    const setMetaTag = (attr: 'name' | 'property', value: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${value}"]`) as HTMLMetaElement;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, value);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const rawPath = window.location.pathname || '/';
    const cleanPath = CANONICAL_PATH[rawPath] || rawPath;
    const finalCanonical = canonicalUrl || `${SITE}${cleanPath === '/' ? '/' : cleanPath}`;

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords || ROUTE_KEYWORDS[cleanPath] || t('seo_extra.default_keywords'));
    // App/private pages: noindex but follow, so link equity still flows.
    setMetaTag('name', 'robots', noIndex
      ? 'noindex, follow'
      : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:image:alt', OG_ALT);
    setMetaTag('property', 'og:url', finalCanonical);
    setMetaTag('property', 'og:site_name', 'Aman Digital Care');
    setMetaTag('property', 'og:locale', language === 'hi' ? 'hi_IN' : language === 'es' ? 'es_ES' : 'en_IN');

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);
    setMetaTag('name', 'twitter:image:alt', OG_ALT);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', finalCanonical);

    // JSON-LD: page schema, or Organization + BreadcrumbList by default.
    // (No MedicalOrganization / clinical claims — Aman is a companion.)
    const graph: object[] = schema ? [schema] : [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'Aman Digital Care',
        alternateName: ['Aman', 'AMAN AI Foundation'],
        url: `${SITE}/`,
        logo: `${SITE}/assets/logo.svg`,
        slogan: 'The friend who stays',
        description: t('seo_extra.org_description'),
        areaServed: 'IN',
        knowsLanguage: ['en', 'hi', 'es'],
      },
    ];
    if (!schema && cleanPath !== '/' && CRUMB_NAMES[cleanPath]) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Aman Digital Care', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: CRUMB_NAMES[cleanPath], item: finalCanonical },
        ],
      });
    }
    const scriptId = 'json-ld-schema';
    let scriptTag = document.getElementById(scriptId);
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.innerHTML = JSON.stringify(graph.length === 1 ? graph[0] : graph, null, 2);
  }, [title, description, keywords, canonicalUrl, schema, noIndex, type, image, t, language]);

  return null;
};

export default SEOMeta;
