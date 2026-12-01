import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, Github, Instagram, Linkedin, Mail, MapPin, MessageCircle, Moon, Search, Sun, X } from 'lucide-react';

type Work = { title: string; type: string; image: string; alt: string; note: string };
const graphics: Work[] = [
  { title: 'MFAI visual identity', type: 'Logo design', image: 'mfai-logo.webp', alt: 'Michigan Fellows Africa Initiatives logo design', note: 'Identity for an innovation network' },
  { title: 'WOK Lounge Nansana', type: 'Logo design', image: 'wok-lounge-logo.webp', alt: 'Colourful WOK Lounge Nansana wordmark', note: 'Hospitality wordmark and colour system' },
  { title: 'Grin Sellaw', type: 'Logo design', image: 'grin-sellaw-logo.webp', alt: 'Grin Sellaw wordmark with leaf symbol', note: 'Nature-led food brand mark' },
  { title: 'Institutional identity studies', type: 'Logo design', image: 'institutional-logo-designs.webp', alt: 'Collection of Ugandan institutional logo artwork', note: 'Logo and identity artwork' },
  { title: 'Brand mark collection', type: 'Logo design', image: 'brand-and-logo-designs-01.webp', alt: 'Collection of logo and emblem designs', note: 'Identity and emblem work' },
  { title: 'Institutional logo applications', type: 'Logo design', image: 'institutional-logo-designs-02.webp', alt: 'Institutional identity artwork collection', note: 'Logo design and visual applications' },
  { title: 'Logo and campaign marks', type: 'Logo design', image: 'logo-brand-sheet.webp', alt: 'Collection of logo and campaign artwork', note: 'Identity artwork across different briefs' },
  { title: 'Illustration and sticker graphics', type: 'Graphic design', image: 'illustration-and-logo-studies.webp', alt: 'Illustrative icons, labels and sticker graphics', note: 'Illustration, lettering and badge concepts' },
  { title: 'Luba mayoral campaign poster', type: 'Campaign design', image: 'luba-mayor-campaign-poster.webp', alt: 'Campaign poster for Luba Lwanga Charles', note: 'Candidate poster and campaign layout' },
  { title: 'Campaign poster variation', type: 'Campaign design', image: 'luba-mayor-poster-variation.webp', alt: 'Alternate campaign poster for Luba Lwanga Charles', note: 'A second campaign visual direction' },
  { title: 'BUSSA Dinner — alumni ticket', type: 'Event design', image: 'bussa-dinner-alumni-ticket.webp', alt: 'Green and gold BUSSA Dinner alumni ticket design', note: 'Ticket and event details' },
  { title: 'BUSSA Dinner — single ticket', type: 'Event design', image: 'bussa-dinner-single-ticket.webp', alt: 'BUSSA Dinner single admission ticket design', note: 'Ticket layout with QR and barcode areas' },
  { title: 'BUSSA Dinner — couple ticket', type: 'Event design', image: 'bussa-dinner-couple-ticket.webp', alt: 'BUSSA Dinner couple ticket design', note: 'Matching ticket and admission stub' },
  { title: 'Aero Foundation greeting', type: 'Print design', image: 'aero-foundation-christmas-greeting.webp', alt: 'Aero Foundation Christmas and New Year greeting', note: 'Seasonal message and social media artwork' },
  { title: 'Joy Juice banner', type: 'Advertising design', image: 'joy-juice-banner.webp', alt: 'Colourful Joy Juice product advertising banner', note: 'Product banner with flavour-led visuals' },
  { title: 'MadiSoft receipt', type: 'Business print', image: 'madisoft-receipt.webp', alt: 'MadiSoft branded receipt template', note: 'Receipt layout and stationery branding' },
  { title: 'MadiSoft receipt variation', type: 'Business print', image: 'madisoft-receipt-variation.webp', alt: 'Alternate MadiSoft receipt design with watermark', note: 'A second receipt layout option' },
  { title: 'Quote T-shirt collection', type: 'Apparel graphics', image: 'quote-tshirt-graphics.webp', alt: 'Collection of colourful quote and slogan T-shirt graphics', note: 'Lettering and graphics prepared for apparel' },
  { title: 'Eco & Partner safety wear', type: 'Brand application', image: 'eco-partner-vest-branding.webp', alt: 'Front and back of branded Eco & Partner high-visibility vest', note: 'Logo placement on front and back of workwear' },
  { title: 'Campaign safety wear', type: 'Campaign design', image: 'campaign-safety-vest-graphics.webp', alt: 'Campaign graphics applied to high-visibility vests', note: 'Campaign identity on safety apparel' },
];
const branded: Work[] = [
  { title: 'UKaid education shirt', type: 'NGO apparel', image: 'ukaid-education-shirt.webp', alt: 'Blue shirt printed with UKaid education campaign graphic', note: 'Education campaign apparel' },
  { title: 'GSB “Better is Here” shirt', type: 'Campaign apparel', image: 'gsb-better-is-here-shirt.webp', alt: 'White GSB Uganda T-shirt with Better is Here graphic', note: 'Sports campaign T-shirt' },
  { title: 'Campaign safety vest', type: 'High-visibility wear', image: 'campaign-safety-vest.webp', alt: 'Front and back of lime campaign safety vest', note: 'Personalised candidate and campaign branding' },
  { title: 'Orange campaign vest', type: 'High-visibility wear', image: 'orange-campaign-vest.webp', alt: 'Orange reflective campaign vest with printed text', note: 'Reflective garment graphics' },
  { title: 'OGAVU workwear', type: 'Institutional apparel', image: 'ogavu-workwear.webp', alt: 'Orange workwear with Oil and Gas Association of Victoria University logo', note: 'Institutional logo on workwear' },
  { title: 'Uganda Printing & Publishing tie', type: 'Corporate apparel', image: 'ugpc-tie-branding.webp', alt: 'Tie featuring Uganda Printing and Publishing Corporation branding', note: 'Corporate identity on an accessory' },
  { title: 'Aga Khan school shirt', type: 'School apparel', image: 'aga-khan-school-shirt.webp', alt: 'White school shirt with Aga Khan High School logo', note: 'School identity application' },
  { title: 'OGAVU logo print', type: 'Institutional apparel', image: 'ogavu-logo-apparel.webp', alt: 'Green apparel with OGAVU printed logo', note: 'Logo placement and garment print' },
  { title: 'Kigorobya Archdeaconry Run', type: 'Event apparel', image: 'kigorobya-run-shirt.webp', alt: 'Kigorobya Archdeaconry Run 2023 T-shirt design', note: 'Event shirt and participant message' },
  { title: 'Tusimba Fundraising Run', type: 'Event apparel', image: 'tusimba-fundraising-run-shirt.webp', alt: 'Tusimba Fundraising Run shirt with event branding', note: 'Run identity and sponsor placement' },
  { title: 'Community event safety wear', type: 'Event apparel', image: 'uganda-youth-event-apparel.webp', alt: 'Bright branded event safety wear in production', note: 'Colourful event apparel in production' },
  { title: 'Plan International & Belgium partner shirts', type: 'NGO apparel', image: 'plan-belgium-partner-shirts.webp', alt: 'Printed shirt showing Plan International and Belgium partner marks', note: 'Partner identity placement' },
  { title: 'Vox Lounge T-shirt', type: 'Hospitality apparel', image: 'vox-lounge-shirt.webp', alt: 'Black Vox Lounge shirt with multicolour wordmark', note: 'Hospitality logo and apparel application' },
  { title: 'Vox Lounge cap', type: 'Merchandise', image: 'vox-lounge-cap.webp', alt: 'White cap with colourful Vox Lounge wordmark', note: 'Matching branded merchandise' },
  { title: 'Caltec Academy shirts', type: 'School apparel', image: 'caltec-academy-shirts.webp', alt: 'Orange Caltec Academy Makerere shirts with crest', note: 'School crest and uniform branding' },
  { title: 'Bornwell Academy shirts', type: 'School apparel', image: 'bornwell-academy-shirts.webp', alt: 'Blue Bornwell Academy shirts with school name and motto', note: 'School uniform text and identity' },
  { title: 'Danim shirts', type: 'Community apparel', image: 'danim-event-shirts.webp', alt: 'White Danim shirts with bilingual community message', note: 'Community message apparel' },
  { title: 'Multax safety wear', type: 'High-visibility wear', image: 'multax-safety-vest.webp', alt: 'Orange reflective vest printed with Multax Limited logo', note: 'Workwear logo application' },
  { title: 'Walakira House shirts', type: 'School apparel', image: 'walakira-house-shirts.webp', alt: 'Maroon Walakira House shirts with white lettering', note: 'House identity and group apparel' },
  { title: 'S&J Kindergarten jacket', type: 'School apparel', image: 's-and-j-kindergarten-jacket.webp', alt: 'Red S&J Kindergarten jacket with white school branding', note: 'School branding across apparel' },
  { title: 'Plan International print detail', type: 'NGO apparel', image: 'plan-belgium-print.webp', alt: 'Close-up of Plan International and Belgium partner shirt prints', note: 'Partner logo print detail' },
  { title: 'Multax logo detail', type: 'High-visibility wear', image: 'multax-workwear-logo.webp', alt: 'Multax Limited logo printed on orange workwear', note: 'Logo and garment colour contrast' },
  { title: 'Iridescent Vox cap', type: 'Merchandise', image: 'vox-lounge-cap-iridescent.webp', alt: 'Black cap with an iridescent Vox wordmark', note: 'Colour-shifting logo finish on a cap' },
  { title: 'Multax branded apparel', type: 'Corporate apparel', image: 'multax-branded-apparel-red.webp', alt: 'Red garment carrying the Multax Limited logo', note: 'Corporate identity applied to apparel' },
  { title: 'Multax garment range', type: 'Corporate apparel', image: 'multax-branded-apparel-range.webp', alt: 'Multax Limited branding shown on several garment colours', note: 'Logo use across red, white and navy garments' },
  { title: 'Uganda October campaign graphic', type: 'Campaign apparel', image: 'uganda-october-freedom-design.webp', alt: 'Uganda flag inspired October campaign artwork', note: 'Patriotic campaign lettering and visual design' },
  { title: 'Harvest International shirt', type: 'School apparel', image: 'harvest-international-shirt.webp', alt: 'Gold Harvest International School shirt with navy and white logo', note: 'School logo print on gold apparel' },
  { title: 'Harvest International apparel', type: 'School apparel', image: 'harvest-international-apparel.webp', alt: 'Gold Harvest International School graduation apparel', note: 'School identity and class year printing' },
  { title: 'Stronger Together cap', type: 'Campaign merchandise', image: 'stronger-together-cap.webp', alt: 'Bright green cap with Stronger Together gender based violence campaign text', note: 'Awareness campaign cap with bold lettering' },
  { title: 'EACOP branded cap', type: 'Corporate merchandise', image: 'eacop-branded-cap.webp', alt: 'Green cap carrying an East African Crude Oil Pipeline mark', note: 'Small logo placement on a cap panel' },
  { title: 'Nabatanzi Investment shirt', type: 'Corporate apparel', image: 'nabatanzi-investment-shirt.webp', alt: 'Lime Nabatanzi Investment Limited shirt with automotive brand marks', note: 'Business information and partner logos on apparel' },
  { title: 'Vox Lounge red apparel', type: 'Hospitality apparel', image: 'vox-lounge-red-apparel.webp', alt: 'Red Vox Lounge Makindye apparel with a matching branded cap', note: 'Hospitality branding across shirt and cap' },
  { title: 'Luba Charles tournament shirt', type: 'Event apparel', image: 'luba-charles-champions-shirt.webp', alt: 'Champions of the Speaker Luba Charles inter parish tournament T-shirt', note: 'Tournament identity and event title print' },
  { title: 'Luba Charles campaign vest', type: 'High-visibility wear', image: 'luba-charles-campaign-vest.webp', alt: 'Orange Luba Lwanga Charles Makindye Division campaign vest', note: 'Campaign message on reflective apparel' },
  { title: 'NJUB lime green shirt', type: 'Corporate apparel', image: 'njub-lime-green-shirt.webp', alt: 'Lime green NJUB shirt with French motto', note: 'Logo and motto print on bright apparel' },
  { title: 'NJUB green shirt', type: 'Corporate apparel', image: 'njub-green-shirt.webp', alt: 'Green NJUB-branded T-shirt', note: 'Simple emblem and wordmark application' },
  { title: 'Nuclear Energy Department wear', type: 'High-visibility wear', image: 'nuclear-energy-hi-vis-wear.webp', alt: 'Lime high visibility garments printed for a Nuclear Energy Department', note: 'Institutional branding on safety apparel' },
  { title: 'Eden Golf Bar shirt', type: 'Hospitality apparel', image: 'eden-golf-bar-shirt.webp', alt: 'Cream Eden Golf Bar shirt with Drink and Relax slogan', note: 'Hospitality wordmark and slogan' },
  { title: 'Eden Golf Bar print detail', type: 'Hospitality apparel', image: 'eden-golf-bar-shirt-detail.webp', alt: 'Close view of Eden Golf Bar chest print on a shirt', note: 'Compact logo placement on a polo shirt' },
  { title: 'Grassland Guardian maroon shirt', type: 'Lifestyle apparel', image: 'grassland-guardian-maroon-shirt.webp', alt: 'Maroon Grassland Guardian Uganda shirt with illustrated emblem', note: 'Illustrated identity on a dark garment' },
  { title: 'Grassland Guardian cream shirt', type: 'Lifestyle apparel', image: 'grassland-guardian-cream-shirt.webp', alt: 'Cream Grassland Guardian Uganda shirt with illustrated emblem', note: 'Alternate garment colour for the same identity' },
  { title: 'Plan UK aid apparel', type: 'NGO apparel', image: 'plan-uk-aid-apparel.webp', alt: 'Blue apparel showing UK aid partner branding', note: 'Development programme identity on apparel' },
  { title: 'Akin The Tailor shopping bags', type: 'Branded merchandise', image: 'akin-the-tailor-bags.webp', alt: 'Black shopping bags printed in yellow with Akin The Tailor branding', note: 'Retail packaging with a tailor logo and contact details' },
  { title: 'Kabell’s Beauty shopping bags', type: 'Branded merchandise', image: 'kabells-beauty-branded-bags.webp', alt: 'Black shopping bag printed with Kabell’s Beauty branding', note: 'Beauty business packaging and store information' },
  { title: 'Welo Funeral Mud bags', type: 'Branded merchandise', image: 'welo-funeral-mud-bags.webp', alt: 'Black bags printed with Welo Funeral Mud branding in white', note: 'Funeral service identity on reusable bags' },
  { title: 'Lady Gunn Cuts & Curls shirt', type: 'Business apparel', image: 'lady-gunn-cuts-and-curls-shirt.webp', alt: 'Black Lady Gunn Cuts and Curls shirt with yellow lettering', note: 'Salon name and service mark on a staff shirt' },
  { title: 'Tabark Recruitment shirt', type: 'Corporate apparel', image: 'tabark-recruitment-shirt.webp', alt: 'Maroon Tabark Recruitment shirt with Arabic and English branding', note: 'Bilingual recruitment identity and contact details' },
  { title: 'Abu Bejad Recruitment shirt', type: 'Corporate apparel', image: 'abu-bejad-recruitment-shirt.webp', alt: 'Blue Abu Bejad Recruitment shirt with Arabic and English branding', note: 'Recruitment logo, contact information and Arabic lettering' },
  { title: 'Cambridge Infant School screen print', type: 'Print production', image: 'school-crest-screen-printing.webp', alt: 'Screen printing frame prepared with Cambridge Infant School crests', note: 'School crest prepared for garment printing' },
  { title: 'UPDF Engineers BDE vest', type: 'High-visibility wear', image: 'updf-engineers-bde-vest.webp', alt: 'Lime reflective vest printed with UPDF Engineers BDE lettering', note: 'Unit identification on safety wear' },
  { title: 'UPDF flag hi-vis vest', type: 'High-visibility wear', image: 'updf-flag-hi-vis-vest.webp', alt: 'Lime reflective vest with a Uganda flag and unit crest', note: 'National flag and unit insignia on workwear' },
  { title: 'Nyai S.S. Koboko shirt', type: 'School apparel', image: 'nyai-ss-koboko-school-shirt.webp', alt: 'Grey Nyai S.S. Koboko shirt with school crest and Hard Work Paves motto', note: 'School crest and motto printed on uniform apparel' },
  { title: 'Nyai Secondary School shirt', type: 'School apparel', image: 'nyai-secondary-school-shirt.webp', alt: 'White Nyai Secondary School shirt printed with Hard Work Paves', note: 'School name and motto on a white T-shirt' },
  { title: 'Pay Daily campaign shirt', type: 'Campaign apparel', image: 'pay-daily-campaign-shirt.webp', alt: 'Navy Own it today, Pay Daily campaign shirt with white and yellow lettering', note: 'Promotional slogan apparel' },
  { title: 'St. Ponsiano school shirts', type: 'School apparel', image: 'st-ponsiano-school-shirts.webp', alt: 'Yellow St. Ponsiano school shirts printed with a black school crest', note: 'School crest repeated across a batch of shirts' },
  { title: 'Thrive Egulu Women’s Day polo', type: 'Event apparel', image: 'thrive-egulu-womens-day-polo.webp', alt: 'White and green Thrive Egulu polo for International Women’s Day, with CARE branding', note: 'Partner and event graphics on a colour-block polo shirt' },
  { title: 'Nyai S.S. Koboko crest detail', type: 'School apparel', image: 'nyai-koboko-crest-detail.webp', alt: 'Close-up of the Nyai S.S. Koboko crest and Hard Work Paves motto printed on fabric', note: 'Detailed school crest and motto print' },
  { title: 'Mark 5:36 message shirt', type: 'Faith apparel', image: 'mark-5-36-purple-shirt.webp', alt: 'Purple shirt printed with the message Mark 5:36', note: 'Scripture reference printed on a purple garment' },
  { title: 'Nalongo Bridals shopping bags', type: 'Branded merchandise', image: 'nalongo-bridals-branded-bags.webp', alt: 'Bright green shopping bags printed with Nalongo Bridals branding and contact details', note: 'Retail packaging for a bridal wear business' },
  { title: 'Kushna Designs shirt', type: 'Business apparel', image: 'kushna-designs-shirt.webp', alt: 'Maroon Kushna Designs shirt with yellow bridal fashion branding', note: 'Bridal design business identity on a staff shirt' },
  { title: 'Kushna Designs print detail', type: 'Business apparel', image: 'kushna-designs-print-detail.webp', alt: 'Close-up of yellow Kushna Designs branding printed on a dark shirt', note: 'Close view of the garment print and lettering' },
  { title: 'Together We Achieve apparel', type: 'Campaign apparel', image: 'together-we-achieve-apparel.webp', alt: 'A batch of red garments printed with Together We Achieve Excellence', note: 'Repeated message graphics across event apparel' },
];
const graphicSrc = (file: string) => '/images/portfolio/' + file;
const brandedSrc = (file: string) => '/images/branded-items/' + file;
const pdf = '/portfolio/Wilberforce_Mubiru_Graphic_Design_Portfolio_2pg.pdf';
const whatsappInquiry = (work: Work) =>
  'https://wa.me/256755943973?text=' +
  encodeURIComponent(`Hello Wilberforce, I saw “${work.title}” (${work.type}) on your portfolio. I’d like to discuss a similar project. Please share your availability and quote.`);
const isBrandPage = window.location.pathname.startsWith('/branded-items');
const isGraphicPage = window.location.pathname.startsWith('/graphics-and-logos');

function WorkGrid({ work, onSelect }: { work: Work[]; onSelect: (work: Work) => void }) {
  return <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{work.map((project, index) => <article key={project.title} className="group"><button onClick={() => onSelect(project)} className="relative block aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] bg-[#f1f2ee] p-2 text-left dark:bg-[#1c251f]" aria-label={'View ' + project.title + ' larger'} aria-haspopup="dialog"><img src={isBrandPage ? brandedSrc(project.image) : graphicSrc(project.image)} alt={project.alt} loading="lazy" decoding="async" className="h-full w-full rounded-[1rem] object-contain transition duration-500 group-hover:scale-[1.02]" /><span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#334138] dark:bg-[#0f1512]/90 dark:text-[#c9d6ca]">{project.type}</span><span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#d7efb0] text-[#17211d] shadow opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span></button><div className="flex items-start justify-between gap-4 px-1 pt-3.5"><div><h3 className="text-base font-semibold tracking-tight">{project.title}</h3><p className="mt-1 text-sm text-[#778179] dark:text-[#98a499]">{project.note}</p></div><span className="pt-1 text-xs text-[#9aa29b] dark:text-[#8b978c]">{String(index + 1).padStart(2,'0')}</span></div></article>)}</div>;
}

export default function DesignerPortfolio() {
  const [selected, setSelected] = useState<Work | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // Mirrors the inline bootstrap in index.html so the first paint matches
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState('All');
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleDialogKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelected(null);
        return;
      }
      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        modalRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleDialogKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleDialogKeys);
      previousFocusRef.current?.focus();
    };
  }, [selected]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
    document.getElementById('theme-color-meta')?.setAttribute('content', theme === 'dark' ? '#0f1512' : '#17211d');
  }, [theme]);
  const openProject = (work: Work) => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelected(work);
  };
  const closeMenu = () => setMenuOpen(false);
  const title = isBrandPage ? 'Branded items' : 'Graphics & logo design';
  const currentWork = isBrandPage ? branded : graphics;
  const projectTypes = ['All', ...new Set(currentWork.map((project) => project.type))];
  const visibleWork = currentWork.filter((project) => {
    const matchesType = activeType === 'All' || project.type === activeType;
    const searchableText = `${project.title} ${project.type} ${project.note}`.toLowerCase();
    return matchesType && searchableText.includes(query.trim().toLowerCase());
  });
  return <div className="min-h-screen overflow-x-hidden bg-[#fbfaf8] font-sans text-[#17211d] selection:bg-[#d7efb0] selection:text-[#17211d] dark:bg-[#0f1512] dark:text-[#eef1ea]">
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6"><nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-black/[0.06] bg-white/95 px-4 py-2.5 shadow-[0_12px_40px_rgba(23,33,29,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#151d18]/95 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:px-6"><a href="/" onClick={closeMenu} className="flex items-center gap-3"><img src="/images/wilberforce-profile.webp" alt="" className="h-10 w-10 rounded-full object-cover object-[22%_28%] ring-1 ring-black/10 dark:ring-white/20"/><span className="leading-tight"><span className="block text-sm font-semibold">Wilberforce Mubiru</span><span className="block text-[10px] uppercase tracking-[0.16em] text-[#758078] dark:text-[#9aa69c]">Graphic designer · Kampala</span></span></a><div className="hidden items-center gap-6 md:flex"><a className="text-sm text-[#536058] dark:text-[#a7b3a8]" href="/#experience">Experience</a><a aria-current={isGraphicPage ? 'page' : undefined} className={'text-sm '+(isGraphicPage?'font-semibold text-[#17211d] dark:text-[#eef1ea]':'text-[#536058] dark:text-[#a7b3a8]')} href="/graphics-and-logos">Graphics &amp; logos</a><a aria-current={isBrandPage ? 'page' : undefined} className={'text-sm '+(isBrandPage?'font-semibold text-[#17211d] dark:text-[#eef1ea]':'text-[#536058] dark:text-[#a7b3a8]')} href="/branded-items">Branded items</a><a className="inline-flex items-center gap-2 rounded-full bg-[#17211d] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#d7efb0] dark:text-[#101512]" href={pdf} download><ArrowDownToLine className="h-4 w-4" />2-page PDF</a></div><button type="button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'} aria-pressed={theme==='dark'} className="ml-2 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 bg-white/80 text-[#17211d] transition hover:border-[#809d65] dark:border-white/15 dark:bg-[#1a231d] dark:text-[#eef1ea] sm:ml-3">{theme==='dark'?<Sun aria-hidden="true" className="h-[18px] w-[18px]"/>:<Moon aria-hidden="true" className="h-[18px] w-[18px]"/>}</button><button ref={menuToggleRef} aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="grid h-10 w-10 place-items-center rounded-full border border-black/10 dark:border-white/15 md:hidden" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X className="h-5 w-5"/>:<span aria-hidden="true" className="text-xl leading-none">☰</span>}</button></nav>{menuOpen&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="mx-3 mt-2 grid gap-1 rounded-3xl border border-black/[0.06] bg-white p-3 shadow-xl dark:border-white/10 dark:bg-[#161f1a] md:hidden"><a onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm" href="/#experience">Experience</a><a onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm" href="/graphics-and-logos">Graphics &amp; logos</a><a onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm" href="/branded-items">Branded items</a><a onClick={closeMenu} className="rounded-xl bg-[#17211d] px-4 py-3 text-sm font-semibold text-white dark:bg-[#d7efb0] dark:text-[#101512]" href={pdf} download>Download 2-page portfolio</a></nav>}</header>
    <main className="pt-28 sm:pt-32">
      {isBrandPage||isGraphicPage ? <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-8"><a className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#657169] hover:text-[#17211d] dark:text-[#a7b3a8] dark:hover:text-white" href="/"><ArrowLeft className="h-4 w-4"/>Portfolio home</a><div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#809d65] dark:text-[#9fc67f]">Portfolio · {isBrandPage?'Page 2':'Page 1'}</div><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h1 className="text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">{title}<span className="text-[#809d65] dark:text-[#9fc67f]">.</span></h1><p className="mt-3 max-w-2xl text-sm leading-7 text-[#667169] dark:text-[#a7b3a8]">{isBrandPage?'Printed apparel, workwear, uniforms and event merchandise shown in real use.':'Selected identity, logo, campaign, event and print work from the original design portfolio.'}</p></div><span className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-[#5e6961] dark:border-white/15 dark:bg-[#161f1a] dark:text-[#aab5ab]">{visibleWork.length} of {currentWork.length} projects</span></div><div className="mt-8 grid gap-4 lg:grid-cols-[minmax(220px,0.8fr)_1.2fr]"><label className="relative block"><span className="sr-only">Search projects</span><Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778179] dark:text-[#98a499]"/><input id="project-search" type="search" value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search by project, client or type" className="w-full rounded-2xl border border-black/10 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#809d65] focus:ring-4 focus:ring-[#809d65]/15 dark:border-white/15 dark:bg-[#161f1a]"/></label><div role="group" aria-label="Filter projects by type" className="flex gap-2 overflow-x-auto pb-1">{projectTypes.map((type)=><button key={type} type="button" aria-pressed={activeType===type} onClick={()=>setActiveType(type)} className={'shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition '+(activeType===type?'border-[#17211d] bg-[#17211d] text-white dark:border-[#d7efb0] dark:bg-[#d7efb0] dark:text-[#101512]':'border-black/10 bg-white text-[#536058] hover:border-[#809d65] dark:border-white/15 dark:bg-[#161f1a] dark:text-[#a7b3a8]')}>{type}</button>)}</div></div><p className="sr-only" aria-live="polite">Showing {visibleWork.length} of {currentWork.length} projects.</p><div id="project-grid" className="mt-10">{visibleWork.length>0?<WorkGrid work={visibleWork} onSelect={openProject}/>:<div role="status" className="rounded-3xl border border-dashed border-black/15 bg-white px-6 py-12 text-center dark:border-white/20 dark:bg-[#161f1a]"><h2 className="text-lg font-semibold">No projects match those filters</h2><p className="mt-2 text-sm text-[#667169] dark:text-[#a7b3a8]">Try a different search or clear the selected category.</p><button type="button" onClick={()=>{setQuery('');setActiveType('All');}} className="mt-5 rounded-full bg-[#17211d] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#d7efb0] dark:text-[#101512]">Clear filters</button></div>}</div><div className="mt-14 grid gap-4 border-t border-black/10 pt-7 dark:border-white/10 sm:grid-cols-2"><a href={isBrandPage?'/graphics-and-logos':'/branded-items'} className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#161f1a]"><span className="text-xs uppercase tracking-[0.15em] text-[#809d65] dark:text-[#9fc67f]">Next page</span><h2 className="mt-2 text-xl font-semibold">{isBrandPage?'Graphics & logo design':'Branded items'} <ArrowUpRight className="inline h-4 w-4"/></h2></a><a href="/#experience" className="rounded-[1.5rem] bg-[#17211d] p-5 text-white dark:bg-[#1d2a20] dark:ring-1 dark:ring-white/10"><span className="text-xs uppercase tracking-[0.15em] text-[#c1dd9d]">Career history</span><h2 className="mt-2 text-xl font-semibold">Experience · 2019 to present <ArrowUpRight className="inline h-4 w-4"/></h2></a></div></section> : <>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 sm:px-8 sm:pb-16 lg:min-h-[570px] lg:grid-cols-[1fr_.9fr] lg:gap-14"><div><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8e5d3] bg-white px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4a6750] dark:border-white/15 dark:bg-[#1a231d] dark:text-[#c3d3c4]"><span className="h-2 w-2 rounded-full bg-[#78a866]"/> Kampala, Uganda · 2019–present</div><p className="mb-4 text-sm font-medium tracking-wide text-[#66746a] dark:text-[#a7b3a8]">Logos, visual identity and branded print.</p><h1 className="max-w-3xl text-[clamp(3.25rem,7.5vw,6.5rem)] font-semibold leading-[.9] tracking-[-0.075em]">Graphics that<br/><span className="font-serif font-normal italic text-[#809d65] dark:text-[#9fc67f]">make a mark.</span></h1><p className="mt-6 max-w-xl text-base leading-8 text-[#5e6961] dark:text-[#aab5ab] sm:text-lg">I’m Wilberforce, a graphic designer creating visual identities, campaign graphics and branded apparel. My design experience spans 2019 to date.</p><div className="mt-8 flex flex-wrap gap-3"><a href="/graphics-and-logos" className="rounded-full bg-[#17211d] px-6 py-3.5 text-sm font-semibold text-white">Graphics &amp; logo design <ArrowUpRight className="ml-2 inline h-4 w-4"/></a><a href="/branded-items" className="rounded-full border border-black/10 bg-white px-6 py-3.5 text-sm font-semibold dark:border-white/15 dark:bg-[#1a231d]">Branded items <ArrowUpRight className="ml-2 inline h-4 w-4"/></a></div></div><div className="relative mx-auto w-full max-w-[560px]"><div className="grid grid-cols-2 gap-3"><div className="relative col-span-2 flex aspect-[16/9] items-end overflow-hidden rounded-[1.7rem] bg-white p-3 shadow-sm dark:bg-[#1c251f] sm:aspect-[16/8]"><img src="/images/wilberforce-profile.webp" alt="Portrait of Wilberforce Mubiru" className="absolute inset-0 h-full w-full object-cover object-[20%_48%]"/><div className="absolute inset-0 bg-gradient-to-t from-[#101812]/80 via-transparent to-transparent"/><div className="relative z-10 px-4 pb-3 text-white"><p className="text-lg font-semibold">Wilberforce Mubiru</p><p className="mt-0.5 text-xs text-white/85">Graphic designer · Kampala</p></div></div><a href="/graphics-and-logos" className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.7rem] bg-white p-3 shadow-sm dark:bg-[#1c251f]"><img src={graphicSrc('mfai-logo.webp')} alt="MFAI logo design" className="h-full w-full object-contain"/></a><a href="/branded-items" className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.7rem] bg-white p-3 shadow-sm dark:bg-[#1c251f]"><img src={brandedSrc('ukaid-education-shirt.webp')} alt="UKaid printed education shirt" className="h-full w-full object-contain"/></a><a href="/graphics-and-logos" className="col-span-2 flex aspect-[16/7] items-center justify-center overflow-hidden rounded-[1.7rem] bg-white p-3 shadow-sm dark:bg-[#1c251f]"><img src={graphicSrc('bussa-dinner-single-ticket.webp')} alt="BUSSA Dinner ticket design" className="h-full w-full object-contain"/></a></div><span className="absolute -left-2 top-8 hidden -rotate-6 rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-lg dark:bg-[#1a231d] sm:block">Identity · Graphics · Print</span></div></section>
        <section id="experience" className="scroll-mt-28 border-y border-black/[0.06] bg-white py-16 sm:py-20 dark:border-white/10 dark:bg-[#131b16]"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mb-8"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#809d65] dark:text-[#9fc67f]">Career history · 2019–present</p><h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">Design experience<span className="text-[#809d65] dark:text-[#9fc67f]">.</span></h2></div><div className="grid gap-4 md:grid-cols-2"><article className="rounded-[1.5rem] border border-black/[0.07] bg-[#fbfaf8] p-6 dark:border-white/10 dark:bg-[#18211b]"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#809d65] dark:text-[#9fc67f]">2019 — Present</span><h3 className="mt-3 text-xl font-semibold">Graphic Designer</h3><p className="mt-1 text-sm font-medium text-[#62745d] dark:text-[#9db79c]">Rogue Ventures · Kampala</p><p className="mt-3 text-sm leading-7 text-[#667169] dark:text-[#a7b3a8]">Graphic design, visual identity, marketing collateral and print production for business and community clients.</p></article><article className="rounded-[1.5rem] border border-black/[0.07] bg-[#fbfaf8] p-6 dark:border-white/10 dark:bg-[#18211b]"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#809d65] dark:text-[#9fc67f]">2023 — Present</span><h3 className="mt-3 text-xl font-semibold">Founder &amp; Creative Director</h3><p className="mt-1 text-sm font-medium text-[#62745d] dark:text-[#9db79c]">Grin Mates · Kampala</p><p className="mt-3 text-sm leading-7 text-[#667169] dark:text-[#a7b3a8]">Brand identity and digital communications for a community sustainability and rewards platform.</p></article></div><div className="mt-5 rounded-2xl bg-[#e9f0e1] px-5 py-4 text-sm leading-6 text-[#536058] dark:bg-[#1d2a20] dark:text-[#c3d3c4]">Design experience from 2019 to date, combining creative practice, production and branded visual communication.</div></div></section>
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8"><div className="grid gap-4 md:grid-cols-2"><a href="/graphics-and-logos" className="rounded-[1.5rem] bg-[#17211d] p-7 text-white dark:bg-[#1d2a20] dark:ring-1 dark:ring-white/10"><span className="text-xs uppercase tracking-[0.15em] text-[#c1dd9d]">Portfolio page 1</span><h2 className="mt-3 text-3xl font-semibold">Graphics &amp; logo design <ArrowUpRight className="inline h-5 w-5"/></h2><p className="mt-3 text-sm leading-6 text-white/70">Browse the original logo, identity, campaign, event and print designs.</p></a><a href="/branded-items" className="rounded-[1.5rem] border border-black/10 bg-white p-7 dark:border-white/10 dark:bg-[#161f1a]"><span className="text-xs uppercase tracking-[0.15em] text-[#809d65] dark:text-[#9fc67f]">Portfolio page 2</span><h2 className="mt-3 text-3xl font-semibold">Branded items <ArrowUpRight className="inline h-5 w-5"/></h2><p className="mt-3 text-sm leading-6 text-[#667169] dark:text-[#a7b3a8]">See printed garments, workwear, school apparel and event merchandise.</p></a></div></section>
      </>}
      <footer className="bg-[#087a22] py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.9fr_0.9fr_0.9fr] lg:gap-12">
            <div>
              <a href="/" className="inline-flex items-center gap-3">
                <img src="/images/wilberforce-profile.webp" alt="" className="h-10 w-10 rounded-full object-cover object-[22%_28%] ring-1 ring-white/40" />
                <span className="text-sm font-semibold">Wilberforce Mubiru</span>
              </a>
              <p className="mt-5 max-w-sm text-sm leading-6 text-emerald-100">Graphic designer creating logos, visual identities, campaign graphics and branded apparel in Kampala, Uganda.</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a href="https://wa.me/256755943973" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white/15"><MessageCircle className="h-4 w-4" /></a>
                <a href="https://www.instagram.com/willinho23" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white/15"><Instagram className="h-4 w-4" /></a>
                <a href="https://github.com/Wilberforcedev" target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white/15"><Github className="h-4 w-4" /></a>
                <a href="https://www.linkedin.com/in/wilberforce-mubiru-217b49211/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white/15"><Linkedin className="h-4 w-4" /></a>
                <a href="mailto:wilberofficial2001@gmail.com" aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white/15"><Mail className="h-4 w-4" /></a>
              </div>
            </div>
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200">Explore</h2>
              <div className="mt-4 grid gap-3 text-sm text-emerald-50">
                <a href="/" className="transition hover:text-white">Home</a>
                <a href="/graphics-and-logos" className="transition hover:text-white">Graphics &amp; logos</a>
                <a href="/branded-items" className="transition hover:text-white">Branded items</a>
                <a href="/#experience" className="transition hover:text-white">Design experience</a>
              </div>
            </div>
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200">Focus</h2>
              <ul className="mt-4 grid gap-3 text-sm text-emerald-50">
                <li>Visual identity</li>
                <li>Logo design</li>
                <li>Campaign graphics</li>
                <li>Branded apparel &amp; print</li>
              </ul>
            </div>
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200">Contact</h2>
              <div className="mt-4 grid gap-3 text-sm text-emerald-50">
                <a href="https://wa.me/256755943973" target="_blank" rel="noreferrer" className="transition hover:text-white">WhatsApp</a>
                <a href="mailto:wilberofficial2001@gmail.com" className="transition hover:text-white">Email</a>
                <a href="https://www.linkedin.com/in/wilberforce-mubiru-217b49211/" target="_blank" rel="noreferrer" className="transition hover:text-white">LinkedIn</a>
                <a href={pdf} download className="inline-flex items-center gap-2 transition hover:text-white"><ArrowDownToLine className="h-3.5 w-3.5" />Download portfolio PDF</a>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/20 pt-5 text-xs text-emerald-100 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Wilberforce Mubiru</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />Kampala, Uganda</span>
          </div>
        </div>
      </footer>
    </main>
    {selected&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101812]/85 p-4 backdrop-blur-sm" role="presentation" onClick={()=>setSelected(null)}><div ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" aria-describedby="project-dialog-description" tabIndex={-1} className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-2xl dark:bg-[#151d18] dark:ring-1 dark:ring-white/10" onClick={e=>e.stopPropagation()}><div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10"><div><h2 id="project-dialog-title" className="font-semibold">{selected.title}</h2><p id="project-dialog-description" className="mt-1 text-xs text-[#758078] dark:text-[#9aa69c]">{selected.type} · {selected.note}</p></div><button ref={closeButtonRef} onClick={()=>setSelected(null)} aria-label="Close project preview" className="grid h-10 w-10 place-items-center rounded-full bg-[#f1f2ee] dark:bg-[#232d26]"><X className="h-5 w-5"/></button></div><div className="flex min-h-0 flex-1 items-center justify-center bg-[#f4f4f0] p-4 dark:bg-[#0c110e]"><img src={(isBrandPage?brandedSrc:graphicSrc)(selected.image)} alt={selected.alt} className="max-h-[72vh] max-w-full object-contain" decoding="async"/></div><div className="flex flex-col gap-3 border-t border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#151d18] sm:flex-row sm:items-center sm:justify-between sm:px-5"><p className="text-sm text-[#667169] dark:text-[#a7b3a8]">Like this work? Ask about a similar project.</p><a href={whatsappInquiry(selected)} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${selected.title} on WhatsApp`} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#087a22] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#06651c] focus:outline-none focus:ring-4 focus:ring-[#087a22]/25"><MessageCircle aria-hidden="true" className="h-4 w-4"/>Enquire on WhatsApp</a></div></div></div>}
  </div>;
}
