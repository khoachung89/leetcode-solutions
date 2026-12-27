const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2129, Capitalize the Title. Every word depends only on its own length, so each one is first turned to lower case and then gets a capital first letter if it has three letters or more. Viewers play, pause, step or scrub, switch language, change speed and try random titles of 3 to 5 words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["hOW to wIN THE gAMe"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["First leTTeR of EACH Word"] },
    ex1: { name: ["Toàn từ ngắn", "Only short words"], input: ["I aM hE"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return arr(r(3, 5), () => arr(r(1, 6), () => { const c = "abcdefghiklnoprstuvy"[r(0, 19)]; return r(0, 1) ? c.toUpperCase() : c; }).join("")).join(" ").split("\n");
  },
  code: [
    "words = []",
    "for w in title.split(\" \"):",
    "    w = w.lower()",
    "    if len(w) > 2:",
    "        w = w[0].upper() + w[1:]",
    "    words.append(w)",
    "return \" \".join(words)",
  ],

  record([T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = T.split(" "), out = [], S = [], cap = (w) => w[0].toUpperCase() + w.slice(1);
    for (const w of A) { const l = w.toLowerCase(), f = l.length > 2 ? cap(l) : l; out.push(f); S.push({ w, l, f }); }
    const answer = out.join(" "), plain = T.toLowerCase().replace(/[a-z]{3,}/g, cap), naive = A.map(cap).join(" "), n = A.length;
    if (answer !== plain) throw new Error("recorded run differs from the pattern replacement");
    push(0, ["Viết lại tiêu đề cho đúng kiểu", "Write the title in the right style"], ["Từ có <b>1 hoặc 2</b> chữ cái: viết thường hết. Từ <b>3 chữ cái trở lên</b>: hoa chữ đầu, còn lại viết thường.", "Words of <b>1 or 2</b> letters: all lower case. Words of <b>3 letters or more</b>: a capital first, then lower case."], { i: -1, out: [] });
    push(0, ["Kết quả cần có", "What it should become"], [`<b>${answer}</b>`, `<b>${answer}</b>`], { i: -1, out });
    push(1, ["Chỉ viết hoa chữ đầu mỗi từ?", "Just capitalise every first letter?"], [`Được “${naive}”. ${naive === answer ? "Lần này may mà đúng." : "<b>Sai</b>: chữ hoa thừa ở giữa còn nguyên, từ ngắn lại bị viết hoa."}`, `That gives “${naive}”. ${naive === answer ? "Right this time, by luck." : "<b>Wrong</b>: stray capitals stay, and short words get a capital too."}`], { i: -1, out: A.map(cap), nv: true });
    push(1, ["Đưa về chữ thường trước", "Lower case first"], ["Hạ cả từ xuống chữ thường thì chỉ còn <b>một câu hỏi</b>: từ này có từ 3 chữ cái trở lên không? Các từ không ảnh hưởng tới nhau.", "Once the whole word is lower case, <b>one question</b> is left: does it have 3 letters or more? No word affects another."], { i: -1, out: [] });
    push(2, [`Tách thành ${n} từ`, `Split into ${n} word${es(n)}`], ["Cắt tại dấu cách, rồi xử lý từng từ từ trái sang.", "Cut at the spaces, then take the words from left to right."], { i: -1, out: [], lines: [0, 1] });
    S.forEach((q, i) => {
      const k = q.w.length, big = k > 2;
      push(2, [`${q.w} thành ${q.l}`, `${q.w} becomes ${q.l}`], [q.w === q.l ? "Từ này vốn đã viết thường." : "Hạ mọi chữ cái xuống <b>chữ thường</b>.", q.w === q.l ? "This word was lower case already." : "Turn every letter to <b>lower case</b>."], { i, now: q.l, was: q.w, out: out.slice(0, i), lines: [1, 2] });
      push(2, big ? [`${k} chữ cái: viết hoa chữ đầu`, `${k} letters: capitalise the first`] : [`${k} chữ cái: để nguyên chữ thường`, `${k} letter${es(k)}: keep it lower case`], big ? [`${k} > 2 nên thành <b>${q.f}</b>.`, `${k} > 2, so it becomes <b>${q.f}</b>.`] : [`${k} ≤ 2 nên vẫn là <b>${q.f}</b>.`, `${k} ≤ 2, so it stays <b>${q.f}</b>.`], { i, now: q.f, was: q.l, up: big, out: out.slice(0, i + 1), lines: big ? [3, 4, 5] : [3, 5] });
    });
    end([`<b>${answer}</b>`, `<b>${answer}</b>`], ["Mỗi chữ cái được đụng tới vài lần: <b>O(n)</b> với n là độ dài tiêu đề.", "Each letter is touched a few times: <b>O(n)</b> for a title of n characters."], ["<b>Chuẩn hóa trước, áp quy tắc sau</b>: số trường hợp phải xét giảm hẳn. Cẩn thận mốc 2 và 3.", "<b>Normalise first, apply the rule after</b>: far fewer cases are left. Mind the line between 2 and 3."], { i: -1, out, lines: [6] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("la", ["tiêu đề ban đầu", "the title as given"], { size: 13 });
    chips("w", A, (v, i) => (i === st.i ? "g1#" : i < st.i || st.done ? "line" : "g0"), { min: Math.max(52, Math.max(...A.map((w) => w.length)) * 11.5 + 8), size: 14.5 });
    if (st.now) {
      y += 8;
      const R = cells("c", [...st.now], (v, i) => (st.up && i === 0 ? "g2#" : v !== st.was[i] ? "g1" : "g0"), { max: 42, h: 42, size: 21 });
    }
    if (st.out.length && !st.done) {
      y += 6;
      note("lb", st.nv ? ["cách ngây thơ cho ra", "the naive result"] : ["kết quả", "result"], { size: 13 });
      chips("r", st.out, (v, i) => (st.nv && v !== answer.split(" ")[i] ? "red" : "g2"), { min: Math.max(52, Math.max(...A.map((w) => w.length)) * 11.5 + 8), size: 14.5 });
    }
    if (st.done) { y += 4; ans(answer); }
    g.text("floor", 0, y, "");
  },
};
