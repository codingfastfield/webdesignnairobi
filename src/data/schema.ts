// Structured data (JSON-LD). Only facts that are true and shown on the site belong here.
// No ratings or reviews unless real ones are published on the page.
import { site, kes } from './site';

const abs = (path: string) => new URL(path, site.url).href;
const orgId = abs('/#business');
const siteId = abs('/#website');

const prices = [...site.services.map((s) => s.from), ...site.tiers.flatMap((t) => (t.from ? [t.from] : []))];

const catalog = {
  '@type': 'OfferCatalog',
  name: 'Website design services',
  itemListElement: site.services.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.name, description: s.note },
    priceSpecification: s.unit
      ? { '@type': 'UnitPriceSpecification', minPrice: s.from, priceCurrency: 'KES', unitText: s.unit }
      : { '@type': 'PriceSpecification', minPrice: s.from, priceCurrency: 'KES' },
  })),
};

const business = (withCatalog: boolean) => ({
  '@type': 'ProfessionalService',
  '@id': orgId,
  name: site.name,
  alternateName: 'WebDesignNairobi',
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
  image: abs('/og-image.jpg'),
  ...(site.phone && { telephone: site.phone }),
  ...(site.email && { email: site.email }),
  address: {
    '@type': 'PostalAddress',
    ...(site.streetAddress && { streetAddress: site.streetAddress }),
    addressLocality: 'Nairobi',
    addressCountry: 'KE',
  },
  areaServed: [{ '@type': 'City', name: 'Nairobi' }, { '@type': 'Country', name: 'Kenya' }],
  priceRange: `${kes(Math.min(...prices))} - ${kes(Math.max(...prices))}`,
  currenciesAccepted: 'KES',
  ...(site.openingHours.length && { openingHours: site.openingHours }),
  ...(site.sameAs.length && { sameAs: site.sameAs }),
  ...(withCatalog && { hasOfferCatalog: catalog }),
});

interface Options {
  path: string;
  title: string;
  description: string;
  type?: 'WebPage' | 'ContactPage' | 'CollectionPage';
  crumbs?: { name: string; path: string }[];
  faqs?: { q: string; a: string }[];
  withCatalog?: boolean;
}

export function schema({ path, title, description, type = 'WebPage', crumbs = [], faqs = [], withCatalog = false }: Options) {
  const pageUrl = abs(path);
  const hasCrumbs = crumbs.length > 1;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      business(withCatalog),
      { '@type': 'WebSite', '@id': siteId, url: abs('/'), name: site.name, inLanguage: 'en-KE', publisher: { '@id': orgId } },
      {
        '@type': type,
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: 'en-KE',
        isPartOf: { '@id': siteId },
        about: { '@id': orgId },
        ...(hasCrumbs && { breadcrumb: { '@id': `${pageUrl}#breadcrumb` } }),
      },
      ...(hasCrumbs
        ? [{
            '@type': 'BreadcrumbList',
            '@id': `${pageUrl}#breadcrumb`,
            itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
          }]
        : []),
      // Google no longer shows FAQ rich results; kept because it mirrors the visible questions.
      ...(faqs.length
        ? [{
            '@type': 'FAQPage',
            '@id': `${pageUrl}#faq`,
            isPartOf: { '@id': `${pageUrl}#webpage` },
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }]
        : []),
    ],
  };
}
