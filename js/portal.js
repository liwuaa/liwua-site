/**
 * 展厅模块目录。
 * 新增一间工作室：往 MODULES 末尾加一个对象，保存后刷新即可。
 * 不必改 index.html。
 *
 * 字段：
 *   id        稳定短名。若在下方 ICONS 里有同名图标，卡片会用它。
 *   title     卡片标题
 *   subtitle  一两句说明
 *   href      相对站点根的路径。空格与中文请百分号编码。
 *             soon 条目留空，页面不会把它做成链接。
 *   badge     可选角标。不写则 live →「在线」，soon →「即将」
 *   accent    可选强调色，如 "#5EEAD4" 或 "#818CF8"
 *   status    "live" 可进入；"soon" 只展示、不可跳转
 *   thumb     可选封面图地址（站内相对路径或 https）
 *
 * 示例：
 * {
 *   id: "notes",
 *   title: "笔记",
 *   subtitle: "还没写完的阅读与碎片。",
 *   href: "Src/notes/index.html",
 *   badge: "在线",
 *   accent: "#5EEAD4",
 *   status: "live",
 *   thumb: ""
 * }
 */
const MODULES = [
  {
    id: "motion-playground",
    title: "动效沙盒",
    subtitle: "交错、弹性与路径描边。原来的首页，现在是一间练习室。",
    href: "Src/motion-playground/",
    badge: "在线",
    accent: "#5EEAD4",
    status: "live",
  },
  {
    id: "nostr-chat",
    title: "Nostr 聊天",
    subtitle: "去中心化的群组与单聊。国内也可以只连中继。",
    href: "Src/Nostr%20Chat%20Client.html",
    badge: "在线",
    accent: "#818CF8",
    status: "live",
  },
  {
    id: "ui-field-guide",
    title: "界面元件图鉴",
    subtitle: "把界面拆开对照：长什么样、叫什么、什么时候该用。",
    href: "Src/ui-field-guide.html",
    badge: "在线",
    accent: "#5EEAD4",
    status: "live",
  },
  {
    id: "request-lab",
    title: "请求测试工具",
    subtitle: "在浏览器里发 GET / POST，看请求和响应怎么回来。",
    href: "Src/%E8%AF%B7%E6%B1%82%E6%B5%8B%E8%AF%95%E5%B7%A5%E5%85%B7.html",
    badge: "在线",
    accent: "#818CF8",
    status: "live",
  },
  {
    id: "next-room",
    title: "下一间",
    subtitle: "还空着。新的实验会挂在这面墙上。",
    href: "",
    badge: "即将",
    accent: "#8B95A8",
    status: "soon",
  },
];

const svg = (body) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const ICONS = {
  "motion-playground": svg(
    `<circle cx="12" cy="12" r="8.25" opacity="0.45"/><path d="M4 13c1.6-3.2 3.1-3.2 4.6 0s3 3.2 4.6 0 3-3.2 4.6 0"/>`
  ),
  "nostr-chat": svg(
    `<path d="M6.5 16.5 5 19.5l3.4-1.2A7.5 7.5 0 1 0 6.5 16.5Z"/><path d="M9 11h6M9 14h3.5"/>`
  ),
  "ui-field-guide": svg(
    `<rect x="4" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4"/>`
  ),
  "request-lab": svg(
    `<path d="M8 7H5.5A1.5 1.5 0 0 0 4 8.5v9A1.5 1.5 0 0 0 5.5 19h9a1.5 1.5 0 0 0 1.5-1.5V16"/><path d="M12 12 20 4M14.5 4H20v5.5"/>`
  ),
  "next-room": svg(`<circle cx="12" cy="12" r="7.25" stroke-dasharray="3.2 2.4"/>`),
};

const DEFAULT_ICON = svg(`<circle cx="12" cy="12" r="7.25"/><path d="M12 8.5v3.8l2.4 1.6"/>`);

const ARROW = svg(`<path d="M5 12h14M13 6l6 6-6 6"/>`);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
};

const isLive = (mod) => mod.status === "live" && typeof mod.href === "string" && mod.href.length > 0;

const safeThumb = (src) => {
  if (typeof src !== "string" || !src) return "";
  if (src.startsWith("Src/") || src.startsWith("./") || src.startsWith("/") || src.startsWith("https://")) {
    return src;
  }
  return "";
};

const glyphFor = (id) => ICONS[id] || DEFAULT_ICON;

const buildCard = (mod, index) => {
  const live = isLive(mod);
  const card = el(live ? "a" : "article", live ? "card" : "card is-soon");
  if (live) {
    card.href = mod.href;
    if (/^https?:/i.test(mod.href)) {
      card.target = "_blank";
      card.rel = "noreferrer noopener";
    }
  } else {
    card.setAttribute("aria-disabled", "true");
  }

  const accent = typeof mod.accent === "string" && mod.accent ? mod.accent : "var(--accent)";
  card.style.setProperty("--card-accent", accent);
  card.dataset.reveal = "";
  card.style.setProperty("--d", `${index * 75}ms`);

  const shine = el("span", "card-shine");
  shine.setAttribute("aria-hidden", "true");

  const top = el("div", "card-top");
  top.append(
    el("span", "card-index", String(index + 1).padStart(2, "0")),
    el("span", "card-badge", mod.badge || (live ? "在线" : "即将"))
  );

  const title = el("h3", "card-title", mod.title || "未命名");
  const sub = el("p", "card-sub", mod.subtitle || "");
  const go = el("span", "card-go", live ? "进入" : "未开放");
  if (live) {
    const arrow = el("span");
    arrow.innerHTML = ARROW;
    const icon = arrow.firstElementChild;
    if (icon) go.append(icon);
  } else {
    go.append(el("span", "sr-only", "。即将开放，暂不可进入"));
  }

  card.append(shine, top);

  const thumb = safeThumb(mod.thumb);
  if (thumb) {
    const img = el("img", "card-thumb");
    img.src = thumb;
    img.alt = "";
    img.decoding = "async";
    card.append(img);
  } else {
    const glyph = el("span", "card-glyph");
    glyph.setAttribute("aria-hidden", "true");
    glyph.innerHTML = glyphFor(mod.id);
    card.append(glyph);
  }

  card.append(title, sub, go);
  return card;
};

const renderModules = () => {
  const grid = document.getElementById("module-grid");
  if (!grid) return;

  if (!MODULES.length) {
    const item = el("li");
    item.append(el("p", "section-lead", "还没有模块。在 js/portal.js 的 MODULES 里加一条。"));
    grid.append(item);
    return;
  }

  const frag = document.createDocumentFragment();
  MODULES.forEach((mod, index) => {
    const item = el("li");
    item.append(buildCard(mod, index));
    frag.append(item);
  });
  grid.append(frag);
};

const fillCounts = () => {
  const liveCount = MODULES.filter(isLive).length;
  const soonCount = MODULES.length - liveCount;
  const label = String(liveCount).padStart(2, "0");
  document.querySelectorAll("[data-live-count]").forEach((node) => {
    node.textContent = label;
  });
  const lead = document.getElementById("module-lead");
  if (!lead) return;
  lead.textContent = soonCount
    ? `${liveCount} 间已经开放，还有 ${soonCount} 面墙空着。`
    : `${liveCount} 间已经开放。`;
};

const bindReveal = () => {
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!nodes.length) return;
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );
  nodes.forEach((node) => io.observe(node));
};

const THEME_KEY = "liwua-theme";

const applyTheme = (theme) => {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  const toggle = document.getElementById("theme-toggle");
  const light = next === "light";
  if (toggle) {
    toggle.setAttribute("aria-pressed", light ? "true" : "false");
    toggle.setAttribute("aria-label", light ? "切换为深色" : "切换为浅色");
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", light ? "#f3f0e8" : "#07090f");
};

const bindTheme = () => {
  const toggle = document.getElementById("theme-toggle");
  applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      /* private mode can block storage; the toggle still applies for this visit */
    }
    applyTheme(next);
  });

  const media = window.matchMedia("(prefers-color-scheme: light)");
  const onScheme = () => {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (error) {
      saved = null;
    }
    if (saved === "light" || saved === "dark") return;
    applyTheme(media.matches ? "light" : "dark");
  };
  if (typeof media.addEventListener === "function") media.addEventListener("change", onScheme);
};

renderModules();
fillCounts();
bindReveal();
bindTheme();
