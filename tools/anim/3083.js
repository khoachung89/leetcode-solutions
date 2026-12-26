const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3083, Existence of a Substring in a String and Its Reverse. A two-letter piece of the reversed string is a neighbouring pair of the string read backwards. Collect the pairs in a set and look for a pair whose mirror is there too. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cdabexba"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcode"] },
    ex1: { name: ["Không có cặp nào", "No such pair"], input: ["abcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    "pairs = {s[i:i+2] for i in range(len(s) - 1)}",
    "for p in pairs:",
    "    if p[::-1] in pairs:",
    "        return True",
    "return False",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, A = [...s], rev = [...A].reverse().join(""), all = A.slice(1).map((_, i) => s.slice(i, i + 2)), P = [...new Set(all)], flip = (p) => p[1] + p[0];
    const hit = P.findIndex((p) => P.includes(flip(p))), answer = hit >= 0;
    if (all.some((p) => rev.includes(p)) !== answer) throw new Error("recorded run differs from searching the reversed string");
    const p = answer ? P[hit] : "", i0 = answer ? s.indexOf(p) : -1, j0 = answer ? s.indexOf(flip(p)) : -1, mir = A.some((v, i) => v === A[i + 1] || (i + 2 < n && v === A[i + 2]));
    const yes = answer ? { i0, j0 } : {};
    push(0, ["Hai chữ liền nhau có mặt ở cả hai chiều?", "Two letters in a row, found both ways?"], ["Có đoạn <b>hai chữ</b> nào của chuỗi cũng nằm trong chuỗi <b>viết ngược</b> không?", "Is there a <b>two-letter</b> piece of the string that also appears in the <b>reversed</b> string?"], { two: 1 });
    push(0, answer ? [`Có: đoạn “${p}”`, `Yes: the piece “${p}”`] : ["Ví dụ này: không có", "This example: no"], answer ? [`“${p}” có trong chuỗi và cũng có trong chuỗi viết ngược.`, `“${p}” is in the string and in the reversed string too.`] : ["Không đoạn hai chữ nào có mặt trong chuỗi viết ngược.", "No two-letter piece shows up in the reversed string."], { two: 1, ...yes });
    if (answer && !mir) push(1, ["Chỉ tìm chỗ đối xứng như “aa”, “aba”?", "Only look for mirrors like “aa” or “aba”?"], [`Chuỗi này <b>không có</b> chỗ nào như vậy, mà đáp án vẫn là có. “${p}” và “${flip(p)}” có thể nằm <b>cách xa nhau</b>.`, `This string has <b>none</b>, yet the answer is yes. “${p}” and “${flip(p)}” may be <b>far apart</b>.`], { ...yes });
    else push(1, ["Dò từng cặp trong chuỗi viết ngược?", "Search the reversed string for each pair?"], [`Có <b>${all.length}</b> cặp, mỗi cặp lại dò dọc chuỗi <b>${n}</b> chữ: khoảng n² phép so.`, `There ${all.length === 1 ? "is" : "are"} <b>${all.length}</b> pair${es(all.length)}, and each scans the <b>${n}</b>-letter string: about n² comparisons.`], { two: 1 });
    push(1, ["Viết ngược chuỗi là lật từng cặp", "Reversing the string flips each pair"], ["Cặp “xy” của chuỗi thành “yx” trong chuỗi viết ngược. Vậy chỉ cần hỏi: có cặp nào mà <b>cặp lật của nó</b> cũng nằm trong chuỗi?", "A pair “xy” becomes “yx” in the reversed string. So just ask: is there a pair whose <b>flipped pair</b> is in the string too?"], {});
    push(2, [`Gom các cặp liền nhau: ${P.length} cặp khác nhau`, `Collect neighbouring pairs: ${P.length} different`], ["Cho vào một <b>tập hợp</b> để hỏi “có cặp này không?” trong một bước.", "Put them in a <b>set</b>, so “is this pair here?” takes one step."], { set: 1, k: -1, lines: [0] });
    for (let k = 0; k < P.length && (hit < 0 || k <= hit); k++) { const a = P[k], b = flip(a), ok = k === hit; push(2, ok ? (a === b ? [`“${a}” lật lại vẫn là “${a}”: có!`, `“${a}” flipped is still “${a}”: yes!`] : [`“${a}” lật thành “${b}”: có trong tập!`, `“${a}” flips to “${b}”: in the set!`]) : [`“${a}” lật thành “${b}”: không có`, `“${a}” flips to “${b}”: not there`], ok ? ["Tìm thấy một cặp là đủ, dừng ngay.", "One such pair is enough, so stop."] : ["Xem cặp tiếp theo.", "Go on to the next pair."], { set: 1, k, ok, cur: s.indexOf(a), ...(ok ? yes : {}), lines: ok ? [1, 2, 3] : [1, 2] }); }
    end(answer ? [`<b>Có</b>: “${p}”${flip(p) === p ? " đối xứng với chính nó" : ` và “${flip(p)}” đều nằm trong chuỗi`}.`, `<b>Yes</b>: ${flip(p) === p ? `“${p}” is its own mirror` : `both “${p}” and “${flip(p)}” are in the string`}.`] : ["<b>Không</b>: không cặp nào có cặp lật trong chuỗi.", "<b>No</b>: no pair has its flipped pair in the string."], ["Gom các cặp một lượt, hỏi một lượt: <b>O(n)</b>.", "One pass to collect the pairs, one pass to ask: <b>O(n)</b>."], ["Đừng dựng cả chuỗi ngược. Hãy hỏi <b>một mảnh nhỏ biến thành gì</b> khi lật, rồi tra trong tập hợp.", "Do not build the whole reversed string. Ask <b>what one small piece turns into</b>, then look it up in a set."], { set: 1, k: answer ? hit : P.length, ok: answer, ...yes, lines: [answer ? 3 : 4] });
    return { answer, steps, n, A, P, flip };
  },

  draw(st, g, { n, A, P, flip, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const on = (q, i) => q !== undefined && q >= 0 && (i === q || i === q + 1);
    note("sl", ["chuỗi", "the string"], { size: 14 });
    cells("a", A, (v, i) => (st.i0 !== undefined ? (st.two ? (on(st.i0, i) ? "g2#" : "g0") : on(st.i0, i) || on(st.j0, i) ? "g2#" : "g0") : on(st.cur, i) ? "g1#" : "g0"), { idx: false, max: 48 });
    if (st.two) {
      y += 4;
      note("rl", ["chuỗi viết ngược", "the reversed string"], { size: 14 });
      const at = st.i0 === undefined ? -1 : n - 2 - st.j0;
      cells("r", [...A].reverse(), (v, i) => (on(at, i) ? "g2#" : "g3"), { idx: false, max: 48 });
    }
    if (st.set) {
      y += 6;
      note("pl", ["tập các cặp", "the set of pairs"], { size: 14 });
      const cur = P[st.k], mate = cur && flip(cur);
      if (P.length) chips("p", P, (v, i) => (st.ok && (v === cur || v === mate) ? "g2#" : i === st.k ? "g1#" : i < st.k ? "line-" : "g0"), { min: 44, h: 34, size: 17 });
      else note("none", ["(không có cặp nào)", "(no pairs)"]);
    }
    if (st.done) ans(answer ? ["có (true)", "yes (true)"] : ["không (false)", "no (false)"]);
    g.text("floor", 0, y, "");
  },
};
