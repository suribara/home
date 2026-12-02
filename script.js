/**
 * 수리바라 사이트 링크 설정
 * 추후 링크를 연결하려면 아래 빈 문자열("")에 주소(예: "https://...")를 입력하세요.
 */
const SITE_CONFIG = {
  // 오픈채팅 주소 (예: "https://open.kakao.com/...")를 입력하면 과외 문의 창 안에 바로 링크가 표시됩니다.
  openChatUrl: "https://open.kakao.com/o/s78aSCZi",
  pdfUrl: "",
};

function initTutoringView() {
  const trigger = document.getElementById("item-tutoring");
  const backBtn = document.getElementById("tutoring-back");
  const viewHome = document.getElementById("view-home");
  const viewTutoring = document.getElementById("view-tutoring");
  const openChatSlot = document.getElementById("openchat-slot");
  if (!trigger || !viewHome || !viewTutoring) return;

  if (openChatSlot) {
    const cleanUrl = (SITE_CONFIG.openChatUrl || "").trim();
    openChatSlot.innerHTML = "";
    if (cleanUrl) {
      const link = document.createElement("a");
      link.className = "openchat-link";
      link.href = cleanUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "오픈채팅방 주소 ›";
      openChatSlot.appendChild(link);
    } else {
      const pending = document.createElement("span");
      pending.className = "openchat-pending";
      pending.textContent = "준비 중";
      openChatSlot.appendChild(pending);
    }
  }

  let enteredFromHome = false;

  const applyRoute = () => {
    const showTutoring = window.location.hash === "#tutoring";
    viewHome.hidden = showTutoring;
    viewTutoring.hidden = !showTutoring;
    const pageEl = document.querySelector(".page");
    if (pageEl) {
      pageEl.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  };

  trigger.addEventListener("click", () => {
    enteredFromHome = true;
    if (window.location.hash !== "#tutoring") {
      window.location.hash = "tutoring";
    } else {
      applyRoute();
    }
  });

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (enteredFromHome) {
        enteredFromHome = false;
        window.history.back();
      } else {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
        applyRoute();
      }
    });
  }

  window.addEventListener("hashchange", applyRoute);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !viewTutoring.hidden && backBtn) {
      backBtn.click();
    }
  });

  applyRoute();
}

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

function bindMenuItem(elementId, url, pendingMessage) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const cleanUrl = (url || "").trim();

  if (cleanUrl) {
    const link = document.createElement("a");
    link.id = el.id;
    link.className = "item-card is-ready";
    link.href = cleanUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = el.innerHTML;

    const badge = link.querySelector(".item-badge");
    if (badge) {
      badge.remove();
    }

    el.replaceWith(link);
  } else {
    el.addEventListener("click", () => {
      showToast(pendingMessage);
    });
  }
}

/* ============================================================================
 * Outer Margin Floating Formulas & 3D Topological / Geometric Wireframes
 * ========================================================================== */

const MATH_FORMULAS = [
  // Foundational · Calculus · Linear Algebra
  "e^{iπ} + 1 = 0",
  "lim_{x→0} sin(x)/x = 1",
  "∑_{n=1}^{∞} 1/n^2 = π^2/6",
  "∫_{-∞}^{∞} e^{-x^2} dx = √π",
  "det(A - λI) = 0",
  "∫_a^b f'(x) dx = f(b) - f(a)",
  // Differential Geometry & Physics
  "∫_M dω = ∫_{∂M} ω",
  "∫_M K dA = 2π χ(M)",
  "∇ × E = -∂B/∂t",
  // Homology & Homological Algebra
  "∂ ∘ ∂ = 0",
  "H_n(C_•) = ker ∂_n / im ∂_{n+1}",
  "0 → A → B → C → 0",
  "Ext_R^n(M, N)",
  "Tor_n^R(M, N)",
  // Algebraic Topology
  "π_1(S^1) ≅ ℤ",
  "π_1(T^2) ≅ ℤ × ℤ",
  "χ(M) = ∑ (-1)^k β_k",
  "H^k_{dR}(M) ≅ H^k(M; ℝ)",
  "S^1 → S^3 → S^2",
  // Algebraic Geometry
  "Spec(A)",
  "Proj(S)",
  "H^p(X, ℱ)",
  "𝒪_{X,x}",
  "Pic(X) ≅ H^1(X, 𝒪_X^*)",
  "ℓ(D) - ℓ(K - D) = deg(D) + 1 - g",
];

function parseFormulaTokens(expr) {
  const tokens = [];
  let i = 0;
  let buffer = "";

  const flushText = () => {
    if (buffer) {
      tokens.push({ kind: "normal", text: buffer });
      buffer = "";
    }
  };

  while (i < expr.length) {
    const ch = expr[i];
    if ((ch === "^" || ch === "_") && i + 1 < expr.length) {
      flushText();
      const kind = ch === "^" ? "sup" : "sub";
      i += 1;
      if (expr[i] === "{") {
        const closeIdx = expr.indexOf("}", i + 1);
        if (closeIdx !== -1) {
          tokens.push({ kind, text: expr.slice(i + 1, closeIdx) });
          i = closeIdx + 1;
        } else {
          tokens.push({ kind, text: expr.slice(i + 1) });
          i = expr.length;
        }
      } else {
        tokens.push({ kind, text: expr[i] });
        i += 1;
      }
    } else {
      buffer += ch;
      i += 1;
    }
  }
  flushText();
  return tokens;
}

function measureFormulaWidth(ctx, tokens, fontSize) {
  const baseFont = `italic ${fontSize}px Georgia, "Times New Roman", serif`;
  const scriptFont = `italic ${(fontSize * 0.66).toFixed(2)}px Georgia, "Times New Roman", serif`;
  let total = 0;

  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    ctx.font = t.kind === "normal" ? baseFont : scriptFont;
    total += ctx.measureText(t.text).width;
  }
  return total;
}

function drawFormula(ctx, tokens, x, y, angle, fontSize, alpha) {
  const baseFont = `italic ${fontSize}px Georgia, "Times New Roman", serif`;
  const scriptFont = `italic ${(fontSize * 0.66).toFixed(2)}px Georgia, "Times New Roman", serif`;
  const totalWidth = measureFormulaWidth(ctx, tokens, fontSize);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = `rgba(24, 24, 24, ${alpha.toFixed(3)})`;
  ctx.textBaseline = "middle";

  let cursorX = -totalWidth * 0.5;
  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    let offsetY = 0;
    if (t.kind === "normal") {
      ctx.font = baseFont;
    } else {
      ctx.font = scriptFont;
      offsetY = t.kind === "sup" ? -fontSize * 0.34 : fontSize * 0.28;
    }
    ctx.fillText(t.text, cursorX, offsetY);
    cursorX += ctx.measureText(t.text).width;
  }

  ctx.restore();
}

/* --- 3D Parametric & Polyhedral Wireframe Mesh Builders --- */

function buildParametricSurface(uSteps, vSteps, uMax, vMax, fn, closedU, closedV) {
  const vertices = [];
  const edges = [];

  for (let i = 0; i < uSteps; i += 1) {
    const u = (i / (closedU ? uSteps : uSteps - 1)) * uMax;
    for (let j = 0; j < vSteps; j += 1) {
      const v = (j / (closedV ? vSteps : vSteps - 1)) * vMax;
      vertices.push(fn(u, v));
    }
  }

  const idx = (i, j) => i * vSteps + j;

  for (let i = 0; i < uSteps; i += 1) {
    const nextI = i + 1 < uSteps ? i + 1 : closedU ? 0 : -1;
    for (let j = 0; j < vSteps; j += 1) {
      const nextJ = j + 1 < vSteps ? j + 1 : closedV ? 0 : -1;
      if (nextI !== -1) {
        edges.push([idx(i, j), idx(nextI, j)]);
      }
      if (nextJ !== -1) {
        edges.push([idx(i, j), idx(i, nextJ)]);
      }
    }
  }

  return { vertices, edges };
}

function buildTorus(uSteps = 14, vSteps = 10) {
  const R = 0.72;
  const r = 0.31;
  return buildParametricSurface(
    uSteps,
    vSteps,
    Math.PI * 2,
    Math.PI * 2,
    (u, v) => [
      (R + r * Math.cos(v)) * Math.cos(u),
      (R + r * Math.cos(v)) * Math.sin(u),
      r * Math.sin(v),
    ],
    true,
    true
  );
}

function buildKleinBottle(uSteps = 18, vSteps = 10) {
  // Figure-8 Klein bottle immersion in R^3
  const r = 1.9;
  const scale = 0.34;
  return buildParametricSurface(
    uSteps,
    vSteps,
    Math.PI * 2,
    Math.PI * 2,
    (u, v) => {
      const halfU = u * 0.5;
      const radial =
        r + Math.cos(halfU) * Math.sin(v) - Math.sin(halfU) * Math.sin(2 * v);
      return [
        radial * Math.cos(u) * scale,
        radial * Math.sin(u) * scale,
        (Math.sin(halfU) * Math.sin(v) + Math.cos(halfU) * Math.sin(2 * v)) * scale,
      ];
    },
    true,
    true
  );
}

function buildMobius(uSteps = 20, vSteps = 3) {
  const vertices = [];
  const edges = [];

  for (let i = 0; i < uSteps; i += 1) {
    const u = (i / uSteps) * Math.PI * 2;
    for (let j = 0; j < vSteps; j += 1) {
      const v = -0.34 + (j / (vSteps - 1)) * 0.68;
      const r = 0.76 + v * Math.cos(u * 0.5);
      vertices.push([
        r * Math.cos(u),
        r * Math.sin(u),
        v * Math.sin(u * 0.5),
      ]);
    }
  }

  for (let i = 0; i < uSteps; i += 1) {
    const nextI = (i + 1) % uSteps;
    const flip = i + 1 === uSteps;
    for (let j = 0; j < vSteps; j += 1) {
      const targetJ = flip ? vSteps - 1 - j : j;
      edges.push([i * vSteps + j, nextI * vSteps + targetJ]);
      if (j + 1 < vSteps) {
        edges.push([i * vSteps + j, i * vSteps + j + 1]);
      }
    }
  }

  return { vertices, edges };
}

function buildTrefoil(steps = 48) {
  const vertices = [];
  const edges = [];
  const scale = 0.28;

  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    vertices.push([
      (Math.sin(t) + 2 * Math.sin(2 * t)) * scale,
      (Math.cos(t) - 2 * Math.cos(2 * t)) * scale,
      -Math.sin(3 * t) * scale,
    ]);
    edges.push([i, (i + 1) % steps]);
  }

  return { vertices, edges };
}

function buildSaddle(grid = 7) {
  const vertices = [];
  const edges = [];
  const range = 0.85;

  for (let i = 0; i < grid; i += 1) {
    const x = -range + (i / (grid - 1)) * (range * 2);
    for (let j = 0; j < grid; j += 1) {
      const y = -range + (j / (grid - 1)) * (range * 2);
      const z = (x * x - y * y) * 0.7;
      vertices.push([x, y, z]);
    }
  }

  for (let i = 0; i < grid; i += 1) {
    for (let j = 0; j < grid; j += 1) {
      const idx = i * grid + j;
      if (i + 1 < grid) edges.push([idx, (i + 1) * grid + j]);
      if (j + 1 < grid) edges.push([idx, i * grid + (j + 1)]);
    }
  }

  return { vertices, edges };
}

function buildOctahedron() {
  const s = 0.92;
  const vertices = [
    [s, 0, 0],
    [-s, 0, 0],
    [0, s, 0],
    [0, -s, 0],
    [0, 0, s],
    [0, 0, -s],
  ];
  const edges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ];
  return { vertices, edges };
}

function buildCube() {
  const s = 0.64;
  const vertices = [
    [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
    [-s, -s, s],  [s, -s, s],  [s, s, s],  [-s, s, s],
  ];
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  return { vertices, edges };
}

function drawMesh(ctx, mesh, cx, cy, scale, rx, ry, rz, baseAlpha) {
  const cosX = Math.cos(rx), sinX = Math.sin(rx);
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const cosZ = Math.cos(rz), sinZ = Math.sin(rz);

  const projected = new Array(mesh.vertices.length);
  for (let i = 0; i < mesh.vertices.length; i += 1) {
    const [vx, vy, vz] = mesh.vertices[i];

    // Rotate X
    const y1 = vy * cosX - vz * sinX;
    const z1 = vy * sinX + vz * cosX;
    // Rotate Y
    const x2 = vx * cosY + z1 * sinY;
    const z2 = -vx * sinY + z1 * cosY;
    // Rotate Z
    const x3 = x2 * cosZ - y1 * sinZ;
    const y3 = x2 * sinZ + y1 * cosZ;

    const perspective = 3.2 / (3.2 - z2);
    projected[i] = [
      cx + x3 * scale * perspective,
      cy + y3 * scale * perspective,
      z2,
    ];
  }

  ctx.save();
  ctx.lineWidth = 0.95;
  ctx.lineCap = "round";

  for (let i = 0; i < mesh.edges.length; i += 1) {
    const [aIdx, bIdx] = mesh.edges[i];
    const a = projected[aIdx];
    const b = projected[bIdx];
    const zAvg = (a[2] + b[2]) * 0.5;
    const depthFactor = Math.max(0.35, Math.min(1.15, 0.75 + zAvg * 0.38));
    const edgeAlpha = baseAlpha * depthFactor;

    ctx.strokeStyle = `rgba(24, 24, 24, ${edgeAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  }

  ctx.restore();
}

function initOuterMathField() {
  const canvas = document.getElementById("bg-math");
  const pageEl = document.querySelector(".page");
  if (!canvas || !pageEl) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shapes = [
    buildTorus(),
    buildKleinBottle(),
    buildMobius(),
    buildTrefoil(),
    buildSaddle(),
    buildOctahedron(),
    buildCube(),
  ];
  const parsedFormulas = MATH_FORMULAS.map((expr) => parseFormulaTokens(expr));

  let width = 0;
  let height = 0;
  let leftWingMax = 0;
  let rightWingMin = 0;
  let items = [];
  let rafId = 0;
  let lastTime = 0;
  let resizeTimer = null;

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function createItem(wing, index, cols, rows) {
    const isShape = index % 3 === 1;
    const padX = 18;
    const wingWidth = wing === "left" ? leftWingMax : width - rightWingMin;
    const usableMin = wing === "left" ? padX : rightWingMin + padX;
    const usableMax =
      wing === "left"
        ? Math.max(usableMin + 10, leftWingMax - padX)
        : Math.max(usableMin + 10, width - padX);

    const col = index % cols;
    const row = Math.floor(index / cols);
    const cellWidth = (usableMax - usableMin) / Math.max(1, cols);
    const cellHeight = height / Math.max(1, rows);

    const x =
      usableMin +
      (col + 0.5) * cellWidth +
      randomBetween(-cellWidth * 0.34, cellWidth * 0.34);
    const y =
      (row + 0.5) * cellHeight +
      randomBetween(-cellHeight * 0.34, cellHeight * 0.34);

    if (isShape) {
      const maxScale = Math.min(44, Math.max(24, wingWidth * 0.14));
      return {
        kind: "shape",
        wing,
        mesh: shapes[Math.floor(Math.random() * shapes.length)],
        x,
        y,
        vy: -randomBetween(6, 13),
        vxAmp: randomBetween(3, 9),
        vxFreq: randomBetween(0.25, 0.55),
        phase: randomBetween(0, Math.PI * 2),
        scale: randomBetween(maxScale * 0.72, maxScale),
        rx: randomBetween(0, Math.PI * 2),
        ry: randomBetween(0, Math.PI * 2),
        rz: randomBetween(0, Math.PI * 2),
        vrx: randomBetween(-0.22, 0.22) || 0.12,
        vry: randomBetween(-0.26, 0.26) || -0.15,
        vrz: randomBetween(-0.14, 0.14),
        alpha: randomBetween(0.14, 0.2),
      };
    }

    const fontSize = Math.min(18, Math.max(13, wingWidth * 0.048));
    return {
      kind: "formula",
      wing,
      tokens: parsedFormulas[Math.floor(Math.random() * parsedFormulas.length)],
      x,
      y,
      vy: -randomBetween(5, 11),
      vxAmp: randomBetween(2, 7),
      vxFreq: randomBetween(0.2, 0.45),
      phase: randomBetween(0, Math.PI * 2),
      angle: randomBetween(-0.18, 0.18),
      fontSize: randomBetween(fontSize * 0.88, fontSize * 1.12),
      alpha: randomBetween(0.14, 0.22),
    };
  }

  function setupScene() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = pageEl.getBoundingClientRect();
    leftWingMax = Math.max(0, rect.left);
    rightWingMin = Math.min(width, rect.right);

    const minWing = Math.min(leftWingMax, width - rightWingMin);
    if (minWing < 56) {
      items = [];
      ctx.clearRect(0, 0, width, height);
      return;
    }

    const perWing = Math.max(14, Math.min(34, Math.floor((minWing * height) / 18000)));
    const cols = Math.max(2, Math.round(minWing / 150));
    const rows = Math.ceil(perWing / cols);
    const nextItems = [];
    for (let i = 0; i < perWing; i += 1) {
      nextItems.push(createItem("left", i, cols, rows));
      nextItems.push(createItem("right", i, cols, rows));
    }
    items = nextItems;
  }

  function renderFrame(now) {
    if (!items.length) return;

    const dt = lastTime ? Math.min(0.05, (now - lastTime) * 0.001) : 0;
    lastTime = now;
    const elapsed = now * 0.001;

    ctx.clearRect(0, 0, width, height);

    const marginWrap = 70;
    const fadeBand = 90;

    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];

      if (!reducedMotion && dt > 0) {
        item.y += item.vy * dt;
        if (item.y < -marginWrap) {
          item.y = height + marginWrap;
        }
        if (item.kind === "shape") {
          item.rx += item.vrx * dt;
          item.ry += item.vry * dt;
          item.rz += item.vrz * dt;
        }
      }

      const edgeFadeTop = Math.min(1, Math.max(0, (item.y + marginWrap * 0.5) / fadeBand));
      const edgeFadeBottom = Math.min(
        1,
        Math.max(0, (height - item.y + marginWrap * 0.5) / fadeBand)
      );
      const effectiveAlpha = item.alpha * Math.min(edgeFadeTop, edgeFadeBottom);
      if (effectiveAlpha <= 0.005) continue;

      const bobX = reducedMotion
        ? 0
        : Math.sin(elapsed * item.vxFreq + item.phase) * item.vxAmp;
      const drawX = item.x + bobX;

      if (item.kind === "shape") {
        drawMesh(
          ctx,
          item.mesh,
          drawX,
          item.y,
          item.scale,
          item.rx,
          item.ry,
          item.rz,
          effectiveAlpha
        );
      } else {
        drawFormula(
          ctx,
          item.tokens,
          drawX,
          item.y,
          item.angle,
          item.fontSize,
          effectiveAlpha
        );
      }
    }
  }

  function tick(now) {
    renderFrame(now);
    if (!reducedMotion && items.length && !document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function startLoop() {
    window.cancelAnimationFrame(rafId);
    lastTime = 0;
    if (!items.length) return;
    if (reducedMotion) {
      renderFrame(0);
    } else if (!document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  setupScene();
  startLoop();

  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      setupScene();
      startLoop();
    }, 150);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else {
      startLoop();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTutoringView();
  bindMenuItem("item-pdf", SITE_CONFIG.pdfUrl, "자료실을 준비 중입니다.");
  initOuterMathField();
});
