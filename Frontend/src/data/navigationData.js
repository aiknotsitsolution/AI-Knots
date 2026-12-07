/**
 * Services mega-menu – kept in the original three-column layout so the header
 * and footer match the reference site exactly.
 */
export const servicesMegaMenu = [
  {
    heading: "Design",
    items: [
      { label: "Ui/Ux Design", path: "/services/ui-ux-design", icon: "Figma" },
      {
        label: "Web Design & Development",
        path: "/services/web-design-development",
        icon: "Globe",
      },
      { label: "Branding", path: "/services/branding", icon: "Palette" },
    ],
  },
  {
    heading: "Development",
    items: [
      {
        label: "Software Development",
        path: "/services/software-development",
        icon: "Code2",
      },
      {
        label: "Mobile App Development",
        path: "/services/mobile-app-development",
        icon: "Smartphone",
      },
      { label: "E-Commerce", path: "/services/e-commerce", icon: "ShoppingBag" },
      {
        label: "Custom ERP Software",
        path: "/services/custom-erp-software",
        icon: "Database",
      },
      { label: "Cloud Service", path: "/services/cloud-service", icon: "Cloud" },
      {
        label: "Ai & Machine Learning",
        path: "/services/ai-machine-learning",
        icon: "Brain",
      },
    ],
  },
  {
    heading: "Digital Marketing",
    items: [
      { label: "SEO Services", path: "/services/seo-services", icon: "Search" },
      {
        label: "Social Media Marketing",
        path: "/services/social-media-marketing",
        icon: "Share2",
      },
      {
        label: "Paid Advertising",
        path: "/services/paid-advertising",
        icon: "Megaphone",
      },
      {
        label: "Graphic Design",
        path: "/services/graphic-design",
        icon: "PenTool",
      },
      {
        label: "Local Marketing",
        path: "/services/local-marketing",
        icon: "MapPin",
      },
    ],
  },
];

export const navigationData = {
  mainLinks: [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Recent Work", path: "/recent-work" },
    {
      name: "Services",
      path: "/services",
      hasDropdown: true,
      isMegaMenu: true,
    },
    { name: "Blog", path: "/blog" },
    { name: "AI Technology", path: "/ai-technology" },
    { name: "Tech News", path: "/tech-news" },
    {
      name: "Contact",
      path: "/contact",
      hasDropdown: true,
      subItems: [
        { name: "Careers", path: "/careers" },
        { name: "Gallery", path: "/gallery" },
      ],
    },
  ],
  footerQuickLinks: [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Recent Work", path: "/recent-work" },
    { name: "AI Technology", path: "/ai-technology" },
    { name: "Tech News", path: "/tech-news" },
    { name: "Careers", path: "/careers" },
  ],
  legalLinks: [
    { name: "Cookie Policy", path: "/cookie-policy" },
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
  ],
};
