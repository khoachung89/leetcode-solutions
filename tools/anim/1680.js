const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1680, Concatenation of Consecutive Binary Numbers. Gluing the bits of i to the end means shifting the old number left by the length of i and adding i. That length grows only at powers of two. Viewers play, pause, step or scrub, switch language, change speed and try random upper limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Đã phải lấy dư", "The modulo kicks in"], input: [12] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, r(0, 1) ? 12 : 400)];
  },
  code: [
    ["số = 0,     dài = 0", "value = 0,     len = 0"],
    ["với i = 1, 2, …, n:", "for i = 1, 2, …, n:"],
    ["    i là lũy thừa của 2:     dài + 1          (i dài thêm một bit)", "    i is a power of 2:     len + 1          (i has one more bit)"],
    ["    số = (số × 2^dài + i)     mod 1.000.000.007", "    value = (value × 2^len + i)     mod 1,000,000,007"],
    ["trả về số", "return value"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007, T = []; let v = 0, L = 0, bits = 0, B = "", big = false; for (let i = 1; i <= n; i++) { const pw = Number.isInteger(Math.log2(i)); if (pw) L++; const old = v, raw = v * 2 ** L + i; if (raw >= MD) big = true; v = raw % MD; bits += L; if (n <= 12) { B += i.toString(2); T.push({ i, L, pw, old, v, md: raw >= MD, bits }); } } const answer = v, sm = bits <= 24, bn = (x) => x.toString(2);
    push(0, ["Nối dạng nhị phân của 1 tới n", "Join the binary forms of 1 to n"], [`Viết 1, 2, …, <b>${num(n)}</b> dưới dạng nhị phân rồi nối liền. Đọc cả chuỗi như một số nhị phân thì được bao nhiêu (lấy dư cho 1.000.000.007)?`, `Write 1, 2, …, <b>${numE(n)}</b> in binary and join them. What number does the whole string spell (modulo 1,000,000,007)?`], { k: 0 });
    push(0, [`Kết quả: ${num(answer)}`, `The result: ${numE(answer)}`], [sm ? `Chuỗi dài ${bits} bit.` : `Chuỗi dài ${num(bits)} bit, nên phải lấy dư.`, sm ? `The string has ${bits} bit${es(bits)}.` : `The string has ${numE(bits)} bits, so the modulo is needed.`], { k: n });
    push(1, ["Dựng cả chuỗi rồi mới đổi?", "Build the whole string first?"], ["Với n = 100.000 chuỗi dài khoảng <b>1,5 triệu bit</b>. Không kiểu số thường nào chứa nổi.", "For n = 100,000 the string has about <b>1.5 million bits</b>. No ordinary number type holds that."], { k: n, bad: true });
    push(2, ["Nối vào cuối = dịch trái rồi cộng", "Append = shift left and add"], ["Nối i vào cuối: dịch số cũ sang trái <b>đúng bằng độ dài của i</b>, rồi cộng i. Lấy dư ngay ở mỗi bước nên số luôn nhỏ.", "To append i, shift the old number left by <b>exactly the length of i</b>, then add i. Reducing at every step keeps it small."], { k: 0, lines: [0] });
    if (n <= 12) T.forEach((t) => push(2, [`Nối ${t.i} (${bn(t.i)}): được ${num(t.v)}`, `Append ${t.i} (${bn(t.i)}): ${numE(t.v)}`], [`${num(t.old)} × 2^${t.L} + ${t.i}${t.md ? ", lấy dư" : ""} = <b>${num(t.v)}</b>.${t.pw && t.i > 1 ? ` ${t.i} là lũy thừa của 2 nên dài thêm một bit.` : ""}`, `${numE(t.old)} × 2^${t.L} + ${t.i}${t.md ? ", reduced," : ""} = <b>${numE(t.v)}</b>.${t.pw && t.i > 1 ? ` ${t.i} is a power of 2, so one bit longer.` : ""}`], { k: t.i, now: true, v: num(t.v), vE: numE(t.v), L: t.L, lines: t.pw ? [1, 2, 3] : [1, 3] })); else push(2, ["Lặp tới n", "Repeat up to n"], [`Độ dài chỉ tăng ở các lũy thừa của 2, tới ${L} bit.`, `The length grows only at powers of 2, up to ${L} bits.`], { k: 0, lines: [1, 2, 3] });
    end([`Kết quả là <b>${num(answer)}</b>.`, `The result is <b>${numE(answer)}</b>.`], ["Mỗi số một phép dịch: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One shift per number: <b>O(n)</b>, memory <b>O(1)</b>."], ["Nối chuỗi số thực ra là <b>nhân rồi cộng</b>, nên lấy dư dần được.", "Joining digits is really <b>multiply and add</b>, so the modulo can be taken along the way."], { k: n, lines: [4] });
    return { answer, steps, n, sm, tot: bits, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, sm, tot, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(chuỗi bit quá dài để vẽ)", "(bit string too long to draw)"]); if (st.v) chips("v", [[st.v, st.vE], [`dài ${st.L} bit`, `${st.L} bits`]], (v, i) => (i ? "g3" : "g2"), { size: 15, h: 30 }); } else { const C = ["g0", "g1", "g3", "g4", "g2"], u = Math.min(30, (W - 10) / tot), y0 = y + 24, L = []; for (let i = 1; i <= st.k; i++) { const b = i.toString(2); for (let q = 0; q < b.length; q++) L.push([i, q, b[q]]); } const xr = W / 2 + (tot * u) / 2; for (let q = 0; q < tot; q++) g.box("s" + q, xr - (q + 0.5) * u, y0, u - 3, 34, { t: "", r: 5, c: "line", fill: "pane", dash: true, layer: 0 }); L.forEach(([i, q, c], z) => { const x = xr - (L.length - z - 0.5) * u, now = st.now && i === st.k; g.box(`b${i}_${q}`, x, y0, u - 3, 34, { t: c, size: Math.min(18, u * 0.75), bold: true, r: 5, c: st.bad ? "red" : C[(i - 1) % 5], fill: now ? "solid" : "tint", on: now }); }); for (let i = 1; i <= st.k; i++) { const zs = L.map((e, z) => (e[0] === i ? z : -1)).filter((z) => z >= 0), a = xr - (L.length - zs[0] - 0.5) * u, b = xr - (L.length - zs[zs.length - 1] - 0.5) * u; g.text("n" + i, (a + b) / 2, y0 + 30, String(i), { size: 15, bold: true, c: st.bad ? "red" : C[(i - 1) % 5] }); } y = y0 + 46; if (st.v) chips("v", [[st.v, st.vE]], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
