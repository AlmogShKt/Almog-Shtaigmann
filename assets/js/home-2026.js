// Homepage interactions: prepared answers, the request simulation,
// project demos, the experience line and the light behind the glass.
(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Motion stops for the system setting and for the site's accessibility menu.
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const isStill = () =>
    reducedMotion.matches ||
    document.documentElement.classList.contains("a11y-stop-animations");
  const isOnScreen = (element) => {
    const box = element.getBoundingClientRect();
    return box.bottom > 0 && box.top < innerHeight;
  };

  /* ---------- Prepared answers ---------- */

  const HEBREW = /[א-ת]/;
  const EMAIL = "a.shtaigmann@gmail.com";
  const icon = (name) =>
    `<svg class="i" aria-hidden="true"><use href="#s-${name}"/></svg>`;
  const link = (title, detail, url) =>
    `<a class="it" href="${url}"><span><b>${title}</b><small>${detail}</small></span>${icon("right")}</a>`;

  // The first entry whose pattern matches the question wins, so order matters.
  const answers = [
    {
      match:
        /עבודה ראשונה|משרה|קריירה|שכר|ראיון|first job|career|salary|junior|interview/i,
      en: "That is why I built Zero To Hero. Start with one of these tools, or talk to me directly.",
      he: "בשביל זה בניתי את Zero To Hero. אפשר להתחיל מאחד הכלים האלה, או לדבר איתי ישירות.",
      items: () => [
        link(
          "שכר סטודנטים לפי חברה",
          "Zero To Hero",
          "https://zerotohero.co.il/salaries",
        ),
        link(
          "בדיקת מוכנות לחיפוש עבודה",
          "בדיקה קצרה וחינמית",
          "https://zerotohero.co.il/job-readiness",
        ),
        link(
          "הפניות למשרות",
          "אנשים שמוכנים להפנות אתכם",
          "https://zerotohero.co.il/referrals",
        ),
        link(
          "שיחה ב-WhatsApp",
          "שיעור פרטי, הכנה לעבודה ראשונה או שאלה מקצועית",
          "https://wa.me/972586669888",
        ),
      ],
    },
    {
      match:
        /learn|teach|course|student|study|guide|lesson|\bC\b|database|לימוד|ללמוד|לומד|סטודנט|שיעור|קורס|מדריך|סדנ/i,
      en: "I write guides for students. Start with the course you are taking.",
      he: "אני כותב מדריכים לסטודנטים. כדאי להתחיל מהקורס שאתם לומדים עכשיו.",
      items: () => [
        link(
          "C Laboratory",
          "Open University project guidance and tools",
          "./pages/c-lab/index.html",
        ),
        link(
          "סדנת בסיסי נתונים",
          "SQL, design, performance and a full project",
          "./pages/database-workshop/index.html",
        ),
      ],
    },
    {
      match: /\bai\b|agent|copilot|llm|claude|cursor|בינה|סוכנ/i,
      en: "I write the specification first, let agents implement and test against it, and review everything myself. Architecture and production quality stay with engineers.",
      he: "קודם אני כותב מפרט, אחר כך סוכנים מממשים ובודקים לפיו, ואני עובר על הכול בעצמי. הארכיטקטורה והאיכות נשארות באחריות המהנדסים.",
      items: () =>
        [
          "Write the spec",
          "Agent implements",
          "Playwright tests pass",
          "A human reviews it",
        ].map((step) => `<div class="it">${icon("check")}<b>${step}</b></div>`),
    },
    {
      match: /project|zero ?to ?hero|זירו|built|build|github|side|פרויקט|בנית/i,
      en: "Start with Zero To Hero, the platform I built for people looking for their first tech job.",
      he: "כדאי להתחיל מ-Zero To Hero, הפלטפורמה שבניתי למי שמחפש עבודה ראשונה בהייטק.",
      items: () => [
        link(
          "Zero To Hero",
          "Courses, referrals, salaries and an AI guide",
          "https://zerotohero.co.il/",
        ),
        link(
          "Text analysis platform",
          "Angular, Flask, PostgreSQL, spaCy",
          "./pages/projects/index.html",
        ),
        link(
          "Automated GitHub access",
          "TypeScript, Azure Functions, Octokit",
          "./pages/projects/index.html",
        ),
        link(
          "Dog feeder",
          "ESP32, C and C++",
          "https://github.com/DogFeederDevelopers/Dog-Feeder",
        ),
        link(
          "Hands detection",
          "OpenCV, MediaPipe",
          "https://github.com/AlmogShKt/HandDetection",
        ),
        link(
          "IMS weather API",
          "Python",
          "https://github.com/AlmogShKt/IMSWeatherApi",
        ),
      ],
    },
    {
      match: /contact|mail|hire|talk|reach|linkedin|קשר|מייל|לדבר|לגייס/i,
      en: "I am open to thoughtful conversations, collaboration and knowledge sharing.",
      he: "אני פתוח לשיחות, לשיתופי פעולה ולשיתוף ידע.",
      items: () => [
        link(EMAIL, "Email", `mailto:${EMAIL}`),
        link(
          "LinkedIn",
          "almog-shtaigmann",
          "https://www.linkedin.com/in/almog-shtaigmann",
        ),
      ],
    },
    {
      match:
        /stack|tech|language|tools|framework|react|angular|python|typescript|טכנולוגי|שפות/i,
      en: "React, Angular and TypeScript up front, with Python and SQL behind them.",
      he: "React, Angular ו-TypeScript בצד הלקוח, ו-Python ו-SQL מאחוריהם.",
      items: () => [
        `<div class="tags" dir="ltr">${[
          "React",
          "Angular",
          "TypeScript",
          "RxJS",
          "Playwright",
          "Python",
          "Flask",
          "SQL",
          "KQL",
          "Azure",
          "Docker",
          "Kotlin",
          "C",
        ]
          .map((name) => `<i>${name}</i>`)
          .join("")}</div>`,
      ],
    },
    {
      match:
        /microsoft|fabric|onelake|work|job|experience|role|shutterfly|intel|עובד|עבודה|ניסיון|מיקרוסופט/i,
      en: "I build the OneLake Catalog in Microsoft Fabric: the interface, the APIs and the data flows behind it. Before that, Shutterfly and Intel.",
      he: "אני בונה את OneLake Catalog ב-Microsoft Fabric: הממשק, ה-APIs וזרימות הנתונים שמאחוריהם. לפני כן עבדתי ב-Shutterfly וב-Intel.",
      items: () =>
        $$("#jobs article").map(
          (job) =>
            `<div class="it" dir="ltr"><b>${job.querySelector("h3").textContent}</b><time>${job.querySelector(".when").textContent}</time></div>`,
        ),
    },
    {
      match: /who|about|you|almog|hello|\bhi\b|מי אתה|אלמוג|שלום|היי/i,
      en: "I am Almog, a software engineer who also teaches. I like turning complicated systems into things people understand.",
      he: "אני אלמוג, מהנדס תוכנה שגם מלמד. אני אוהב להפוך מערכות מסובכות לדברים שאנשים מבינים.",
      items: () => [
        `<div class="it"><img src="assets/images/almog-cutout.webp" alt=""><span><b>Almog Shtaigmann</b><small>Software Engineer I, Microsoft Fabric</small></span></div>`,
        link("See the experience", "Four roles since 2022", "#experience"),
      ],
    },
  ];
  const fallback = {
    en: "I have no prepared answer for that one. Email me and you will get a real one, or try a question below.",
    he: "אין לי תשובה מוכנה לשאלה הזאת. אפשר לכתוב לי במייל ולקבל תשובה אמיתית, או לנסות אחת מהשאלות למטה.",
    items: () => [link(EMAIL, "Email", `mailto:${EMAIL}`)],
  };

  const question = $("#q");
  const reply = $("#reply");
  let glow = 0; // The light rises for a moment after every question.

  function showAnswer(text) {
    const answer = answers.find(({ match }) => match.test(text)) || fallback;
    const language = HEBREW.test(text) ? "he" : "en";
    const words = answer[language].split(" ");
    glow = 1;

    const asked = document.createElement("p");
    asked.className = "said";
    asked.dir = "auto";
    asked.textContent = text;

    const sentence = document.createElement("p");
    sentence.className = "txt";
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.textContent = `${word} `;
      span.style.animationDelay = `${index * 0.035}s`;
      sentence.append(span);
    });

    const items = document.createElement("div");
    items.className = "ui";
    items.innerHTML = answer.items().join("");
    [...items.children].forEach((item, index) => {
      item.style.animationDelay = `${0.25 + words.length * 0.02 + index * 0.09}s`;
    });

    reply.className = "on";
    reply.lang = language;
    reply.dir = language === "he" ? "rtl" : "ltr";
    reply.replaceChildren(asked, sentence, items);
  }

  const suggestions = $$("#chips button").map((chip) => chip.textContent);

  $("#ask").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = question.value.trim() || suggestions[0];
    question.value = "";
    showAnswer(text);
  });
  $("#chips").addEventListener("click", (event) => {
    const chip = event.target.closest("button");
    if (chip) showAnswer(chip.textContent);
  });

  const focusQuestion = () => {
    scrollTo({ top: 0 });
    question.focus({ preventScroll: true });
  };
  $("#jump").addEventListener("click", focusQuestion);
  addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      focusQuestion();
    }
  });

  /* ---------- Request simulation ---------- */

  const BLUE = "#7fb2ff";
  const PEACH = "#ffab7d";
  const GREEN = "#8fe0b4";
  const log = $("#log");
  const wires = $$("#flow span");
  const dots = $$("#flow i");
  const [CLIENT, CACHE, API] = [$("#n0"), $("#n1"), $("#n2")];
  let throttled = false;

  function writeLog(label, result, tone) {
    const row = document.createElement("div");
    const left = document.createElement("span");
    const right = document.createElement("span");
    left.textContent = label;
    right.textContent = result;
    right.className = tone;
    row.append(left, right);
    log.append(row);
    while (log.children.length > 7) log.firstChild.remove();
  }

  function flash(node, tone) {
    node.classList.add(tone);
    setTimeout(() => node.classList.remove(tone), 420);
  }

  async function sendDot(wire, color, isReturning = false) {
    const dot = dots[wire];
    const end = `translateX(${wires[wire].clientWidth - 10}px)`;
    const frames = [
      { transform: "translateX(0)", opacity: 1 },
      { transform: end, opacity: 1 },
    ];
    dot.style.background = color;
    dot.style.boxShadow = `0 0 16px 3px ${color}`;
    await dot.animate(isReturning ? frames.reverse() : frames, {
      duration: 330,
      easing: "ease-in-out",
    }).finished;
  }

  async function runSimulation() {
    const pages = [1, 2, 3, 2, 4, 5, 4, 6, 1, 7];
    const cached = new Set();

    for (let step = 0; ; step += 1) {
      while (document.hidden || isStill() || !isOnScreen(log)) await sleep(500);

      const index = step % pages.length;
      const page = pages[index];
      const label = `GET page ${page}`;
      if (index === 0) cached.clear();

      await sendDot(0, BLUE);
      if (cached.has(page)) {
        flash(CACHE, "hit");
        writeLog(label, "from cache", "c");
        await sendDot(0, BLUE, true);
      } else {
        const failures = throttled ? 1 + (step % 3) : 0;
        for (let attempt = 0; attempt < failures; attempt += 1) {
          const wait = 200 * 2 ** attempt;
          await sendDot(1, BLUE);
          flash(API, "no");
          writeLog(label, `429, retry in ${wait} ms`, "bad");
          await sendDot(1, PEACH, true);
          await sleep(wait);
        }
        await sendDot(1, BLUE);
        flash(API, "good");
        await sendDot(1, GREEN, true);
        cached.add(page);
        writeLog(
          label,
          `200 in ${70 + ((page * 37 + step * 13) % 60)} ms`,
          "ok",
        );
        await sendDot(0, GREEN, true);
      }
      flash(CLIENT, "good");
      await sleep(650);
    }
  }

  $("#throttle").addEventListener("click", (event) => {
    throttled = !throttled;
    event.currentTarget.setAttribute("aria-pressed", String(throttled));
    writeLog(
      "api",
      throttled ? "now throttling" : "back to normal",
      throttled ? "bad" : "ok",
    );
  });
  writeLog("GET page 1", "200 in 84 ms", "ok");
  writeLog("GET page 2", "200 in 91 ms", "ok");
  writeLog("GET page 1", "from cache", "c");
  runSimulation();

  /* ---------- Checklists ---------- */

  function runChecklist(selector, interval) {
    const steps = $$(`${selector} li`);
    let done = steps.length;
    const render = () =>
      steps.forEach((step, index) => step.classList.toggle("on", index < done));
    render();
    setInterval(() => {
      if (isStill()) done = steps.length;
      else done = done > steps.length ? 1 : done + 1;
      render();
    }, interval);
  }
  runChecklist("#steps", 1300);
  runChecklist("#gh", 1560);

  /* ---------- Project demos ---------- */

  const words = $("#toks");
  const picks = $$("#pick button");
  function highlight(pos) {
    words.classList.toggle("f", Boolean(pos));
    picks.forEach((pick) =>
      pick.setAttribute("aria-pressed", String(pick.dataset.pos === pos)),
    );
    [...words.children].forEach((word) =>
      word.classList.toggle("m", word.dataset.pos === pos),
    );
  }
  picks.forEach((pick) =>
    pick.addEventListener("click", () => {
      const isActive = pick.getAttribute("aria-pressed") === "true";
      highlight(isActive ? null : pick.dataset.pos);
    }),
  );
  highlight("Verb");

  const dog = $("#dog");
  $("#kibs").innerHTML = Array.from({ length: 11 }, (_, index) => {
    const x = 166 + index * 5.4;
    const y = 127 - Math.sin((index / 10) * Math.PI) * 9;
    return `<circle class="kib" style="animation-delay:${index * 0.07}s" cx="${x}" cy="${y}" r="5"/>`;
  }).join("");
  dog.classList.add("fed");
  $("#feed").addEventListener("click", () => {
    dog.classList.remove("fed");
    void dog.offsetWidth; // Restarts the CSS animation.
    dog.classList.add("fed");
  });

  $("#rain").innerHTML = [92, 114, 136, 158, 180]
    .map(
      (x, index) =>
        `<path class="drop" style="animation-delay:-${(index * 0.37) % 1.5}s" d="M${x} 136l-5 14"/>`,
    )
    .join("");

  // The 21 hand landmarks, in MediaPipe's order.
  const landmarks = [
    [118, 198],
    [90, 183],
    [70, 160],
    [56, 138],
    [43, 120],
    [92, 118],
    [84, 86],
    [80, 65],
    [77, 46],
    [115, 112],
    [114, 76],
    [114, 53],
    [114, 31],
    [137, 117],
    [143, 83],
    [146, 61],
    [149, 42],
    [157, 130],
    [170, 105],
    [178, 89],
    [185, 73],
  ];
  const palm = [0, 1, 5, 9, 13, 17, 0];
  const curls = [14, -9, -3, 5, 11];
  const bones = (points, attributes) =>
    `<path d="M${points.map((point) => landmarks[point]).join("L")}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${attributes}/>`;
  const joint = (point) =>
    `<circle cx="${landmarks[point][0]}" cy="${landmarks[point][1]}" r="5" fill="${PEACH}"/>`;
  const fingers = curls.map((curl, index) => {
    const points = [1, 2, 3, 4].map((offset) => index * 4 + offset);
    const origin = `${landmarks[points[0]].join("px ")}px`;
    return (
      `<g class="finger" style="--r:${curl}deg;transform-origin:${origin};animation-delay:${index * 0.13}s">` +
      bones(points, 'stroke="#26344a" stroke-width="20"') +
      bones(points, 'stroke="#f5f4f0" stroke-width="3"') +
      points.map(joint).join("") +
      "</g>"
    );
  });
  $("#handsvg").innerHTML =
    bones(palm, 'stroke="#26344a" stroke-width="22" style="fill:#26344a"') +
    fingers.join("") +
    bones(palm, 'stroke="#f5f4f0" stroke-width="3"') +
    joint(0);

  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("play");
      observer.disconnect();
    },
    { threshold: 0.35 },
  ).observe($(".zscreen"));

  /* ---------- Pointer: card light and the ghost's eyes ---------- */

  const ghost = $("#ghost");
  addEventListener(
    "pointermove",
    (event) => {
      const card = event.target.closest?.(".card");
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--x", `${event.clientX - box.left}px`);
        card.style.setProperty("--y", `${event.clientY - box.top}px`);
      }
      if (isOnScreen(ghost)) {
        const box = ghost.getBoundingClientRect();
        const angle = Math.atan2(
          event.clientY - box.top - box.height * 0.35,
          event.clientX - box.left - box.width / 2,
        );
        ghost.style.setProperty("--ex", `${Math.cos(angle) * 4}px`);
        ghost.style.setProperty("--ey", `${Math.sin(angle) * 5}px`);
      }
    },
    { passive: true },
  );

  /* ---------- Experience line ---------- */

  const jobs = $("#jobs");
  const roles = $$("#jobs article");
  function traceExperience() {
    const box = jobs.getBoundingClientRect();
    const line = innerHeight * 0.62;
    const progress = Math.min(1, Math.max(0, (line - box.top) / box.height));
    jobs.style.setProperty("--p", progress);
    roles.forEach((role) =>
      role.classList.toggle("on", role.getBoundingClientRect().top + 48 < line),
    );
  }
  addEventListener("scroll", traceExperience, { passive: true });
  traceExperience();

  /* ---------- Copy address ---------- */

  $("#copy").addEventListener("click", async () => {
    const label = $("#copy span");
    try {
      await navigator.clipboard.writeText(EMAIL);
      label.textContent = "Copied";
    } catch (_error) {
      label.textContent = "Select the address to copy";
    }
    setTimeout(() => (label.textContent = "Copy address"), 1800);
  });

  /* ---------- Light behind fluted glass ---------- */
  // Without WebGL the canvas keeps its CSS gradient.

  const vertexShader =
    "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fragmentShader = `precision highp float;
uniform vec2 uSize;
uniform float uPointer, uTime, uGlow, uRibs;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 light(vec2 p){ // the scene behind the glass: a glowing wave that rises from below
  float t=uTime*.11;float w=noise(vec2(p.x*1.25+t,t*.8))*.75+noise(vec2(p.x*2.7-t*1.4,t+4.))*.32;
  float d=abs(p.x-uPointer);float top=.02+w*.66+uGlow*.16+.15*exp(-d*d*3.5)-.17*exp(-p.x*p.x*1.5);
  float y=p.y-top;float b=smoothstep(.36,-.42,y);
  vec3 c=mix(vec3(.020,.024,.034),vec3(.05,.17,.55),smoothstep(0.,.42,b));
  c=mix(c,vec3(.30,.58,1.),smoothstep(.36,.66,b));c=mix(c,vec3(.93,.93,.95),smoothstep(.62,.80,b));
  c=mix(c,vec3(1.,.63,.42),smoothstep(.78,.95,b));c=mix(c,vec3(.80,.27,.12),smoothstep(.95,1.02,b)*.7);
  return c*(.80+.35*noise(vec2(p.x*3.+t*2.,p.y*2.-t)));}
void main(){vec2 q=gl_FragCoord.xy/uSize;float a=uSize.x/uSize.y;vec2 p=vec2((q.x-.5)*a,q.y);
  float N=uRibs,f=fract(q.x*N),x=f*2.-1.;              // one rib of glass
  float bend=x*abs(x)*.17+x*.05;vec3 c;
  c.r=light(p+vec2(bend*1.06,x*x*.035)).r;c.g=light(p+vec2(bend,x*x*.035)).g;c.b=light(p+vec2(bend*.93,x*x*.035)).b;
  c*=.70+.42*sqrt(max(0.,1.-x*x*.92));             // the rib is darker at its edges
  c+=c*pow(max(0.,1.-abs(x+.52)*3.2),2.)*.42;      // and has one bright line
  c+=(hash(gl_FragCoord.xy+fract(uTime))-.5)*.035;
  gl_FragColor=vec4(c,1);}`;

  function createGlass(canvas, index) {
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return null;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexShader],
      [gl.FRAGMENT_SHADER, fragmentShader],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Glass shader failed:", gl.getProgramInfoLog(program));
      return null;
    }
    gl.useProgram(program);

    // One triangle that covers the whole canvas.
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name) => gl.getUniformLocation(program, name);
    const [size, pointer, time, glowing, ribs] = [
      "uSize",
      "uPointer",
      "uTime",
      "uGlow",
      "uRibs",
    ].map(uniform);

    return (seconds, pointerX) => {
      if (!isOnScreen(canvas)) return;
      const density = Math.min(devicePixelRatio || 1, 1.25);
      const width = Math.round(canvas.clientWidth * density);
      const height = Math.round(canvas.clientHeight * density);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(size, width, height);
      gl.uniform1f(pointer, pointerX);
      gl.uniform1f(time, seconds + index * 40);
      gl.uniform1f(glowing, glow + index * 0.35);
      gl.uniform1f(ribs, Math.max(9, Math.round(canvas.clientWidth / 46)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  }

  const glasses = $$("canvas.glass").map(createGlass).filter(Boolean);
  let pointerX = 0.35;
  let pointerTarget = 0.35;
  let clock = 20;
  let lastFrame = 0;
  addEventListener(
    "pointermove",
    (event) => {
      pointerTarget =
        ((event.clientX / innerWidth - 0.5) * innerWidth) / innerHeight;
    },
    { passive: true },
  );

  function drawGlass(now) {
    if (!isStill()) {
      clock += Math.min(0.1, (now - lastFrame) / 1000);
      pointerX += (pointerTarget - pointerX) * 0.04;
      glow *= 0.985;
    } else {
      glow = 0;
    }
    lastFrame = now;
    glasses.forEach((draw) => draw(clock, pointerX));
    // When motion is off, a slow redraw still follows scrolling and resizing.
    if (isStill()) setTimeout(() => requestAnimationFrame(drawGlass), 250);
    else requestAnimationFrame(drawGlass);
  }
  if (glasses.length) requestAnimationFrame(drawGlass);
})();
