const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1347, Minimum Number of Steps to Make Two Strings Anagram. Order does not matter for an anagram, only the counts. Each step can fill one missing letter, so the answer is the total number of letters t lacks. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["banana", "nabbed"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcode", "practice"] },
    ex1: { name: ["Đã là hoán vị", "Already an anagram"], input: ["anagram", "mangaar"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), w = () => arr(n, () => "abcdef"[r(0, 5)]).join(""); return [w(), w()];
  },
  code: [
    ["đếm mọi chữ = 0", "all counts = 0"],
    ["mỗi chữ của s:     đếm + 1", "each letter of s:     count + 1"],
    ["mỗi chữ của t:     đếm − 1", "each letter of t:     count − 1"],
    ["đếm > 0 nghĩa là t còn thiếu bấy nhiêu chữ đó", "count > 0 means t lacks that many of the letter"],
    ["trả về tổng các số dương", "return the sum of the positive counts"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, a = {}, b = {}; for (const c of s) a[c] = (a[c] || 0) + 1; for (const c of t) b[c] = (b[c] || 0) + 1; const K = [...new Set(s + t)].sort(), R = K.map((c) => [c, a[c] || 0, b[c] || 0]), answer = R.reduce((x, [, p, q]) => x + Math.max(0, p - q), 0), pos = [...s].filter((c, i) => c !== t[i]).length, sm = n <= 10 && K.length <= 13, mi = R.filter((x) => x[1] > x[2]), ov = R.filter((x) => x[2] > x[1]), li = (L, f) => L.map((x) => `${Math.abs(x[1] - x[2])} ${f} ${x[0]}`).join(", "); let u = [...t], pl = []; if (sm) { const ne = mi.flatMap((x) => Array(x[1] - x[2]).fill(x[0])), ex = Object.fromEntries(ov.map((x) => [x[0], x[2] - x[1]])); u.forEach((c, i) => { if (ex[c] > 0) { ex[c]--; pl.push([i, c, ne.shift()]); } }); pl.forEach(([i, , d]) => { u[i] = d; }); if ([...u].sort().join("") !== [...s].sort().join("")) throw new Error("plan"); }
    push(0, ["Đổi t thành một hoán vị của s", "Turn t into an anagram of s"], ["Mỗi bước thay một chữ của t bằng chữ bất kỳ. Cuối cùng t phải có <b>đúng các chữ của s</b>, thứ tự nào cũng được. Ít nhất mấy bước?", "Each step replaces one letter of t by any letter. In the end t must have <b>exactly the letters of s</b>, in any order. How few steps?"], { m: 0 });
    push(0, [`Ít nhất ${num(answer)} bước`, `${numE(answer)} step${es(answer)} at least`], answer ? [sm ? `Ví dụ: ${pl.map((x) => `${x[1]} → ${x[2]}`).join(", ")}.` : "Thay từng chữ thừa bằng chữ thiếu.", sm ? `For example: ${pl.map((x) => `${x[1]} → ${x[2]}`).join(", ")}.` : "Replace surplus letters by missing ones."] : ["Hai chuỗi đã có cùng các chữ.", "Both already have the same letters."], { m: 0, u: sm ? u : [], ch: pl.map((x) => x[0]) });
    push(1, ["Đếm các vị trí khác nhau?", "Count the places that differ?"], pos > answer ? [`Có ${num(pos)} vị trí khác nhau, nhưng thứ tự <b>không quan trọng</b>. Đáp án chỉ là ${num(answer)}.`, `${numE(pos)} places differ, but order <b>does not matter</b>. The answer is only ${numE(answer)}.`] : ["Thứ tự <b>không quan trọng</b>, nên so từng vị trí có thể ra quá nhiều.", "Order <b>does not matter</b>, so comparing place by place may give too many."], { m: 0, df: 1 });
    push(2, ["Chỉ nhìn số lần xuất hiện", "Look only at the counts"], ["Đếm từng chữ trong s và trong t.", "Count each letter in s and in t."], { m: 1, lines: [0, 1, 2] });
    push(2, [`t thiếu ${num(answer)} chữ`, `t lacks ${numE(answer)} letter${es(answer)}`], mi.length ? [sm ? `Thiếu: <b>${li(mi, "chữ")}</b>. Thừa: ${li(ov, "chữ")}.` : "Cộng các chỗ thiếu.", sm ? `Missing: <b>${li(mi, "×")}</b>. Surplus: ${li(ov, "×")}.` : "Add up what is missing."] : ["Không thiếu chữ nào.", "Nothing is missing."], { m: 2, lines: [3] });
    push(2, ["Mỗi bước bù đúng một chữ thiếu", "Each step fills one missing letter"], answer ? ["Hai chuỗi dài bằng nhau nên <b>thừa bằng thiếu</b>: cứ thay một chữ thừa bằng một chữ thiếu. Không thể nhanh hơn.", "Equal lengths mean <b>surplus equals shortage</b>: replace one surplus letter by a missing one. Nothing is faster."] : ["Không cần thay gì.", "No replacement needed."], { m: 2, u: sm ? u : [], ch: pl.map((x) => x[0]), lines: [3, 4] });
    end([`<b>${num(answer)}</b> bước.`, `<b>${numE(answer)}</b> step${es(answer)}.`], ["Đọc hai chuỗi một lượt, 26 bộ đếm: <b>O(n)</b>.", "One pass over both strings, 26 counters: <b>O(n)</b>."], ["Thứ tự không quan trọng thì <b>đếm</b>, đừng so vị trí.", "If order does not matter, <b>count</b> instead of comparing places."], { m: 2, u: sm ? u : [], ch: pl.map((x) => x[0]), lines: [4] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", R: sm ? R : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, t, R, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const sw = 36, u = Math.min(40, (W - sw - 8) / n), x0 = Math.max(sw, W / 2 - (n * u) / 2 + 10); [s, t].forEach((w, r) => { const yy = y + 18 + r * 40; g.text("l" + r, x0 - 10, yy, "st"[r], { size: 15, bold: true, c: "soft", a: "end" }); [...w].forEach((c, i) => { const ch = r && st.u && st.u.length && st.ch.includes(i), df = st.df && s[i] !== t[i]; g.box("c" + r + "_" + i, x0 + (i + 0.5) * u, yy, u - 5, 32, { t: ch ? st.u[i] : c, size: 17, bold: true, r: 7, c: ch ? "g2" : df ? "red" : r ? "g1" : "g0", fill: "tint", on: !!ch }); }); }); y += 86; if (st.m) { const m = R.length, s2 = 52, v = Math.min(42, (W - s2 - 8) / m), x1 = Math.max(s2, W / 2 - (m * v) / 2 + 18), X = (i) => x1 + (i + 0.5) * v; [["trong s", "in s"], ["trong t", "in t"]].concat(st.m > 1 ? [["lệch", "diff"]] : []).forEach((nm, r) => g.text("m" + r, x1 - 6, y + 34 + r * 31, nm, { size: 12.5, c: "soft", a: "end" })); R.forEach(([c, p, q], i) => { const d = p - q; g.text("k" + c, X(i), y + 9, c, { size: 15, bold: true }); [p, q].forEach((z, r) => g.box("q" + r + "_" + c, X(i), y + 34 + r * 31, v - 5, 26, { t: String(z), size: 14, r: 6, c: z ? (r ? "g1" : "g0") : "line", fill: z ? "tint" : "pane" })); if (st.m > 1) g.box("d" + c, X(i), y + 96, v - 5, 26, { t: d > 0 ? "+" + d : d < 0 ? "−" + -d : "0", size: v < 28 ? 12 : 14, bold: d > 0, r: 6, c: d > 0 ? "g2" : d < 0 ? "soft" : "line", fill: d ? "tint" : "pane", on: d > 0 }); }); y += 116; } }
    if (st.done) ans([`${out} bước`, `${outE} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
