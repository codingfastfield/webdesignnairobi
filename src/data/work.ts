// Real client work and real reviews only, published with the client's permission.
// While these lists are empty, nothing about them appears on the site.

export interface Project {
  slug: string; // e.g. 'client-name' -> /work/client-name/
  client: string;
  industry: string;
  summary: string; // one or two sentences
  tech?: string[]; // technologies used
  image?: string; // put the screenshot in public/work/ and use '/work/file.webp'
  link?: string; // the live website
  // Fill in all three to give the project its own case study page.
  problem?: string;
  solution?: string;
  result?: string; // only figures you can back up
}

export interface Review {
  name: string;
  business?: string;
  quote: string; // the client's own words
  source?: string; // link to the original, e.g. a Google review
}

export const projects: Project[] = [
  {"slug": "demo-fashion-shop", "client": "Demo Fashion Shop", "industry": "Online retail", "summary": "An online shop with M-Pesa and card checkout.", "image": "/images/online-shop-mobile.webp", "tech": ["Astro", "WooCommerce", "M-Pesa Daraja API", "Cloudflare"], "problem": "Orders arrive by chat and payments are checked by hand.", "solution": "A product catalogue, cart and checkout designed for phones.", "result": "Sample result: add the measured outcome here."},
  {"slug": "demo-restaurant", "client": "Demo Restaurant", "industry": "Hospitality", "summary": "A menu and table booking website.", "image": "/images/business-owner-tablet.webp", "tech": ["Astro", "React", "Node.js", "Google Maps"], "problem": "Guests cannot see the menu or book a table online.", "solution": "A fast menu page, a booking form and directions.", "result": "Sample result: add the measured outcome here."},
  {"slug": "demo-clinic", "client": "Demo Clinic", "industry": "Healthcare", "summary": "An appointment booking website.", "image": "/images/designer-at-desk.webp", "tech": ["WordPress", "PHP", "MySQL", "Google Analytics"], "problem": "Appointments are only taken by phone.", "solution": "Service pages and an online appointment request form.", "result": "Sample result: add the measured outcome here."},
];
export const reviews: Review[] = [
  {"name": "Test Reviewer 1", "business": "Demo Fashion Shop", "quote": "Sample review 1. A client\u2019s own words about the project will go here."},
  {"name": "Test Reviewer 2", "business": "Demo Restaurant", "quote": "Sample review 2. A client\u2019s own words about the project will go here."},
  {"name": "Test Reviewer 3", "business": "Demo Clinic", "quote": "Sample review 3. A client\u2019s own words about the project will go here."},
];

export const isCaseStudy = (p: Project) => Boolean(p.problem && p.solution && p.result);
