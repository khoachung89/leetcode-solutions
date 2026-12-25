const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2466, Count Ways To Build Good Strings. A string of length L ends in either the block of zeros or the block of ones. Cut that block off and a shorter good string remains, so the count for L is the sum of two earlier counts. Viewers play, pause, step or scrub, switch language, change speed and try random small lengths and block sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 7, 2, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 3, 1, 2] },
    ex1: { name: ["Hai khối dài bằng nhau", "Both blocks equally long"], input: [5, 9, 3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 7); return [a, r(a, 9), r(1, 4), r(1, 4)];
  },
  code: [
    ["cách[0] = 1          (chuỗi rỗng)", "ways[0] = 1          (the empty string)"],
    ["với L từ 1 tới cao:", "for L from 1 to high:"],
    ["    cách[L] = cách[L − khối 0] + cách[L − khối 1]          (chỗ âm tính là 0)", "    ways[L] = ways[L − zero] + ways[L − one]          (negative places count as 0)"],
    ["    L ≥ thấp:   đáp án += cách[L]          (chia lấy dư cho 10⁹ + 7)", "    L ≥ low:   answer += ways[L]          (modulo 10⁹ + 7)"],
    ["trả về đáp án", "return answer"],
  ],

  record([lo, hi, z, o]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M0 = 1000000007, dp = Array(hi + 1).fill(0); dp[0] = 1; let answer = 0; const sm = hi <= 12, S = [[""]], T = []; for (let L = 1; L <= hi; L++) { const a = L >= z ? dp[L - z] : 0, b = L >= o ? dp[L - o] : 0; dp[L] = (a + b) % M0; if (L >= lo) answer = (answer + dp[L]) % M0; if (sm) { S.push([...(L >= z && S[L - z].length < 40 ? S[L - z].map((s) => s + "0".repeat(z)) : []), ...(L >= o && S[L - o].length < 40 ? S[L - o].map((s) => s + "1".repeat(o)) : [])]); T.push({ L, a, b, t: answer }); } }
    const ex = sm ? S.slice(lo).flat()[0] : null;
    push(0, ["Dựng chuỗi từ hai loại khối", "Build strings from two blocks"], [`Mỗi lần nối thêm <b>${num(z)} chữ 0</b> hoặc <b>${num(o)} chữ 1</b>. Đếm các chuỗi dài từ ${num(lo)} tới ${num(hi)}.`, `Each time append <b>${numE(z)} zero${es(z)}</b> or <b>${numE(o)} one${es(o)}</b>. Count the strings of length ${numE(lo)} to ${numE(hi)}.`], {});
    push(0, [`Có ${num(answer)} chuỗi`, `${numE(answer)} string${es(answer)}`], ex ? [`Ví dụ <b>${ex}</b>.`, `For example <b>${ex}</b>.`] : answer ? ["Kết quả lấy dư cho 10⁹ + 7.", "The result is taken modulo 10⁹ + 7."] : ["Không độ dài nào trong khoảng này dựng được.", "No length in this range can be built."], { ex });
    push(1, ["Sinh hết các chuỗi?", "Generate every string?"], ["Độ dài tới 100.000 thì số chuỗi có <b>hàng chục nghìn chữ số</b>.", "With lengths up to 100,000 the count itself has <b>tens of thousands of digits</b>."], {});
    push(2, ["Hỏi khối cuối cùng là gì", "Ask what the last block is"], ["Bỏ khối cuối đi thì còn một chuỗi tốt <b>ngắn hơn</b>. Mỗi chuỗi chỉ tách được một cách.", "Remove it and a <b>shorter</b> good string remains. Each string splits in only one way."], { u: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Dài ${t.L}: ${t.a} + ${t.b} = ${num(dp[t.L])}`, `Length ${t.L}: ${t.a} + ${t.b} = ${numE(dp[t.L])}`], [`${t.L >= z ? `Từ dài ${t.L - z} thêm khối 0` : "Khối 0 quá dài"}, ${t.L >= o ? `từ dài ${t.L - o} thêm khối 1` : "khối 1 quá dài"}.${t.L >= lo ? ` Tổng: <b>${num(t.t)}</b>.` : " Chưa tới khoảng cần đếm."}`, `${t.L >= z ? `Length ${t.L - z} plus zeros` : "Zeros are too long"}, ${t.L >= o ? `length ${t.L - o} plus ones` : "ones are too long"}.${t.L >= lo ? ` Total: <b>${numE(t.t)}</b>.` : " Not in the range yet."}`], { u: t.L, S0: S[t.L].length && S[t.L].length <= 4 ? S[t.L] : null, sc: S[t.L].length, lines: t.L >= lo ? [1, 2, 3] : [1, 2] })); else push(2, ["Tính từ độ dài nhỏ lên", "Go from short to long"], ["Mỗi độ dài chỉ một phép cộng.", "One addition per length."], { lines: [1, 2, 3] });
    end([`Số chuỗi: <b>${num(answer)}</b>.`, `Strings: <b>${numE(answer)}</b>.`], ["Mỗi độ dài tính một lần: <b>O(cao)</b>.", "Each length is computed once: <b>O(high)</b>."], ["Đếm thứ ghép từ nhiều khối? Xét <b>khối cuối cùng</b>.", "Counting things built from blocks? Look at the <b>last block</b>."], { u: hi, lines: [4] });
    return { answer, steps, lo, hi, z, o, dp: sm ? dp : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { lo, hi, z, o, dp, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(quá dài để vẽ)", "(too long to draw)"]); } else if (st.u == null) { note("bl", ["hai loại khối", "the two blocks"], { size: 12.5 }); chips("bk", ["0".repeat(z), "1".repeat(o)], (_, i) => (i ? "g3" : "g0"), { size: 16, h: 32 }); if (st.ex) { note("en", ["một chuỗi mẫu", "a sample string"], { size: 12.5 }); cells("ex", [...st.ex], (c) => (c === "1" ? "g3" : "g0"), { max: 34, base: 1 }); } } else { y += 44; const top = y, C = cells("d", dp.map((v, i) => (i <= st.u ? String(v) : "")), (_, i) => (i > st.u ? "~" : i === st.u && !st.done ? "g1!" : i >= lo ? "g2" : ""), { max: 40 }); if (!st.done && st.u > 0) { const L = st.u, ar = (k, b, c, lab) => { if (L < b) return; const bd = Math.min(34, 10 + b * 6); g.line(k, C.X(L - b), top - 2, C.X(L) + (k === "az" ? -3 : 3), top - 2, { c, w: 2.6, bend: bd + (z === o && k === "ao" ? -12 : 0), arrow: true }); }; ar("az", z, "g0"); ar("ao", o, "g3"); } const h = C.c / 2 - 2; g.line("rg", C.X(lo) - h, y + 3, C.X(hi) + h, y + 3, { c: "g2", w: 3 }); y += 12; note("rn", [`gạch xanh lá: độ dài ${lo} tới ${hi} cần đếm`, `green line: lengths ${lo} to ${hi} to count`], { size: 12.5 }); if (!st.done && st.u > 0) { chips("lg", [[`thêm ${"0".repeat(z)}`, `add ${"0".repeat(z)}`], [`thêm ${"1".repeat(o)}`, `add ${"1".repeat(o)}`]], (_, i) => (i ? "g3" : "g0"), { size: 12.5, h: 23 }); if (st.S0) chips("st", st.S0, () => "g1", { size: 12.5, h: 23 }); } }
    if (st.done) ans([`${out} chuỗi`, `${outE} string${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
