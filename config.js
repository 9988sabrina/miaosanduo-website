/**
 * Miao Sando Tennis Club — checkout & club hooks.
 *
 * Leave a value as an empty string and the site stays in a clear
 * preview state. Paste a full https URL when that desk is ready.
 *
 * Stripe: one Payment Link per piece. If the link allows adjustable
 * quantity, the bag appends ?quantity= when the shopper asks for more
 * than one.
 *
 * Etsy: the shop home. A bag with several pieces uses this URL when
 * no single Stripe link can cover the whole bag.
 */
window.MSC_CONFIG = {
  ETSY_SHOP_URL: "",

  STRIPE_PAYMENT_LINKS: {
    "msc-vneck-sweatshirt": "",
    "msc-dad-hat": "",
    "msc-canvas-tote": "",
    "msc-tee-charcoal": "",
    "msc-tee-bone": "",
    "msc-pleated-skirt": "",
    "msc-water-bottle": "",
  },

  /* Optional JSON endpoint (Formspree, Getform, or your own). */
  COMMUNITY_FORM_ENDPOINT: "",

  CONTACT_EMAIL: "hello@miaosanduo.com",

  /* Xiaohongshu search. The keyword is appended per hashtag. */
  XIAOHONGSHU_SEARCH: "https://www.xiaohongshu.com/search_result?keyword=",
};
