(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  let lastFocusedEl = null;

  /* ------------------------------------------------------------------------
     TECH ICON REGISTRY (Crisp Colorful Icons for Skills Pills)
     ------------------------------------------------------------------------ */
  const TECH_ICONS = {
    figma: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M8.5 3H12V8.5H8.5A2.75 2.75 0 0 1 8.5 3Z" fill="#F24E1E"/><path d="M12 3H15.5A2.75 2.75 0 0 1 15.5 8.5H12V3Z" fill="#FF7262"/><path d="M12 8.5H15.5A2.75 2.75 0 1 1 12 14V8.5Z" fill="#1ABCFE"/><path d="M8.5 8.5H12V14H8.5A2.75 2.75 0 0 1 8.5 8.5Z" fill="#A259FF"/><path d="M8.5 14H12V17.25A2.75 2.75 0 1 1 8.5 14Z" fill="#0ACF83"/></svg>`,
    tokens: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="12" r="5" fill="#F5B82E"/><circle cx="15" cy="12" r="5" fill="#18181B" fill-opacity="0.82"/></svg>`,
    html: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" fill="#E34F26"/><path d="M12 5V19.5L17 18L18 5H12Z" fill="#EF652A"/><path d="M7.5 8H16.5L16.2 10.5H9.8L10 12.8H16L15.4 17.5L12 18.5L8.6 17.5L8.4 15H10.6L10.8 16.2L12 16.6L13.3 16.2L13.5 14.5H8.2L7.5 8Z" fill="#FFF"/></svg>`,
    css: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z" fill="#1572B6"/><path d="M12 5V19.5L17 18L18 5H12Z" fill="#33A9DC"/><path d="M7.5 8H16.5L16 12H10L10.2 14H15.8L15.3 17.5L12 18.5L8.7 17.5L8.5 15H10.7L10.8 16.2L12 16.6L13.2 16.2L13.4 14.8H8.3L7.5 8Z" fill="#FFF"/></svg>`,
    tailwind: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 6C9.3 6 7.6 7.3 7 10C7.9 8.7 9 8.2 10.3 8.5C11 8.7 11.5 9.2 12.1 9.8C13 10.7 14 11.7 16.3 11.7C19 11.7 20.7 10.4 21.3 7.7C20.4 9 19.3 9.5 18 9.2C17.3 9 16.8 8.5 16.2 7.9C15.3 7 14.3 6 12 6ZM7 12.3C4.3 12.3 2.6 13.6 2 16.3C2.9 15 4 14.5 5.3 14.8C6 15 6.5 15.5 7.1 16.1C8 17 9 18 11.3 18C14 18 15.7 16.7 16.3 14C15.4 15.3 14.3 15.8 13 15.5C12.3 15.3 11.8 14.8 11.2 14.2C10.3 13.3 9.3 12.3 7 12.3Z" fill="#38BDF8"/></svg>`,
    js: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E"/><path d="M11.5 12.5V16.8C11.5 18 10.8 18.7 9.6 18.7C8.8 18.7 8.2 18.3 7.9 17.7L9.2 16.9C9.4 17.3 9.6 17.5 9.9 17.5C10.2 17.5 10.4 17.3 10.4 16.8V12.5H11.5ZM13.5 17.5C14 18.3 14.9 18.7 16.1 18.7C17.6 18.7 18.6 17.9 18.6 16.7C18.6 15.7 17.9 15.2 16.6 14.7L16 14.5C15.3 14.2 15 14 15 13.6C15 13.2 15.3 13 15.8 13C16.3 13 16.6 13.2 16.9 13.6L18.1 12.8C17.6 12 16.8 11.7 15.8 11.7C14.4 11.7 13.5 12.5 13.5 13.7C13.5 14.7 14.2 15.3 15.4 15.7L16 15.9C16.7 16.2 17.1 16.4 17.1 16.8C17.1 17.3 16.7 17.5 16 17.5C15.3 17.5 14.8 17.2 14.5 16.6L13.5 17.5Z" fill="#18181B"/></svg>`,
    ts: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6"/><path d="M7.5 12.2H12V13.6H10.5V18.5H9V13.6H7.5V12.2ZM13 17.3C13.5 18 14.3 18.6 15.5 18.6C17.1 18.6 18 17.8 18 16.6C18 15.6 17.4 15.1 16 14.6L15.4 14.4C14.7 14.1 14.4 13.9 14.4 13.5C14.4 13.1 14.8 12.9 15.3 12.9C15.8 12.9 16.2 13.1 16.5 13.6L17.7 12.8C17.2 12.1 16.4 11.7 15.3 11.7C13.9 11.7 12.9 12.5 12.9 13.6C12.9 14.6 13.6 15.2 14.8 15.6L15.4 15.8C16.2 16.1 16.5 16.3 16.5 16.7C16.5 17.1 16.1 17.4 15.4 17.4C14.7 17.4 14.2 17.1 13.9 16.5L13 17.3Z" fill="#FFF"/></svg>`,
    react: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2" fill="#0EA5E9"/><ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#0EA5E9" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="#0EA5E9" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="#0EA5E9" stroke-width="1.5"/></svg>`,
    next: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#18181B"/><path d="M9 16V8L16.5 17.5M15 8V13" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    motion: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 17C7 17 8 7 12 7C16 7 17 17 20 17" stroke="#EAB308" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7" r="2.2" fill="#18181B"/></svg>`,
    storybook: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" fill="#FF4785"/><path d="M9.5 14.5C9.5 16 10.6 16.8 12.2 16.8C13.9 16.8 15 15.9 15 14.5C15 13 13.8 12.4 12.1 11.9C10.8 11.5 10.2 11.2 10.2 10.5C10.2 9.8 10.8 9.4 11.8 9.4C12.7 9.4 13.4 9.8 13.6 10.5" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    a11y: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#2563EB"/><circle cx="12" cy="7.5" r="1.4" fill="#FFF"/><path d="M7.5 10.5H16.5M12 10.5V15M12 15L9.5 18.5M12 15L14.5 18.5" stroke="#FFF" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    git: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="3" transform="rotate(45 12 12)" fill="#F05032"/><circle cx="12" cy="9" r="1.6" fill="#FFF"/><circle cx="12" cy="15" r="1.6" fill="#FFF"/><circle cx="15" cy="12" r="1.6" fill="#FFF"/><path d="M12 9V15M12 11L15 12" stroke="#FFF" stroke-width="1.4"/></svg>`,
    supabase: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 3L5 14H12L11 21L19 10H12L13 3Z" fill="#3ECF8E" stroke="#16A34A" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    solidworks: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#E2231A"/><path d="M7.5 8.5C7.5 7.4 8.5 6.8 10 6.8C11.3 6.8 12.1 7.3 12.3 8.1H10.5C10.4 7.8 10.1 7.7 9.7 7.7C9.2 7.7 8.9 7.9 8.9 8.2C8.9 8.6 9.4 8.8 10.4 9C11.8 9.3 12.6 9.8 12.6 11C12.6 12.2 11.5 12.9 9.9 12.9C8.4 12.9 7.4 12.2 7.2 11.2H9C9.1 11.6 9.5 11.9 10 11.9C10.6 11.9 11 11.6 11 11.2C11 10.7 10.5 10.5 9.5 10.3C8.2 10 7.5 9.5 7.5 8.5Z" fill="#FFF"/><path d="M12.5 11.5L14.1 17.2H15.5L16.5 13.6L17.5 17.2H18.9L20.5 11.5H18.9L18.1 15L17.2 11.5H15.8L14.9 15L14.1 11.5H12.5Z" fill="#FFF"/></svg>`,
    autocad: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M11.8 3L4 20H8.3L9.8 16.4H14.5L16 20H20.3L12.6 3H11.8Z" fill="#D91B24"/><path d="M12.2 7.6L10.3 13.4H14L12.2 7.6Z" fill="#FFF"/><path d="M4 20L8.8 12.8L11 15.2L8.3 20H4Z" fill="#9E1118"/></svg>`,
    fusion360: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" fill="#F26522"/><path d="M8.5 7.5H16V9.8H11.2V11.5H15V13.8H11.2V17H8.5V7.5Z" fill="#FFF"/></svg>`,
    inventor: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" fill="#E66000"/><path d="M10.5 7.2H13.5V16.8H10.5V7.2Z" fill="#FFF"/></svg>`,
    catia: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="#005386"/><path d="M12 3V12M12 12L20 7.5M12 12L4 7.5" stroke="#7DD3FC" stroke-width="1.5"/></svg>`,
    ansys: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#18181B"/><path d="M12 5.5L6.5 17.5H9.4L12 11.4L14.6 17.5H17.5L12 5.5Z" fill="#FFB71B"/></svg>`,
    cad: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="12,3 20,7.5 12,12 4,7.5" fill="#F5B82E"/><polygon points="4,7.5 12,12 12,21 4,16.5" fill="#D97706"/><polygon points="20,7.5 12,12 12,21 20,16.5" fill="#92400E"/></svg>`,
    python: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3C8.5 3 8.8 4.6 8.8 4.6V6.8H12.2V7.6H7.2C7.2 7.6 4.5 7.3 4.5 11.2C4.5 15.1 6.8 14.9 6.8 14.9H8.3V13C8.3 13 8.2 10.6 10.6 10.6H14.1C14.1 10.6 15.8 10.6 15.8 8.9V5.3C15.8 5.3 16 3 12 3Z" fill="#3776AB"/><path d="M12 21C15.5 21 15.2 19.4 15.2 19.4V17.2H11.8V16.4H16.8C16.8 16.4 19.5 16.7 19.5 12.8C19.5 8.9 17.2 9.1 17.2 9.1H15.7V11C15.7 11 15.8 13.4 13.4 13.4H9.9C9.9 13.4 8.2 13.4 8.2 15.1V18.7C8.2 18.7 8 21 12 21Z" fill="#FFD43B"/></svg>`,
    vercel: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#18181B"/><polygon points="12,6.2 17.8,16.2 6.2,16.2" fill="#FFFFFF"/></svg>`,
    appsscript: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3.5L19.5 8V16L12 20.5L4.5 16V8L12 3.5Z" fill="#EFF6FF" stroke="#4285F4" stroke-width="1.6"/><path d="M9.5 8.5L16.5 12L9.5 15.5V8.5Z" fill="#4285F4"/><circle cx="16.5" cy="12" r="2.2" fill="#34A853"/><circle cx="9.5" cy="8.5" r="1.8" fill="#EA4335"/><circle cx="9.5" cy="15.5" r="1.8" fill="#FBBC05"/></svg>`,
    nodejs: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" fill="#339933"/><path d="M10 9.5H14V14.5H10V9.5Z" fill="#FFFFFF" fill-opacity="0.25"/></svg>`,
    docker: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="7" rx="3" fill="#2496ED"/><rect x="6" y="7" width="3" height="3" fill="#2496ED"/><rect x="10" y="7" width="3" height="3" fill="#2496ED"/><rect x="14" y="7" width="3" height="3" fill="#2496ED"/><rect x="10" y="3.5" width="3" height="3" fill="#2496ED"/></svg>`,
    firebase: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 18L7.5 4.5L12 12L15.5 7.5L19 18L12 21.5L5 18Z" fill="#FFCA28"/><path d="M5 18L12 12L15.5 7.5L19 18L12 21.5L5 18Z" fill="#FFA000" fill-opacity="0.7"/></svg>`,
    blender: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="13" cy="13" r="6" fill="#EA7600"/><circle cx="13" cy="13" r="2.6" fill="#FFFFFF"/><circle cx="13" cy="13" r="1.3" fill="#265787"/><path d="M4 12H9M6 8.5L11 10.5" stroke="#EA7600" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  };

  const ICON_ALIASES = {
    solidwork: "solidworks",
    sw: "solidworks",
    autodesk: "autocad",
    dwg: "autocad",
    fusion: "fusion360",
    "3d": "cad",
    appsscript: "appsscript",
    googleappsscript: "appsscript",
    gas: "appsscript",
    nextjs: "next",
    reactjs: "react",
    tailwindcss: "tailwind",
    javascript: "js",
    typescript: "ts",
    accessibility: "a11y",
    github: "git",
    gitgithub: "git",
    node: "nodejs",
  };

  function makeMonogramDataUri(label) {
    const clean = String(label || "SK").replace(/[^a-zA-Z0-9 ]/g, " ").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    const initials = (
      parts.length >= 2
        ? parts[0][0] + parts[1][0]
        : (clean.slice(0, 2) || "SK")
    ).toUpperCase();
    const palette = ["#2563EB", "#D97706", "#059669", "#7C3AED", "#DC2626", "#0D9488", "#18181B"];
    let hash = 0;
    for (let i = 0; i < clean.length; i++) hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
    const bg = palette[hash % palette.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="${bg}"/><text x="12" y="15.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">${initials}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function normalizeIconKey(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function renderSkillIcon(iconValue, skillName) {
    const raw = (iconValue || "").trim();
    const fallbackUri = makeMonogramDataUri(skillName || raw);

    // 1. Custom image path, external URL, or Google Drive link
    if (isImageSource(raw)) {
      const src = resolveImageSrc(raw);
      return `<img src="${src}" alt="${skillName} logo" width="20" height="20" referrerpolicy="no-referrer" style="object-fit:contain" onerror="this.onerror=null;this.src='${fallbackUri}'" />`;
    }

    // 2. Match built-in crisp SVG icons (by iconValue or skillName)
    const iconKey = normalizeIconKey(raw);
    const nameKey = normalizeIconKey(skillName);
    const resolvedKey =
      ICON_ALIASES[iconKey] ||
      (TECH_ICONS[iconKey] ? iconKey : null) ||
      ICON_ALIASES[nameKey] ||
      (TECH_ICONS[nameKey] ? nameKey : null);

    if (resolvedKey && TECH_ICONS[resolvedKey]) {
      return TECH_ICONS[resolvedKey];
    }

    // 3. Automatic brand logo lookup via SimpleIcons CDN, with instant monogram fallback
    const slugSource = (raw || skillName || "").toLowerCase().trim();
    const slug = slugSource
      .replace(/\+/g, "plus")
      .replace(/#/g, "sharp")
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]/g, "");
    if (slug) {
      return `<img src="https://cdn.simpleicons.org/${slug}" alt="${skillName} logo" width="20" height="20" style="object-fit:contain" onerror="this.onerror=null;this.src='${fallbackUri}'" />`;
    }

    return `<img src="${fallbackUri}" alt="${skillName} logo" width="20" height="20" />`;
  }

  function extractDriveId(url) {
    const str = String(url || "").trim();
    const fileMatch = str.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    if (fileMatch) return fileMatch[1];
    const idParamMatch = str.match(/[?&]id=([a-zA-Z0-9_-]+)/i);
    if (idParamMatch && /drive\.google\.com|googleusercontent\.com/i.test(str)) return idParamMatch[1];
    const lhMatch = str.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/i);
    if (lhMatch) return lhMatch[1];
    return null;
  }

  function resolveImageSrc(raw) {
    const val = String(raw || "").trim();
    if (!val) return "";
    const driveId = extractDriveId(val);
    if (driveId) {
      return `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`;
    }
    return /^(https?:\/\/|data:)/i.test(val) ? val : encodeURI(val);
  }

  function isImageSource(raw) {
    const val = String(raw || "").trim();
    if (!val) return false;
    return (
      Boolean(extractDriveId(val)) ||
      /^(https?:\/\/|assets\/|data:|\.?\/)/i.test(val) ||
      /\.(png|jpe?g|svg|webp|gif)(\?.*)?$/i.test(val)
    );
  }

  function buildImageTag(raw, altText, extraStyle = "width:100%;height:100%;object-fit:cover;display:block;") {
    const primary = resolveImageSrc(raw);
    const driveId = extractDriveId(raw);
    const fallbackAttr = driveId
      ? ` data-drive-fallback="https://lh3.googleusercontent.com/d/${driveId}" onerror="if(this.dataset.driveFallback && !this.dataset.triedFallback){this.dataset.triedFallback='1';this.src=this.dataset.driveFallback;}"`
      : "";
    return `<img src="${primary}" alt="${altText}" referrerpolicy="no-referrer"${fallbackAttr} style="${extraStyle}" />`;
  }

  /* ------------------------------------------------------------------------
     PROFILE BINDING & HERO PORTRAIT
     ------------------------------------------------------------------------ */
  function bindProfile() {
    const p = DATA.profile;
    const map = {
      brandName: p.brandName,
      firstName: p.firstName,
      fullName: p.fullName,
      availability: p.availability,
      role: p.role,
      bioHero: p.bioHero,
      floatingLeftText: p.floatingLeft.text,
    };

    $$("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (map[key] !== undefined) el.textContent = map[key];
    });

    const aboutP = $("#aboutParagraph");
    if (aboutP) aboutP.innerHTML = p.aboutParagraph;

    const floatList = $("#floatingRightList");
    if (floatList) {
      floatList.innerHTML = p.floatingRight.map((word) => `<li>${word}</li>`).join("");
    }

    const socialMap = [
      ["#socialLinkedin", p.socials.linkedin],
      ["#ctaLinkedin", p.socials.linkedin],
      ["#socialGithub", p.socials.github],
      ["#socialDribbble", p.socials.dribbble],
      ["#socialWebsite", p.socials.website],
    ];
    socialMap.forEach(([sel, url]) => {
      const node = $(sel);
      if (node && url) node.href = url;
    });

    const slot = $("#heroPortraitSlot");
    if (slot) {
      if (p.portrait) {
        const img = document.createElement("img");
        const driveId = extractDriveId(p.portrait);
        img.src = resolveImageSrc(p.portrait);
        img.alt = `${p.fullName} — Design Engineer`;
        img.referrerPolicy = "no-referrer";
        img.onerror = () => {
          if (driveId && !img.dataset.triedFallback) {
            img.dataset.triedFallback = "1";
            img.src = `https://lh3.googleusercontent.com/d/${driveId}`;
            return;
          }
          renderFallbackPortrait(slot);
        };
        slot.appendChild(img);
      } else {
        renderFallbackPortrait(slot);
      }
    }

    const yearEl = $("#currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function renderFallbackPortrait(slot) {
    slot.innerHTML = `
      <svg viewBox="0 0 320 340" width="100%" height="100%" fill="none" aria-label="Editorial portrait illustration">
        <defs>
          <linearGradient id="shirtDark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#27272A"/>
            <stop offset="100%" stop-color="#111113"/>
          </linearGradient>
          <linearGradient id="skinWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ECC8AE"/>
            <stop offset="100%" stop-color="#D7A787"/>
          </linearGradient>
        </defs>
        <!-- Shoulders & Dark Overshirt -->
        <path d="M40 340C46 266 88 232 160 232C232 232 274 266 280 340H40Z" fill="url(#shirtDark)"/>
        <!-- White Inner Tee -->
        <path d="M126 234C138 248 182 248 194 234L204 340H116L126 234Z" fill="#FFFFFF"/>
        <!-- Collar Details -->
        <path d="M114 235L132 340M206 235L188 340" stroke="#3F3F46" stroke-width="2"/>
        <!-- Neck -->
        <path d="M139 194H181V238C181 247 139 247 139 238V194Z" fill="url(#skinWarm)"/>
        <!-- Head -->
        <path d="M113 135C113 96 132 76 160 76C188 76 207 96 207 135C207 174 186 204 160 204C134 204 113 174 113 135Z" fill="url(#skinWarm)"/>
        <ellipse cx="111" cy="142" rx="7" ry="12" fill="#D7A787"/>
        <ellipse cx="209" cy="142" rx="7" ry="12" fill="#D7A787"/>
        <!-- Hair -->
        <path d="M108 128C106 84 130 58 164 58C198 58 214 84 212 128C207 104 195 92 174 90C150 88 124 96 108 128Z" fill="#18181B"/>
        <path d="M130 68C148 54 176 54 196 70" stroke="#27272A" stroke-width="3" stroke-linecap="round"/>
        <!-- Face -->
        <path d="M133 126H149M171 126H187" stroke="#18181B" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="141" cy="138" r="3.2" fill="#18181B"/>
        <circle cx="179" cy="138" r="3.2" fill="#18181B"/>
        <path d="M160 138V157L155 161" stroke="#BC8669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M148 175C155 180 165 180 172 175" stroke="#9F674F" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
  }

  /* ------------------------------------------------------------------------
     RENDER ABOUT INFO CARDS, SKILLS, PROJECTS, EDUCATION & CERTS
     ------------------------------------------------------------------------ */
  function renderAboutCards() {
    const grid = $("#aboutInfoGrid");
    if (!grid) return;
    const p = DATA.profile;

    const cards = [
      {
        label: "Name",
        value: p.fullName,
        icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4 20C4 16.5 7.5 14 12 14C16.5 14 20 16.5 20 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      },
      {
        label: "Email",
        value: p.email,
        copyable: true,
        icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M3 7L12 13L21 7" stroke="currentColor" stroke-width="1.8"/></svg>`,
      },
      {
        label: "Location",
        value: p.location,
        icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 21C16 17 19 13.5 19 9.5C19 5.6 15.9 2.5 12 2.5C8.1 2.5 5 5.6 5 9.5C5 13.5 8 17 12 21Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.3" stroke="currentColor" stroke-width="1.8"/></svg>`,
      },
      {
        label: "Phone",
        value: p.phone,
        icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M5 4H9L11 9L8.5 10.5C9.8 13.1 11.9 15.2 14.5 16.5L16 14L21 16V20C21 20.6 20.6 21 20 21C11.7 21 3 12.3 3 4C3 3.4 3.4 3 4 3H5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
      },
      {
        label: "Education",
        value: p.educationSummary,
        icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 4L3 9L12 14L21 9L12 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 11V16C6 18 8.7 19.5 12 19.5C15.3 19.5 18 18 18 16V11" stroke="currentColor" stroke-width="1.8"/></svg>`,
      },
      {
        label: "Specialty",
        value: p.specialtySummary,
        icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M5 18V12M10 18V8M15 18V10M20 18V5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
      },
    ];

    grid.innerHTML = cards
      .map(
        (c) => `
      <div class="info-card ${c.copyable ? "is-clickable" : ""}" ${c.copyable ? 'id="copyEmailCard" role="button" tabindex="0" title="Click to copy email"' : ""}>
        <span class="info-icon" aria-hidden="true">${c.icon}</span>
        <div>
          <span class="info-label">${c.label}</span>
          <span class="info-value">${c.value}</span>
        </div>
      </div>`
      )
      .join("");

    const copyCard = $("#copyEmailCard");
    if (copyCard) {
      const doCopy = async () => {
        try {
          await navigator.clipboard.writeText(p.email);
          showToast(`Email copied: ${p.email}`);
        } catch {
          showToast(`Email: ${p.email}`);
        }
      };
      copyCard.addEventListener("click", doCopy);
      copyCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          doCopy();
        }
      });
    }
  }

  function renderSkills() {
    const grid = $("#skillsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.skills
      .map(
        (s) => `
      <div class="skill-pill">
        <span class="skill-icon" aria-hidden="true">${renderSkillIcon(s.icon, s.name)}</span>
        <div>
          <span class="skill-name">${s.name}</span>
          ${s.sub ? `<span class="skill-sub">${s.sub}</span>` : ""}
        </div>
      </div>`
      )
      .join("");
  }

  function renderMockup(type, title = "Project preview") {
    const raw = (type || "").trim();
    if (isImageSource(raw)) {
      return buildImageTag(raw, title);
    }
    switch (raw) {
      case "nexora":
        return `
          <div class="ui-mockup mockup-nexora">
            <div class="m-top"><span>NEXORA UI</span><span style="color:#f5b82e">v2.4</span></div>
            <div class="m-row">
              <div class="m-box"><span>TOKENS</span><strong>148</strong></div>
              <div class="m-box"><span>FPS</span><strong>60</strong></div>
              <div class="m-box"><span>A11Y</span><strong>AA</strong></div>
            </div>
            <svg viewBox="0 0 160 44" width="100%" height="44" fill="none">
              <path d="M4 36L34 26L66 30L98 14L130 18L156 6" stroke="#F5B82E" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M4 36L34 26L66 30L98 14L130 18L156 6V44H4Z" fill="#F5B82E" fill-opacity="0.16"/>
            </svg>
          </div>`;
      case "archeon":
        return `
          <div class="ui-mockup mockup-archeon">
            <div>
              <div style="font-size:7px;letter-spacing:0.1em;color:#71717a">ARCHEON</div>
              <div style="font-family:var(--font-display);font-size:12px;font-weight:800;line-height:1.15;margin-top:3px">Building smarter spaces.</div>
            </div>
            <svg viewBox="0 0 90 80" width="100%" height="80" fill="none">
              <rect x="12" y="14" width="32" height="66" fill="#27272A"/>
              <rect x="38" y="28" width="38" height="52" fill="#F5B82E"/>
              <rect x="20" y="24" width="10" height="14" fill="#FFF" fill-opacity="0.65"/>
            </svg>
          </div>`;
      case "finovo":
        return `
          <div class="ui-mockup mockup-finovo">
            <div class="m-card">
              <span style="font-size:7px;color:#64748b">BALANCE</span>
              <strong style="font-size:11px;font-family:var(--font-display)">$24,890</strong>
              <div style="height:6px;border-radius:3px;background:#F5B82E;width:75%"></div>
            </div>
            <div class="m-card">
              <span style="font-size:7px;color:#64748b">GROWTH</span>
              <strong style="font-size:11px;color:#16a34a">+18.4%</strong>
              <div style="display:flex;gap:3px;align-items:flex-end;height:28px">
                <span style="flex:1;height:45%;background:#cbd5e1;border-radius:2px"></span>
                <span style="flex:1;height:70%;background:#cbd5e1;border-radius:2px"></span>
                <span style="flex:1;height:95%;background:#F5B82E;border-radius:2px"></span>
              </div>
            </div>
          </div>`;
      case "audiomi":
      default:
        return `
          <div class="ui-mockup mockup-audiomi">
            <div>
              <div style="font-family:var(--font-display);font-size:12px;font-weight:800;line-height:1.15">Sound reimagined.</div>
              <div style="font-size:8px;color:#71717a;margin-top:4px">Spatial Series</div>
            </div>
            <svg viewBox="0 0 90 80" width="100%" height="80" fill="none">
              <path d="M22 46C22 26 34 14 48 14C62 14 74 26 74 46" stroke="#18181B" stroke-width="6" stroke-linecap="round"/>
              <rect x="14" y="40" width="14" height="26" rx="7" fill="#F5B82E"/>
              <rect x="68" y="40" width="14" height="26" rx="7" fill="#F5B82E"/>
            </svg>
          </div>`;
    }
  }

  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.projects
      .map(
        (proj) => `
      <article class="project-card">
        <div class="project-thumb" data-open-project="${proj.id}" role="button" tabindex="0" aria-label="Preview ${proj.title}">
          ${renderMockup(proj.image || proj.mockupType, proj.title)}
        </div>
        <div>
          <div class="project-head">
            <h3 class="project-title">${proj.title}</h3>
            <span class="project-badge">${proj.badge}</span>
          </div>
          <p class="project-summary">${proj.summary}</p>
          <ul class="project-bullets">
            ${proj.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="project-actions">
            <button type="button" class="btn btn-amber btn-sm" data-open-project="${proj.id}">
              <span>Live Demo</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M14 4H20V10M20 4L10 14M18 14V19C18 19.6 17.6 20 17 20H5C4.4 20 4 19.6 4 19V7C4 6.4 4.4 6 5 6H10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            ${
              proj.codeUrl
                ? `<a href="${proj.codeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.02 9.52 21.71 9.52 21.44V19.69C6.73 20.31 6.14 18.32 6.14 18.32C5.68 17.14 5.03 16.82 5.03 16.82C4.12 16.19 5.1 16.2 5.1 16.2C6.1 16.27 6.63 17.25 6.63 17.25C7.52 18.81 8.97 18.36 9.55 18.1C9.64 17.44 9.9 16.99 10.18 16.74C7.96 16.49 5.62 15.61 5.62 11.68C5.62 10.56 6.01 9.65 6.66 8.93C6.56 8.67 6.21 7.62 6.76 6.2C6.76 6.2 7.6 5.93 9.51 7.25C10.31 7.02 11.16 6.91 12.01 6.91C12.86 6.91 13.71 7.02 14.51 7.25C16.42 5.93 17.26 6.2 17.26 6.2C17.81 7.62 17.46 8.67 17.36 8.93C18.01 9.65 18.4 10.56 18.4 11.68C18.4 15.62 16.06 16.48 13.83 16.73C14.19 17.05 14.51 17.67 14.51 18.63V21.44C14.5 21.71 14.68 22.03 15.19 21.93C19.14 20.58 22 16.75 22 12.23C22 6.58 17.52 2 12 2Z"/>
              </svg>
              <span>View Code</span>
            </a>`
                : ""
            }
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("[data-open-project]", grid).forEach((el) => {
      const open = () => openProjectModal(el.dataset.openProject);
      el.addEventListener("click", open);
      if (el.tagName !== "BUTTON") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      }
    });
  }

  function renderEducationAndCerts() {
    const eduEl = $("#educationList");
    if (eduEl) {
      eduEl.innerHTML = DATA.education
        .map(
          (ed) => `
        <article class="edu-card">
          <div class="cred-left">
            <span class="cred-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 4L3 9L12 14L21 9L12 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M6 11V16C6 18 8.7 19.5 12 19.5C15.3 19.5 18 18 18 16V11" stroke="currentColor" stroke-width="1.8"/>
              </svg>
            </span>
            <div>
              <h3 class="cred-title">${ed.degree}</h3>
              <p class="cred-sub">${ed.institution}</p>
              <p class="cred-meta">${ed.highlight}</p>
              ${ed.focus ? `<p class="cred-focus"><strong>Focus:</strong> ${ed.focus}</p>` : ""}
            </div>
          </div>
          <span class="cred-period">${ed.period}</span>
        </article>`
        )
        .join("");
    }

    const certEl = $("#certificationsList");
    if (certEl) {
      certEl.innerHTML = DATA.certifications
        .map(
          (c, idx) => `
        <button type="button" class="cert-card" data-open-cert="${idx}">
          <div class="cred-left">
            <span class="cred-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="9" r="5" stroke="currentColor" stroke-width="1.8"/>
                <path d="M9.5 13.5L8 21L12 19L16 21L14.5 13.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
              </svg>
            </span>
            <div>
              <h3 class="cred-title">${c.issuer}</h3>
              <p class="cred-sub">${c.summary}</p>
            </div>
          </div>
          <span class="cert-chevron" aria-hidden="true">›</span>
        </button>`
        )
        .join("");

      $$("[data-open-cert]", certEl).forEach((btn) => {
        btn.addEventListener("click", () => openCertificationsModal(Number(btn.dataset.openCert)));
      });
    }
  }

  /* ------------------------------------------------------------------------
     MODALS
     ------------------------------------------------------------------------ */
  function openModal(html) {
    const modal = $("#detailModal");
    const body = $("#modalBody");
    if (!modal || !body) return;
    lastFocusedEl = document.activeElement;
    body.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = $("#detailModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openProjectModal(id) {
    const proj = DATA.projects.find((p) => p.id === id);
    if (!proj) return;
    const liveLink = proj.liveUrl || proj.Url || proj.url || "";
    openModal(`
      <span class="project-badge" style="display:inline-block;margin-bottom:10px">${proj.badge}</span>
      <h2 class="modal-title" id="modalTitle">${proj.title}</h2>
      <p style="color:var(--text-secondary);margin:0 0 16px">${proj.summary}</p>
      <div style="border-radius:10px;overflow:hidden;border:1px solid var(--border-light);height:220px;margin-bottom:16px">
        ${renderMockup(proj.image || proj.mockupType, proj.title)}
      </div>
      <ul class="project-bullets">
        ${proj.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        ${liveLink ? `<a href="${liveLink}" target="_blank" rel="noopener noreferrer" class="btn btn-amber btn-sm">Open Live Project ↗</a>` : ""}
        ${proj.codeUrl ? `<a href="${proj.codeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-sm">View Source Code</a>` : ""}
      </div>
    `);
  }

  function resolveFileHref(raw) {
    const val = String(raw || "").trim();
    if (!val) return "";
    return /^(https?:\/\/|data:)/i.test(val) ? val : encodeURI(val);
  }

  function openCertificatePreview(groupIdx, itemIdx) {
    const group = DATA.certifications[groupIdx];
    const item = group && group.items && group.items[itemIdx];
    if (!item) return;

    const rawFile = item.URL || item.url || item.Url || item.file || item.link || "";
    const fileHref = resolveFileHref(rawFile);
    const driveId = extractDriveId(rawFile);
    const isImage = /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(rawFile);

    let viewerHtml = "";
    if (driveId) {
      viewerHtml = `<iframe src="https://drive.google.com/file/d/${driveId}/preview" title="${item.title}" style="width:100%;height:420px;border:1px solid var(--border-light);border-radius:10px;background:#f8fafc" allow="autoplay"></iframe>`;
    } else if (isImage) {
      viewerHtml = `<div style="border:1px solid var(--border-light);border-radius:10px;overflow:hidden;max-height:420px;background:#f8fafc">${buildImageTag(rawFile, item.title, "width:100%;max-height:420px;object-fit:contain;display:block;")}</div>`;
    } else {
      viewerHtml = `<iframe src="${fileHref}" title="${item.title}" style="width:100%;height:420px;border:1px solid var(--border-light);border-radius:10px;background:#f8fafc"></iframe>`;
    }

    openModal(`
      <button type="button" class="btn btn-white btn-sm" id="backToCertListBtn" style="margin-bottom:14px">← Kembali ke Daftar</button>
      <h2 class="modal-title" id="modalTitle">${item.title}</h2>
      <p class="cred-sub" style="margin-bottom:14px">${item.org}${item.year ? ` • ${item.year}` : ""}</p>
      ${viewerHtml}
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
        <a href="${fileHref}" target="_blank" rel="noopener noreferrer" class="btn btn-amber btn-sm">Buka di Tab Baru ↗</a>
        ${!driveId ? `<a href="${fileHref}" download class="btn btn-white btn-sm">Download Sertifikat</a>` : ""}
      </div>
    `);

    const backBtn = $("#backToCertListBtn");
    if (backBtn) backBtn.addEventListener("click", () => openCertificationsModal(groupIdx));
  }

  function openCertificationsModal(idx) {
    const group = DATA.certifications[idx];
    if (!group) return;
    openModal(`
      <h2 class="modal-title" id="modalTitle">${group.issuer}</h2>
      <p style="color:var(--text-secondary);margin:0 0 18px">${group.summary || ""}</p>
      <div class="stack-cards">
        ${group.items
          .map((item, itemIdx) => {
            const rawFile = item.URL || item.url || item.Url || item.file || item.link || "";
            const fileHref = resolveFileHref(rawFile);
            const driveId = extractDriveId(rawFile);
            return `
          <div class="edu-card" style="flex-direction:column;align-items:stretch;gap:12px">
            <div>
              <h3 class="cred-title">${item.title}</h3>
              <p class="cred-sub">${item.org || ""}${item.year ? ` • ${item.year}` : ""}</p>
              ${item.details ? `<p class="cred-meta">${item.details}</p>` : ""}
            </div>
            ${
              fileHref
                ? `<div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn btn-amber btn-sm" data-preview-cert="${itemIdx}">Lihat Sertifikat</button>
                    <a href="${fileHref}" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-sm">Buka ↗</a>
                    ${!driveId ? `<a href="${fileHref}" download class="btn btn-white btn-sm">Download</a>` : ""}
                  </div>`
                : ""
            }
          </div>`;
          })
          .join("")}
      </div>
    `);

    $$("[data-preview-cert]", $("#modalBody")).forEach((btn) => {
      btn.addEventListener("click", () => openCertificatePreview(idx, Number(btn.dataset.previewCert)));
    });
  }

  /* ------------------------------------------------------------------------
     DIRECT CV DOWNLOAD FROM data.js
     ------------------------------------------------------------------------ */
  function handleDownloadCv() {
    const fileUrl = (DATA.profile.cvFile || "").trim();
    if (!fileUrl) {
      showToast("File CV belum diatur. Isi cvFile di assets/js/data.js.");
      return;
    }

    const fileName = (DATA.profile.cvFileName || fileUrl.split("/").pop() || "CV.pdf").trim();
    const a = document.createElement("a");
    a.href = resolveFileHref(fileUrl);
    a.download = fileName;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`Mengunduh ${fileName}`);
  }

  function openAboutModal() {
    const p = DATA.profile;
    openModal(`
      <h2 class="modal-title" id="modalTitle">More About Me</h2>
      <p style="color:var(--text-secondary);margin:0 0 14px">${p.fullName} — <strong>${p.role}</strong></p>
      <p style="color:var(--text-secondary);font-size:14px;line-height:1.7">${p.aboutParagraph}</p>
      <div style="margin-top:16px;padding:14px;background:var(--bg-warm-soft);border:1px solid var(--border-warm);border-radius:10px;font-size:13px">
        <strong>Contact:</strong> ${p.email} &nbsp;|&nbsp; ${p.phone} &nbsp;|&nbsp; ${p.location}
      </div>
      <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
        <button type="button" class="btn btn-amber btn-sm" id="modalDownloadCvBtn">Download CV</button>
        <button type="button" class="btn btn-white btn-sm" id="modalOpenContact">Send Message</button>
      </div>
    `);
    const cvBtn = $("#modalDownloadCvBtn");
    if (cvBtn) cvBtn.addEventListener("click", handleDownloadCv);
    const contactBtn = $("#modalOpenContact");
    if (contactBtn) contactBtn.addEventListener("click", openContactModal);
  }

  function openContactModal() {
    openModal(`
      <h2 class="modal-title" id="modalTitle">Send a Message</h2>
      <p style="color:var(--text-secondary);margin:0">Reach out directly at <strong>${DATA.profile.email}</strong> or send an inquiry below.</p>
      <form class="modal-form" id="contactModalForm">
        <input type="text" id="mName" placeholder="Your Name" required />
        <input type="email" id="mEmail" placeholder="Your Email" required />
        <input type="text" id="mSubject" placeholder="Subject / Opportunity" required />
        <textarea id="mMessage" rows="4" placeholder="Tell me about your project or role..." required></textarea>
        <button type="submit" class="btn btn-amber">Send Message →</button>
      </form>
    `);

    const form = $("#contactModalForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        closeModal();
        showToast("Message sent! Thank you for reaching out.");
      });
    }
  }

  /* ------------------------------------------------------------------------
     NAVIGATION, BUTTONS & SCROLL ANIMATIONS
     ------------------------------------------------------------------------ */
  function initInteractions() {
    const dlCvBtn = $("#downloadCvBtn");
    if (dlCvBtn) dlCvBtn.addEventListener("click", handleDownloadCv);

    const moreAboutBtn = $("#moreAboutBtn");
    if (moreAboutBtn) moreAboutBtn.addEventListener("click", openAboutModal);

    const openContactBtn = $("#openContactModalBtn");
    if (openContactBtn) openContactBtn.addEventListener("click", openContactModal);

    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));

    const menuBtn = $("#mobileMenuBtn");
    const drawer = $("#mobileDrawer");
    const closeDrawer = () => {
      if (!drawer || drawer.hidden) return;
      drawer.hidden = true;
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        drawer.hidden = false;
        menuBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      });
      $$("[data-close-drawer]", drawer).forEach((el) => el.addEventListener("click", closeDrawer));
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeDrawer();
      }
    });

    // Scroll-Spy
    const sections = ["home", "about", "skills", "projects", "education", "certificates", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              $$(".nav-link").forEach((link) => {
                link.classList.toggle("is-active", link.dataset.nav === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => spy.observe(s));
    }

    // Reveal animations (progressive enhancement: never hides content if JS fails)
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && "IntersectionObserver" in window) {
      document.documentElement.classList.add("js-anim");
      // Always show hero immediately without waiting
      $$(".hero-section .reveal").forEach((el) => el.classList.add("is-visible"));

      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      $$(".reveal:not(.is-visible)").forEach((el) => obs.observe(el));
    } else {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindProfile();
    renderAboutCards();
    renderSkills();
    renderProjects();
    renderEducationAndCerts();
    initInteractions();
  });
})();
