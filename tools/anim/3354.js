const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3354, Make Array Elements Equal to Zero. The walker takes one unit from one side, then one from the other. So only the two sums around the starting zero matter: equal gives two ways, a gap of one gives one way. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 2, 0, 1, 0, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 2, 0, 3]] },
    ex1: { name: ["Lệch quá nhiều", "Too uneven"], input: [[0, 5, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 7), () => (r(0, 2) ? r(1, 3) : 0)); A[r(1, A.length - 2)] = 0; return [A];
  },
  code: [
    "total = sum(nums)",
    "left = ans = 0",
    "for x in nums:",
    "    if x == 0:",
    "        right = total - left",
    "        if left == right:",
    "            ans += 2",
    "        elif abs(left - right) == 1:",
    "            ans += 1",
    "    left += x",
    "return ans",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, total = A.reduce((a, v) => a + v, 0), Z = A.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0); let moves = 0, brute = 0, answer = 0, left = 0, demo = null;
    const sim = (s, d) => { const B = [...A]; let i = s, o = []; while (i >= 0 && i < n) { moves++; if (B[i]) { B[i]--; o.push(d > 0 ? "R" : "L"); d = -d; } i += d; } return [B.every((v) => !v), o]; };
    Z.forEach((z) => [-1, 1].forEach((d) => { const [ok, o] = sim(z, d); if (ok) { brute++; if (!demo && o.length > 1) demo = { z, d, o }; } }));
    push(0, ["Đi, đụng thì quay đầu", "Walk, bump, turn around"], ["Chọn một ô <b>0</b> và một hướng. Gặp 0 thì đi tiếp, gặp số dương thì <b>trừ 1 rồi quay đầu</b>, ra khỏi mảng thì dừng. Đếm số cách chọn làm mọi ô về 0.", "Pick a <b>0</b> and a direction. On a 0 keep going; on a positive number <b>subtract 1 and turn around</b>; stop outside the array. Count the choices that clear everything."], { zs: 1 });
    push(0, [`Có ${answer = brute} cách`, `There ${brute === 1 ? "is" : "are"} ${brute} way${es(brute)}`], [`Có ${Z.length} ô 0 và 2 hướng, tức ${2 * Z.length} lựa chọn. <b>${brute}</b> trong số đó dọn sạch mảng.`, `${Z.length} zero${es(Z.length)} and 2 directions make ${2 * Z.length} choices. <b>${brute}</b> of them clear${brute === 1 ? "s" : ""} the array.`], { zs: 1 });
    answer = 0;
    push(1, [`Đi thử hết: ${num(moves)} bước`, `Walk them all: ${numE(moves)} moves`], ["Chạy được với mảng nhỏ. Nhưng số càng lớn thì càng đi qua đi lại nhiều, mà ta <b>không hiểu vì sao</b> cách nào thành công.", "Fine for a small array. But bigger numbers mean more walking back and forth, and we <b>never see why</b> a choice works."], { zs: 1 });
    push(1, ["Lấy một bên phải, rồi một bên trái…", "One from the right, one from the left…"], demo ? [`Từ ô ${demo.z} đi sang ${demo.d > 0 ? "phải" : "trái"}, thứ tự trừ là hai bên <b>luân phiên</b>. Vậy chỉ cần xem hai bên có <b>cạn đúng lúc</b> không.`, `From cell ${demo.z} heading ${demo.d > 0 ? "right" : "left"}, the two sides are hit <b>in turn</b>. So all that matters is whether they <b>run out together</b>.`] : ["Hai bên bị trừ <b>luân phiên</b>. Vậy chỉ cần xem hai bên có <b>cạn đúng lúc</b> không.", "The two sides are hit <b>in turn</b>. So all that matters is whether they <b>run out together</b>."], demo ? { i: demo.z, l: A.slice(0, demo.z).reduce((a, v) => a + v, 0), o: demo.o } : { zs: 1 });
    push(2, [`Tổng cả mảng: ${total}`, `The whole array adds up to ${total}`], ["Đi từ trái sang phải, giữ tổng bên trái. Bên phải là phần còn lại.", "Go left to right, keeping the sum on the left. The right side is the rest."], { ans: 0, zs: 1, lines: [0, 1] });
    A.forEach((x, i) => { if (!x) { const R = total - left, d = Math.abs(left - R), add = d === 0 ? 2 : d === 1 ? 1 : 0; answer += add; const big = left > R; push(2, [`Ô ${i}: trái ${left}, phải ${R}${add ? `, thêm ${add}` : ", không được"}`, `Cell ${i}: left ${left}, right ${R}${add ? `, add ${add}` : ", no good"}`], d === 0 ? ["<b>Bằng nhau</b>: luân phiên thì hai bên cạn cùng lúc, đi hướng nào trước cũng được.", "<b>Equal</b>: taking turns empties both together, whichever direction comes first."] : d === 1 ? [`<b>Lệch 1</b>: phải đi về phía lớn hơn trước, tức bên ${big ? "trái" : "phải"}.`, `<b>Off by 1</b>: start toward the larger side, the ${big ? "left" : "right"}.`] : [`<b>Lệch ${d}</b>: một bên cạn trước, con trỏ chạy ra ngoài khi bên kia còn dư.`, `<b>Off by ${d}</b>: one side runs dry and the walker leaves while the other still has some.`], { i, l: left, ans: answer, add, lines: d === 0 ? [3, 4, 5, 6] : d === 1 ? [3, 4, 7, 8] : [3, 4, 5, 7] }); } left += x; });
    if (answer !== brute) throw new Error("differs from the simulation");
    end([`Có <b>${answer}</b> cách chọn.`, `<b>${answer}</b> choice${es(answer)} work${answer === 1 ? "s" : ""}.`], ["Một lượt duyệt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>, không cần đi thử.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory, and no walking at all."], ["Trước khi mô phỏng, hãy tìm <b>quy luật của chuyển động</b>. Ở đây chỉ còn là so hai tổng trái, phải, như bài 724.", "Before simulating, look for the <b>pattern in the motion</b>. Here it is just left sum against right sum, as in problem 724."], { ans: answer, zs: 1, lines: [10] });
    return { answer, steps, way: A.map((v, i) => { if (v) return -1; const L = A.slice(0, i).reduce((a, x) => a + x, 0), d = Math.abs(total - 2 * L); return d > 1 ? 0 : 2 - d; }), A, total, mx: Math.max(6, total) };
  },

  draw(st, g, { way, A, total, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const at = st.i !== undefined;
    cells("a", A, (v, i) => (at ? (i === st.i ? "g3#" : i < st.i ? "g0" : "g1") : v === 0 && st.zs ? "g3!" : "soft"));
    if (st.done) { const c = Math.min(54, (W - 14) / A.length); way.forEach((w, i) => { if (w >= 0) g.text("y" + i, W / 2 + (i - (A.length - 1) / 2) * c, y + 6, "+" + w, { size: 16, bold: true, c: w ? "g2" : "red" }); }); y += 24; }
    if (at) { const L = st.l, R = total - L, x0 = 66, c = Math.min(26, (W - x0 - 34) / mx); [[L, "g0", ["bên trái", "left"]], [R, "g1", ["bên phải", "right"]]].forEach(([k, col, w], q) => { const yy = y + 14 + q * 30; g.text("w" + q, 4, yy, w, { size: 14, a: "start", bold: true, c: col }); for (let u = 0; u < k; u++) g.box("u" + q + "_" + u, x0 + (u + .5) * c, yy, c - 2, 20, { t: "", c: col, r: 3, fill: u < Math.min(L, R) ? "solid" : "tint" }); g.text("n" + q, x0 + k * c + 8, yy, k, { size: 15, bold: true, a: "start", c: col }); }); y += 68; }
    if (st.o) { note("o", ["thứ tự bị trừ", "order of the hits"], { size: 13.5 }); const m = st.o.length; cells("o", st.o.map((v) => (v === "R" ? ["P", "R"] : ["T", "L"])), (v, i) => (st.o[i] === "R" ? "g1#" : "g0#"), { idx: false, max: 34, h: 28 }); note("ol", ["T: bên trái, P: bên phải", "L: left side, R: right side"], { size: 13 }); }
    if (st.ans !== undefined && !st.done) note("c", [`số cách tới giờ: ${st.ans}`, `ways so far: ${st.ans}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
