(function () {
  const CONFIG = window.MSC_CONFIG || {};
  const PRODUCTS = Array.isArray(window.MSC_PRODUCTS) ? window.MSC_PRODUCTS : [];

  const I18N = {
    en: {
      "meta.title": "Miao Sando Tennis Club · 喵三哆网球俱乐部",
      "meta.description":
        "Miao Sando Tennis Club — Seoul edition court clothes, kept by his sister, and a Xiaohongshu club for players. 喵三哆网球俱乐部。",
      "brand.name": "Miao Sando",
      "brand.sub": "Tennis Club",
      "nav.lookbook": "Lookbook",
      "nav.collection": "Collection",
      "nav.story": "Story",
      "nav.club": "The Club",
      "nav.bag": "Bag",
      "nav.menu": "Menu",
      "lang.group": "Language",
      "hero.alt":
        "Miao Sando, a pure-white cat with deep sapphire-blue eyes, sits on a tennis-court bench beside his sister in a cream cropped V-neck and forest-green cap.",
      "hero.eyebrow": "Seoul Edition · 2026",
      "hero.line1": "Miao Sando",
      "hero.line2": "Tennis Club",
      "hero.lede":
        "A Seoul tennis editorial for cream knits, forest stripes, and a pure-white little brother with sapphire eyes. Court clothes kept by his sister.",
      "hero.shop": "Shop the collection",
      "hero.lookbook": "View the lookbook",
      "hero.join": "Join the club",
      "hero.caption": "Big sister and little brother · the sunny side of the bench",
      "look.eyebrow": "Seoul Lookbook · 韩版穿搭画报",
      "look.title": "Looks 01–04",
      "look.dek":
        "Four Korean-fit studies from the bench: cropped knit, ringer tee, knife pleats, and the court carry. Each look opens the matching piece.",
      "look.1alt": "Look 01: sister in a Seoul boxy cropped V-neck sweatshirt beside Miao Sando.",
      "look.1tag": "Seoul boxy crop",
      "look.1title": "Cropped V-Neck Sweatshirt",
      "look.1note": "Dropped shoulder, short hem, forest-and-ivory V. Worn with the pleated skirt and the canvas tote.",
      "look.2alt": "Look 02: sister in a Korean fitted ringer baby tee holding Miao Sando.",
      "look.2tag": "Korean fitted ringer",
      "look.2title": "Fitted Ringer Baby Tee",
      "look.2note": "Close shoulder, forest collar and cuff, a small court mark. The cream court-tee study for rally days.",
      "look.3alt": "Look 03: sister in a Seoul high-waist knife-pleated tennis skort with Miao Sando.",
      "look.3tag": "High-waist knife pleat",
      "look.3title": "Pleated Tennis Skort",
      "look.3note": "A high waist, sharp ivory pleats, and a forest hem stripe. Built for the bench and the first serve.",
      "look.4alt": "Look 04: washed forest cap, espresso-trim canvas tote, and ivory 32oz tumbler with Miao Sando.",
      "look.4tag": "Cap · tote · tumbler",
      "look.4title": "Court Carry",
      "look.4note": "Washed low-profile cap, structured espresso-trim canvas tote, and a matte ivory 32oz tumbler.",
      "look.shop": "Shop this look",
      "look.shopTees": "Shop the court tees",
      "look.shopHat": "Shop the cap",
      "look.shopTote": "Shop the tote",
      "look.shopBottle": "Shop the tumbler",
      "col.eyebrow": "07 — Seoul Collection",
      "col.title": "Shop the 7-Piece Collection",
      "col.dek":
        "Seven pieces for the bench, the rally, and the walk home. Korean-fit cream and forest, finished when you order. Checkout stays on Etsy.",
      "col.shopAll": "Visit PhoebieCreates on Etsy",
      "size.label": "Size",
      "size.hint": "Choose a size",
      "add": "Add to bag",
      "buy": "Buy on Etsy",
      "details": "Details",
      "added": "Added to bag",
      "story.alt": "Miao Sando and his sister on the club bench in cream and forest.",
      "story.eyebrow": "Brand story · 品牌故事",
      "story.title": "Miao Sando and his sister’s tennis club",
      "story.quote": "He keeps the sunny side of the bench. She keeps the club.",
      "story.body":
        "Miao Sando is a pure-white male cat with deep sapphire-blue eyes. He is the quiet little brother of this court. His big sister — the club’s owner — cuts the clothes, writes the notes, and keeps the rally plan. The club is the two of them: a younger brother on the bench, and the sister who runs the court.",
      "fact.1k": "The little brother",
      "fact.1v": "Pure white",
      "fact.2k": "His eyes",
      "fact.2v": "Sapphire",
      "fact.3k": "The club",
      "fact.3v": "Est. 2026",
      "club.eyebrow": "Xiaohongshu · Court community",
      "club.title": "Miao Sando Tennis Club",
      "club.dek":
        "A real court circle. Leave your name for club notes, the rally plan, and the next hit. Find the club on Xiaohongshu under these tags.",
      "club.cardTitle": "Join the list",
      "club.cardBody":
        "Court notes, a weekly rally focus, and a call when a court day is set. His sister writes. Miao Sando supervises from the bench.",
      "tag.keeper": "The keeper",
      "tag.keeperBody":
        "His sister keeps the club: what the court was like, what to bring, and what Miao Sando watched from the bench.",
      "tag.plan": "Rally plan",
      "tag.planBody":
        "One focus a week for cleaner rallies — a first serve, a split step, a calmer second ball.",
      "tag.day": "Court day",
      "tag.dayBody":
        "When the list is ready, the club calls a court day. Come in cream and forest. Bring a spare ball.",
      "tag.open": "Open on Xiaohongshu",
      "tag.copied": "Tag copied",
      "form.name": "Name",
      "form.email": "Email",
      "form.court": "City or home court",
      "form.level": "Playing level",
      "form.level0": "Select a level",
      "form.level1": "Starting out",
      "form.level2": "Rallying",
      "form.level3": "Match play",
      "form.note": "What do you want to work on?",
      "form.submit": "Join the list",
      "form.noteLocal":
        "Saved on this device until a club form is connected in config.js. The list is not sold.",
      "form.noteLive": "Sent to the club list. The list is not sold.",
      "form.savedEyebrow": "You’re on the list",
      "form.savedTitle": "See you on the court.",
      "form.savedBody":
        "{name}, the club has your name. Watch #网球主理人 and #网友涨球计划 for the next note.",
      "form.another": "Add another name",
      "form.error": "Add a name and a real email.",
      "form.members": "{n} name saved on this device",
      "form.membersPlural": "{n} names saved on this device",
      "bag.title": "Your bag",
      "bag.emptyTitle": "Your bag is empty",
      "bag.emptyBody": "The cream and the forest are still on the court.",
      "bag.shop": "Shop the collection",
      "bag.remove": "Remove",
      "bag.subtotal": "Subtotal",
      "bag.ship": "USD · Shipping is calculated at checkout.",
      "bag.checkout": "Checkout",
      "bag.etsy": "Continue on Etsy",
      "bag.etsyPiece": "Buy this piece on Etsy",
      "bag.email": "Email this bag",
      "bag.previewKicker": "Checkout preview",
      "bag.preview":
        "This bag stays on your device. Online payment is not connected yet — the club will open Etsy or Stripe here once those links are in config.js.",
      "bag.liveStripe": "Opens Stripe for this piece.",
      "bag.liveEtsy": "Opens the Etsy shop so you can finish these pieces there.",
      "bag.liveEtsyItem": "Opens this piece on Etsy.",
      "bag.liveMulti": "Each piece checks out on its own Stripe link.",
      "bag.payPiece": "Pay for this piece",
      "bag.close": "Close bag",
      "bag.qty": "Quantity",
      "modal.close": "Close details",
      "modal.color": "Color",
      "footer.blurb":
        "Seoul edition court clothes for a pure-white little brother and his sister. A tennis club on the court and on Xiaohongshu.",
      "footer.visit": "Visit",
      "footer.contact": "Contact",
      "footer.rights": "© 2026 Miao Sando Tennis Club",
      "footer.domain": "miaosanduo.com",
      "toast.copied": "Copied",
    },
    zh: {
      "meta.title": "喵三哆网球俱乐部 · Miao Sando Tennis Club",
      "meta.description":
        "喵三哆网球俱乐部 — 韩系高定复古网球衣橱，由姐姐操持，也是小红书上的网球社区。",
      "brand.name": "喵三哆",
      "brand.sub": "网球俱乐部",
      "nav.lookbook": "画报",
      "nav.collection": "系列",
      "nav.story": "故事",
      "nav.club": "俱乐部",
      "nav.bag": "购物袋",
      "nav.menu": "菜单",
      "lang.group": "语言",
      "hero.alt": "纯白、深蓝宝石眼的喵三哆，坐在网球场长椅上，旁边是穿着奶油短款 V 领与森林绿帽的姐姐。",
      "hero.eyebrow": "首尔系列 · 2026",
      "hero.line1": "喵三哆",
      "hero.line2": "网球俱乐部",
      "hero.lede": "韩系网球画报：奶油针织、森林绿条纹，和一位深蓝宝石眼的纯白弟弟。球场上的衣服，由姐姐操持。",
      "hero.shop": "选购系列",
      "hero.lookbook": "查看画报",
      "hero.join": "加入俱乐部",
      "hero.caption": "姐姐与弟弟 · 长椅上有太阳的那一侧",
      "look.eyebrow": "Seoul Lookbook · 韩版穿搭画报",
      "look.title": "LOOK 01–04",
      "look.dek": "四则韩版廓形：短款针织、滚边短 T、压褶裙，和球场随行。每一则都通向对应单品。",
      "look.1alt": "LOOK 01：姐姐穿着韩版落肩短款 V 领卫衣，喵三哆坐在旁边。",
      "look.1tag": "韩版落肩短款",
      "look.1title": "短款 V 领卫衣",
      "look.1note": "落肩、短下摆、森林绿与象牙色 V 领。配压褶裙与帆布托特。",
      "look.2alt": "LOOK 02：姐姐穿着韩版正肩修身滚边短 T，抱着喵三哆。",
      "look.2tag": "韩版正肩滚边",
      "look.2title": "修身滚边短 T",
      "look.2note": "正肩修身，森林绿领口与袖口，小小的球场记号。对拉日的奶油短 T。",
      "look.3alt": "LOOK 03：姐姐穿着韩系高腰压褶网球裙，喵三哆坐在脚边。",
      "look.3tag": "高腰压褶",
      "look.3title": "压褶网球裙",
      "look.3note": "高腰、利落象牙褶，下摆一道森林绿。给长椅，也给第一发。",
      "look.4alt": "LOOK 04：水洗森林绿帽、浓缩咖镶边帆布托特、奶油白 32oz 保温壶，以及喵三哆。",
      "look.4tag": "帽 · 托特 · 保温壶",
      "look.4title": "球场随行",
      "look.4note": "水洗低顶帽、挺括浓缩咖镶边帆布托特，和磨砂奶油白 32oz 保温壶。",
      "look.shop": "选购这一则",
      "look.shopTees": "选购球场短 T",
      "look.shopHat": "选购帽子",
      "look.shopTote": "选购托特",
      "look.shopBottle": "选购保温壶",
      "col.eyebrow": "07 — 首尔系列",
      "col.title": "选购七件套",
      "col.dek": "七件单品，给长椅、对拉，和散场回家的路。韩版奶油与森林绿，下单后再完成。结账仍在 Etsy。",
      "col.shopAll": "前往 Etsy 店铺 PhoebieCreates",
      "size.label": "尺码",
      "size.hint": "请选择尺码",
      "add": "加入购物袋",
      "buy": "在 Etsy 购买",
      "details": "详情",
      "added": "已放入购物袋",
      "story.alt": "喵三哆与姐姐，在俱乐部的长椅上，奶油白与森林绿。",
      "story.eyebrow": "品牌故事 · Brand story",
      "story.title": "喵三哆和姐姐的网球俱乐部",
      "story.quote": "长椅上有太阳的那一侧是他的。俱乐部是姐姐的。",
      "story.body":
        "喵三哆是一只纯白、深蓝宝石眼的男猫，这座球场上最安静的弟弟。他的姐姐，也是俱乐部主人，负责衣服、笔记和涨球计划。俱乐部就是他们：长椅上的弟弟，和操持球场的姐姐。",
      "fact.1k": "弟弟",
      "fact.1v": "纯白",
      "fact.2k": "眼睛",
      "fact.2v": "蓝宝石",
      "fact.3k": "俱乐部",
      "fact.3v": "二零二六",
      "club.eyebrow": "小红书 · 球场社区",
      "club.title": "喵三哆网球俱乐部",
      "club.dek": "一个真正的球场圈子。留下名字，接收俱乐部笔记、涨球计划和下一场约球。在小红书搜索这些话题，就能找到我们。",
      "club.cardTitle": "加入名单",
      "club.cardBody": "球场笔记、每周一个涨球重点，以及球场日的召集。姐姐来写。喵三哆在长椅上监场。",
      "tag.keeper": "网球主理人",
      "tag.keeperBody": "姐姐主理这座俱乐部：球场怎么样、带什么、喵三哆在长椅上看见了什么。",
      "tag.plan": "网友涨球计划",
      "tag.planBody": "每周只抓一件事，把回合打干净：一发、分腿垫步，或更稳的第二拍。",
      "tag.day": "球场日",
      "tag.dayBody": "名单齐了，俱乐部就约一场球场日。穿奶油白和森林绿来，多带一颗球。",
      "tag.open": "在小红书打开",
      "tag.copied": "话题已复制",
      "form.name": "名字",
      "form.email": "邮箱",
      "form.court": "城市或常去球场",
      "form.level": "水平",
      "form.level0": "选择水平",
      "form.level1": "刚起步",
      "form.level2": "对拉中",
      "form.level3": "能比赛",
      "form.note": "想练的一点",
      "form.submit": "加入名单",
      "form.noteLocal": "在 config.js 接入报名表之前，名单只留在这台设备上。我们不出售名单。",
      "form.noteLive": "已发往俱乐部名单。我们不出售名单。",
      "form.savedEyebrow": "你已在名单上",
      "form.savedTitle": "球场见。",
      "form.savedBody": "{name}，俱乐部记下你了。下一则笔记，看 #网球主理人 和 #网友涨球计划。",
      "form.another": "再加一个名字",
      "form.error": "请填写名字和有效邮箱。",
      "form.members": "这台设备上已留下 {n} 个名字",
      "form.membersPlural": "这台设备上已留下 {n} 个名字",
      "bag.title": "购物袋",
      "bag.emptyTitle": "购物袋是空的",
      "bag.emptyBody": "奶油白和森林绿还在球场上。",
      "bag.shop": "去看系列",
      "bag.remove": "移除",
      "bag.subtotal": "小计",
      "bag.ship": "美元 · 运费在结账时计算。",
      "bag.checkout": "去结账",
      "bag.etsy": "前往 Etsy",
      "bag.etsyPiece": "在 Etsy 购买这一件",
      "bag.email": "把购物袋发给俱乐部",
      "bag.previewKicker": "结账预览",
      "bag.preview":
        "购物袋保存在这台设备上。在线付款尚未接通。在 config.js 填入 Etsy 或 Stripe 链接后，即可在这里结账。",
      "bag.liveStripe": "将打开这一件的 Stripe 结账。",
      "bag.liveEtsy": "将打开 Etsy 店铺，请在店内完成这些单品。",
      "bag.liveEtsyItem": "将打开这一件的 Etsy 商品页。",
      "bag.liveMulti": "每一件使用各自的 Stripe 链接结账。",
      "bag.payPiece": "支付这一件",
      "bag.close": "关闭购物袋",
      "bag.qty": "数量",
      "modal.close": "关闭详情",
      "modal.color": "颜色",
      "footer.blurb": "给纯白弟弟和姐姐的首尔系列球场衣服。球场上，也在小红书上的网球俱乐部。",
      "footer.visit": "逛逛",
      "footer.contact": "联系",
      "footer.rights": "© 2026 喵三哆网球俱乐部",
      "footer.domain": "miaosanduo.com",
      "toast.copied": "已复制",
    },
  };

  const state = {
    lang: "en",
    bag: [],
    selected: {},
    modalId: null,
    bagOpen: false,
    menuOpen: false,
    sizeHint: null,
    clubSaved: "",
    clubError: "",
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key) {
    const pack = I18N[state.lang] || I18N.en;
    return pack[key] != null ? pack[key] : I18N.en[key] || key;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function productById(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function httpUrl(value) {
    if (typeof value !== "string") return "";
    const trimmed = value.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : "";
  }

  function stripeMap() {
    const links = CONFIG.STRIPE_PAYMENT_LINKS || {};
    const out = {};
    Object.keys(links).forEach((key) => {
      out[key] = httpUrl(links[key]);
    });
    return out;
  }

  function etsyListings() {
    const links = CONFIG.ETSY_LISTING_URLS || {};
    const out = {};
    Object.keys(links).forEach((key) => {
      out[key] = httpUrl(links[key]);
    });
    return out;
  }

  function listingUrl(id) {
    return etsyListings()[id] || "";
  }

  function externalLink(url, className, label) {
    if (!url) return "";
    return (
      '<a class="' + className + '" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(label) + "</a>"
    );
  }

  function withQuantity(url, qty) {
    if (!url || qty <= 1) return url;
    try {
      const next = new URL(url);
      next.searchParams.set("quantity", String(qty));
      return next.toString();
    } catch (err) {
      return url;
    }
  }

  function sizeLabel(size) {
    if (size === "One Size") return state.lang === "zh" ? "均码" : "One Size";
    return size;
  }

  function money(amount) {
    return "$" + amount;
  }

  function loadLang() {
    try {
      const saved = localStorage.getItem("msc-lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (err) {
      /* ignore */
    }
    const browser = (navigator.language || "").toLowerCase();
    return browser.startsWith("zh") ? "zh" : "en";
  }

  function loadBag() {
    try {
      const raw = JSON.parse(localStorage.getItem("msc-bag") || "[]");
      if (!Array.isArray(raw)) return [];
      return raw
        .map((line) => {
          const product = line && productById(line.id);
          if (!product || !product.sizes.includes(line.size)) return null;
          const qty = Math.max(1, Math.min(10, line.qty | 0));
          return { id: line.id, size: line.size, qty };
        })
        .filter(Boolean);
    } catch (err) {
      return [];
    }
  }

  function persistBag() {
    try {
      localStorage.setItem("msc-bag", JSON.stringify(state.bag));
    } catch (err) {
      /* ignore */
    }
  }

  function clubMembers() {
    try {
      const raw = JSON.parse(localStorage.getItem("msc-club") || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (err) {
      return [];
    }
  }

  function picture(product, alt, eager) {
    const loading = eager ? "eager" : "lazy";
    return (
      "<picture>" +
      '<source srcset="' + product.image.webp + '" type="image/webp">' +
      '<img src="' + product.image.jpg + '" alt="' + escapeHtml(alt) + '" width="' +
      product.image.width + '" height="' + product.image.height + '" loading="' + loading + '">' +
      "</picture>"
    );
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hans" : "en";
    document.title = t("meta.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));
    $$("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $$("[data-i18n-alt]").forEach((el) => {
      el.alt = t(el.dataset.i18nAlt);
    });
    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    $$("[data-set-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.setLang === state.lang ? "true" : "false");
    });
    const count = $(".bag-count");
    if (count) {
      const total = state.bag.reduce((sum, line) => sum + line.qty, 0);
      count.textContent = String(total);
    }
    const members = clubMembers().length;
    const memberEl = $("[data-member-count]");
    if (memberEl) {
      if (!members) {
        memberEl.textContent = "";
      } else {
        const key = members === 1 ? "form.members" : "form.membersPlural";
        memberEl.textContent = t(key).replace("{n}", String(members));
      }
    }
    const note = $("[data-form-note]");
    if (note && !state.clubSaved) {
      note.textContent = httpUrl(CONFIG.COMMUNITY_FORM_ENDPOINT) ? t("form.noteLive") : t("form.noteLocal");
    }
  }

  function renderProducts() {
    const root = $("#product-grid");
    if (!root) return;
    root.innerHTML = PRODUCTS.map((product) => {
      const selected = state.selected[product.id] || "";
      const sizes = product.sizes
        .map((size) => {
          const pressed = selected === size ? "true" : "false";
          return (
            '<button type="button" class="size" data-size="' + escapeHtml(size) +
            '" data-product="' + product.id + '" aria-pressed="' + pressed + '">' +
            escapeHtml(sizeLabel(size)) + "</button>"
          );
        })
        .join("");
      const badge = product.badge
        ? '<span class="badge">' + escapeHtml(product.badge[state.lang]) + "</span>"
        : "";
      const hintHidden = state.sizeHint === product.id ? "" : " hidden";
      const needs = state.sizeHint === product.id ? " needs-size" : "";
      const listing = listingUrl(product.id);
      const addClass = listing ? "btn btn-ghost btn-block" : "btn btn-solid btn-block";
      return (
        '<article class="card">' +
        '<button type="button" class="card-media" data-details="' + product.id + '">' +
        badge +
        picture(product, product.name[state.lang], true) +
        "</button>" +
        '<div class="card-body">' +
        '<div class="card-kicker"><span>' + product.index + "</span><span>" +
        escapeHtml(product.color[state.lang]) + "</span></div>" +
        "<h3>" + escapeHtml(product.name[state.lang]) + "</h3>" +
        '<p class="note">' + escapeHtml(product.note[state.lang]) + "</p>" +
        '<p class="price">' + money(product.price) + "</p>" +
        '<div class="sizes' + needs + '" role="group" data-sizes-for="' + product.id +
        '" aria-label="' + escapeHtml(t("size.label")) + '">' + sizes + "</div>" +
        '<p class="size-hint" data-hint-for="' + product.id + '"' + hintHidden + ">" +
        escapeHtml(t("size.hint")) + "</p>" +
        '<div class="card-actions">' +
        externalLink(listing, "btn btn-solid btn-block", t("buy")) +
        '<button type="button" class="' + addClass + '" data-add="' + product.id + '">' +
        escapeHtml(t("add")) + "</button>" +
        '<button type="button" class="text-btn" data-details="' + product.id + '">' +
        escapeHtml(t("details")) + "</button>" +
        "</div></div></article>"
      );
    }).join("");
  }

  function checkoutPlan() {
    const links = stripeMap();
    const listings = etsyListings();
    const etsyShop = httpUrl(CONFIG.ETSY_SHOP_URL);
    const lines = state.bag.map((line) => {
      const product = productById(line.id);
      return {
        ...line,
        product,
        pay: withQuantity(links[line.id] || "", line.qty),
        etsy: listings[line.id] || "",
      };
    });
    if (lines.length === 1 && lines[0].etsy) {
      return { mode: "etsy-item", url: lines[0].etsy, lines };
    }
    if (lines.length === 1 && lines[0].pay) {
      return { mode: "stripe", url: lines[0].pay, lines };
    }
    if (etsyShop && lines.length) {
      return { mode: "etsy", url: etsyShop, lines };
    }
    if (lines.length > 1 && lines.every((line) => line.pay)) {
      return { mode: "stripe-multi", lines };
    }
    return { mode: "preview", lines };
  }

  function mailtoBag(lines) {
    const email = (CONFIG.CONTACT_EMAIL || "hello@miaosanduo.com").trim();
    const body = lines
      .map((line) => {
        const name = line.product.name[state.lang];
        return line.qty + " × " + name + " (" + sizeLabel(line.size) + ") — " + money(line.product.price * line.qty);
      })
      .join("\n");
    const subject = state.lang === "zh" ? "喵三哆网球俱乐部 购物袋" : "Miao Sando Tennis Club bag";
    return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function renderBag() {
    const root = $("#bag-body");
    const foot = $("#bag-foot");
    const title = $("#bag-title");
    if (!root || !foot || !title) return;
    title.textContent = t("bag.title");
    $("#bag-close").setAttribute("aria-label", t("bag.close"));
    if (!state.bag.length) {
      root.innerHTML =
        '<div class="bag-empty"><p class="eyebrow">00</p><h3>' + escapeHtml(t("bag.emptyTitle")) +
        "</h3><p>" + escapeHtml(t("bag.emptyBody")) + "</p></div>";
      foot.innerHTML =
        '<a class="btn btn-solid btn-block" href="#collection" data-close-bag>' +
        escapeHtml(t("bag.shop")) + "</a>";
      return;
    }
    const plan = checkoutPlan();
    root.innerHTML = plan.lines
      .map((line, index) => {
        const key = line.id + "::" + line.size;
        const pay = line.etsy
          ? externalLink(line.etsy, "pay-link", t("bag.etsyPiece"))
          : plan.mode === "stripe-multi" || (plan.mode === "preview" && line.pay)
            ? externalLink(line.pay, "pay-link", t("bag.payPiece"))
            : "";
        return (
          '<article class="bag-line">' +
          picture(line.product, line.product.name[state.lang], true) +
          "<div><h3>" + escapeHtml(line.product.name[state.lang]) + "</h3>" +
          '<p class="bag-meta">' + escapeHtml(sizeLabel(line.size)) + " · " + escapeHtml(line.product.color[state.lang]) + "</p>" +
          '<div class="bag-row"><div class="qty" role="group" aria-label="' + escapeHtml(t("bag.qty")) + '">' +
          '<button type="button" data-qty="-1" data-key="' + escapeHtml(key) + '" data-focus-key="dec-' + index + '" aria-label="-">−</button>' +
          "<span>" + line.qty + "</span>" +
          '<button type="button" data-qty="1" data-key="' + escapeHtml(key) + '" data-focus-key="inc-' + index + '" aria-label="+">+</button>' +
          "</div><span class=\"line-price\">" + money(line.product.price * line.qty) + "</span></div>" +
          '<button type="button" class="text-btn" data-remove="' + escapeHtml(key) + '">' + escapeHtml(t("bag.remove")) + "</button>" +
          pay +
          "</div></article>"
        );
      })
      .join("");

    const subtotal = plan.lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
    let action = "";
    if (plan.mode === "stripe") {
      action =
        '<a class="btn btn-solid btn-block" href="' + escapeHtml(plan.url) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(t("bag.checkout")) + "</a>" +
        '<p class="fine">' + escapeHtml(t("bag.liveStripe")) + "</p>";
    } else if (plan.mode === "etsy-item") {
      action =
        externalLink(plan.url, "btn btn-solid btn-block", t("bag.checkout")) +
        '<p class="fine">' + escapeHtml(t("bag.liveEtsyItem")) + "</p>";
    } else if (plan.mode === "etsy") {
      action =
        externalLink(plan.url, "btn btn-solid btn-block", t("bag.etsy")) +
        '<p class="fine">' + escapeHtml(t("bag.liveEtsy")) + "</p>";
    } else if (plan.mode === "stripe-multi") {
      action = '<p class="fine">' + escapeHtml(t("bag.liveMulti")) + "</p>";
    } else {
      action =
        '<div class="checkout-note"><strong>' + escapeHtml(t("bag.previewKicker")) + "</strong><p>" +
        escapeHtml(t("bag.preview")) + "</p>" +
        '<a class="btn btn-ghost btn-block" href="' + escapeHtml(mailtoBag(plan.lines)) + '">' +
        escapeHtml(t("bag.email")) + "</a></div>";
    }
    foot.innerHTML =
      '<div class="subtotal"><span>' + escapeHtml(t("bag.subtotal")) + "</span><strong>" +
      money(subtotal) + "</strong></div>" +
      '<p class="fine">' + escapeHtml(t("bag.ship")) + "</p>" +
      action;
  }

  function renderModal() {
    const modal = $("#modal");
    if (!modal) return;
    const product = state.modalId ? productById(state.modalId) : null;
    if (!product) {
      modal.hidden = true;
      modal.innerHTML = "";
      return;
    }
    const selected = state.selected[product.id] || "";
    const sizes = product.sizes
      .map((size) => {
        return (
          '<button type="button" class="size" data-size="' + escapeHtml(size) +
          '" data-product="' + product.id + '" aria-pressed="' + (selected === size ? "true" : "false") + '">' +
          escapeHtml(sizeLabel(size)) + "</button>"
        );
      })
      .join("");
    const badge = product.badge
      ? '<span class="badge">' + escapeHtml(product.badge[state.lang]) + "</span>"
      : "";
    const points = product.points
      .map((point) => "<li>" + escapeHtml(point[state.lang]) + "</li>")
      .join("");
    const hintHidden = state.sizeHint === product.id ? "" : " hidden";
    modal.hidden = false;
    modal.innerHTML =
      '<div class="modal-panel" role="document">' +
      '<div class="modal-head"><p class="eyebrow">' + product.index + " · " + escapeHtml(product.color[state.lang]) +
      '</p><button type="button" class="icon-btn" data-close-modal aria-label="' +
      escapeHtml(t("modal.close")) + '">×</button></div>' +
      '<div class="modal-grid"><div class="modal-photo">' +
      picture(product, product.name[state.lang], true) +
      '</div><div class="modal-copy">' + badge +
      '<h2 id="modal-title">' + escapeHtml(product.name[state.lang]) + "</h2>" +
      '<p class="price">' + money(product.price) + " <span class=\"fine\">USD</span></p>" +
      "<p>" + escapeHtml(product.description[state.lang]) + "</p>" +
      '<p class="note">' + escapeHtml(t("modal.color")) + " · " + escapeHtml(product.color[state.lang]) + "</p>" +
      '<ul class="points">' + points + "</ul>" +
      '<div class="sizes' + (state.sizeHint === product.id ? " needs-size" : "") +
      '" role="group" aria-label="' + escapeHtml(t("size.label")) + '">' + sizes + "</div>" +
      '<p class="size-hint"' + hintHidden + ">" + escapeHtml(t("size.hint")) + "</p>" +
      '<div class="card-actions">' +
      externalLink(listingUrl(product.id), "btn btn-solid btn-block", t("buy")) +
      '<button type="button" class="' + (listingUrl(product.id) ? "btn btn-ghost btn-block" : "btn btn-solid btn-block") +
      '" data-add="' + product.id + '">' +
      escapeHtml(t("add")) + "</button></div></div></div></div>";
    modal.setAttribute("aria-labelledby", "modal-title");
  }

  function renderClub() {
    const panel = $("#club-panel");
    if (!panel) return;
    if (state.clubSaved) {
      panel.innerHTML =
        '<div class="club-success"><p class="eyebrow">' + escapeHtml(t("form.savedEyebrow")) +
        "</p><h3>" + escapeHtml(t("form.savedTitle")) + "</h3><p>" +
        escapeHtml(t("form.savedBody").replace("{name}", state.clubSaved)) + "</p>" +
        '<button type="button" class="btn btn-ghost" data-club-reset>' +
        escapeHtml(t("form.another")) + "</button></div>";
      return;
    }
    const endpointNote = httpUrl(CONFIG.COMMUNITY_FORM_ENDPOINT) ? t("form.noteLive") : t("form.noteLocal");
    const error = state.clubError ? '<p class="size-hint">' + escapeHtml(state.clubError) + "</p>" : "";
    panel.innerHTML =
      '<form class="club-form" id="club-form" novalidate>' +
      '<div class="form-row">' +
      field("name", "text", "form.name", true, "name") +
      field("email", "email", "form.email", true, "email") +
      field("court", "text", "form.court", false, "off") +
      '<label class="field"><span>' + escapeHtml(t("form.level")) + "</span>" +
      '<select name="level" required>' +
      '<option value="">' + escapeHtml(t("form.level0")) + "</option>" +
      '<option value="start">' + escapeHtml(t("form.level1")) + "</option>" +
      '<option value="rally">' + escapeHtml(t("form.level2")) + "</option>" +
      '<option value="match">' + escapeHtml(t("form.level3")) + "</option>" +
      "</select></label>" +
      '<label class="field span-2"><span>' + escapeHtml(t("form.note")) + "</span>" +
      '<textarea name="focus" maxlength="400"></textarea></label>' +
      "</div>" +
      '<label class="hp">Company<input name="company" tabindex="-1" autocomplete="off"></label>' +
      error +
      '<p class="form-note" data-form-note>' + escapeHtml(endpointNote) + "</p>" +
      '<button type="submit" class="btn btn-solid btn-block">' + escapeHtml(t("form.submit")) + "</button>" +
      "</form>";
  }

  function field(name, type, labelKey, required, auto) {
    return (
      '<label class="field"><span>' + escapeHtml(t(labelKey)) + "</span>" +
      '<input name="' + name + '" type="' + type + '"' + (required ? " required" : "") +
      ' autocomplete="' + auto + '" maxlength="120"></label>'
    );
  }

  function setLang(lang) {
    state.lang = lang === "zh" ? "zh" : "en";
    try {
      localStorage.setItem("msc-lang", state.lang);
    } catch (err) {
      /* ignore */
    }
    applyStaticI18n();
    renderProducts();
    renderBag();
    renderClub();
    if (state.modalId) renderModal();
    injectSchema();
  }

  function lockScroll() {
    document.body.classList.toggle("lock", state.bagOpen || !!state.modalId);
  }

  function openBag() {
    state.bagOpen = true;
    if (state.modalId) {
      state.modalId = null;
      renderModal();
    }
    const overlay = $("#overlay");
    const bag = $("#bag");
    overlay.hidden = false;
    bag.hidden = false;
    requestAnimationFrame(() => {
      overlay.classList.add("is-open");
      bag.classList.add("is-open");
    });
    lockScroll();
    const close = $("#bag-close");
    if (close) close.focus();
  }

  function closeBag() {
    state.bagOpen = false;
    $("#overlay").classList.remove("is-open");
    $("#bag").classList.remove("is-open");
    window.setTimeout(() => {
      if (!state.bagOpen) {
        $("#bag").hidden = true;
        if (!state.modalId) $("#overlay").hidden = true;
      }
    }, 280);
    lockScroll();
  }

  function openModal(id) {
    state.modalId = id;
    state.bagOpen = false;
    $("#bag").classList.remove("is-open");
    $("#bag").hidden = true;
    const overlay = $("#overlay");
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("is-open"));
    renderModal();
    lockScroll();
    const close = $("[data-close-modal]");
    if (close) close.focus();
  }

  function closeModal() {
    state.modalId = null;
    state.sizeHint = null;
    $("#overlay").classList.remove("is-open");
    renderModal();
    window.setTimeout(() => {
      if (!state.bagOpen && !state.modalId) $("#overlay").hidden = true;
    }, 280);
    lockScroll();
  }

  function announce(message) {
    const live = $("#live");
    if (live) live.textContent = message;
  }

  function selectSize(id, size) {
    state.selected[id] = size;
    if (state.sizeHint === id) state.sizeHint = null;
    $$('[data-product="' + id + '"][data-size]').forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.size === size ? "true" : "false");
    });
    $$('[data-sizes-for="' + id + '"], .modal .sizes').forEach((group) => {
      if (group.closest(".modal") || group.dataset.sizesFor === id) group.classList.remove("needs-size");
    });
    $$("[data-hint-for], .modal .size-hint").forEach((hint) => {
      hint.hidden = true;
    });
  }

  function addToBag(id) {
    const product = productById(id);
    if (!product) return;
    let size = state.selected[id] || "";
    if (!size && product.sizes.length === 1) size = product.sizes[0];
    if (!size) {
      state.sizeHint = id;
      $$('[data-sizes-for="' + id + '"]').forEach((group) => group.classList.add("needs-size"));
      $$('[data-hint-for="' + id + '"]').forEach((hint) => {
        hint.hidden = false;
      });
      if (state.modalId === id) renderModal();
      announce(t("size.hint"));
      return;
    }
    state.selected[id] = size;
    const existing = state.bag.find((line) => line.id === id && line.size === size);
    if (existing) existing.qty = Math.min(10, existing.qty + 1);
    else state.bag.push({ id, size, qty: 1 });
    persistBag();
    applyStaticI18n();
    renderBag();
    openBag();
    const live = $("#live");
    if (live) live.textContent = t("added");
  }

  function changeQty(key, delta) {
    const split = key.split("::");
    const id = split[0];
    const size = split.slice(1).join("::");
    const line = state.bag.find((item) => item.id === id && item.size === size);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) state.bag = state.bag.filter((item) => item !== line);
    persistBag();
    applyStaticI18n();
    const focusIndex = state.bag.findIndex((item) => item.id === id && item.size === size);
    const focusKey = (delta > 0 ? "inc-" : "dec-") + focusIndex;
    renderBag();
    const next = document.querySelector('[data-focus-key="' + focusKey + '"]');
    if (next) next.focus();
  }

  function removeLine(key) {
    const split = key.split("::");
    const id = split[0];
    const size = split.slice(1).join("::");
    state.bag = state.bag.filter((item) => !(item.id === id && item.size === size));
    persistBag();
    applyStaticI18n();
    renderBag();
  }

  function xhs(keyword) {
    const base = httpUrl(CONFIG.XIAOHONGSHU_SEARCH) || "https://www.xiaohongshu.com/search_result?keyword=";
    return base + encodeURIComponent(keyword);
  }

  function wireHashtags() {
    $$("[data-xhs]").forEach((link) => {
      link.href = xhs(link.dataset.xhs);
    });
  }

  function wireListings() {
    $$("[data-listing]").forEach((link) => {
      const url = listingUrl(link.dataset.listing);
      if (url) link.href = url;
    });
  }

  function wireShopLinks() {
    const shop = httpUrl(CONFIG.ETSY_SHOP_URL);
    if (!shop) return;
    $$("[data-shop-link]").forEach((link) => {
      link.href = shop;
    });
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      announce(t("tag.copied"));
    } catch (err) {
      announce(text);
    }
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  async function submitClub(form) {
    const data = new FormData(form);
    if ((data.get("company") || "").toString().trim()) return;
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const court = (data.get("court") || "").toString().trim();
    const level = (data.get("level") || "").toString().trim();
    const focus = (data.get("focus") || "").toString().trim();
    if (!name || !validEmail(email) || !level) {
      state.clubError = t("form.error");
      renderClub();
      return;
    }
    const entry = { name, email, court, level, focus, at: new Date().toISOString() };
    const endpoint = httpUrl(CONFIG.COMMUNITY_FORM_ENDPOINT);
    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(entry),
        });
        if (!response.ok) throw new Error("Club form failed");
      } catch (err) {
        saveLocalMember(entry);
      }
    } else {
      saveLocalMember(entry);
    }
    state.clubError = "";
    state.clubSaved = name;
    renderClub();
    applyStaticI18n();
  }

  function saveLocalMember(entry) {
    const all = clubMembers();
    all.push(entry);
    try {
      localStorage.setItem("msc-club", JSON.stringify(all));
    } catch (err) {
      /* ignore */
    }
  }

  function injectSchema() {
    const data = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          name: "Miao Sando Tennis Club",
          alternateName: "喵三哆网球俱乐部",
          url: "https://miaosanduo.com/",
          email: CONFIG.CONTACT_EMAIL || "hello@miaosanduo.com",
          image: "https://miaosanduo.com/assets/images/hero.jpg",
          description: I18N.en["meta.description"],
        },
        {
          "@type": "ItemList",
          name: "Miao Sando Tennis Club Collection",
          itemListElement: PRODUCTS.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Product",
              name: product.name.en,
              alternateName: product.name.zh,
              description: product.description.en,
              image: "https://miaosanduo.com/" + product.image.jpg,
              sku: product.id,
              brand: { "@type": "Brand", name: "Miao Sando Tennis Club" },
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: product.price,
                availability: "https://schema.org/InStock",
                url: listingUrl(product.id) || "https://miaosanduo.com/#collection",
              },
            },
          })),
        },
      ],
    };
    let el = document.getElementById("schema");
    if (!el) {
      el = document.createElement("script");
      el.id = "schema";
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
  }

  function onScroll() {
    const nav = $(".nav");
    if (!nav) return;
    nav.classList.toggle("is-solid", window.scrollY > 24);
  }

  function trapFocus(event) {
    if (event.key !== "Tab") return;
    const root = state.modalId ? $("#modal") : state.bagOpen ? $("#bag") : null;
    if (!root) return;
    const items = $$("a[href], button, input, select, textarea", root).filter((el) => {
      if (el.disabled || el.closest("[hidden]")) return false;
      return true;
    });
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function init() {
    state.lang = loadLang();
    state.bag = loadBag();
    PRODUCTS.forEach((product) => {
      if (product.sizes.length === 1) state.selected[product.id] = product.sizes[0];
    });
    const email = CONFIG.CONTACT_EMAIL || "hello@miaosanduo.com";
    $$("[data-mail]").forEach((link) => {
      link.href = "mailto:" + email;
      if (!link.dataset.keepText) link.textContent = email;
    });
    wireHashtags();
    wireListings();
    wireShopLinks();
    applyStaticI18n();
    renderProducts();
    renderBag();
    renderClub();
    injectSchema();
    onScroll();

    document.addEventListener("click", (event) => {
      const langBtn = event.target.closest("[data-set-lang]");
      if (langBtn) {
        setLang(langBtn.dataset.setLang);
        return;
      }
      const sizeBtn = event.target.closest("[data-size]");
      if (sizeBtn) {
        selectSize(sizeBtn.dataset.product, sizeBtn.dataset.size);
        return;
      }
      const addBtn = event.target.closest("[data-add]");
      if (addBtn) {
        addToBag(addBtn.dataset.add);
        return;
      }
      const details = event.target.closest("[data-details]");
      if (details) {
        openModal(details.dataset.details);
        return;
      }
      if (event.target.closest("[data-open-bag]")) {
        renderBag();
        openBag();
        return;
      }
      if (event.target.closest("[data-close-bag]")) {
        closeBag();
        const href = event.target.closest("a");
        if (href && href.getAttribute("href") === "#collection") {
          /* allow the jump */
        }
        return;
      }
      if (event.target.id === "modal" || event.target.closest("[data-close-modal]")) {
        closeModal();
        return;
      }
      if (event.target.id === "overlay") {
        if (state.modalId) closeModal();
        else closeBag();
        return;
      }
      const qtyBtn = event.target.closest("[data-qty]");
      if (qtyBtn) {
        changeQty(qtyBtn.dataset.key, Number(qtyBtn.dataset.qty));
        return;
      }
      const removeBtn = event.target.closest("[data-remove]");
      if (removeBtn) {
        removeLine(removeBtn.dataset.remove);
        return;
      }
      const tag = event.target.closest("[data-copy]");
      if (tag) {
        copyText(tag.dataset.copy);
        return;
      }
      if (event.target.closest("[data-club-reset]")) {
        state.clubSaved = "";
        renderClub();
        return;
      }
      const menuLink = event.target.closest(".nav-links a");
      if (menuLink) closeMenu();
      if (event.target.closest("[data-menu]")) {
        toggleMenu();
      }
    });

    document.addEventListener("submit", (event) => {
      const form = event.target.closest("#club-form");
      if (!form) return;
      event.preventDefault();
      submitClub(form);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (state.modalId) closeModal();
        else if (state.bagOpen) closeBag();
        else if (state.menuOpen) closeMenu();
      }
      trapFocus(event);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function toggleMenu() {
    state.menuOpen = !state.menuOpen;
    const menu = $("#site-menu");
    const btn = $("[data-menu]");
    menu.classList.toggle("is-open", state.menuOpen);
    $(".nav").classList.toggle("menu-open", state.menuOpen);
    btn.setAttribute("aria-expanded", state.menuOpen ? "true" : "false");
  }

  function closeMenu() {
    state.menuOpen = false;
    $("#site-menu").classList.remove("is-open");
    $(".nav").classList.remove("menu-open");
    const btn = $("[data-menu]");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  init();
})();
