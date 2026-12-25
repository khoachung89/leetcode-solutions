const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 838, Push Dominoes. A standing piece only cares about the nearest pushed piece on its left and on its right. So the row falls apart into gaps, and there are just four kinds of gap. Viewers play, pause, step or scrub, switch language, change speed and try random rows of up to fourteen dominoes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["..L.R...L..R.."] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [".L.R...LR..L.."] },
    ex1: { name: ["Một quân đẩy cả hàng", "One push for the whole row"], input: ["R......"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 14), () => "...LR"[r(0, 4)]).join("")];
  },
  code: [
    ["thêm L ảo trước đầu,     R ảo sau cuối", "add an imaginary L before the start,     and an R after the end"],
    ["với mỗi cặp chữ kề nhau     (bỏ qua các dấu chấm giữa chúng):", "for each two neighbouring letters     (skipping the dots between):"],
    ["    R … R hoặc L … L:     mọi quân giữa đổ cùng chiều đó", "    R … R or L … L:     all in between fall that way"],
    ["    R … L:     hai nửa đổ vào nhau,     lẻ thì quân chính giữa đứng yên", "    R … L:     both halves fall inward,     an odd middle one stands"],
    ["    L … R:     không quân nào đổ", "    L … R:     none of them falls"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, a = [...s], S = [], sm = n <= 14; let p = -1, pc = "L", cnt = 0; for (let j = 0; j <= n; j++) { const c = j < n ? s[j] : "R"; if (c === ".") continue; if (j - p > 1) { cnt++; const k = pc === c ? c : pc === "R" ? "in" : "no"; if (pc === c) for (let i = p + 1; i < j; i++) a[i] = c; else if (pc === "R") for (let l = p + 1, h = j - 1; l < h; l++, h--) { a[l] = "R"; a[h] = "L"; } if (sm) S.push({ p, j, k, m: j - p - 1, r: a.join("") }); } p = j; pc = c; } const answer = a.join(""), sec = (() => { let c = [...s], t = 0; if (n > 3000) return 0; for (;;) { const d = [...c]; let ch = false; for (let i = 0; i < n; i++) if (c[i] === ".") { const r = i > 0 && c[i - 1] === "R", l = i < n - 1 && c[i + 1] === "L"; if (r !== l) { d[i] = r ? "R" : "L"; ch = true; } } if (!ch) return t; c = d; t++; } })(), sh = (w) => (w.length > 16 ? w.slice(0, 15) + "…" : w);
    push(0, ["Hàng domino đổ về đâu?", "Which way do the dominoes fall?"], ["<b>L</b> bị đẩy sang trái, <b>R</b> sang phải, <b>dấu chấm</b> đang đứng. Mỗi giây quân đổ làm quân kế bên đổ theo. Bị đẩy <b>từ hai phía cùng lúc</b> thì vẫn đứng. Cuối cùng ra sao?", "<b>L</b> was pushed left, <b>R</b> right, a <b>dot</b> still stands. Each second a falling piece knocks over the next one. Pushed <b>from both sides at once</b>, it stays up. What is the end state?"], { r: s });
    push(0, ["Kết quả cuối cùng", "The end state"], [`<b>${sh(answer)}</b>.`, `<b>${sh(answer)}</b>.`], { r: answer });
    push(1, ["Mô phỏng từng giây?", "Simulate second by second?"], [`Ở đây phải quét cả hàng ${num(sec + 1)} lượt. Nhưng một quân R ở đầu hàng 100.000 quân thì cần tới 100.000 lượt: <b>10 tỉ</b> bước.`, `That is ${numE(sec + 1)} sweep${es(sec + 1)} here. But one R before 100,000 pieces needs 100,000 sweeps: <b>10 billion</b> steps.`], { r: s });
    push(2, ["Chỉ có hai quân gần nhất là quan trọng", "Only the two nearest pushes matter"], ["Quân đang đứng chỉ chịu quân bị đẩy <b>gần nhất bên trái</b> và <b>gần nhất bên phải</b>. Vậy tách hàng thành <b>từng khoảng chấm</b> giữa hai chữ. Hai mép thì thêm một chữ ảo đẩy ra ngoài.", "A standing piece feels only the <b>nearest push on its left</b> and <b>on its right</b>. So split the row into <b>gaps of dots</b> between two letters. At both ends add an imaginary letter pushing outwards."], { r: s, vt: 1, lines: [0] });
    if (sm) S.forEach((t) => { const A = t.p < 0 ? "L" : s[t.p], B = t.j >= n ? "R" : s[t.j]; push(2, [`${A} … ${B}: ${t.k === "in" ? "đổ vào nhau" : t.k === "no" ? "không ai đổ" : t.k === "R" ? "đổ hết sang phải" : "đổ hết sang trái"}`, `${A} … ${B}: ${t.k === "in" ? "they fall inward" : t.k === "no" ? "nobody falls" : t.k === "R" ? "all fall right" : "all fall left"}`], t.k === "in" ? [t.m === 1 ? "Quân ở giữa bị đẩy từ hai phía cùng lúc, nên đứng yên." : `Mỗi bên ${Math.floor(t.m / 2)} quân.${t.m % 2 ? " Quân chính giữa bị đẩy cùng lúc nên đứng yên." : ""}`, t.m === 1 ? "The one in between is pushed from both sides at once, so it stands." : `${Math.floor(t.m / 2)} on each side.${t.m % 2 ? " The middle one is pushed from both sides at once and stands." : ""}`] : t.k === "no" ? ["Hai lực quay lưng vào khoảng này.", "Both pushes point away from this gap."] : [`${t.m} quân đổ theo${t.p < 0 ? ", chữ L bên trái là chữ ảo" : t.j >= n ? ", chữ R bên phải là chữ ảo" : ""}.`, `${t.m} piece${es(t.m)} follow${t.m === 1 ? "s" : ""}${t.p < 0 ? "; the L on the left is imaginary" : t.j >= n ? "; the R on the right is imaginary" : ""}.`], { r: t.r, vt: 1, g: [t.p + 1, t.j - 1], ed: [t.p, t.j], lines: [1, t.k === "in" ? 3 : t.k === "no" ? 4 : 2] }); }); else push(2, ["Xét lần lượt từng khoảng", "Go through the gaps"], [`${num(cnt)} khoảng.`, `${numE(cnt)} gap${es(cnt)}.`], { r: s, lines: [1, 2, 3, 4] });
    if (sm && !S.length) push(2, ["Không có quân nào đang đứng", "Nobody is standing"], ["Mọi quân đều đã bị đẩy từ đầu.", "Every piece was pushed at the start."], { r: s, vt: 1, lines: [1] });
    end([`<b>${sh(answer)}</b>`, `<b>${sh(answer)}</b>`], ["Mỗi quân được ghi nhiều nhất một lần: <b>O(n)</b>.", "Each piece is written at most once: <b>O(n)</b>."], ["Tìm <b>cái gần nhất ở mỗi bên</b> rồi chia thành các đoạn độc lập. Thêm phần tử ảo ở mép để khỏi xét riêng.", "Find <b>the nearest thing on each side</b> and split into independent parts. Imaginary items at the ends remove the special cases."], { r: answer });
    return { answer, steps, s: sm ? s : "", n, sm, sh: sh(answer), answer };
  },

  draw(st, g, { s, n, sm, sh }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { const m = n + 2, u = Math.min(34, (W - 16) / m), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 86, h = 58, dx = Math.min(22, u * 0.82), col = (i, c) => (st.g && i >= st.g[0] && i <= st.g[1] ? (c === "." ? "g3" : "g1") : c === "L" ? "g0" : c === "R" ? "g2" : "soft"); g.line("fl", X(-1) - 10, yb + 3, X(n) + 10, yb + 3, { c: "ink", w: 2 }); [...st.r].forEach((c, i) => { const e = c === "." ? 0 : c === "L" ? -dx : dx, hh = c === "." ? h : h * 0.72; g.line("d" + i, X(i), yb, X(i) + e, yb - hh, { c: col(i, c), w: Math.min(8, u * 0.3), layer: 1 }); g.text("t" + i, X(i), yb + 18, c === "." ? "·" : c, { size: 16, bold: s[i] !== ".", c: col(i, c) }); }); [[-1, "L"], [n, "R"]].forEach(([i, c], k) => { const on = st.vt; g.text("v" + k, X(i), yb + 18, on ? c : " ", { size: 14, c: st.ed && st.ed[k] === i ? "g1" : "soft" }); if (on) g.line("vd" + k, X(i), yb, X(i) + (k ? 1 : -1) * dx * 0.5, yb - h * 0.72, { c: "line", w: 3, dash: true, layer: 0 }); }); if (st.ed) st.ed.forEach((i, k) => g.text("e" + k, X(i), yb + 34, "▲", { size: 12, c: "g1" })); y = yb + 48; note("lg", st.vt ? ["nét đứt: hai chữ ảo ở mép", "dashed: the imaginary letters at the ends"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans(sh);
    g.text("floor", 0, y, "");
  },
};
