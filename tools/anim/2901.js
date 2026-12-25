const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2901, Longest Unequal Adjacent Groups Subsequence II. The same frame as the longest increasing subsequence, with \"is smaller\" replaced by \"different group, equal length, one letter apart\". Each word looks back at every earlier word it may follow. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of two-letter words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cat", "bat", "cot", "bag", "bit", "cog"], [1, 2, 2, 1, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["bab", "dab", "cab"], [1, 2, 2]] },
    ex1: { name: ["Từ dài ngắn khác nhau", "Words of different lengths"], input: [["aaa", "aab", "ab", "aac", "bab"], [1, 2, 3, 1, 2]] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6), S = new Set(); while (S.size < n) S.add(arr(2, () => "abc"[r(0, 2)]).join("")); return [[...S], arr(n, () => r(1, 3))];
  },
  code: [
    ["dài[i] = 1,     trước[i] = −1          (dãy dài nhất kết thúc ở từ i)", "len[i] = 1,     prev[i] = −1          (longest sequence ending at word i)"],
    ["với mỗi từ i,     với mỗi từ j trước nó:", "for each word i,     for each earlier word j:"],
    ["    khác nhóm,   cùng độ dài,   khác đúng 1 chữ?", "    other group,   same length,   exactly 1 letter different?"],
    ["    dài[j] + 1 > dài[i]:   dài[i] = dài[j] + 1,     trước[i] = j", "    len[j] + 1 > len[i]:   len[i] = len[j] + 1,     prev[i] = j"],
    ["từ i có dài[i] lớn nhất, lần theo trước[] về đầu", "from the i with the largest len[i], follow prev[] back"],
  ],

  record([A, G]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7 && A.every((w) => w.length <= 5), D = Array(n).fill(1), P = Array(n).fill(-1), T = [], ham = (a, b) => (a.length !== b.length ? -1 : [...a].filter((c, i) => c !== b[i]).length); for (let i = 0; i < n; i++) { const V = []; for (let j = 0; j < i; j++) { const h = ham(A[i], A[j]), x = G[i] === G[j] ? "g" : h < 0 ? "l" : h !== 1 ? "d" : ""; if (!x && D[j] + 1 > D[i]) { D[i] = D[j] + 1; P[i] = j; } V.push(x); } T.push({ i, V, D: [...D], P: [...P] }); } let b = 0; for (let i = 0; i < n; i++) if (D[i] > D[b]) b = i; const W1 = []; for (let x = b; x >= 0; x = P[x]) W1.unshift(x); const answer = W1.map((i) => A[i]);
    push(0, ["Dãy từ dài nhất, đổi dần từng chữ", "Longest chain, one letter at a time"], ["Hai từ liền nhau trong dãy phải <b>khác nhóm</b>, <b>cùng độ dài</b> và <b>khác đúng một chữ</b>. Giữ nguyên thứ tự.", "Neighbours in the chain must be in <b>different groups</b>, have <b>equal length</b> and differ in <b>exactly one letter</b>. Order is kept."], {});
    push(0, [`Dài nhất: ${W1.length} từ`, `The longest has ${W1.length} word${es(W1.length)}`], sm ? [`<b>${answer.join(" → ")}</b>.`, `<b>${answer.join(" → ")}</b>.`] : ["Dãy dài nhất nào cũng được.", "Any longest chain will do."], { W1 });
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`n từ có <b>2ⁿ</b> dãy con. Lấy từ đầu tiên hợp lệ cũng có thể sai.`, `n words have <b>2ⁿ</b> subsequences. Taking the first word that fits can also go wrong.`], {});
    push(2, ["Hỏi: dãy dài nhất kết thúc ở từ này?", "Ask: longest chain ending at this word?"], ["Giống dãy tăng dài nhất, chỉ thay phép <b>so sánh</b> giữa hai từ.", "Like the longest increasing subsequence, with another <b>comparison</b> between two words."], { D: sm ? D.map(() => 1) : null, lines: [0] });
    if (sm) T.slice(1).forEach((t) => { const ok = t.V.filter((x) => !x).length, p = t.P[t.i]; push(2, [`Từ ${A[t.i]}: dài ${t.D[t.i]}`, `Word ${A[t.i]}: length ${t.D[t.i]}`], p < 0 ? [`Không từ nào phía trước nối được với ${A[t.i]}: <b>bắt đầu mới</b>.`, `No earlier word can lead to ${A[t.i]}: <b>start fresh</b>.`] : [`${ok > 1 ? `${ok} từ nối được, tốt nhất là` : "Nối được với"} <b>${A[p]}</b>: ${t.D[p]} + 1 = ${t.D[t.i]}.`, `${ok > 1 ? `${ok} words fit, the best is` : "It can follow"} <b>${A[p]}</b>: ${t.D[p]} + 1 = ${t.D[t.i]}.`], { ...t, on: true, p, lines: p < 0 ? [1, 2] : [1, 2, 3] }); }); else push(2, ["Mỗi từ nhìn lại mọi từ trước", "Each word looks back"], ["Nối vào dãy dài nhất hợp lệ.", "It extends the longest chain that fits."], { lines: [1, 2, 3] });
    end([`Dãy có <b>${W1.length}</b> từ.`, `The chain has <b>${W1.length}</b> word${es(W1.length)}.`], ["Mỗi cặp so tối đa L chữ: <b>O(n² × L)</b>.", "Each pair compares up to L letters: <b>O(n² × L)</b>."], ["Dãy con dài nhất với <b>điều kiện giữa hai phần tử kề nhau</b>? Dùng khung \"kết thúc ở i\".", "Longest subsequence with a <b>rule between neighbours</b>? Use the \"ending at i\" frame."], { W1, D: sm ? D : null, P, lines: [4] });
    return { answer, steps, A, G, sm, n, cnt: W1.length };
  },

  draw(st, g, { A, G, sm, n, cnt }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const h = 32, x0 = W / 2 - 62, w = 64, WHY = { g: ["cùng nhóm", "same group"], l: ["khác độ dài", "other length"], d: ["khác hơn 1 chữ", "> 1 letter off"] }; g.text("hg", x0 + 62, y + 8, ["nhóm", "group"], { size: 12, c: "soft" }); if (st.D) g.text("hd", x0 - 56, y + 8, ["dài", "length"], { size: 12, c: "soft" }); y += 20; const y0 = y; A.forEach((v, i) => { const yy = y0 + i * (h + 6), cur = st.on && i === st.i, inn = st.W1 && st.W1.includes(i), fit = st.on && i < st.i && !st.V[i]; g.box("w" + i, x0, yy + h / 2, w, h, { t: v, size: 15, ...look(cur ? "g1!" : inn ? "g2!" : st.W1 ? "-" : st.on && i === st.p ? "g2!" : fit ? "g2" : st.on && i > st.i ? "-" : "") }); g.box("g" + i, x0 + 62, yy + h / 2, 28, h - 8, { t: String(G[i]), size: 13, ...look("g" + ((G[i] - 1) % 5)) }); if (st.D) g.box("d" + i, x0 - 56, yy + h / 2, 28, h - 4, { t: st.on && i > st.i ? "" : String(st.D[i]), size: 14, ...look(cur ? "g1!" : inn ? "g2" : "soft") }); if (st.on && i < st.i) g.text("y" + i, x0 + 86, yy + h / 2, st.V[i] ? WHY[st.V[i]] : ["✓ nối được", "✓ fits"], { size: 12, a: "start", bold: !st.V[i], c: st.V[i] ? "soft" : "g2" }); }); y = y0 + n * (h + 6) + 6; }
    if (st.done) ans([`${cnt} từ`, `${cnt} word${cnt === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
