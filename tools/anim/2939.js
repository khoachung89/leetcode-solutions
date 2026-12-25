const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2939, Maximum Xor Product. Go bit by bit from the top. Where a and b agree, x can make both bits 1. Where they differ exactly one factor gets the 1, so the sum is fixed and the product is largest when the two stay close: give it to the smaller. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers a, b and n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [21, 12, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12, 5, 4] },
    ex1: { name: ["Không được đổi bit nào", "No bit may change"], input: [5, 9, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 63), r(0, 63), r(0, 6)];
  },
  code: [
    ["A = các bit từ n trở lên của a,     B = tương tự của b          (x không chạm tới)", "A = bits n and above of a,     B = the same of b          (x cannot touch them)"],
    ["với i từ n − 1 xuống 0:", "for i from n − 1 down to 0:"],
    ["    bit i của a và b giống nhau:   cả A và B được bit 1", "    bits i of a and b agree:   both A and B get a 1"],
    ["    khác nhau:   trao bit 1 cho số đang nhỏ hơn", "    they differ:   give the 1 to the smaller so far"],
    ["trả về A × B mod 1.000.000.007", "return A × B mod 1,000,000,007"],
  ],

  record([a0, b0, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = BigInt(a0), b = BigInt(b0), MOD = 1000000007n, len = Math.max(n, a.toString(2).length, b.toString(2).length), sm = len <= 9, bt = (v, i) => Number((v >> BigInt(i)) & 1n), T = []; let A = (a >> BigInt(n)) << BigInt(n), B = (b >> BigInt(n)) << BigInt(n); const A0 = A, B0 = B; for (let i = n - 1; i >= 0; i--) { const p = bt(a, i), q = bt(b, i), o = 1n << BigInt(i), k = p === q ? 0 : A > B ? 2 : 1, pa = A, pb = B; if (k !== 2) A |= o; if (k !== 1) B |= o; if (sm) T.push({ i, k, p, q, pa: Number(pa), pb: Number(pb), A: Number(A), B: Number(B) }); } const answer = Number((A % MOD) * (B % MOD) % MOD), big = A * B >= MOD, X = A ^ a, fA = Number(A), fB = Number(B);
    push(0, ["Chọn x để tích lớn nhất", "Choose x for the largest product"], [`Làm (a ⊕ x) × (b ⊕ x) lớn nhất, x chỉ đổi được <b>${n} bit cuối</b>.`, `Maximize (a ⊕ x) × (b ⊕ x); x can only change the <b>last ${n} bit${es(n)}</b>.`], {});
    push(0, big ? ["Lấy phần dư của tích lớn nhất", "The remainder of the largest product"] : [`Tích lớn nhất là ${num(answer)}`, `The largest product is ${numE(answer)}`], sm ? [`Với x = ${X}: <b>${fA} × ${fB}</b>.`, `With x = ${X}: <b>${fA} × ${fB}</b>.`] : [`Kết quả: <b>${num(answer)}</b>.`, `The result: <b>${numE(answer)}</b>.`], { i: 0, A: fA, B: fB, fin: true });
    push(1, ["Thử mọi x?", "Try every x?"], [`Có <b>2 mũ ${n}</b> giá trị x; n có thể tới 50.`, `There are <b>2 to the ${n}</b> values of x; n can reach 50.`], {});
    push(2, [n < len ? "Các bit cao giữ nguyên" : "Mọi bit đều đổi được", n < len ? "The high bits stay" : "Every bit can change"], ["Bit <b>giống nhau</b>: x làm cả hai thành 1. Bit <b>khác nhau</b>: luôn đúng một bên được 1, ta chọn bên nào.", "Bits that <b>agree</b>: x turns both into 1. Bits that <b>differ</b>: exactly one side gets the 1, and we pick which."], { i: n, A: Number(A0), B: Number(B0), st0: true, lines: [0] });
    T.forEach((t) => push(2, t.k === 0 ? [`Cột ${2 ** t.i}: giống nhau`, `Column ${2 ** t.i}: they agree`] : [`Cột ${2 ** t.i}: khác nhau`, `Column ${2 ** t.i}: they differ`], t.k === 0 ? [`Cả hai được 1: <b>${t.A}</b> và <b>${t.B}</b>.`, `Both get a 1: <b>${t.A}</b> and <b>${t.B}</b>.`] : [`${t.pa === t.pb ? `Đang bằng nhau, bên nào cũng được: trao cho số ${t.k === 1 ? "thứ nhất" : "thứ hai"}.` : `${t.k === 1 ? `${t.pa} < ${t.pb}` : `${t.pb} < ${t.pa}`}: trao cho số ${t.k === 1 ? "thứ nhất" : "thứ hai"}.`} Giờ là <b>${t.A}</b> và <b>${t.B}</b>.`, `${t.pa === t.pb ? `They are equal, either will do: give it to the ${t.k === 1 ? "first" : "second"}.` : `${t.k === 1 ? `${t.pa} < ${t.pb}` : `${t.pb} < ${t.pa}`}: give it to the ${t.k === 1 ? "first" : "second"}.`} Now <b>${t.A}</b> and <b>${t.B}</b>.`], { i: t.i, k: t.k, A: t.A, B: t.B, on: true, lines: t.k ? [1, 3] : [1, 2] })); if (!sm) push(2, ["Đi từ bit cao xuống bit thấp", "Go from the high bits down"], ["Luôn giữ hai số <b>gần nhau</b> nhất có thể.", "Always keep the two as <b>close</b> as possible."], { lines: [1, 2, 3] });
    end([`Kết quả: <b>${num(answer)}</b>.`, `The result: <b>${numE(answer)}</b>.`], ["Mỗi bit một quyết định: <b>O(n)</b>.", "One decision per bit: <b>O(n)</b>."], ["Tổng <b>cố định</b> thì tích lớn nhất khi hai số <b>gần nhau nhất</b>.", "With a <b>fixed sum</b> the product peaks when the two are <b>closest</b>."], { i: 0, A: fA, B: fB, fin: true, lines: [4] });
    return { answer, steps, a0, b0, n, len, sm, big, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { a0, b0, n, len, sm, big, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", [`(${len} bit, quá dài để vẽ)`, `(${len} bits, too long to draw)`]); else { const bt = (v) => Array.from({ length: len }, (_, j) => Math.floor(v / 2 ** (len - 1 - j)) % 2), top = Array.from({ length: len }, (_, j) => 2 ** (len - 1 - j)), o = { sw: 62, max: 40, h: 29, size: 15 }, pos = (j) => len - 1 - j; table("t", [bt(a0), bt(b0)], (v, i, j) => (st.on && pos(j) === st.i ? (st.k ? "g1!" : "g0!") : pos(j) >= n ? "soft" : v ? "g0" : ""), { ...o, top, side: [`a = ${a0}`, `b = ${b0}`] }); if (st.A != null) { note("sn", ["sau khi ⊕ x:", "after ⊕ x:"], { size: 13 }); const A = bt(st.A), B = bt(st.B), f = (v, j) => (pos(j) >= n ? "soft" : pos(j) < st.i ? "~" : st.on && pos(j) === st.i ? (v ? "g2#" : "red") : v ? "g2" : ""); table("n", [A, B].map((L) => L.map((v, j) => (pos(j) < st.i ? "" : v))), (v, _, j) => f(v, j), { ...o, side: [String(st.A), String(st.B)] }); } }
    if (st.fin && sm && !st.done) chips("z", [`${st.A} × ${st.B} = ${st.A * st.B}`], () => "g2", { size: 15 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
