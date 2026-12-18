/**
 * Miao Sando Tennis Club — checkout & club hooks.
 *
 * Live checkout is the PhoebieCreates Etsy shop. A product card, a
 * one-piece bag, and each line in the bag open that piece’s listing.
 * A bag with several pieces opens the shop.
 *
 * Stripe Payment Links stay optional. A listing URL above takes the
 * checkout. Leave a Stripe value empty unless that desk should be used
 * when its Etsy listing is blank.
 */
window.MSC_CONFIG = {
  ETSY_SHOP_URL: "https://www.etsy.com/shop/PhoebieCreates",

  ETSY_LISTING_URLS: {
    "msc-dad-hat": "https://www.etsy.com/listing/4643024993",
    "msc-water-bottle": "https://www.etsy.com/listing/4643026869",
    "msc-canvas-tote": "https://www.etsy.com/listing/4643031279",
    "msc-tee-charcoal": "https://www.etsy.com/listing/4643034245",
    "msc-tee-bone": "https://www.etsy.com/listing/4643022976",
    "msc-vneck-sweatshirt": "https://www.etsy.com/listing/4643038567",
    "msc-pleated-skirt": "https://www.etsy.com/listing/4643029688",
  },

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
