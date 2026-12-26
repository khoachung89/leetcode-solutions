const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3019, Number of Changing Keys. Turn every letter into lower case and compare each one with its left neighbour. Every pair that differs is one change of key. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aAbBBca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aAbBcC"] },
    ex1: { name: ["Chỉ một phím", "One key only"], input: ["AaAaAa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 8); return [arr(n, () => { const c = "abc"[r(0, 2)]; return r(0, 1) ? c : c.toUpperCase(); }).join("")];
  },
  code: [
    "s = s.lower()",
    "count = 0",
    "for i in range(1, len(s)):",
    "    if s[i] != s[i - 1]:",
    "        count += 1",
    "return count",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...s], n = L.length, low = L.map((c) => c.toLowerCase()), plain = (s.toLowerCase().match(/(.)\1*/g) || []).length - 1, raw = L.filter((c, i) => i && c !== L[i - 1]).length, kinds = new Set(low).size;
    const Mr = L.map((c, i) => (!i ? "" : c === L[i - 1] ? "=" : low[i] === low[i - 1] ? "bad" : "+1"));
    push(0, ["Đổi phím bao nhiêu lần?", "How many changes of key?"], [`Gõ <b>${s.length > 20 ? s.slice(0, 20) + "…" : s}</b> từ trái sang phải. Phím Shift không tính, nên a và A là <b>cùng một phím</b>.`, `Type <b>${s.length > 20 ? s.slice(0, 20) + "…" : s}</b> from left to right. Shift does not count, so a and A are <b>the same key</b>.`], { i: -1 });
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], plain ? [`Phải chuyển sang phím khác <b>${plain}</b> lần.`, `The finger moves to another key <b>${plain}</b> time${es(plain)}.`] : ["Từ đầu tới cuối chỉ dùng một phím.", "One key does it all, from start to end."], { i: -1 });
    push(1, ["So thẳng hai ký tự kề nhau?", "Compare the characters as they are?"], raw !== plain ? [`Sẽ đếm được ${raw}, <b>thừa ${raw - plain}</b>: máy coi a khác A, dù cùng một phím.`, `That counts ${raw}, <b>${raw - plain} too many</b>: a and A differ as characters, yet share a key.`] : ["Lần này vẫn đúng, nhưng chỉ cần một cặp a, A đứng cạnh nhau là <b>đếm thừa</b>.", "It works this time, but one a next to an A would be <b>counted by mistake</b>."], { i: -1, M: Mr });
    push(1, ["Đưa hết về chữ thường trước", "Go to lower case first"], [kinds - 1 !== plain ? `Đếm số chữ khác nhau cũng không được: quay lại phím cũ <b>vẫn là một lần đổi</b>. Phải so từng cặp kề nhau.` : "Rồi mới so <b>từng cặp kề nhau</b>. Khác nhau thì cộng một.", kinds - 1 !== plain ? `Counting distinct letters fails too: going back to an old key <b>is still a change</b>. Compare neighbour by neighbour.` : "Then compare <b>each pair of neighbours</b>. If they differ, add one."], { i: -1, low: true });
    push(2, ["Bắt đầu đếm từ 0", "Start counting from 0"], n > 1 ? ["Ký tự đầu tiên không có gì đứng trước, nên bắt đầu từ ký tự thứ hai.", "Nothing comes before the first letter, so begin with the second one."] : ["Chỉ có một ký tự, không có cặp nào để so.", "There is only one letter, so no pair to compare."], { i: -1, low: true, c: 0, M: [], lines: [0, 1] });
    let c = 0; const M = [""];
    for (let i = 1; i < n; i++) { const d = low[i] !== low[i - 1]; if (d) c++; M.push(d ? "+1" : "="); push(2, d ? [`${low[i - 1]} → ${low[i]}: đổi phím`, `${low[i - 1]} → ${low[i]}: a new key`] : [`${L[i - 1]} → ${L[i]}: vẫn phím cũ`, `${L[i - 1]} → ${L[i]}: the same key`], d ? [`Hai chữ khác nhau, đếm lên <b>${c}</b>.`, `The letters differ, so the count is now <b>${c}</b>.`] : [`Viết thường đều là ${low[i]}. Vẫn là ${c}.`, `Both are ${low[i]} in lower case. Still ${c}.`], { i, low: true, c, M: [...M], lines: d ? [2, 3, 4] : [2, 3] }); }
    const answer = c; if (answer !== plain) throw new Error("wrong count");
    end([`Đổi phím <b>${answer}</b> lần.`, `The key changes <b>${answer}</b> time${es(answer)}.`], ["Mỗi cặp kề nhau xét một lần: <b>O(n)</b> thời gian.", "Each pair of neighbours is compared once: <b>O(n)</b> time."], ["Đề nói hai thứ “coi như nhau”? <b>Đưa về cùng một dạng</b> trước, rồi mới so sánh.", "Two things “count as the same”? <b>Bring them to one form</b> first, then compare."], { i: -1, low: true, M: [...M], lines: [5] });
    return { answer, steps, L, low };
  },

  draw(st, g, { L, low, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const on = (i) => st.i > 0 && (i === st.i || i === st.i - 1);
    note("l1", ["gõ vào", "typed"], { size: 13.5 });
    const R = cells("a", L, (v, i) => (on(i) && !st.low ? "g1#" : "g0"), { idx: false, max: 46 });
    if (st.low) { note("l2", ["phím (chữ thường)", "key (lower case)"], { size: 13.5 }); cells("b", low, (v, i) => (on(i) ? "g1#" : "g1"), { idx: false, max: 46 }); }
    if (st.M) { y += 4; st.M.forEach((m, i) => { if (m) g.text("m" + i, (R.X(i) + R.X(i - 1)) / 2, y + 8, m === "bad" ? "+1" : m, { size: 16, bold: true, c: m === "bad" ? "red" : m === "=" ? "soft" : "g2" }); }); y += 26; }
    if (st.M && !st.low && st.M.includes("bad")) note("k", ["đỏ: đếm nhầm, vì cùng một phím", "red: counted by mistake, same key"], { size: 13.5, c: "red" });
    if (st.c !== undefined) note("c", `count = ${st.c}`, { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
