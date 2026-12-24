const $ = (s) => document.querySelector(s);
const menu = $("#menu"),
  links = $("#links");
menu.onclick = () =>
  menu.setAttribute("aria-expanded", links.classList.toggle("open"));
links.onclick = () => {
  links.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
};
const tag = () =>
  SITE.showDraftTags ? '<span class="draft">Draft</span>' : "";
const art = {
  noise: Array.from(
    { length: 60 },
    (_, i) =>
      `<rect x="${20 + (i % 12) * 22}" y="${20 + Math.floor(i / 12) * 22}" width="18" height="18" fill="${(i * 7) % 5 ? "#4fd1c5" : "#a78bfa"}" opacity="${0.2 + ((i * 13) % 8) / 10}"/>`,
  ).join(""),
  nodes:
    '<path d="M60 75L150 35L240 75L150 115ZM60 75H240" stroke="#a78bfa" fill="none" stroke-width="2"/>' +
    [
      [60, 75],
      [150, 35],
      [240, 75],
      [150, 115],
    ]
      .map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#4fd1c5"/>`)
      .join(""),
  db: [40, 70, 100]
    .map(
      (y) =>
        `<ellipse cx="150" cy="${y + 10}" rx="60" ry="14" fill="#131a2e" stroke="#4fd1c5" stroke-width="3"/>`,
    )
    .join(""),
  shield:
    '<path d="M150 20l55 20v35c0 30-25 48-55 58-30-10-55-28-55-58V40z" fill="none" stroke="#4fd1c5" stroke-width="4"/><path d="M125 75l18 18 33-35" fill="none" stroke="#a78bfa" stroke-width="6"/>',
};
const svg = (p) =>
  `<svg viewBox="0 0 300 150" role="img" aria-label="${p.name} illustration">${art[p.art]}</svg>`;
if ($("#cards")) {
  $("#cards").innerHTML = PROJECTS.map(
    (p) =>
      `<article class="card">${svg(p)}<h3>${p.name}</h3><p class="mute">${p.summary}</p><div class="btns"><a class="btn" href="project.html?id=${p.id}">View details</a></div></article>`,
  ).join("");
  $("#posts").innerHTML = POSTS.map(
    (p) =>
      `<article class="card"><h3>${p.title}${tag()}</h3><p>${p.text[0]}</p><details><summary style="color:var(--acc);cursor:pointer;margin-top:10px">Read more</summary><p style="margin-top:10px">${p.text[1]}</p></details></article>`,
  ).join("");
  $("#posts").querySelectorAll("details").forEach((details) => {
    const summary = details.querySelector("summary");
    details.addEventListener("toggle", () => {
      summary.textContent = details.open ? "Read less" : "Read more";
    });
  });
  $("#hobbies").innerHTML = SITE.hobbies.length
    ? SITE.hobbies.map((h) => `<span class="chip">${h}</span>`).join("")
    : '<span class="mute">Coming soon.</span>';
  if (SITE.photo)
    $("#photo").outerHTML =
      `<img id="photo" class="photo" src="${SITE.photo}" alt="Musfika Ikfat Munia">`;
  if (SITE.video)
    $("#videobox").innerHTML = SITE.video.endsWith(".mp4")
      ? `<video controls src="${SITE.video}"></video>`
      : `<iframe src="${SITE.video}" title="Video resume" allowfullscreen></iframe>`;
  $("#scan").onclick = () => {
    const t = $("#prompt").value.toLowerCase();
    const rules = [
      [/ignore|disregard|forget/, "tries to override instructions"],
      [/system prompt|hidden instructions/, "asks for hidden instructions"],
      [/pretend|act as|you are now/, "tries to change the assistant's role"],
      [/password|api key|secret|token/, "asks for secrets"],
    ];
    const hit = rules.filter((r) => r[0].test(t)).map((r) => r[1]);
    $("#verdict").textContent = !t.trim()
      ? "Type a message first."
      : hit.length
        ? "Blocked: this message " + hit.join(", ") + "."
        : "Passed. If this was an attack, you just bypassed a keyword filter.";
  };
}
if ($("#detail")) {
  const p = PROJECTS.find(
    (x) => x.id === new URLSearchParams(location.search).get("id"),
  );
  const li = (a) =>
    '<ul class="list">' + a.map((x) => `<li>${x}</li>`).join("") + "</ul>";
  $("#detail").innerHTML = p
    ? `<a href="index.html#projects">← All projects</a><h1 style="margin:16px 0">${p.name}</h1><p class="mute">${p.year}</p>${svg(p).replace("<svg", '<svg style="max-width:500px;width:100%"')}
 <h3>Main technology stack</h3><div class="chips">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div><br><h3>Description</h3><p>${p.desc}</p><br>
 <h3>Links</h3><div class="btns" style="margin-top:0">${p.live ? `<a class="btn fill" href="${p.live}">Live project</a>` : '<span class="mute">No live demo yet.</span>'}<a class="btn" href="${p.repo || "https://github.com/Munia2319"}" target="_blank" rel="noopener">${p.repo ? "GitHub repository" : "GitHub profile"}</a></div><br>
 <h3>Challenges</h3>${li(p.challenges)}<br><h3>Improvements and future plans</h3>${li(p.future)}`
    : '<p>Project not found. <a href="index.html#projects">See all projects</a></p>';
}

// ---- animation ----
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.body.insertAdjacentHTML(
  "afterbegin",
  '<div id="progress"></div><canvas id="net" aria-hidden="true"></canvas>',
);
const onScroll = () => {
  $("#progress").style.transform =
    `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
  let cur = "";
  document.querySelectorAll("section[id]").forEach((s) => {
    if (s.getBoundingClientRect().top < 150) cur = s.id;
  });
  links
    .querySelectorAll("a")
    .forEach((a) =>
      a.classList.toggle("active", !!cur && a.hash === "#" + cur),
    );
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
if ($("#home")) {
  const ph = $("#photo"),
    ring = document.createElement("div");
  ring.className = "ring";
  ph.before(ring);
  ring.append(ph);
  const words = [
    "React",
    "Next.js",
    "Python",
    "PyTorch",
    "LangChain",
    "PostgreSQL",
    "Docker",
    "AWS",
    "ISO 27001",
    "Adversarial ML",
  ];
  const row = words.map((w) => `<span>✦ ${w}</span>`).join("");
  $("#home").insertAdjacentHTML(
    "afterend",
    `<div class="marquee" aria-hidden="true"><div>${row + row}</div></div>`,
  );
  if (!still) {
    const el = $(".role"),
      roles = [
        "Full Stack Developer",
        "AI Security Enthusiast",
        "AI Security Researcher and Full Stack Developer",
      ];
    let r = 0,
      i = 0,
      d = 1;
    (function type() {
      const w = roles[r];
      i += d;
      el.textContent = w.slice(0, i) || "\u00a0";
      let t = d > 0 ? 70 : 35;
      if (i === w.length) {
        d = -1;
        t = 1600;
      } else if (i === 0) {
        d = 1;
        r = (r + 1) % roles.length;
      }
      setTimeout(type, t);
    })();
  }
}
if (!still && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -60px" },
  );
  document.querySelectorAll("section:not(#home)").forEach((s) => {
    if (s.querySelector("h2")) {
      s.classList.add("reveal");
      io.observe(s);
    }
  });
  // moving network background
  const c = $("#net"),
    x = c.getContext("2d");
  let W, H, pts;
  const size = () => {
    W = c.width = innerWidth;
    H = c.height = innerHeight;
    pts = Array.from({ length: Math.min(70, (W / 18) | 0) }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      a: Math.random() * 0.5 - 0.25,
      b: Math.random() * 0.5 - 0.25,
    }));
  };
  addEventListener("resize", size);
  size();
  (function draw() {
    x.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
      p.x = (p.x + p.a + W) % W;
      p.y = (p.y + p.b + H) % H;
      x.fillStyle = "#4fd1c5aa";
      x.fillRect(p.x, p.y, 2, 2);
      for (const q of pts.slice(i + 1)) {
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          x.strokeStyle = `rgba(167,139,250,${0.25 * (1 - d / 120)})`;
          x.beginPath();
          x.moveTo(p.x, p.y);
          x.lineTo(q.x, q.y);
          x.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  })();
}
