const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1780, Check if Number is a Sum of Powers of Three. Base 3 writing is unique, so using each power at most once means every digit is 0 or 1. Read the digits by dividing by 3 and stop at a 2. Viewers play, pause, step or scrub, switch language, change speed and try random whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [112] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12] },
    ex1: { name: ["Có một chữ số 2", "One digit is 2"], input: [21] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, r(0, 1) ? 130 : 800)];
  },
  code: [
    ["khi n > 0:", "while n > 0:"],
    ["    n chia 3 dư 2:     trả về sai          (phải dùng hai lần)", "    n mod 3 is 2:     return false          (needed twice)"],
    ["    n = ⌊n / 3⌋", "    n = ⌊n / 3⌋"],
    ["trả về đúng", "return true"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const dg = []; for (let x = n; x > 0; x = Math.floor(x / 3)) dg.push(x % 3); const K = dg.length, ft = dg.indexOf(2), answer = ft < 0, S = []; let x = n; for (let i = 0; i < K; i++) { S.push({ i, x, r: x % 3, q: Math.floor(x / 3) }); if (x % 3 === 2) break; x = Math.floor(x / 3); } const pw = dg.map((_, i) => 3 ** i), used = dg.map((d, i) => [d, pw[i]]).filter((e) => e[0]).reverse(), sv = used.map((e) => (e[0] > 1 ? `2 × ${num(e[1])}` : num(e[1]))).join(" + "), se = used.map((e) => (e[0] > 1 ? `2 × ${numE(e[1])}` : numE(e[1]))).join(" + "), sm = K <= 8;
    push(0, [`${num(n)} có là tổng các lũy thừa 3 khác nhau?`, `Is ${numE(n)} a sum of distinct powers of 3?`], ["Các lũy thừa của 3 là <b>1, 3, 9, 27, 81, …</b> Mỗi số chỉ được dùng <b>nhiều nhất một lần</b>.", "The powers of 3 are <b>1, 3, 9, 27, 81, …</b> Each may be used <b>at most once</b>."], { all: 0 });
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], [`${num(n)} = ${sv}.${answer ? "" : " Có số phải dùng hai lần."}`, `${numE(n)} = ${se}.${answer ? "" : " One of them is needed twice."}`], { all: K });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`Có ${num(K)} lũy thừa không quá ${num(n)}, tức ${num(2 ** K)} cách chọn. Chạy được, nhưng <b>không cần</b>.`, `There ${K === 1 ? "is" : "are"} ${numE(K)} power${es(K)} up to ${numE(n)}, so ${numE(2 ** K)} choices. It works, but is <b>unnecessary</b>.`], { all: 0 });
    push(2, ["Đó chính là hệ cơ số 3", "That is simply base 3"], ["Mọi số viết theo cơ số 3 <b>chỉ có một cách</b>, chữ số 0, 1 hoặc 2. Chữ số 2 nghĩa là dùng hai lần. Các lũy thừa nhỏ hơn cộng hết lại vẫn không bù nổi.", "Every number has <b>exactly one</b> base 3 form, with digits 0, 1 or 2. A 2 means using a power twice, and all smaller powers together cannot make up for one."], { all: 0, lines: [0] });
    if (sm) S.forEach((q) => push(2, [`${num(q.x)} chia 3 dư ${q.r}`, `${numE(q.x)} mod 3 is ${q.r}`], q.r === 2 ? [`Chữ số 2: phải dùng <b>hai lần số ${num(pw[q.i])}</b>. Dừng, trả lời không.`, `A digit 2: <b>${numE(pw[q.i])} is needed twice</b>. Stop, the answer is no.`] : [q.r ? `Dùng số <b>${num(pw[q.i])}</b> một lần. Còn lại ${num(q.q)}.` : `Không dùng số ${num(pw[q.i])}. Còn lại ${num(q.q)}.`, q.r ? `Use <b>${numE(pw[q.i])}</b> once. ${numE(q.q)} remains.` : `Skip ${numE(pw[q.i])}. ${numE(q.q)} remains.`], { all: q.i + 1, i: q.i, x: q.x, q: q.q, lines: q.r === 2 ? [0, 1] : [0, 2] })); else push(2, ["Lấy từng chữ số", "Take the digits one by one"], [`Từ thấp lên cao: ${dg.slice(0, ft < 0 ? K : ft + 1).join(", ")}.`, `From low to high: ${dg.slice(0, ft < 0 ? K : ft + 1).join(", ")}.`], { all: ft < 0 ? K : ft + 1, lines: [0, 1, 2] });
    end(answer ? [`<b>Có</b>: ${sv} = ${num(n)}.`, `<b>Yes</b>: ${se} = ${numE(n)}.`] : [`<b>Không</b>: phải dùng hai lần số ${num(pw[ft])}.`, `<b>No</b>: ${numE(pw[ft])} would be needed twice.`], ["Mỗi vòng bỏ một chữ số: <b>O(log n)</b>.", "One digit goes per round: <b>O(log n)</b>."], ["“Mỗi lũy thừa dùng nhiều nhất một lần”? Nghĩ ngay tới <b>chữ số trong cơ số đó</b>.", "“Each power at most once”? Think of <b>the digits in that base</b>."], { all: answer ? K : ft + 1, lines: [answer ? 3 : 1] });
    return { answer, steps, dg, K, pv: pw.map((v) => num(v)), pe: pw.map((v) => numE(v)), sm, answer };
  },

  draw(st, g, { dg, K, pv, pe, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = Math.min(56, (W - 14) / K), X = (i) => W / 2 + ((K - 1) / 2 - i) * u, h = Math.min(30, u - 5), yb = y + 24 + 2 * 34, fs = u < 34 ? 11 : 14; if (!sm) { const rows = dg.map((d, i) => [d, i]).reverse(); cells("d", rows.map(([d, i]) => (i < st.all ? d : "")), (v) => (v === "" ? "line~" : v === 2 ? "red" : v ? "g1" : "g0"), { idx: false, max: 30, size: 15 }); note("b", ["(chữ số cơ số 3 của n)", "(base 3 digits of n)"]); } else { dg.forEach((d, i) => { const seen = i < st.all, now = st.i === i; for (let k = 0; k < 2; k++) { const f = seen && k < d; g.box(`b${i}_${k}`, X(i), yb - 17 - k * 34, u - 6, 30, { t: "", r: 6, c: f ? (d === 2 ? "red" : "g1") : "line", fill: f ? "tint" : "pane", dash: !f, on: now && f }); } g.text("p" + i, X(i), yb + 13, [pv[i], pe[i]], { size: fs, bold: true, c: now ? "g1" : "soft" }); g.box("d" + i, X(i), yb + 42, Math.min(34, u - 6), 28, { t: seen ? String(d) : "", size: 17, bold: true, r: 6, c: seen ? (d === 2 ? "red" : d ? "g1" : "g0") : "line", fill: seen ? "tint" : "pane", on: now }); }); g.line("ax", X(K - 1) - u / 2, yb, X(0) + u / 2, yb, { c: "soft", w: 1.6 }); y = yb + 66; if (st.x != null) chips("x", [`${st.x} = 3 × ${st.q} + ${dg[st.i]}`], () => "g3", { size: 15, h: 28 }); }
    if (st.done) ans(answer ? ["có", "true"] : ["không", "false"]);
    g.text("floor", 0, y, "");
  },
};
