const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1969, Minimum Non-Zero Product of the Array Elements. Swapping bits keeps the sum, and for a fixed sum the product is smallest when numbers are pulled apart. Each number and its bitwise complement become 1 and the largest but one, which leaves a single power to compute. Viewers play, pause, step or scrub, switch language, change speed and try random values of p.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Lớn nhất cho phép", "The largest allowed"], input: [60] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 2) ? r(1, 4) : r(5, 60)];
  },
  code: [
    ["đỉnh = 2^p − 1          (toàn bit 1, đứng riêng)", "top = 2^p − 1          (all ones, on its own)"],
    ["số cặp = 2^(p−1) − 1          (mỗi cặp x và đỉnh − x đổi thành 1 và đỉnh − 1)", "pairs = 2^(p−1) − 1          (each x and top − x becomes 1 and top − 1)"],
    ["kết quả = đỉnh × (đỉnh − 1)^số cặp          (mod 10⁹ + 7)", "result = top × (top − 1)^pairs          (mod 10⁹ + 7)"],
    ["tính luỹ thừa nhanh:     bình phương dần,     p − 1 bước", "fast power:     keep squaring,     p − 1 steps"],
  ],

  record([p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007n, big = BigInt(p), top = (1n << big) - 1n, pr = (1n << (big - 1n)) - 1n; let b = (top - 1n) % MD, e = pr, z = 1n; while (e > 0n) { if (e & 1n) z = (z * b) % MD; b = (b * b) % MD; e >>= 1n; } const answer = Number(((top % MD) * z) % MD), sm = p <= 4, t = sm ? Number(top) : 0, k = sm ? Number(pr) : 0, sup = (v) => String(v).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join(""), bn = (v) => v.toString(2).padStart(p, "0"); let was = 1; for (let i = 2; i <= t; i++) was *= i; const real = sm ? t * Math.pow(t - 1, k) : 0, ex = real <= Number.MAX_SAFE_INTEGER && real < 1e13;
    push(0, ["Tích nhỏ nhất mà khác 0", "The smallest non-zero product"], [`Có mọi số từ 1 tới 2${sup(p)} − 1. Được <b>hoán đổi một bit cùng vị trí</b> giữa hai số, bao nhiêu lần cũng được. Làm tích nhỏ nhất, nhưng phải dương.`, `Take all numbers from 1 to 2${sup(p)} − 1. We may <b>swap the bits at one position</b> of two numbers, any number of times. Make the product as small as possible, but positive.`], { s: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [sm && ex ? `Tích nhỏ nhất là ${num(real)}${p === 4 ? ", lấy dư cho 10⁹ + 7" : ""}.` : "Lấy dư cho 10⁹ + 7.", sm && ex ? `The smallest product is ${numE(real)}${p === 4 ? ", taken modulo 10⁹ + 7" : ""}.` : "Taken modulo 10⁹ + 7."], { s: k + 1 });
    push(1, ["Để nguyên hoặc thử đổi dần?", "Leave them, or try swaps?"], sm && p > 2 ? [`Để nguyên thì tích là ${num(was)}, chưa nhỏ nhất. Thử mọi cách đổi thì không xuể: p tới 60.`, `Left alone the product is ${numE(was)}, not the smallest. Trying all swaps is hopeless: p goes up to 60.`] : ["Thử mọi cách đổi thì không xuể: p tới 60, tức hơn 10¹⁸ số.", "Trying all swaps is hopeless: p goes up to 60, more than 10¹⁸ numbers."], { s: 0 });
    push(2, ["Tổng không đổi, vậy kéo giãn ra", "The sum is fixed, so pull apart"], ["Đổi bit không làm đổi tổng. Tổng cố định thì tích nhỏ nhất khi <b>một số thật nhỏ, một số thật lớn</b>: 1 × 9 &lt; 5 × 5.", "Swaps keep the sum. For a fixed sum the product is smallest with <b>one tiny and one huge</b> number: 1 × 9 &lt; 5 × 5."], { s: 0, pr: true });
    push(2, ["Ghép mỗi số với phần bù của nó", "Pair each number with its complement"], sm && k ? [`x và ${t} − x không có bit 1 chung, nên <b>muốn chia bit thế nào cũng được</b>. Số ${t} toàn bit 1 đứng riêng.`, `x and ${t} − x share no 1 bit, so <b>their bits can be divided freely</b>. The number ${t}, all ones, stands alone.`] : ["x và đỉnh − x không có bit 1 chung, nên <b>muốn chia bit thế nào cũng được</b>.", "x and top − x share no 1 bit, so <b>their bits can be divided freely</b>."], { s: 0, pr: true, lines: [0, 1] });
    if (sm) for (let i = 1; i <= k; i++) push(2, [`Cặp ${i} và ${t - i} thành 1 và ${t - 1}`, `Pair ${i} and ${t - i} becomes 1 and ${t - 1}`], i === 1 ? ["Cặp này đã sẵn như vậy.", "This pair is like that already."] : [`Tích giảm từ ${i * (t - i)} xuống ${t - 1}.`, `Its product falls from ${i * (t - i)} to ${t - 1}.`], { s: i, i, pr: true, lines: [1] }); 
    push(2, [`${sm ? t : "đỉnh"} × ${sm ? t - 1 : "(đỉnh − 1)"} mũ ${sm ? k : `2${sup(p - 1)} − 1`}`, `${sm ? t : "top"} × ${sm ? t - 1 : "(top − 1)"} to the power ${sm ? k : `2${sup(p - 1)} − 1`}`], ["Số mũ có thể rất lớn nên <b>bình phương dần</b>, lấy dư sau mỗi phép nhân.", "The exponent may be huge, so <b>keep squaring</b> and reduce after every product."], { s: k + 1, pr: true, lines: [2, 3] });
    end([`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], ["Luỹ thừa nhanh: <b>O(p)</b> phép nhân.", "Fast power: <b>O(p)</b> multiplications."], ["Tổng không đổi mà cần tích nhỏ nhất? <b>Kéo các số ra xa nhau</b>.", "Fixed sum, smallest product? <b>Pull the numbers apart</b>."], { s: k + 1, pr: true, lines: [2] });
    return { answer, steps, p, sm, t, k0: k, bits: sm ? Array.from({ length: t + 1 }, (_, i) => bn(i)) : [], sp: sup(p), sq: sup(p - 1), out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { p, sm, t, k0, bits, sp, sq, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { chips("c", [[`đỉnh = 2${sp} − 1`, `top = 2${sp} − 1`], [`số cặp = 2${sq} − 1`, `pairs = 2${sq} − 1`]], (v, i) => (i ? "g1" : "g3"), { size: 15, h: 32 }); note("b", ["(quá nhiều số để vẽ từng cái)", "(too many numbers to draw them all)"], { size: 13 }); } else { const u = Math.min(26, (W - 96) / (2 * p)), rh = k0 > 4 ? 30 : 36, cx = W / 2, wl = p * u; const word = (key, x, yy, v, c, on) => { [...bits[v]].forEach((b, i) => g.box(key + "_" + i, x + (i + 0.5) * u, yy, u - 3, rh - 9, { t: b, size: Math.min(15, u - 9), bold: b === "1", r: 4, c: b === "1" ? c : "line", fill: b === "1" ? (on ? "solid" : "tint") : "pane" })); }; for (let i = 1; i <= k0; i++) { const Yr = y + rh / 2 + 2 + (i - 1) * rh, dn = i <= st.s, a = dn ? 1 : i, b = dn ? t - 1 : t - i, cur = st.i === i; const xl = cx - wl - 12, xr = cx + 12; if (st.pr) g.line("p" + i, cx - 10, Yr, cx + 10, Yr, { c: cur ? "g2" : "soft", w: 2.4 }); word("l" + i, xl, Yr, a, dn ? "g2" : "g0", cur); word("r" + i, xr, Yr, b, dn ? "g2" : "g1", cur); g.text("nl" + i, xl - 16, Yr, String(a), { size: 15, bold: true, c: dn ? "g2" : "g0" }); g.text("nr" + i, xr + wl + 16, Yr, String(b), { size: 15, bold: true, c: dn ? "g2" : "g1" }); } const Yt = y + rh / 2 + 6 + k0 * rh; word("tp", cx - wl / 2, Yt, t, "g3", false); g.text("nt", cx + wl / 2 + 18, Yt, String(t), { size: 15, bold: true, c: "g3" }); y = Yt + rh / 2 + 10; if (st.part >= 2 && st.s > k0) chips("f", [`${t} × ${t - 1}${["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷"][k0]}`], () => "g2!", { size: 15, h: 29 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
