const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3707, Equal Score Substrings. The right part is whatever the left part leaves, so the two are equal exactly when twice the left score is the total. Add the total once, then slide the cut and keep a running left sum. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of the letters a to e.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcbbj"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["adcb"] },
    ex1: { name: ["Tổng lẻ nên không chia được", "An odd total cannot be split"], input: ["zaay"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    "total = sum(ord(c) - 96 for c in s)",
    "left = 0",
    "for c in s[:-1]:",
    "    left += ord(c) - 96",
    "    if 2 * left == total:",
    "        return True",
    "return False",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...s], V = L.map((c) => c.charCodeAt(0) - 96), n = V.length, total = V.reduce((a, v) => a + v, 0), S = []; let left = 0, cut = 0;
    for (let i = 0; i < n - 1; i++) { left += V[i]; const ok = 2 * left === total; S.push({ i, left, ok, x: V[i] }); if (ok) { cut = i + 1; break; } }
    const answer = cut > 0, sum = (a, b) => V.slice(a, b).reduce((p, v) => p + v, 0); let brute = false; for (let i = 1; i < n; i++) if (sum(0, i) === sum(i, n)) brute = true; if (brute !== answer) throw new Error("recorded run differs from adding both parts at every cut");
    const mid = Math.floor(n / 2), ml = sum(0, mid), mr = total - ml;
    push(0, ["Cắt đôi sao cho hai bên bằng điểm", "Cut so that both sides score the same"], ["Mỗi chữ có điểm: a = 1, b = 2, …, z = 26. Có <b>chỗ cắt</b> nào để hai phần khác rỗng có tổng điểm bằng nhau không?", "Letters score a = 1, b = 2, …, z = 26. Is there <b>a cut</b> that gives two non-empty parts with equal scores?"]);
    push(0, answer ? [`Có: ${total / 2} và ${total / 2}`, `Yes: ${total / 2} and ${total / 2}`] : ["Không có chỗ cắt nào", "No cut works"], answer ? [`Cắt sau chữ thứ ${cut}: "${s.slice(0, cut)}" và "${s.slice(cut)}" cùng được <b>${total / 2}</b> điểm.`, `Cut after letter ${cut}: "${s.slice(0, cut)}" and "${s.slice(cut)}" both score <b>${total / 2}</b>.`] : [`Tổng cả chuỗi là ${total}${total % 2 ? ", <b>số lẻ</b>, nên không thể chia đều" : `, nhưng không chỗ cắt nào cho đúng ${total / 2}`}.`, `The whole string scores ${total}${total % 2 ? ", which is <b>odd</b>, so it cannot be halved" : `, but no cut gives exactly ${total / 2}`}.`], answer ? { cut, ok: true, pts: 1 } : { pts: 1 });
    push(1, ml !== mr ? [`Cắt ngay giữa: ${ml} và ${mr}, lệch`, `Cut in the middle: ${ml} and ${mr}, uneven`] : ["Cộng lại hai bên cho mỗi chỗ cắt?", "Add both sides afresh for every cut?"], ml !== mr ? [`Số chữ chia đều không có nghĩa là <b>điểm</b> chia đều. Còn thử từng chỗ cắt rồi cộng lại cả hai bên thì tốn <b>O(n²)</b>.`, `Splitting the letters evenly does not split <b>the score</b> evenly. Trying every cut and adding both sides afresh costs <b>O(n²)</b>.`] : [`${n - 1} chỗ cắt, mỗi chỗ cộng ${n} số: <b>O(n²)</b>.`, `${n - 1} cuts, ${n} additions each: <b>O(n²)</b>.`], ml !== mr ? { cut: mid, bad: true, pts: 1 } : { pts: 1 });
    push(1, ["Biết bên trái là biết bên phải", "The left side tells you the right"], [`Phải = tổng − trái. Hai bên bằng nhau đúng khi <b>2 × trái = tổng</b>, ở đây là ${total}. Chỉ cần theo dõi một số.`, `Right = total − left. They are equal exactly when <b>2 × left = total</b>, here ${total}. One number is enough to track.`], { pts: 1 });
    push(2, [`Tổng cả chuỗi: ${total}`, `The whole string: ${total}`], ["Bên trái bắt đầu từ 0. Vạch cam là <b>một nửa tổng</b>.", "The left side starts at 0. The orange mark is <b>half the total</b>."], { pts: 1, cut: 0, bar: 1, left: 0, lines: [0, 1] });
    S.slice(0, 20).forEach((q) => push(2, q.ok ? [`Thêm ${q.x}: 2 × ${q.left} = ${total}, bằng nhau!`, `Add ${q.x}: 2 × ${q.left} = ${total}, equal!`] : [`Thêm ${q.x}: 2 × ${q.left} = ${2 * q.left}, ${2 * q.left < total ? "chưa đủ" : "quá rồi"}`, `Add ${q.x}: 2 × ${q.left} = ${2 * q.left}, ${2 * q.left < total ? "too little" : "too much"}`], [`Trái <b>${q.left}</b>, phải ${total} − ${q.left} = <b>${total - q.left}</b>.`, `Left <b>${q.left}</b>, right ${total} − ${q.left} = <b>${total - q.left}</b>.`], { pts: 1, cut: q.i + 1, bar: 1, left: q.left, hit: q.ok, now: q.i, lines: q.ok ? [2, 3, 4, 5] : [2, 3, 4] }));
    end(answer ? [`<b>Có</b>: cắt sau chữ thứ ${cut}, mỗi bên ${total / 2} điểm.`, `<b>Yes</b>: cut after letter ${cut}, ${total / 2} points on each side.`] : ["<b>Không</b>: thử hết các chỗ cắt mà không chỗ nào bằng nhau.", "<b>No</b>: every cut was tried and none is equal."], ["Cộng tổng một lượt, trượt chỗ cắt một lượt: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One pass for the total, one to slide the cut: <b>O(n)</b> time, O(1) memory."], ["So hai phần của một mảng? Tính <b>tổng một lần</b>, rồi cộng dồn bên trái. Họ hàng: 724, 1991, 2270.", "Comparing two parts of an array? Get <b>the total once</b>, then keep a running left sum. Relatives: 724, 1991, 2270."], { pts: 1, cut: answer ? cut : 0, ok: answer, bar: 1, left: answer ? total / 2 : 0, hit: answer, lines: [answer ? 5 : 6] });
    return { answer, steps, L, V, n, total };
  },

  draw(st, g, { L, V, n, total, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 12; const col = st.bad ? "red" : "g2", R = cells("a", L, (v, i) => (i === st.now ? "g1#" : st.cut && i < st.cut ? (st.bad ? "red" : "g2") : st.cut && (st.bad || st.ok || st.hit) ? (st.bad ? "red" : "g2") : "g0"), { idx: false, max: 50, h: 40 });
    if (st.pts) V.forEach((v, i) => g.text("v" + i, R.X(i), y + 6, v, { size: Math.min(15, R.c * .45), bold: true, c: "soft" })); y += 22;
    if (st.cut) { const x = (R.X(st.cut - 1) + R.X(st.cut)) / 2; g.line("cut", x, R.y - 28, x, y - 2, { c: st.bad ? "red" : st.ok || st.hit ? "g2" : "g1", w: 3, layer: 2 }); }
    if (st.cut && (st.bad || st.ok) && !st.bar) { const a = V.slice(0, st.cut).reduce((p, v) => p + v, 0); g.text("sl", (R.X(0) + R.X(st.cut - 1)) / 2, y + 12, a, { size: 18, bold: true, c: col }); g.text("sr", (R.X(st.cut) + R.X(n - 1)) / 2, y + 12, total - a, { size: 18, bold: true, c: col }); } y += 26;
    if (st.bar) { y -= 18; const ww = Math.min(W - 24, 420), x0 = W / 2 - ww / 2, w = st.left / total * ww, yy = y + 38, c = st.hit ? "g2" : 2 * st.left > total ? "red" : "g1"; g.box("fr", W / 2, yy, ww, 30, { t: "", r: 5, c: "line", fill: "pane", layer: 0 }); if (w > 0) g.box("fl", x0 + w / 2, yy, w, 30, { t: w > 26 ? st.left : "", size: 15, bold: true, r: 5, c: st.hit ? "g2" : "g0", fill: "tint" }); if (ww - w > 26 && st.left) g.text("rt", x0 + w + (ww - w) / 2, yy, total - st.left, { size: 15, bold: true, c: "soft" }); for (const q of [-1, 1]) g.line("hf" + q, W / 2, yy + q * 16, W / 2, yy + q * 23, { c: st.hit ? "g2" : "g1", w: 3 }); g.text("ht", W / 2, yy - 34, g.t(["một nửa: ", "half: "]) + (total % 2 ? g.t([(total / 2 + "").replace(".", ","), total / 2 + ""]) : total / 2), { size: 13.5, bold: true, c: st.hit ? "g2" : "g1" }); y = yy + 28; }
    if (st.done) ans(answer ? ["có (true)", "yes (true)"] : ["không (false)", "no (false)"]);
    g.text("floor", 0, y, "");
  },
};
