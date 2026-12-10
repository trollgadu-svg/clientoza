import { mkdir, writeFile } from "node:fs/promises";

const covers = [
  ["business-website-launch-checklist", "Website launch", "WEBSITES", "window"],
  ["website-web-app-or-custom-software", "Choose what to build", "PRODUCT PLANNING", "blocks"],
  ["local-seo-business-information", "Local visibility", "DIGITAL GROWTH", "pin"],
  ["mobile-app-first-release", "The first app release", "MOBILE", "phone"],
  ["ecommerce-product-to-checkout", "Product to checkout", "E-COMMERCE", "shop"],
  ["custom-software-discovery-questions", "Scope the workflow", "SOFTWARE", "flow"],
  ["seo-audit-first-priorities", "SEO audit priorities", "SEO", "search"],
  ["google-ads-landing-page-alignment", "Ad to landing page", "GOOGLE ADS", "target"],
  ["digital-marketing-plan-small-business", "A practical growth plan", "MARKETING", "chart"],
  ["social-media-content-workflow", "A content workflow", "SOCIAL MEDIA", "cards"],
];

const drawings = {
  window: '<rect x="768" y="174" width="370" height="294" rx="18"/><path d="M768 226h370M795 200h12m18 0h12m18 0h12"/><path d="M804 271h154m-154 29h214m-214 28h185"/><rect x="804" y="370" width="106" height="52" rx="8"/>',
  blocks: '<rect x="770" y="184" width="163" height="126" rx="15"/><rect x="954" y="184" width="163" height="126" rx="15"/><rect x="862" y="331" width="163" height="126" rx="15"/><path d="M934 247h20m-112 63 65 21m164-21-65 21"/>',
  pin: '<path d="M952 183c-85 0-154 69-154 154 0 113 154 215 154 215s154-102 154-215c0-85-69-154-154-154Z"/><circle cx="952" cy="332" r="51"/><path d="M725 489c64 18 108 39 140 64m174 0c33-25 76-46 140-64"/>',
  phone: '<rect x="855" y="142" width="224" height="400" rx="32"/><path d="M925 170h84m-67 335h50"/><rect x="882" y="207" width="170" height="190" rx="12"/><path d="M908 433h118m-118 28h81"/>',
  shop: '<path d="M783 249h340l-24 72H807l-24-72Zm25 72v193h290V321M783 249l28-64h284l28 64"/><path d="M846 363h95v151m27-151h94v87h-94v-87Z"/>',
  flow: '<rect x="771" y="193" width="132" height="83" rx="13"/><rect x="986" y="193" width="132" height="83" rx="13"/><rect x="877" y="385" width="132" height="83" rx="13"/><path d="M904 235h82m-149 41 107 109m108-109-108 109"/>',
  search: '<circle cx="926" cy="305" r="121"/><path d="m1015 394 101 101M875 306h102m-102 34h76m-76-68h85"/>',
  target: '<circle cx="952" cy="347" r="156"/><circle cx="952" cy="347" r="104"/><circle cx="952" cy="347" r="48"/><path d="m952 347 168-166m0 0-1 68m1-68h-68"/>',
  chart: '<path d="M783 514V209m0 305h341"/><rect x="824" y="386" width="53" height="128" rx="8"/><rect x="912" y="313" width="53" height="201" rx="8"/><rect x="1000" y="247" width="53" height="267" rx="8"/><path d="m817 337 128-86 78 37 75-120"/>',
  cards: '<rect x="777" y="229" width="226" height="270" rx="18"/><rect x="913" y="173" width="226" height="270" rx="18"/><path d="M943 215h164m-164 38h106m-106 102h164m-164 31h117M807 277h75m-75 42h75m-75 42h75"/>',
};

const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
await mkdir("public/insights", { recursive: true });
for (const [slug, title, category, drawing] of covers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-labelledby="title"><title id="title">${escape(title)} article cover</title><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#092B3A"/><stop offset="1" stop-color="#164B55"/></linearGradient></defs><rect width="1200" height="675" fill="url(#bg)"/><circle cx="1046" cy="22" r="210" fill="#FFB000" opacity=".14"/><circle cx="1154" cy="584" r="260" fill="#FFB000" opacity=".1"/><path d="M0 592h1200" stroke="#FFBE35" opacity=".3"/><rect x="68" y="78" width="220" height="38" rx="19" fill="#FFB000"/><text x="86" y="104" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#092B3A">${escape(category)}</text><text x="68" y="284" font-family="Arial,sans-serif" font-size="59" font-weight="700" fill="#FFFFFF">${escape(title)}</text><text x="70" y="337" font-family="Arial,sans-serif" font-size="20" fill="#BDD2D4">Clientoza Digital Insights</text><g fill="none" stroke="#FFBE35" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${drawings[drawing]}</g><rect x="68" y="559" width="78" height="7" rx="3" fill="#FFB000"/><text x="70" y="615" font-family="Arial,sans-serif" font-size="19" font-weight="700" letter-spacing="3" fill="#FFFFFF">CLIENTOZA DIGITAL</text></svg>`;
  await writeFile(`public/insights/${slug}.svg`, svg);
}
