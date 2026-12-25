const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 676, Implement Magic Dictionary. Hide one letter. Two words that differ in exactly that letter now look the same. So store how many dictionary words give each hidden form, and a question only looks up its own hidden forms. Viewers play, pause, step or scrub, switch language, change speed and try random short words over three letters and up to five questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MagicDictionary", "buildDict", "search", "search", "search", "search"], [[], [["cat", "cot", "dog"]], ["bat"], ["dog"], ["cat"], ["act"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["MagicDictionary", "buildDict", "search", "search", "search", "search"], [[], [["hello", "leetcode"]], ["hello"], ["hhllo"], ["hell"], ["leetcoded"]]] },
    ex1: { name: ["Từ chỉ có một chữ", "Words of one letter"], input: [["MagicDictionary", "buildDict", "search", "search", "search"], [[], [["a", "to"]], ["a"], ["b"], ["so"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => arr(r(1, 4), () => "abc"[r(0, 2)]).join(""), D = [...new Set(arr(r(1, 4), w))], o = ["MagicDictionary", "buildDict"], a = [[], [D]]; for (let q = r(1, 5); q--;) { o.push("search"); a.push([r(0, 2) ? w() : D[r(0, D.length - 1)]]); } return [o, a];
  },
  code: [
    ["buildDict(các từ):", "buildDict(words):"],
    ["    với mỗi từ, che từng chữ một bằng *", "    for each word, hide one letter at a time with *"],
    ["    đếm[mẫu] += 1", "    count[form] += 1"],
    ["search(từ):", "search(word):"],
    ["    mình = 1 nếu từ có trong từ điển,     không thì 0", "    own = 1 if the word is in the dictionary,     else 0"],
    ["    có mẫu nào của từ mà đếm[mẫu] > mình?     đúng", "    is count[form] > own for some form of the word?     true"],
    ["    không thì sai", "    otherwise false"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = args[1][0], M = (w) => [...w].map((_, i) => w.slice(0, i) + "*" + w.slice(i + 1)), C = {}; [...new Set(D)].forEach((w) => M(w).forEach((p) => { C[p] = (C[p] || 0) + 1; })); const answer = [null, null], S = []; let sc = 0; for (let i = 2; i < ops.length; i++) { const w = args[i][0], own = D.includes(w) ? 1 : 0, ms = M(w), cs = ms.map((p) => C[p] || 0), h = cs.findIndex((c) => c > own); answer.push(h >= 0); sc += D.reduce((a, d) => a + d.length, 0); S.push({ w, own, ms, cs, h, to: h >= 0 ? D.find((d) => d !== w && d.length === w.length && M(d)[h] === ms[h]) : "" }); } const P = Object.keys(C), nq = S.length, sm = P.length <= 18 && nq <= 8 && S.every((t) => t.w.length <= 10), mxw = Math.max(...D.map((d) => d.length)), fw = S.find((t) => t.own && t.h < 0), two = P.find((p) => C[p] > 1);
    push(0, ["Đổi đúng một chữ thì có trong từ điển?", "Change exactly one letter to get a known word?"], [`Nạp từ điển một lần${sm ? `: ${D.map((d) => `<b>${d}</b>`).join(", ")}` : ""}. Mỗi lần hỏi một từ: đổi <b>đúng một chữ</b> của nó có thành một từ trong từ điển không?`, `The dictionary is loaded once${sm ? `: ${D.map((d) => `<b>${d}</b>`).join(", ")}` : ""}. For each word asked: can changing <b>exactly one letter</b> turn it into a dictionary word?`], { s: -1 });
    push(0, ["Kết quả các lần hỏi", "The answers"], [sm ? S.map((t) => (t.h >= 0 ? `${t.w} → ${t.to}` : `${t.w}: không`)).join("; ") + "." : `${num(nq)} lần hỏi.`, sm ? S.map((t) => (t.h >= 0 ? `${t.w} → ${t.to}` : `${t.w}: no`)).join("; ") + "." : `${numE(nq)} questions.`], { s: -1 });
    push(1, ["So với từng từ trong từ điển?", "Compare with every dictionary word?"], [`Mỗi lần hỏi phải đọc lại <b>cả từ điển</b>: ở đây ${num(sc)} chữ. Từ điển lớn và hỏi nhiều thì chậm.${fw ? ` Và cẩn thận: “${fw.w}” có sẵn trong từ điển, nhưng <b>không đổi chữ nào thì không tính</b>.` : ""}`, `Every question reads <b>the whole dictionary</b> again: ${numE(sc)} letters here. That is slow for a large dictionary.${fw ? ` And careful: “${fw.w}” is in the dictionary, but <b>changing nothing does not count</b>.` : ""}`], { s: -1 });
    push(2, ["Che một chữ thì hai từ giống hệt nhau", "Hide one letter and the two look alike"], [`Hai từ khác nhau đúng ở một chỗ thì che chỗ đó đi là <b>giống hệt</b>. Vậy ghi sẵn: mỗi mẫu che có <b>mấy từ</b> cho ra nó.${two && sm ? ` Mẫu ${two} có ${C[two]} từ.` : ""}`, `Two words that differ in one place become <b>identical</b> once that place is hidden. So store for each hidden form <b>how many words</b> give it.${two && sm ? ` The form ${two} has ${C[two]} words.` : ""}`], { s: -1, tb: 1, lines: [0, 1, 2] });
    if (sm) S.forEach((t, i) => push(2, [`Hỏi “${t.w}”: ${t.h >= 0 ? "được" : "không"}`, `Ask “${t.w}”: ${t.h >= 0 ? "yes" : "no"}`], t.h >= 0 ? [`${t.own ? "Từ này có trong từ điển nên tự góp 1 vào mẫu của nó, cần <b>hơn 1</b>. " : ""}Mẫu <b>${t.ms[t.h]}</b> có ${t.cs[t.h]} từ: đổi thành “${t.to}”.`, `${t.own ? "This word is in the dictionary and counts 1 in its own forms, so we need <b>more than 1</b>. " : ""}The form <b>${t.ms[t.h]}</b> has ${t.cs[t.h]} word${es(t.cs[t.h])}: it becomes “${t.to}”.`] : t.own ? ["Mọi mẫu đều chỉ có 1 từ, và đó là <b>chính nó</b>. Không đổi thì không tính.", "Every form has just 1 word, and that is <b>the word itself</b>. Changing nothing does not count."] : ["Không mẫu nào có trong bảng.", "None of its forms is in the table."], { s: i, tb: 1, lines: t.h >= 0 ? [3, 4, 5] : [3, 4, 6] })); else push(2, ["Trả lời từng câu", "Answer each question"], [`${num(nq)} lần hỏi, ${num(P.length)} mẫu.`, `${numE(nq)} questions, ${numE(P.length)} forms.`], { s: -1, tb: 1, lines: [3, 4, 5, 6] });
    end(["Mọi câu hỏi đã trả lời.", "All questions are answered."], ["Từ dài L có L mẫu, mỗi mẫu dài L: <b>O(L²)</b> mỗi lần hỏi, không phụ thuộc số từ.", "A word of length L has L forms of length L: <b>O(L²)</b> per question, however many words there are."], ["“Khác nhau đúng một chỗ”: <b>che chỗ đó đi</b> rồi so bằng nhau.", "“Differ in exactly one place”: <b>hide that place</b> and compare for equality."], { s: -1, tb: 1 });
    return { answer, steps, D: sm ? D : [], P: sm ? P.map((p) => [p, C[p]]) : [], S: sm ? S : [], sm, as: S.map((t) => (t.h >= 0 ? "✓" : "✗")).slice(0, 12).join(" "), answer };
  },

  draw(st, g, { D, P, S, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(từ điển quá lớn để vẽ)", "(dictionary too large to draw)"]); else { const t = S[st.s], hs = t ? new Set(t.ms) : new Set(); note("qw", t ? [`hỏi: ${t.w}`, `ask: ${t.w}`] : ["từ điển", "dictionary"], { size: 14, bold: true, c: t ? "g1" : "soft" }); if (t) { chips("mq", t.ms.map((m, i) => `${m}: ${t.cs[i]}`), (v, i) => (t.cs[i] > t.own ? "g2#" : t.cs[i] ? "g1" : "line"), { size: 14, h: 28 }); note("nd", t.own ? ["cần hơn 1 (đã có chính nó)", "need more than 1 (it counts itself)"] : ["cần ít nhất 1", "need at least 1"], { size: 13, c: "soft" }); } else chips("dw", D, () => "g0", { size: 15, h: 30 }); y += 10; if (st.tb) { note("tl", ["mẫu che: số từ trong từ điển", "hidden form: number of dictionary words"], { size: 12.5, c: "soft" }); chips("pt", P.map(([p, c]) => `${p}: ${c}`), (v, i) => (hs.has(P[i][0]) ? (P[i][1] > t.own ? "g2!" : "g1!") : P[i][1] > 1 ? "g3" : "g0"), { size: 13, h: 26 }); } }
    if (st.done) ans([as, as]);
    g.text("floor", 0, y, "");
  },
};
