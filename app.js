const $ = (selector) => document.querySelector(selector);
const icons = {
  eye: '<path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  news: '<path d="M5 5H2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V3H6v16a2 2 0 0 1-2 2M10 8h8m-8 4h8m-8 4h5"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  wechat:
    '<path d="M9 15.9a10 10 0 0 1-2.6-.5L3 17l.9-3.2A6.4 6.4 0 0 1 1.5 9c0-3.8 3.7-6.8 8.2-6.8 4.2 0 7.6 2.5 8.1 5.8M22.5 14.7c0-3.1-3-5.6-6.7-5.6s-6.7 2.5-6.7 5.6 3 5.6 6.7 5.6c.8 0 1.6-.1 2.4-.4l2.8 1.4-.7-2.5a5.2 5.2 0 0 0 2.2-4.1Z"/><path stroke-width="2.3" d="M7 7.3h.01m5.2 0h.01m1.4 6.1h.01m4.3 0h.01"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.57.1.78-.24.78-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.44-2.28 1.18-3.08-.12-.28-.51-1.45.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.04a4.44 4.44 0 0 1 1.18 3.08c0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.15c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .8Z"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1"/>',
  video: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m8 9-3 3 3 3m8-6 3 3-3 3m-3-7-2 8"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5Z M2 12l10 5 10-5M2 17l10 5 10-5"/>',
  desktop:
    '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4M8 7l5 2-2 1-1 2Z"/>',
  arm: '<path d="M3 22h13l-2-4H5Zm4-4 2-5m4 5-1-6m-4-2L5 6l3-3 6 5m-3-3 5-2 2 3-4 3m4-3 2 1m2 3-1-3-3 2 1 3"/><circle cx="11" cy="10" r="3"/>',
  shield: '<path d="M12 2c3 2 6 3 9 3 0 10-3 14-9 17-6-3-9-7-9-17 3 0 6-1 9-3ZM8 12l3 3 5-6"/>',
  moon: '<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  paper: '<path d="M14 2H5v20h14V7ZM14 2v6h5M9 12h6m-6 4h6"/>',
  project:
    '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>',
};
const svg = (name) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  icons[name] +
  "</svg>";
document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = svg(el.dataset.icon)));
const home = "https://ymsun2020.github.io/",
  git = "https://github.com/ymsun2020/";
const papers = [
  {
    title: "Benchmarking and Jailbreaking Phone-use Agents for Social Media Misuse",
    authors: "Yiming Sun, Chunyu Hong, Mi Zhang",
    topics: ["desktop", "shield"],
    venue: "ICLR 2027",
    img: "veil.png",
    desc: [
      "We introduce the first benchmark for misuse of phone-use agents on social media, covering malicious reporting and messages containing scams or sexually explicit content. Our jailbreak method, VEIL, achieves an attack success rate of 88% on GPT-6-Astra and 64.7% on Claude Fable 5. The models refuse only 8.0% and 1.3% of requests, respectively.",
      "我们构建了首个针对社交媒体场景中手机智能体滥用行为的评测基准，涵盖恶意举报、发送诈骗或色情消息等操作。我们提出的越狱方法 VEIL 在 GPT-6-Astra 和 Claude Fable 5 上的攻击成功率分别为 88% 和 64.7%，两个模型的拒绝率分别仅为 8.0% 和 1.3%。",
    ],
    links: {
      GitHub: git + "BadPhoneAgent_ICLR_Code",
      Project: home + "BadPhoneAgent_ICLR_ProjectPage/?lang=en",
      arXiv: "https://arxiv.org/pdf/2612.34327",
    },
    previousReport: {
      title: "BadPhoneAgent: Quantifying Real-World Misuse of Phone-use Agents",
      authors: "Yiming Sun, Chen Chen, Zifan Zhou, Mi Zhang",
      venue: "arXiv 2026",
      img: "phone.png",
      desc: [
        "BadPhoneAgent measures how often phone agents carry out harmful requests across 27 commercial apps on real devices.",
        "BadPhoneAgent 在真实手机上的 27 款商业应用中评估手机智能体执行有害请求的风险。",
      ],
      links: {
        Project: home + "Jade-GUI-Agent/",
        Paper: "https://arxiv.org/pdf/2606.27944",
        GitHub: git + "Mobile-GUI-Security",
        "Media coverage": "https://mp.weixin.qq.com/s/RzkqGfrEKiu0l-2TzhLrPw",
      },
    },
  },
  {
    title:
      "SmartSight: Mitigating Hallucination in Video-LLMs Without Compromising Video Understanding via Temporal Attention Collapse",
    authors: "Yiming Sun, Mi Zhang, Feifei Li, Geng Hong, Min Yang",
    topics: ["layers"],
    venue: "AAAI 2026",
    img: "sight.png",
    desc: [
      "SmartSight compares how candidate answers attend to video frames to reduce hallucinations without additional training.",
      "SmartSight 比较不同候选答案对视频帧的注意力分布，无需额外训练即可缓解幻觉。",
    ],
    links: { Paper: "https://arxiv.org/abs/2512.18671", PDF: "https://arxiv.org/pdf/2512.18671" },
  },
  {
    title: "ChatTracker: Enhancing Visual Tracking Performance via Chatting with Multimodal Large Language Model",
    authors: "Yiming Sun*, Fan Yu*, Shaoxiang Chen, Yu Zhang, Junwei Huang, Yang Li, Chenhui Li, Changbo Wang",
    equal: true,
    topics: ["layers", "eye"],
    versions: {
      "NeurIPS 2024": "https://arxiv.org/abs/2411.01756",
      "TPAMI 2026": "https://doi.org/10.1109/TPAMI.2026.3674357",
    },
    img: "tracker.jpg",
    desc: [
      "ChatTracker uses tracking feedback to refine a target’s description as its appearance changes across frames.",
      "ChatTracker 利用跟踪反馈迭代修正目标的文本描述，以适应目标在视频中的外观变化。",
    ],
    links: {
      Project: home + "ChatTrackerV2_website/",
      GitHub: "https://github.com/10225102484/Chattracker",
    },
  },
  {
    title: "Multi-Source Templates Learning for Real-Time Aerial Tracking",
    authors: "Yiming Sun, Yang Li, Changbo Wang",
    topics: ["eye"],
    venue: "ICASSP 2023",
    img: "icassp-2023.png",
    desc: [
      "Combining static, dynamic, and general object templates helps lightweight trackers follow targets in low-resolution aerial video.",
      "融合静态、动态和通用目标模板，帮助轻量级跟踪器在低分辨率航拍视频中持续定位目标。",
    ],
    links: { Paper: "https://ieeexplore.ieee.org/document/10094642" },
  },
];
const work = [
  {
    title: "When Coding Agents Get Arms: Safety Risks Across the Digital-Physical Boundary",
    authors: "Yiming Sun, Mi Zhang",
    topics: ["arm", "shield"],
    venue: "arXiv 2026 · Preprint",
    img: "arms.png",
    desc: [
      "ArmedAgent evaluates how coding agents handle physical safety risks when controlling a real robot arm.",
      "ArmedAgent 评估编程智能体在控制真实机械臂时应对物理安全风险的能力。",
    ],
    links: {
      Project: home + "CodingAgentEmbodiedSafety/",
      Paper: "https://arxiv.org/pdf/2611.11438",
      GitHub: git + "CodingAgentEmbodiedSafety",
    },
  },
];
const publicationTopics = {
  layers: ["Multimodal LLMs", "多模态大模型"],
  desktop: ["GUI-Agents", "GUI-Agents"],
  arm: ["Robot-use Agents", "Robot-use Agents"],
  shield: ["AI Safety & Security", "人工智能安全"],
  eye: ["Visual Perception", "视觉感知"],
};
function row(p, zh, isReport = false) {
  const tags = (p.topics || []).map((icon) => {
    const label = publicationTopics[icon][+zh];
    return `<span class="category" data-topic="${icon}">${label}</span>`;
  }).join("");
  const authors = p.authors.replace("Yiming Sun", "<strong>Yiming Sun</strong>")
    .replaceAll("*", "<sup>*</sup>");
  const note = p.equal
    ? `<div class="note">* ${zh ? "共同第一作者（NeurIPS 2024）" : "Equal contribution (NeurIPS 2024)"}</div>`
    : "";
  const href = Object.values(p.versions || p.links)[0];
  const venue = p.versions
    ? svg("paper") + Object.entries(p.versions)
        .map(([label, url]) => `<a href="${url}">${label}</a>`)
        .join(" &amp; ")
    : zh ? p.venue.replace("Preprint", "预印本") : p.venue;
  const links = Object.entries(p.links)
    .map(
      ([label, url]) =>
        '<a href="' +
        url +
        '">' +
        svg({ Project: "project", GitHub: "github", "Media coverage": "news" }[label] || "paper") +
        (zh ? { Paper: "论文", Project: "项目主页", "Media coverage": "机器之心" }[label] || label : label) +
        "</a>",
    )
    .join("");
  const heading = isReport ? "h4" : "h3";
  const label = isReport ? `${zh ? "早期技术报告" : "Previous technical report"} · ${venue}` : venue;
  return `<article${isReport ? ' class="report"' : ""}>
    <a class="thumb" tabindex="-1" aria-hidden="true" href="${href}"><img src="assets/${p.img}" alt=""></a>
    <div>
      <div class="venue">${label}</div>
      <${heading}><a href="${href}">${p.title}</a></${heading}>
      <div class="authors">${authors}</div>${note}
      <p>${p.desc[+zh]}</p>
      <div class="links">${links}</div>
      ${tags ? `<div class="tags">${tags}</div>` : ""}
    </div>
    ${p.previousReport ? row(p.previousReport, zh, true) : ""}
  </article>`;
}
const root = document.documentElement;
const chineseEnabled = root.dataset.chinese === "true";
function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
function get(key) {
  try {
    return localStorage.getItem(key);
  } catch {}
}
function language(code) {
  const zh = chineseEnabled && code === "zh-CN";
  root.lang = zh ? "zh-CN" : "en";
  document.querySelectorAll("[data-zh]").forEach((el) => {
    el.dataset.en ??= el.innerHTML;
    el.innerHTML = zh ? el.dataset.zh : el.dataset.en;
  });
  document
    .querySelectorAll(".langs button")
    .forEach((b) => b.setAttribute("aria-pressed", b.lang === root.lang));
  $("#papers").innerHTML = [...papers, ...work].map((p) => row(p, zh)).join("");
  $('[data-copy="email"]').ariaLabel = zh ? "复制邮箱" : "Copy email address";
  $('[data-copy="wechat"]').ariaLabel = zh ? "复制微信号" : "Copy WeChat ID";
  $("#theme").ariaLabel = zh ? "切换深浅色" : "Toggle color theme";
}
function theme(dark) {
  root.classList.toggle("dark", dark);
  $("#theme").innerHTML = svg(dark ? "sun" : "moon");
  $("#theme").setAttribute("aria-pressed", dark);
}
theme(get("theme") === "dark");
language(get("language") || "en");
$(".langs").onclick = (e) => {
  if (!chineseEnabled || !e.target.lang || root.lang === e.target.lang) return;
  const elements = [$("#publications"), ...document.querySelectorAll("article")];
  const anchor = elements.findLastIndex((el) => el.getBoundingClientRect().top <= 150);
  const position = elements[anchor]?.getBoundingClientRect().top;
  language(e.target.lang);
  if (anchor >= 0) {
    const target = anchor ? document.querySelectorAll("article")[anchor - 1] : $("#publications");
    requestAnimationFrame(() => {
      scrollTo({ top: scrollY + target.getBoundingClientRect().top - position, behavior: "instant" });
      active();
    });
  }
  save("language", root.lang);
  active();
};
$("#theme").onclick = () => {
  theme(!root.classList.contains("dark"));
  save("theme", root.className);
};
document.querySelectorAll("[data-copy]").forEach((button) => {
  const value = document.getElementById(button.dataset.copy);
  const status = button.nextElementSibling;
  let timer;
  button.onclick = async () => {
    const zh = root.lang === "zh-CN";
    try {
      await navigator.clipboard.writeText(value.textContent);
      status.textContent = zh ? "已复制" : "Copied";
    } catch {
      getSelection().selectAllChildren(value);
      status.textContent = zh ? "请手动复制" : "Select & copy";
    }
    clearTimeout(timer);
    timer = setTimeout(() => (status.textContent = ""), 2400);
  };
});

function active() {
  const atPapers = $("#publications").getBoundingClientRect().top < 150;
  const current = atPapers ? "#publications" : "#about";
  document.querySelectorAll("nav a").forEach((link) => {
    link.classList.toggle("current", link.hash === current);
    if (link.hash === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
addEventListener("scroll", active, { passive: true });
addEventListener("resize", active);
addEventListener("load", active);
