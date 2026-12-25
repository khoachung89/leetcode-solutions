const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2930, Number of Strings Which Can Be Rearranged to Contain Substring. Order does not matter, only having one l, two e and one t. Count the strings that miss something instead: subtract the single misses, add back the pairs, subtract the triple, until each bad string counts zero. Viewers play, pause, step or scrub, switch language, change speed and try random a length n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4] },
    ex1: { name: ["Quá ngắn", "Too short"], input: [3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 60)];
  },
  code: [
    ["tổng = 26ⁿ", "total = 26ⁿ"],
    ["trừ A, B, C:   3 · 25ⁿ + n · 25ⁿ⁻¹          (A: không có l,   B: ít hơn hai e,   C: không có t)", "subtract A, B, C:   3 · 25ⁿ + n · 25ⁿ⁻¹          (A: no l,   B: fewer than two e,   C: no t)"],
    ["cộng lại AB, AC, BC:   3 · 24ⁿ + 2n · 24ⁿ⁻¹", "add back AB, AC, BC:   3 · 24ⁿ + 2n · 24ⁿ⁻¹"],
    ["trừ ABC:   23ⁿ + n · 23ⁿ⁻¹", "subtract ABC:   23ⁿ + n · 23ⁿ⁻¹"],
    ["trả về kết quả mod 1.000.000.007", "return the result mod 1,000,000,007"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007n, pw = (b, e) => { let k = 1n, x = BigInt(b); let u = e; while (u > 0) { if (u % 2) k = k * x % M; x = x * x % M; u = Math.floor(u / 2); } return k; }, ex = n <= 10, N = BigInt(n), P = ex ? (b, e) => BigInt(b) ** BigInt(e) : pw, md = (v) => (ex ? v : ((v % M) + M) % M), T0 = P(26, n), S1 = md(3n * P(25, n) + N * P(25, n - 1)), S2 = md(3n * P(24, n) + 2n * N * P(24, n - 1)), S3 = md(P(23, n) + N * P(23, n - 1)), v1 = md(T0 - S1), v2 = md(v1 + S2), v3 = md(v2 - S3), answer = Number(((v3 % M) + M) % M), f = (v) => num(Number(v)), e = (v) => numE(Number(v)), sf = ex ? ["", ""] : [" (phần dư)", " (remainder)"];
    push(0, ["Xếp lại để chứa \"leet\"", "Rearrange to contain \"leet\""], [`Có bao nhiêu chuỗi dài <b>${num(n)}</b> mà xếp lại các chữ thì chứa "leet"?`, `How many strings of length <b>${numE(n)}</b> can be rearranged to contain "leet"?`], {});
    push(0, [`Có ${num(answer)} chuỗi${sf[0]}`, `There are ${numE(answer)}${sf[1]}`], n < 4 ? ["Chuỗi ngắn hơn 4 chữ thì không thể.", "Fewer than 4 letters can never do."] : [`Trong 26 mũ ${num(n)} chuỗi tất cả.`, `Out of 26 to the ${numE(n)} strings in all.`], {});
    push(1, ["Tạo mọi chuỗi rồi kiểm tra?", "Build every string and check?"], ["26 mũ n chuỗi, mà n tới <b>100.000</b>.", "26 to the n strings, with n up to <b>100,000</b>."], {});
    push(2, ["Chỉ cần đủ chữ: 1 l, 2 e, 1 t", "Just enough letters: 1 l, 2 e, 1 t"], ["Đếm chuỗi <b>thiếu</b> dễ hơn. Ba kiểu thiếu có thể <b>chồng lên nhau</b>.", "Counting strings that <b>miss</b> something is easier. The three misses can <b>overlap</b>."], { V: null, set: true, lines: [0] });
    push(2, ["Bắt đầu: đếm mọi chuỗi một lần", "Start: count every string once"], [`26 mũ ${num(n)} = <b>${f(T0)}</b>${sf[0]}.`, `26 to the ${numE(n)} = <b>${e(T0)}</b>${sf[1]}.`], { V: [1, 1, 1, 1], set: true, r: f(T0), hl: -1, lines: [0] });
    push(2, ["Trừ A, trừ B, trừ C", "Subtract A, B and C"], [`Trừ ${f(S1)}. Chuỗi thiếu hai thứ bị <b>trừ quá tay</b>.`, `Subtract ${e(S1)}. Strings missing two things are <b>subtracted too often</b>.`], { V: [1, 0, -1, -2], set: true, r: f(v1), hl: 1, lines: [1] });
    push(2, ["Cộng lại các phần chung đôi", "Add back the pairs"], [`Cộng ${f(S2)}. Chuỗi thiếu cả ba lại <b>dư một lần</b>.`, `Add ${e(S2)}. Strings missing all three now count <b>once too many</b>.`], { V: [1, 0, 0, 1], set: true, r: f(v2), hl: 2, lines: [2] });
    push(2, ["Trừ phần chung cả ba", "Subtract the triple"], [`Trừ ${f(S3)}. Mọi chuỗi thiếu giờ tính <b>0 lần</b>, chuỗi đủ tính 1 lần.`, `Subtract ${e(S3)}. Every bad string now counts <b>0 times</b>, every good one once.`], { V: [1, 0, 0, 0], set: true, r: f(v3), hl: 3, lines: [3] });
    end([`Có <b>${num(answer)}</b> chuỗi${sf[0]}.`, `There are <b>${numE(answer)}</b>${sf[1]}.`], ["Vài lần lũy thừa nhanh: <b>O(log n)</b>.", "A few fast powers: <b>O(log n)</b>."], ["Đếm thứ <b>có đủ</b> mọi điều kiện? Đếm phần bù rồi <b>bao hàm và loại trừ</b>.", "Counting what meets <b>all</b> conditions? Count the misses with <b>inclusion and exclusion</b>."], { V: [1, 0, 0, 0], set: true, lines: [4] });
    return { answer, steps, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!st.set) { chips("w", [..."leet"], (v) => (v === "e" ? "g1" : v === "l" ? "g0" : "g3"), { size: 20, min: 40, h: 40 }); chips("n", [[`độ dài n = ${n}`, `length n = ${n}`]], () => "soft", { size: 14 }); } else { const R = 60, cx = W / 2, cy = y + 90, P = [[-37, -24], [37, -24], [0, 38]], bx = Math.min(300, W - 16); g.box("all", cx, y + 96, bx, 188, { t: "", r: 10, ...look(st.V ? "g2" : "") }); P.forEach(([a, b], i) => g.box("c" + i, cx + a, cy + b, 2 * R, 2 * R, { t: "", r: R, layer: 1, fill: "none", c: ["g0", "g1", "g3"][i], on: true })); const pt = (k, x, z, lv) => { const v = st.V ? String(st.V[lv]).replace("-", "−") : ""; if (st.V) g.box(k, cx + x, cy + z, 24, 22, { t: v, size: 15, bold: true, r: 6, layer: 2, ...look(st.V[lv] === 1 ? "g2#" : st.V[lv] === 0 ? "" : "red#") }); }; pt("p0", -bx / 2 + 24, -68, 0); pt("a", -66, -36, 1); pt("b", 66, -36, 1); pt("c", 0, 74, 1); pt("ab", 0, -42, 2); pt("ac", -32, 14, 2); pt("bc", 32, 14, 2); pt("abc", 0, -6, 3); if (!st.V) { g.text("na", cx - 62, cy - 34, "A", { size: 18, bold: true, c: "g0" }); g.text("nb", cx + 62, cy - 34, "B", { size: 18, bold: true, c: "g1" }); g.text("nc", cx, cy + 66, "C", { size: 18, bold: true, c: "g3" }); } y += 200; chips("k", [["A: không có l", "A: no l"], ["B: ít hơn hai e", "B: under two e"], ["C: không có t", "C: no t"]], (_, i) => ["g0", "g1", "g3"][i], { size: 13, h: 24 }); if (st.V) note("vn", ["số trong hình: mỗi chuỗi đang được tính mấy lần", "in the picture: how often each string counts now"], { size: 12.5 }); if (st.r) chips("r", [[`đang có: ${st.r}`, `so far: ${st.r}`]], () => "g4", { size: 14 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
