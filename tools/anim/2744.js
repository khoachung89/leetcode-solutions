const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2744, Find Maximum Number of String Pairs. Each word can only pair with its own reverse, so walk once, ask whether the reverse was already seen, and only then add the word. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 8 two-letter words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["cd", "zz", "dc", "ac", "ca"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ab", "ba", "cc"]] },
    ex1: { name: ["Không ghép được", "No pairs"], input: [["aa", "ab"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const L = []; for (let k = r(4, 8); L.length < k;) { const p = "abcd", w = r(0, 1) && L.length ? [...L[r(0, L.length - 1)]].reverse().join("") : p[r(0, 3)] + p[r(0, 3)]; if (!L.includes(w)) L.push(w); else if (r(0, 9) === 0) k--; if (k < 4) k = 4; } return [L];
  },
  code: [
    "seen = set()",
    "pairs = 0",
    "for w in words:",
    "    if w[::-1] in seen:",
    "        pairs += 1",
    "    seen.add(w)",
    "return pairs",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, rv = (w) => w[1] + w[0], mate = A.map((w, i) => { const j = A.indexOf(rv(w)); return j === i ? -1 : j; }), answer = mate.filter((j, i) => j > i).length, self = A.filter((w) => w[0] === w[1]), bad = answer + self.length;
    push(0, ["Ghép mỗi từ với từ viết ngược của nó", "Match each word with its reverse"], ["Các từ đều khác nhau và có hai chữ. Mỗi từ vào nhiều nhất một cặp. Ghép được mấy cặp?", "The words are all different and have two letters. Each joins at most one pair. How many pairs can we make?"]);
    push(0, answer ? [`Được ${answer} cặp`, `We get ${answer} pair${es(answer)}`] : ["Không ghép được cặp nào", "No pairs at all"], answer ? [`${A.filter((w, i) => mate[i] > i).slice(0, 6).map((w) => `${w} với ${rv(w)}`).join(", ")}.`, `${A.filter((w, i) => mate[i] > i).slice(0, 6).map((w) => `${w} with ${rv(w)}`).join(", ")}.`] : ["Không từ nào có bản viết ngược trong danh sách.", "No word has its reverse elsewhere in the list."], { all: 1 });
    push(1, ["Cứ thấy từ viết ngược là tính?", "Count whenever the reverse is there?"], self.length ? [`Từ ${self[0]} viết ngược vẫn là ${self[0]}. Bỏ nó vào tập rồi mới hỏi thì nó <b>tự ghép với mình</b>, ra ${bad} thay vì ${answer}.`, `${self[0]} reversed is still ${self[0]}. Add it to the set before asking and it <b>pairs with itself</b>, giving ${bad} instead of ${answer}.`] : ["Danh sách này không có từ kiểu zz. Nếu có, bỏ nó vào tập rồi mới hỏi thì nó <b>tự ghép với mình</b>.", "This list has no word like zz. If it did, adding it before asking would make it <b>pair with itself</b>."], { self: 1 });
    push(1, ["Hỏi trước, thêm sau", "Ask first, add after"], ["Các từ khác nhau nên mỗi từ chỉ có <b>một</b> bạn ghép duy nhất, không phải chọn lựa gì. Một tập các từ <b>đã gặp</b> là đủ.", "The words are different, so each has only <b>one</b> possible partner and there is nothing to choose. A set of words <b>already seen</b> is enough."]);
    let p = 0; const seen = [], done = [];
    push(2, ["Tập rỗng, 0 cặp", "An empty set, 0 pairs"], ["Đi qua từng từ từ trái sang phải.", "Go through the words from left to right."], { i: -1, seen: [], p, got: [], lines: [0, 1] });
    A.forEach((w, i) => { const q = rv(w), hit = seen.includes(q); if (hit) { p++; done.push(i, A.indexOf(q)); } push(2, hit ? [`${w}: đã gặp ${q}, thêm một cặp`, `${w}: ${q} was seen, one more pair`] : [`${w}: chưa gặp ${q}`, `${w}: ${q} not seen yet`], hit ? [`Số cặp lên <b>${p}</b>. Rồi thêm ${w} vào tập.`, `That makes <b>${p}</b> pair${es(p)}. Then add ${w} to the set.`] : w === q ? [`Lúc này ${w} chưa nằm trong tập nên không tự ghép. Giờ mới thêm vào.`, `${w} itself is not in the set at this moment, so it cannot pair with itself. Add it now.`] : [`Thêm ${w} vào tập, đợi ${q}.`, `Add ${w} to the set and wait for ${q}.`], { i, hit, seen: [...seen, w], q, p, got: [...done], lines: hit ? [2, 3, 4, 5] : [2, 3, 5] }); seen.push(w); });
    if (p !== answer) throw new Error("set differs from matching directly");
    end([`<b>${answer}</b> cặp.`, `<b>${answer}</b> pair${es(answer)}.`], ["Mỗi từ hỏi tập một lần: <b>O(n)</b> thời gian và bộ nhớ.", "One question to the set per word: <b>O(n)</b> time and memory."], ["Tìm “bạn ghép” đã xuất hiện chưa? Dùng tập hợp, và <b>hỏi trước khi thêm</b> để không tự ghép với mình.", "Has a partner appeared before? Use a set, and <b>ask before you add</b> so nothing pairs with itself."], { all: 1, p, lines: [6] });
    return { answer, steps, A, mate, n };
  },

  draw(st, g, { A, mate, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("w", A, (w, i) => (st.all ? (mate[i] >= 0 ? "g2#" : "soft-") : st.self ? (w[0] === w[1] ? "red#" : "g0") : st.i === undefined ? "g0" : i === st.i ? (st.hit ? "g2#!" : "g1#") : st.got.includes(i) ? "g2" : i < st.i ? "g0" : "line"), { idx: false, h: 40, max: 56 });
    if (st.seen) { note("sl", ["tập các từ đã gặp", "set of words seen"], { size: 13.5, bold: true }); if (st.seen.length) chips("s", st.seen, (w, i) => (st.hit && w === st.q ? "g2#" : i === st.i ? "g1" : "g0"), { min: 38 }); else note("em", ["(rỗng)", "(empty)"], { size: 15, c: "ink" }); note("p", [`số cặp: ${st.p}`, `pairs: ${st.p}`], { size: 15.5, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
