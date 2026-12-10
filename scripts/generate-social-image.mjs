import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#092B3A"/><stop offset="1" stop-color="#154A59"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="105" r="360" fill="#FFB000" opacity=".08"/>
  <circle cx="1110" cy="570" r="360" fill="#FFB000" opacity=".08"/>
  <g transform="translate(74 83) scale(1.8)"><path d="M26 5 40 13v9l-9 5v-9l-5-3-6 3v20l6 3 5-3v-9l9 5v9L26 51 12 43V13L26 5Z" fill="#FFB000"/><path d="m26 15 5 3v20l-5 3-6-3V18l6-3Z" fill="#FFFFFF"/></g>
  <text x="185" y="151" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="42" font-weight="800" letter-spacing="-1">CLIENTOZA <tspan fill="#FFB000">DIGITAL</tspan></text>
  <text x="78" y="330" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="68" font-weight="800">One place.</text>
  <text x="78" y="415" fill="#FFB000" font-family="Arial,sans-serif" font-size="68" font-weight="800">Every digital solution.</text>
  <text x="80" y="515" fill="#C9DADD" font-family="Arial,sans-serif" font-size="25">Websites  ·  Software  ·  Digital Growth</text>
  <path d="M79 556h1050" stroke="#4C7380" stroke-width="2"/>
  <text x="80" y="596" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="20">clientoza.in</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-clientoza.png");
