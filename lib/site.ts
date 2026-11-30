export const WHATSAPP = "923498901846";
export const EMAIL = "groupamirconstruction@gmail.com";
export const PHONE_PRIMARY = "+923498901846";
export const PHONE_SECONDARY = "+923554266675";

export const services = [
  {
    title: "Construction",
    english: "Complete construction for homes, buildings and commercial projects in Gilgit.",
    urdu: "گھر، عمارت اور کمرشل تعمیرات کا مکمل کام۔ مضبوط میٹریل اور ماہر ٹیم کے ساتھ گلگت میں۔",
  },
  {
    title: "Contracting (Theka)",
    english:
      "Contract work on small and large projects, from the drawings through to a finished build, with time and budget kept in view.",
    urdu: "چھوٹے اور بڑے پراجیکٹس کا ٹھیکے کا کام۔ نقشے سے لے کر مکمل تعمیر تک، وقت اور بجٹ کا خیال رکھتے ہوئے۔",
  },
  {
    title: "Engineering",
    english: "Building plans, drawings, supervision and technical engineering for a strong, safe build.",
    urdu: "بلڈنگ پلان، نقشہ، نگرانی اور تکنیکی انجینئرنگ کا کام۔ مضبوط اور محفوظ تعمیر کے لیے۔",
  },
  {
    title: "Real estate",
    english:
      "Buying, selling and renting land, plots and property in Gilgit, at a fair price and with a direct line to us.",
    urdu: "گلگت میں زمین، پلاٹ اور پراپرٹی کی خرید و فروخت اور کرائے پر دینے کی سروس۔ مناسب قیمت اور آسان رابطہ۔",
  },
  {
    title: "Land and property for rent",
    english: "Land and space for rent, residential or commercial, matched to what you need in Gilgit.",
    urdu: "زمین اور جگہ کرائے پر دینے کی سروس۔ رہائشی یا کمرشل ضرورت کے مطابق، گلگت میں۔",
  },
  {
    title: "Plumbing",
    english: "Pipe fitting, leak repair, and bathroom and kitchen plumbing for homes and offices.",
    urdu: "پائپ فٹنگ، لیکیج کی مرمت، باتھ روم اور کچن کی پلمبنگ۔ گھر اور دفتر کے لیے تیز اور بھروسہ مند سروس۔",
  },
  {
    title: "Electrical",
    english: "Wiring, switchboards, light fittings and electrical repair for homes, shops and offices.",
    urdu: "وائرنگ، سوئچ بورڈ، لائٹ فٹنگ اور بجلی کی مرمت۔ گھر، دکان اور دفتر کے لیے محفوظ الیکٹریکل سروس۔",
  },
  {
    title: "House painting",
    english: "Paint, polish and wall finishing for homes, offices and shops.",
    urdu: "گھر، دفتر اور دکان کا روغن، پالش اور دیواروں کی فنشنگ۔ صاف ستھرا کام اور خوبصورت رنگ۔",
  },
  {
    title: "Ceiling and interior",
    english:
      "False ceiling, POP, partitions and interior work that gives a home or office a cleaner, more modern finish.",
    urdu: "فالس سیلنگ، پی او پی، پارٹیشن اور انٹیریئر کا کام۔ گھر اور دفتر کو نیا اور جدید انداز دیں۔",
  },
  {
    title: "Renovation and maintenance",
    english: "Repair, renovation and upkeep of older homes, from a small fix to a larger job.",
    urdu: "پرانے گھر کی مرمت، تزئین و آرائش اور دیکھ بھال۔ چھوٹی سے بڑی مرمت تک، ایک ہی جگہ۔",
  },
] as const;

/** Honest proof points — no invented project counts. */
export const trustStats = [
  { value: "10", label: "Service lines", urdu: "خدمات" },
  { value: "1", label: "Team for build & finish", urdu: "تعمیر تا فنش" },
  { value: "GB", label: "Based in Jutial, Gilgit", urdu: "جوتیال، گلگت" },
  { value: "24/7", label: "WhatsApp enquiry", urdu: "واٹس ایپ رابطہ" },
] as const;

export const strengths = [
  {
    title: "Local site knowledge",
    text: "Work planned for Gilgit conditions — mountain weather, local materials and Jutial access — not a distant office guess.",
    urdu: "گلگت کے موسم، مقامی مواد اور جوتیال تک رسائی کے مطابق منصوبہ بندی۔",
  },
  {
    title: "Clear scope before work",
    text: "We talk through drawings, materials and budget so the theka or job starts with a shared understanding.",
    urdu: "نقشہ، مواد اور بجٹ پہلے طے — پھر کام شروع۔",
  },
  {
    title: "Build through finishing",
    text: "Structure, plumbing, electrical, paint and interiors stay under one roof so you are not chasing separate crews.",
    urdu: "ڈھانچہ سے پلمبنگ، بجلی، روغن اور انٹیریئر تک ایک ہی ٹیم۔",
  },
  {
    title: "Direct line to the team",
    text: "Call or WhatsApp the numbers on this page. No call-centre layer between you and the people on site.",
    urdu: "براہِ راست کال یا واٹس ایپ — درمیان میں کوئی کال سینٹر نہیں۔",
  },
] as const;

export const workItems = [
  {
    title: "Residential builds",
    caption: "Homes finished for living — from structure to exterior.",
    urdu: "رہائشی تعمیرات",
    image: "home" as const,
  },
  {
    title: "Sites in progress",
    caption: "Active builds under supervision, against Gilgit’s mountain backdrop.",
    urdu: "جاری تعمیرات",
    image: "site" as const,
  },
  {
    title: "Trade finishing",
    caption: "Plumbing, electrical, paint, ceilings and repair on new or older properties.",
    urdu: "فنشنگ اور مرمت",
    image: "finish" as const,
  },
  {
    title: "Land & property",
    caption: "Plots, sales and rentals matched to what you need in Gilgit.",
    urdu: "زمین اور پراپرٹی",
    image: "land" as const,
  },
] as const;

export const areas = [
  { name: "Jutial", note: "Near Public Chowk — our base" },
  { name: "Gilgit city", note: "Homes, shops and commercial work" },
  { name: "Gilgit-Baltistan", note: "Builds and property enquiries across the region" },
] as const;

export const steps = [
  {
    number: "01",
    title: "Share the job",
    text: "A new build, a theka, a repair, or a plot. Message us with the site and what you need.",
  },
  {
    number: "02",
    title: "Site & scope",
    text: "We review the place, drawings and budget so the plan is clear before anyone starts.",
  },
  {
    number: "03",
    title: "Build & finish",
    text: "Construction through paint, plumbing, electrical and interior — one coordinated crew.",
  },
  {
    number: "04",
    title: "Handover",
    text: "Walk through the finished work with you and close out any remaining points.",
  },
] as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Amir Construction Group",
  alternateName: "ACG",
  description:
    "Construction, theka contracting, engineering, real estate, plumbing, electrical, painting and renovation in Gilgit, Gilgit-Baltistan.",
  image: "/cover.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Public Chowk, Jutial",
    addressLocality: "Gilgit",
    addressRegion: "Gilgit-Baltistan",
    addressCountry: "PK",
  },
  email: EMAIL,
  telephone: [PHONE_PRIMARY, PHONE_SECONDARY],
  areaServed: ["Gilgit", "Jutial", "Gilgit-Baltistan"],
  sameAs: [
    "https://www.facebook.com/amirconstructiongroup/",
    "https://www.instagram.com/amirconstructiongroup1/",
    "https://wa.me/923498901846",
  ],
};
