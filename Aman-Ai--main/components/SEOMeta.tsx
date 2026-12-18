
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

const SEOMeta: React.FC<SEOMetaProps> = ({ 
  title, 
  description, 
  keywords, 
  canonicalUrl, 
  schema, 
  noIndex,
  type = 'website',
  image = 'https://amandigitalcare.com/assets/icon.png'
}) => {
  const { t } = useLocalization();
  useEffect(() => {
    // Set Page Title
    document.title = title;

    // Helper to update head meta tags
    const setMetaTag = (attr: 'name' | 'property', value: string, content: string) => {
        let element = document.querySelector(`meta[${attr}="${value}"]`) as HTMLMetaElement;
        if (!element) {
            element = document.createElement('meta');
            element.setAttribute(attr, value);
            document.head.appendChild(element);
        }
        element.setAttribute('content', content);
    };

    setMetaTag('name', 'description', description);
    
    // Keywords list fallback
    const defaultKeywords = t('seo_extra.default_keywords');
    setMetaTag('name', 'keywords', keywords || defaultKeywords);
    
    // Robot Indexing Directives
    if (noIndex) {
        setMetaTag('name', 'robots', 'noindex, nofollow');
    } else {
        setMetaTag('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    }
    
    // Open Graph (Social Visibility)
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', image);
    
    // Fallback to amandigitalcare.com with the current location path
    const cleanPath = window.location.pathname || '/';
    const finalCanonical = canonicalUrl || `https://amandigitalcare.com${cleanPath}`;
    
    setMetaTag('property', 'og:url', finalCanonical);
    setMetaTag('property', 'og:site_name', 'Aman Digital Care');
    
    // Twitter Card
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:site', '@AmanDigitalCare');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);

    // Canonical link management
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if(!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.setAttribute('rel', 'canonical');
        document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', finalCanonical);

    // High-Authority JSON-LD Injection (Knowledge Graph building)
    const scriptId = 'json-ld-schema';
    let scriptTag = document.getElementById(scriptId);
    
    const defaultSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalOrganization",
      "name": "Aman Digital Care",
      "alternateName": "AMAN AI Foundation",
      "url": "https://amandigitalcare.com",
      "logo": "https://amandigitalcare.com/assets/logo.svg",
        "founder": {
        "@type": "Person",
        "name": "Devanshu Deora",
        "jobTitle": t('seo_extra.founder_job_title'),
        "description": t('seo_extra.founder_description')
      },
      "description": t('seo_extra.org_description'),
      "applicationCategory": "HealthApplication",
      "operatingSystem": "Web, Android, iOS"
    };

    const finalSchema = schema || defaultSchema;

    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.innerHTML = JSON.stringify(finalSchema, null, 2);

  }, [title, description, keywords, canonicalUrl, schema, noIndex, type, image, t]);

  return null;
};

export default SEOMeta;
