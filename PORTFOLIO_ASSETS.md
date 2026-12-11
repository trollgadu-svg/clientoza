# Portfolio visual provenance

The case studies use two distinct kinds of visual. The project detail page names the type below each visual.

## Public website captures

The following files in `public/portfolio/` are browser captures of the live public homepage, with a 1200 x 675 WebP and a 640 x 360 WebP variant:

| Project | Source |
| --- | --- |
| LoveVerse | https://myloveverse.com/ |
| DevPawn | https://devpawn.com/ |
| MeasureToBuild (route: `outdoor-project-calculator`) | https://measuretobuild.in/ |
| Bhurv Group | https://bhurvgroup.com/ |
| StakleMeet | https://staklemeet.com/ |
| Manortha | https://manortha.com/ |
| Five63 | https://five63.com/ |

The user supplied the project URLs. `fve63.com` did not resolve, so the existing Five63 project uses `five63.com`, matching the site's visible name and the earlier supplied project name. Browser captures represent only the public page shown, not any private product screen or business result. LoveVerse's transient privacy overlays were removed from the browser capture.

## UI previews and product concepts

Twelve entries do not have supplied public URLs or approved screenshot files. They render project-specific, code-native UI previews or scope diagrams in `components/portfolio-studies.tsx` and `components/portfolio-studies.css`. The screens include navigation, product cards, forms, tables, and mobile app views as appropriate to each project. They use the known project scope for labels and do not portray an actual released interface. The e-commerce entry is a representative capability, not a named client project. The Lumo Mobile preview follows the interface references shared by the project owner in chat; the original screenshot files are not yet in the repository.

Six additional entries are original product concepts: Delivery App, Appointment Booking App, Personal Finance App, Online Learning Platform, Job Board Platform, and Analytics Dashboard. Their code-native screens are in `components/portfolio-concepts.tsx` and `components/portfolio-concepts.css`. All names, listings, metrics, orders and other data inside those screens are sample content. These are design examples, not completed client projects or released applications.

The e-commerce sample storefront uses three real furniture photographs in `public/portfolio/study-assets/`. They are stock photos inside a clearly labelled sample UI, not project screenshots or client products:

| Asset | Source |
| --- | --- |
| `sofa.jpg` | [Unsplash sofa image](https://images.unsplash.com/photo-1555041469-a586c61ea9bc) |
| `vase.jpg` | [Unsplash vase photo](https://unsplash.com/photos/white-ceramic-vase-on-brown-wooden-table-WUrXahlyjBo) |
| `chair.jpg` | [Unsplash chair photo](https://unsplash.com/photos/floor-lamp-and-tan-leather-armchair-Um_dxFm30Ro) |

These assets are used under the [Unsplash License](https://unsplash.com/license).

Old generated WebP files for those 12 entries remain in `public/portfolio/` but are no longer referenced. The current code-native studies need no generated asset step.

To refresh a genuine capture, use `scripts/capture-browser.mjs` with the public URL and a temporary PNG output, review the screenshot, and generate both WebP sizes. `scripts/import-portfolio-captures.mjs` contains the mapping used for the current capture set.
