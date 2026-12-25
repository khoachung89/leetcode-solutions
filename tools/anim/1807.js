const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1807, Evaluate the Bracket Pairs of a String. Walk the string once. At an opening bracket, read the key up to the closing one and look it up in a map, writing a question mark when it is unknown. Viewers play, pause, step or scrub, switch language, change speed and try random strings with bracketed keys.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["hi(me)and(you)", [["me", "bob"], ["cat", "tom"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(name)is(age)yearsold", [["name", "bob"], ["age", "two"]]] },
    ex1: { name: ["Một khóa dùng nhiều lần", "One key used many times"], input: ["(a)(a)(a)aaa", [["a", "yes"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const K = ["a", "bc", "d", "ef"].filter(() => r(0, 1)), s = arr(r(1, 5), () => r(0, 1) ? "(" + ["a", "bc", "d", "ef"][r(0, 3)] + ")" : ["x", "yz", "o"][r(0, 2)]).join(""); return [s, K.map((k) => [k, ["u", "vw", "xyz"][r(0, 2)]])];
  },
  code: [
    ["bảng: khóa → giá trị,     ra = rỗng,     i = 0", "map: key → value,     out = empty,     i = 0"],
    ["khi chưa hết chuỗi:", "while the string is not finished:"],
    ["    s[i] là chữ:     thêm vào ra,     i + 1", "    s[i] is a letter:     append it,     i + 1"],
    ["    s[i] là “(”:     đọc khóa tới “)”", "    s[i] is “(”:     read the key up to “)”"],
    ["        thêm bảng[khóa],     không có thì thêm “?”", "        append map[key],     or “?” if missing"],
    ["trả về ra", "return out"],
  ],

  record([s, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(K), P = []; let i = 0; while (i < s.length) { if (s[i] === "(") { const j = s.indexOf(")", i), k = s.slice(i + 1, j); P.push({ a: i, b: j, k, v: M.has(k) ? M.get(k) : "?", hit: M.has(k) }); i = j + 1; } else { let j = i; while (j + 1 < s.length && s[j + 1] !== "(") j++; P.push({ a: i, b: j, v: s.slice(i, j + 1) }); i = j + 1; } } const answer = P.map((p) => p.v).join(""), sm = s.length <= 22 && answer.length <= 22 && K.length <= 6 && P.length <= 10, miss = P.find((p) => p.k != null && !p.hit), keys = P.filter((p) => p.k != null); let sub = s; if (sm) K.forEach(([k, v]) => { sub = sub.split("(" + k + ")").join(v); });
    push(0, ["Thay khóa trong ngoặc", "Replace the bracketed keys"], ["Mỗi <b>(khóa)</b> được thay bằng giá trị đã biết của nó, hoặc bằng <b>?</b> nếu không biết. Ngoặc không lồng nhau.", "Each <b>(key)</b> is replaced by its known value, or by <b>?</b> if unknown. Brackets never nest."], { n: 0 });
    push(0, ["Chuỗi sau khi thay", "The string afterwards"], sm ? [`Kết quả: “${answer}”.`, `The result: “${answer}”.`] : [`Dài ${num(answer.length)} ký tự.`, `${numE(answer.length)} characters long.`], { n: P.length });
    push(1, ["Với từng khóa, thay trên cả chuỗi?", "Replace key by key over the string?"], miss && sm ? [`Mỗi khóa phải quét lại cả chuỗi, mà xong vẫn còn sót <b>(${miss.k})</b> vì không có trong danh sách.`, `Every key rescans the whole string, and <b>(${miss.k})</b> is still left, as it is not on the list.`] : ["Mỗi khóa phải <b>quét lại cả chuỗi</b>, mà khóa không có trong danh sách thì vẫn còn sót.", "Every key <b>rescans the whole string</b>, and keys missing from the list would be left over."], { n: 0, sub: sm ? sub : "" });
    push(2, ["Đi từ chuỗi, tra trong bảng", "Walk the string, look up the map"], ["Đọc chuỗi <b>một lần</b>. Gặp ngoặc thì đọc khóa rồi hỏi bảng: có giá trị không?", "Read the string <b>once</b>. At a bracket, read the key and ask the map for its value."], { n: 0, lines: [0] });
    if (sm) P.forEach((p, q) => push(2, p.k != null ? (p.hit ? [`(${p.k}) thành ${p.v}`, `(${p.k}) becomes ${p.v}`] : [`(${p.k}) thành ?`, `(${p.k}) becomes ?`]) : [`Chép “${p.v}”`, `Copy “${p.v}”`], p.k != null ? (p.hit ? [`Bảng có khóa <b>${p.k}</b>, ghi giá trị <b>${p.v}</b>.`, `The map knows <b>${p.k}</b>, so write <b>${p.v}</b>.`] : [`Bảng <b>không có</b> khóa ${p.k}, ghi dấu hỏi.`, `The map <b>does not know</b> ${p.k}, so write a question mark.`]) : ["Chữ ngoài ngoặc thì giữ nguyên.", "Letters outside brackets stay as they are."], { n: q + 1, q, key: p.k, lines: p.k != null ? [3, 4] : [2] })); else push(2, ["Một lượt từ trái sang phải", "One pass from left to right"], [`Có ${num(keys.length)} chỗ phải tra.`, `${numE(keys.length)} lookup${es(keys.length)} in all.`], { n: P.length, lines: [1, 2, 3, 4] });
    end([sm ? `Kết quả: <b>${answer}</b>.` : "Đã thay xong cả chuỗi.", sm ? `The result: <b>${answer}</b>.` : "The whole string is done."], ["Mỗi ký tự đọc một lần: <b>O(độ dài chuỗi + danh sách)</b>.", "Each character is read once: <b>O(string + list)</b>."], ["Thay nhiều khóa trong một chuỗi? <b>Đi theo chuỗi</b> và tra bảng, đừng đi theo khóa.", "Many keys to replace? <b>Follow the string</b> and look up, instead of following the keys."], { n: P.length, lines: [5] });
    return { answer, steps, s: sm ? s : "", K: sm ? K : [], P: sm ? P : [], sm, answer };
  },

  draw(st, g, { s, K, P, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const at = (i) => P.findIndex((p) => i >= p.a && i <= p.b), col = (q) => (P[q].k == null ? "g0" : P[q].hit ? "g2" : "g1"), N = Math.max(s.length, answer.length), mw = Math.min(30, (W - 10) / N); cells("s", s.split(""), (c, i) => { const q = at(i), k = P[q].k != null; return st.q === q ? col(q) + "!" : q < st.n ? col(q) : k ? "g3" : ""; }, { idx: false, max: mw, h: 30, size: Math.min(17, mw * 0.8) }); y += 4; if (K.length) chips("k", K.map(([k, v]) => `${k} → ${v}`), (v, i) => (st.key === K[i][0] ? "g2#" : "g3"), { size: 14, h: 28 }); else note("ke", ["(danh sách trống)", "(the list is empty)"]); y += 4; if (st.sub) cells("u", st.sub.split(""), (c, i) => { const a = st.sub.lastIndexOf("(", i), b = st.sub.indexOf(")", a); return a >= 0 && i <= b ? "red" : "soft"; }, { idx: false, max: mw, h: 30, size: Math.min(17, mw * 0.8) }); else if (!st.done) { const out = []; P.slice(0, st.n).forEach((p, q) => p.v.split("").forEach((c) => out.push([c, q]))); const L = Array.from({ length: answer.length }, (_, i) => (out[i] ? out[i][0] : "")); cells("o", L, (v, i) => (out[i] ? (st.q === out[i][1] ? col(out[i][1]) + "!" : col(out[i][1])) : "line~"), { idx: false, max: mw, h: 30, size: Math.min(17, mw * 0.8) }); } }
    if (st.done) ans(sm ? answer : "✓");
    g.text("floor", 0, y, "");
  },
};
