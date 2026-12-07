const RECAPTCHA_TEST_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

export const APP_CONFIG = {
  apiBaseUrl: (
    import.meta.env.VITE_API_BASE_URL || "https://api.aiknotsit.com"
  ).replace(/\/+$/, ""),
  recaptchaSiteKey:
    import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
    (import.meta.env.DEV ? RECAPTCHA_TEST_SITE_KEY : ""),
  siteUrl: (
    import.meta.env.VITE_SITE_URL || "https://aiknotsit.com"
  ).replace(/\/+$/, ""),
  defaultPageSize: 6,
};
