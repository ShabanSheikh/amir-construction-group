export const WHATSAPP = "923498901846";
export const EMAIL = "groupamirconstruction@gmail.com";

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

export const steps = [
  {
    number: "01",
    title: "Tell us the work",
    text: "A new build, a theka, a repair, or a plot. Send a message with what you need.",
  },
  {
    number: "02",
    title: "We look and quote",
    text: "We talk through the site, the drawings and the budget before work begins.",
  },
  {
    number: "03",
    title: "We build and finish",
    text: "Construction through paint, plumbing, electrical and interior, with one team.",
  },
] as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Amir Construction Group",
  alternateName: "ACG",
  description: "Construction, real estate, plumbing, electrical and painting in Gilgit.",
  image: "/cover.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Public Chowk, Jutial",
    addressLocality: "Gilgit",
    addressRegion: "Gilgit-Baltistan",
    addressCountry: "PK",
  },
  email: EMAIL,
  telephone: ["+923498901846", "+923554266675"],
  areaServed: "Gilgit",
  sameAs: [
    "https://www.facebook.com/amirconstructiongroup/",
    "https://www.instagram.com/amirconstructiongroup1/",
    "https://wa.me/923498901846",
  ],
};
