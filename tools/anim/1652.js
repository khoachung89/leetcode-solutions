const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1652, Defuse the Bomb. Every cell uses a window of the same length, shifted by one. So drop one number, add one number, instead of adding everything again. Viewers play, pause, step or scrub, switch language, change speed and try random circles of 4 to 7 numbers, k from −3 to 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 7, 1, 4, 2], 3] },
    ex1: { name: ["k âm: nhìn về trước", "Negative k: look back"], input: [[2, 4, 9, 3], -2] },
    ex2: { name: ["k bằng 0", "k is 0"], input: [[1, 2, 3, 4], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7); return [arr(n, () => r(1, 9)), r(-3, 3)];
  },
  code: [
    "if k == 0: return [0] * n",
    "start = 1 if k > 0 else n + k",
    "window = sum of |k| cells from start   # circular",
    "for i in range(n):",
    "    res[i] = window",
    "    window -= code[(start + i) % n]",
    "    window += code[(start + i + abs(k)) % n]",
    "return res",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = Math.abs(k), s0 = k > 0 ? 1 : n + k, S = [], answer = Array(n).fill(0), toy = n <= 9; if (k) { let w = 0; for (let j = 0; j < L; j++) w += A[(s0 + j) % n]; for (let i = 0; i < n; i++) { answer[i] = w; const o = (s0 + i) % n, a = (s0 + i + L) % n; S.push({ i, w, win: Array.from({ length: L }, (_, j) => (s0 + i + j) % n), o, a }); w += A[a] - A[o]; } }
    A.forEach((_, i) => { let v = 0; for (let j = 1; j <= L; j++) v += A[(((k > 0 ? i + j : i - j) % n) + n) % n]; if (v !== answer[i]) throw new Error("differs from adding directly"); }); const M = (v) => String(v).replace("-", "−"), J = answer.slice(0, 8).join(", ") + (n > 8 ? ", …" : ""), wr = A.map((_, i) => { let v = 0; for (let j = 1; j <= L; j++) v += A[k > 0 ? i + j : i - j] || 0; return v; }), bi = k > 0 ? n - 1 : 0;
    push(0, ["Thay mỗi số bằng tổng các số cạnh nó", "Replace each number by a sum of its neighbours"], k > 0 ? [`k = ${k}: tổng <b>${L} số ngay sau</b>. Các số xếp thành <b>vòng</b>: sau số cuối là số đầu.`, `k = ${k}: the sum of the <b>next ${L} number${es(L)}</b>. The numbers form a <b>circle</b>: after the last comes the first.`] : k ? [`k = ${M(k)}: tổng <b>${L} số ngay trước</b>. Các số xếp thành <b>vòng</b>.`, `k = ${M(k)}: the sum of the <b>previous ${L} number${es(L)}</b>. The numbers form a <b>circle</b>.`] : ["k = 0: mọi số đều thành <b>0</b>.", "k = 0: every number becomes <b>0</b>."], {});
    push(0, ["Kết quả", "The result"], [`${J}.`, `${J}.`], { upto: n, all: true });
    push(1, k ? ["Quên rằng đây là vòng tròn?", "Forget that it is a circle?"] : ["Cứ chạy cửa sổ khi k = 0?", "Run the window even when k = 0?"], k ? [`Ở ô ${num(bi)}, nếu dừng ở mép thì được <b>${num(wr[bi])}</b> thay vì ${num(answer[bi])}. Phải dùng chỉ số <b>chia dư cho ${num(n)}</b>.`, `At cell ${numE(bi)}, stopping at the edge gives <b>${numE(wr[bi])}</b>, not ${numE(answer[bi])}. Take the index <b>modulo ${numE(n)}</b>.`] : ["Cửa sổ rỗng, không có đầu cũng không có cuối. Trả về toàn 0 ngay cho gọn.", "The window is empty, with no start and no end. Simply return all zeros."], k ? { red: bi } : {});
    push(1, k ? ["Cửa sổ chỉ dịch một ô", "The window moves by one cell"] : ["Khi k khác 0: cửa sổ trượt", "When k is not 0: a sliding window"], [`Sang ô kế tiếp, cửa sổ <b>bỏ một số</b> và <b>thêm một số</b>. ${L > 1 ? `Khỏi cộng lại cả ${L} số.` : "Khỏi cộng lại từ đầu."}`, `For the next cell the window <b>drops one number</b> and <b>adds one</b>. ${L > 1 ? `No need to add all ${L} again.` : "No need to add from scratch."}`], {});
    if (toy && k) S.forEach((e, q) => { const p = S[q - 1]; push(2, p ? [`Ô ${num(e.i)}: ${num(p.w)} − ${num(A[p.o])} + ${num(A[p.a])} = ${num(e.w)}`, `Cell ${numE(e.i)}: ${numE(p.w)} − ${numE(A[p.o])} + ${numE(A[p.a])} = ${numE(e.w)}`] : [`Ô 0: ${e.win.map((j) => num(A[j])).join(" + ")}${L > 1 ? ` = ${num(e.w)}` : ""}`, `Cell 0: ${e.win.map((j) => numE(A[j])).join(" + ")}${L > 1 ? ` = ${numE(e.w)}` : ""}`], p ? [`Bỏ ${num(A[p.o])}, thêm ${num(A[p.a])}.`, `Drop ${numE(A[p.o])}, add ${numE(A[p.a])}.`] : ["Chỉ lần này phải cộng đủ cả cửa sổ.", "Only this once is the whole window added up."], { i: e.i, win: e.win, out: p ? p.o : -1, upto: e.i + 1, lines: p ? [3, 4, 5, 6] : [1, 2, 3, 4] }); });
    else push(2, k ? ["Trượt cửa sổ quanh vòng", "Slide the window around"] : ["Trả về toàn 0", "Return all zeros"], [`${num(n)} số.`, `${numE(n)} numbers.`], { upto: k ? undefined : n, lines: k ? [3, 4, 5, 6] : [0] });
    end([`${J}.`, `${J}.`], ["Mỗi ô một phép trừ, một phép cộng: <b>O(n)</b>.", "One subtraction and one addition per cell: <b>O(n)</b>."], ["Cửa sổ <b>cùng độ dài</b> thì trượt: bỏ một, thêm một. Mảng vòng thì lấy chỉ số <b>chia dư</b>.", "Windows of the <b>same length</b> slide: drop one, add one. For circular arrays take the index <b>modulo n</b>."], { upto: n, all: true });
    return { answer, steps, A, n, k, toy, L };
  },

  draw(st, g, { A, n, k, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(vòng lớn, không vẽ)", "(circle too large to draw)"]); else {
      const R = 74, Rx = Math.min(96, W / 2 - 60), cx = W / 2, cy = y + R + 22, P = (i, f) => { const t = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Rx * f * Math.cos(t), cy + R * f * Math.sin(t)]; };
      for (let i = 0; i < n; i++) { const a = P(i, 1), b = P((i + 1) % n, 1); g.line("e" + i, a[0], a[1], b[0], b[1], { c: "line", w: 2, layer: 0 }); }
      A.forEach((v, i) => { const [x, Y] = P(i, 1); g.box("v" + i, x, Y, 34, 34, { t: v, size: 17, bold: true, r: 17, ...look(i === st.red ? "red#" : i === st.i ? "g1#" : st.win && st.win.includes(i) ? "g2#" : i === st.out ? "red" : "g0") }); });
      if (st.i !== undefined) g.text("w", cx, cy, String(answer[st.i]), { size: 24, bold: true, c: "g2" });
      y = cy + R + 24; note("h", ["kết quả", "result"], { size: 13 }); cells("r", answer.map((v, i) => (st.upto !== undefined && i < st.upto ? v : "")), (v, i) => (v === "" ? "line~" : i === st.i ? "g1#" : "g2"), { h: 30, max: 46 });
    }
    if (st.done) ans(answer.length <= 7 ? "[" + answer.join(", ") + "]" : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
