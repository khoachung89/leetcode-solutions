const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3042, Count Prefix and Suffix Pairs I. Compare every pair i before j and count it when the earlier word both starts and ends the later word. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 or 4 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ab", "abab", "abcab", "aba"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["pa", "papa", "ma", "mama"]] },
    ex1: { name: ["Từ dài đứng trước", "The longer word comes first"], input: [["abab", "ab"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => arr(r(1, 4), () => "aab"[r(0, 2)]).join(""); return [arr(r(3, 4), w)];
  },
  code: [
    "count = 0",
    "for j in range(len(words)):",
    "    for i in range(j):",
    "        if words[j].startswith(words[i]) and words[j].endswith(words[i]):",
    "            count += 1",
    "return count",
  ],

  record([D]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, S = []; let answer = 0, only = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < j; i++) { const a = D[i], b = D[j], pre = b.startsWith(a), suf = b.endsWith(a); if (pre) only++; if (pre && suf) answer++; S.push({ i, j, a, b, pre, suf, c: answer }); }
    let plain = 0; D.forEach((b, j) => D.forEach((a, i) => { if (i < j && a.length <= b.length && b.slice(0, a.length) === a && b.slice(b.length - a.length) === a) plain++; }));
    if (plain !== answer) throw new Error("recorded run differs from comparing slices");
    const good = S.filter((q) => q.pre && q.suf), wrong = S.find((q) => q.pre && !q.suf), pairs = n * (n - 1) / 2;
    push(0, ["Từ trước vừa mở đầu vừa kết thúc từ sau", "The earlier word starts and ends the later one"], ["Đếm các cặp mà từ đứng <b>trước</b> trong danh sách nằm ở <b>cả đầu lẫn cuối</b> của từ đứng sau.", "Count pairs where the word <b>earlier</b> in the list sits at <b>both the start and the end</b> of the later word."], {});
    push(0, [`Đáp án của ví dụ này: ${answer} cặp`, `This example's answer: ${answer} pair${es(answer)}`], good.length ? [`${good.slice(0, 3).map((q) => `“${q.a}” trong “${q.b}”`).join(", ")}${good.length > 3 ? "…" : "."}`, `${good.slice(0, 3).map((q) => `“${q.a}” in “${q.b}”`).join(", ")}${good.length > 3 ? "…" : "."}`] : ["Không cặp nào thỏa cả hai điều kiện.", "No pair meets both conditions."], good.length ? { i: good[0].i, j: good[0].j, both: 1 } : {});
    push(1, wrong ? ["Chỉ cần từ trước mở đầu từ sau?", "Is starting the later word enough?"] : ["Cặp nào cũng xét, bất kể thứ tự?", "Look at pairs in any order?"], wrong ? [`“${wrong.a}” mở đầu “${wrong.b}” nhưng không kết thúc nó. Chỉ xem phần đầu sẽ đếm thành <b>${only}</b> thay vì <b>${answer}</b>.`, `“${wrong.a}” starts “${wrong.b}” but does not end it. Checking only the start would count <b>${only}</b> instead of <b>${answer}</b>.`] : ["Không. Từ phải nằm gọn trong từ kia là từ đứng <b>trước</b>. Đổi chỗ hai từ là đổi đáp án.", "No. The word that must fit inside the other is the one that comes <b>first</b>. Swapping two words changes the answer."], wrong ? { i: wrong.i, j: wrong.j, both: 1 } : {});
    push(1, ["Đặt từ trước vào hai đầu của từ sau", "Lay the earlier word on both ends"], [`Khớp cả hai đầu mới đếm, hai chỗ đó được phép chồng lên nhau. Danh sách ngắn nên thử ${pairs === 1 ? "cặp duy nhất" : `hết <b>${pairs}</b> cặp`} là đủ.`, `Count it only when both ends match, and the two spots may overlap. The list is short, so trying ${pairs === 1 ? "the only pair" : `all <b>${pairs}</b> pairs`} is fine.`], {});
    push(2, ["Bắt đầu: chưa có cặp nào", "Start: no pairs yet"], ["Với mỗi từ sau, xét mọi từ đứng trước nó.", "For each later word, check every word before it."], { c: 0, lines: [0] });
    S.forEach((q) => { const ok = q.pre && q.suf, long = q.a.length > q.b.length; push(2, [`“${q.a}” và “${q.b}”: ${ok ? "đếm" : "bỏ"}`, `“${q.a}” and “${q.b}”: ${ok ? "count it" : "skip"}`], ok ? [`Khớp cả đầu lẫn cuối. Số cặp: <b>${q.c}</b>.`, `It matches at the start and at the end. Pairs: <b>${q.c}</b>.`] : long ? ["Từ trước dài hơn từ sau nên không thể nằm gọn bên trong.", "The earlier word is longer, so it cannot fit inside."] : q.pre ? ["Khớp ở đầu, <b>không khớp ở cuối</b>.", "It matches at the start, <b>not at the end</b>."] : q.suf ? ["Khớp ở cuối, <b>không khớp ở đầu</b>.", "It matches at the end, <b>not at the start</b>."] : ["Hai đầu đều không khớp.", "Neither end matches."], { i: q.i, j: q.j, both: 1, c: q.c, lines: ok ? [1, 2, 3, 4] : [1, 2, 3] }); });
    end([`Có <b>${answer}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> pair${es(answer)}.`], ["n từ, mỗi từ dài tối đa L: <b>O(n² · L)</b>. Với 50 từ thì tức thì.", "With n words of length up to L: <b>O(n² · L)</b>. For 50 words that is instant."], ["Nhìn giới hạn trước: nhỏ thì cứ <b>thử mọi cặp</b>. Danh sách 100.000 từ (bài 3045) mới cần cây tiền tố.", "Check the limits first: when small, just <b>try every pair</b>. A list of 100,000 words (problem 3045) calls for a trie."], { c: answer, lines: [5] });
    return { answer, steps, D, n };
  },

  draw(st, g, { D, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("wl", ["danh sách từ", "the list of words"], { size: 14 });
    chips("w", D, (v, i) => (i === st.i ? "g1#" : i === st.j ? "g3#" : st.i === undefined ? "g0" : "line"), { min: 40, h: 34, size: 16 });
    y += 6;
    if (st.both) {
      const a = D[st.i], b = D[st.j], L = Math.max(a.length, b.length), side = 78, c = Math.min(40, (W - side - 10) / L), s = c - 4, x0 = side + (W - side - 10 - L * c) / 2, X = (k) => x0 + (k + .5) * c, h = 34, fit = a.length <= b.length, off = b.length - a.length;
      const row = (key, w, at, name, f) => { const yy = y + h / 2; g.text(key + "n", x0 - 8, yy, name, { size: 13.5, a: "end" }); [...w].forEach((v, k) => g.box(key + k, X(k + at), yy, s, h, { t: v, size: 18, bold: true, r: 6, ...look(f(v, k)) })); y += h + 8; };
      row("p", a, 0, ["ở đầu", "at start"], (v, k) => (v === b[k] ? "g2" : "red"));
      row("b", b, 0, ["từ sau", "later"], () => "g3");
      if (fit) row("q", a, off, ["ở cuối", "at end"], (v, k) => (v === b[k + off] ? "g2" : "red"));
      note("lg", fit ? ["xanh: khớp; đỏ: khác", "green: same letter; red: different"] : ["từ trước thò ra ngoài", "the earlier word sticks out"], { size: 13.5 });
    }
    if (st.c !== undefined) note("c", [`số cặp: ${st.c}`, `pairs: ${st.c}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans([`${answer} cặp`, `${answer} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
