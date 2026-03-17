import constructionData from '../data/constructionData.json';
import stampDutyData from '../data/stampDutyData.json';

export interface GeneratedPage {
  url: string;
  title: string;
  description: string;
  priority: number;
}

export const generateSEOPages = (): GeneratedPage[] => {
  const pages: GeneratedPage[] = [];

  // Generate construction cost pages for all cities
  constructionData.cities.forEach((city) => {
    pages.push({
      url: `/construction-cost/${city.city.toLowerCase()}`,
      title: `Construction Cost in ${city.city} - ${city.state} Property Rates`,
      description: `Get accurate construction cost estimates for ${city.city}. Construction cost ranges from ₹${city.cost_low.toLocaleString()} to ₹${city.cost_high.toLocaleString()} per sq ft.`,
      priority: 0.8
    });
  });

  // Generate stamp duty pages for all states
  stampDutyData.states.forEach((state) => {
    pages.push({
      url: `/stamp-duty/${state.state.toLowerCase().replace(/\s+/g, '-')}`,
      title: `Stamp Duty in ${state.state} - Property Registration Charges`,
      description: `Complete guide to stamp duty rates in ${state.state}. Male buyers: ${state.stampDutyMale}%, Female buyers: ${state.stampDutyFemale}%. Registration fee: ${state.registrationFee}%.`,
      priority: 0.9
    });
  });

  // Add homepage
  pages.push({
    url: '/',
    title: 'Property Construction & Legal Information India - Construction Costs, Stamp Duty, Home Loans',
    description: 'Get accurate construction cost estimates, stamp duty calculations, and home loan EMI calculations for properties across India. Trusted by thousands of home buyers and builders.',
    priority: 1.0
  });

  return pages;
};

export const generateXMLSitemap = (): string => {
  const pages = generateSEOPages();
  const baseUrl = 'https://propertyinfoindia.com'; // Replace with actual domain
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <priority>${page.priority}</priority>
    <changefreq>monthly</changefreq>
  </url>`).join('\n')}
</urlset>`;

  return xml;
};

export const generateRobotsTxt = (): string => {
  return `User-agent: *
Allow: /

# Sitemap
Sitemap: https://propertyinfoindia.com/sitemap.xml`;
};

// Export for use in components
export const seoPages = generateSEOPages();