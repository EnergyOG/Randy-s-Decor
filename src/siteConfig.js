// Business details used across the site. Update them here and every page follows.
export const SITE = {
  name: "Randy's Decor",
  // Shown on the site and used for "Call us" links.
  phoneDisplay: "+233 24 666 402",
  // International format, digits only, used for tel: and WhatsApp links.
  // NOTE: please confirm this number — Ghana mobile numbers have 9 digits after 233.
  phoneDigits: "23324666402",
  location: "Lapaz, Accra, Ghana",
};

export const EVENT_TYPES = [
  "Wedding",
  "Birthday",
  "Funeral",
  "Private Party",
  "Naming Ceremony",
  "Corporate Event",
  "Interior Decor",
  "Other",
];

export const telLink = `tel:+${SITE.phoneDigits}`;
export const whatsappLink = (text = "") =>
  `https://wa.me/${SITE.phoneDigits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
