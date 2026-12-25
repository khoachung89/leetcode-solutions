const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1888, Minimum Number of Flips to Make the Binary String Alternating. Moving the front to the back is a rotation, and every rotation is a window of the string written twice. Slide that window over a fixed 0101… pattern and keep one mismatch count. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1110010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["111000"] },
    ex1: { name: ["Xoay là đủ", "Rotation alone is enough"], input: ["110"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => String(r(0, 1))).join("")];
  },
  code: [
    ["t = s + s,     mẫu ở vị trí i là i mod 2", "t = s + s,     the pattern at position i is i mod 2"],
    ["trượt cửa sổ dài n trên t:", "slide a window of length n over t:"],
    ["    chữ mới vào mà khác mẫu:     lệch + 1", "    the letter coming in differs from the pattern:     mismatch + 1"],
    ["    chữ ra khỏi mà khác mẫu:     lệch − 1", "    the letter going out differs:     mismatch − 1"],
    ["    ít nhất = nhỏ nhất của ít nhất,     lệch,     n − lệch", "    best = min(best,     mismatch,     n − mismatch)"],
    ["trả về ít nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, t = s + s, bd = (i) => +t[i] !== i % 2; let mis = 0, answer = n, at = 0; const T = [], sm = n <= 9; for (let i = 0; i < 2 * n; i++) { if (bd(i)) mis++; if (i >= n && bd(i - n)) mis--; if (i >= n - 1 && i < 2 * n - 1) { const l = i - n + 1, v = Math.min(mis, n - mis), im = v < answer; if (im) { answer = v; at = l; } if (sm) T.push({ l, mis, v, best: answer, im, inn: i, out: l - 1 }); } } const base = (() => { let c = 0; for (let i = 0; i < n; i++) if (bd(i)) c++; return Math.min(c, n - c); })();
    push(0, ["Thành chuỗi xen kẽ 0 và 1", "Make 0 and 1 alternate"], ["Được chuyển chữ đầu xuống cuối <b>miễn phí</b>, hoặc lật một chữ, <b>tốn 1</b>. Cần lật ít nhất mấy lần để không có hai chữ kề nhau giống nhau?", "Moving the first letter to the end is <b>free</b>; flipping a letter <b>costs 1</b>. How few flips leave no two equal neighbours?"], { one: true });
    push(0, [`Ít nhất ${num(answer)} lần lật`, `At least ${numE(answer)} flip${es(answer)}`], at ? [`Chuyển ${num(at)} chữ đầu xuống cuối rồi lật.`, `Move the first ${numE(at)} letter${es(at)} to the end, then flip.`] : ["Không cần chuyển chữ nào.", "No letter needs to move."], { l: at });
    push(1, ["Lật ngay, khỏi xoay?", "Just flip, never rotate?"], base > answer ? [`Tốn <b>${num(base)}</b> lần, trong khi xoay trước chỉ cần ${num(answer)}. Còn thử lại từ đầu mọi cách xoay thì mất O(n²).`, `That costs <b>${numE(base)}</b>, while rotating first needs only ${numE(answer)}. And checking every rotation from scratch costs O(n²).`] : ["Ở đây không khác gì, nhưng khi độ dài lẻ thì xoay có thể <b>tiết kiệm nhiều lần lật</b>. Thử lại từ đầu mọi cách xoay thì mất O(n²).", "No difference here, but with an odd length rotating can <b>save many flips</b>. Checking every rotation from scratch costs O(n²)."], { l: 0, bad: base > answer });
    push(2, ["Viết chuỗi hai lần", "Write the string twice"], ["Mỗi cách xoay là <b>một đoạn dài n</b> trong chuỗi viết đôi. Hàng dưới là mẫu 0 1 0 1 … đứng yên.", "Each rotation is <b>a stretch of length n</b> in the doubled string. The row below is the fixed pattern 0 1 0 1 …"], { l: null, lines: [0] });
    if (sm) T.forEach((x, i) => push(2, i === 0 ? [`Cửa sổ đầu: lệch ${x.mis}`, `First window: ${x.mis} off`] : [`Trượt sang phải: lệch ${x.mis}`, `Slide right: ${x.mis} off`], i === 0 ? [`Lật ${x.mis} chỗ lệch, hoặc lật ${n - x.mis} chỗ còn lại để ra mẫu <b>1 0 1 0 …</b>. Lấy số nhỏ: ${x.v}.`, `Flip those ${x.mis}, or the other ${n - x.mis} to get the pattern <b>1 0 1 0 …</b>. The smaller: ${x.v}.`] : [`Vào ${t[x.inn]}, ra ${t[x.out]}. Nhỏ hơn giữa ${x.mis} và ${n - x.mis} là ${x.v}${x.im ? ": <b>tốt hơn</b>" : ""}.`, `In comes ${t[x.inn]}, out goes ${t[x.out]}. The smaller of ${x.mis} and ${n - x.mis} is ${x.v}${x.im ? ": <b>better</b>" : ""}.`], { l: x.l, mis: x.mis, best: x.best, im: x.im, lines: i ? [2, 3, 4] : [1, 2, 4] })); else push(2, ["Trượt cửa sổ", "Slide the window"], ["Mỗi bước một chữ vào, một chữ ra.", "One letter in, one out per step."], { l: null, lines: [1, 2, 3, 4] });
    end([`Cần ít nhất <b>${num(answer)}</b> lần lật.`, `At least <b>${numE(answer)}</b> flip${es(answer)}.`], ["Mỗi chữ vào và ra cửa sổ một lần: <b>O(n)</b>.", "Each letter enters and leaves once: <b>O(n)</b>."], ["Xoay vòng một chuỗi? <b>Viết nó hai lần</b> rồi trượt cửa sổ.", "Rotations of a string? <b>Write it twice</b> and slide a window."], { l: at, lines: [5] });
    return { answer, steps, t: sm ? t : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { t, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const k = 2 * n, u = Math.min(36, (W - 14) / k), X = (i) => W / 2 + (i - (k - 1) / 2) * u, y1 = y + 30, y2 = y1 + Math.max(34, u + 8), inn = (i) => st.l != null && i >= st.l && i < st.l + n; [...t].forEach((c, i) => { if (st.one && i >= n) return; const w = inn(i), off = +c !== i % 2; const xx = st.one ? W / 2 + (i - (n - 1) / 2) * u : X(i); g.box("s" + i, xx, y1, u - 3, Math.min(34, u + 6), { t: c, size: Math.min(18, u - 4), bold: w || st.one || st.l == null, r: 4, c: w ? (off ? "red" : "g2") : st.one || st.l == null ? "g0" : "line", fill: w || st.one || st.l == null ? "tint" : "pane" }); if (!st.one) { g.text("p" + i, X(i), y2, String(i % 2), { size: Math.min(16, u - 4), bold: w && off, c: w ? (off ? "red" : "g2") : "soft" }); if (w && off) g.text("x" + i, X(i), y2 + 19, "✗", { size: 13, bold: true, c: "red" }); } }); if (st.l != null) g.box("win", (X(st.l) + X(st.l + n - 1)) / 2, (y1 + y2) / 2, n * u + 1, y2 - y1 + 48, { t: "", r: 7, c: "g1", fill: "none", on: true, layer: 0 }); y = y2 + 36; if (st.mis != null) chips("m", [[`lệch: ${st.mis}`, `off: ${st.mis}`], [`không lệch: ${n - st.mis}`, `matching: ${n - st.mis}`], [`ít nhất: ${st.best}`, `best: ${st.best}`]], (v, i) => ["red", "g2", st.im ? "g3#" : "g3"][i], { size: 13.5, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
