const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2716, Minimize String Length. A copy can only be deleted while another copy of the same letter remains, so exactly one of each letter survives. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["baadccab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaabc"] },
    ex1: { name: ["Không có chữ lặp", "No repeats"], input: ["dog"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    "return len(set(s))",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, keep = [...s].map((c, i) => s.indexOf(c) === i), answer = keep.filter(Boolean).length, only = new Set(s).size;
    let adj = ""; for (const c of s) if (c !== adj.at(-1)) adj += c;
    if (only !== answer) throw new Error("copies left differ from the distinct letters");
    push(0, ["Xóa các chữ lặp", "Delete repeated letters"], ["Mỗi lượt chọn một chữ, rồi xóa <b>bản sao gần nhất</b> của nó ở bên trái hoặc bên phải. Chuỗi ngắn nhất dài bao nhiêu?", "Each move picks a letter and deletes its <b>nearest copy</b> on the left or on the right. How short can the string get?"], { gone: [] });
    push(0, [`Ngắn nhất còn ${answer} chữ`, `The shortest has ${answer} letter${es(answer)}`], answer < n ? [`Chẳng hạn “${[...s].filter((c, i) => keep[i]).join("")}”.`, `For example “${[...s].filter((c, i) => keep[i]).join("")}”.`] : ["Không chữ nào lặp nên không xóa được gì.", "No letter repeats, so nothing can be deleted."], { gone: [], res: 1 });
    push(1, ["Chỉ xóa các chữ dính liền nhau?", "Only delete letters that touch?"], adj.length !== answer ? [`Thế thì còn “${adj.slice(0, 20)}”, dài <b>${adj.length}</b>. <b>Chưa hết</b>: bản sao gần nhất có thể đứng <b>cách xa</b>, không cần sát nhau.`, `That leaves “${adj.slice(0, 20)}”, length <b>${adj.length}</b>. <b>Not done yet</b>: the nearest copy may be <b>far away</b>; it need not touch.`] : ["Ở đây thì vừa đủ. Nhưng với “aba”, hai chữ a không dính nhau mà vẫn <b>xóa được</b> một.", "It happens to be enough here. But in “aba” the two a's do not touch, and one can <b>still be deleted</b>."], { gone: [...s].map((c, i) => i).filter((i) => i && s[i] === s[i - 1]), adj: 1 });
    push(1, ["Muốn xóa phải còn một bản nữa", "A deletion needs a second copy"], ["Còn hai bản trở lên thì <b>luôn xóa được</b> một. Còn một bản thì <b>không bao giờ</b> xóa được. Vậy mỗi chữ còn đúng một.", "With two or more copies one can <b>always go</b>. A single copy can <b>never go</b>. So exactly one of each letter stays."], { gone: [] });
    const gone = [], set = [];
    push(2, ["Đi từ trái sang phải", "Go from left to right"], ["Giữ bản đầu tiên của mỗi chữ, xóa các bản sau.", "Keep the first copy of each letter and delete the later ones."], { gone: [], i: -1, set: [], lines: [0] });
    [...s].forEach((c, i) => { const first = keep[i]; if (first) set.push(c); else gone.push(i); push(2, first ? [`${c}: lần đầu gặp, giữ`, `${c}: first time, keep it`] : [`${c}: đã có, xóa bản này`, `${c}: already there, delete this one`], first ? [`Đã có <b>${set.length}</b> chữ khác nhau.`, `That is <b>${set.length}</b> different letter${es(set.length)}.`] : [`Chọn chữ ${c} đã giữ ở bên trái: bản này là bản sao gần nhất bên phải của nó.`, `Pick the ${c} we kept on the left: this is its nearest copy on the right.`], { gone: [...gone], i, from: first ? -1 : s.indexOf(c), set: [...set], lines: [0] }); });
    end([`Độ dài ngắn nhất: <b>${answer}</b>.`, `The shortest length: <b>${answer}</b>.`], ["Đưa mọi chữ vào một tập: <b>O(n)</b>, nhiều nhất 26 chữ.", "Put every letter into a set: <b>O(n)</b>, at most 26 letters."], ["Thao tác nghe phức tạp? Tìm thứ <b>không bao giờ đổi</b>. Ở đây là tập các chữ có mặt.", "Does the operation sound complicated? Look for what <b>never changes</b>. Here it is the set of letters present."], { gone: [...gone], i: -1, set: [...set], res: 1, lines: [0] });
    return { answer, steps, s, n, keep };
  },

  draw(st, g, { s, n, keep, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 34;
    const R = cells("c", [...s], (c, i) => (st.gone.includes(i) ? (i === st.i ? "red#" : "red~-") : st.res ? (keep[i] ? "g2#" : "soft-") : i === st.i ? "g1#" : i === st.from ? "g2!" : st.i >= 0 && i < st.i ? "g2" : "g0"), { idx: false, h: 42, size: 20 });
    if (st.from >= 0) g.line("ar", R.X(st.from), R.y - 24, R.X(st.i), R.y - 24, { c: "red", w: 2.4, arrow: true, bend: 16 });
    if (st.set) { note("sl", ["tập các chữ đã gặp", "set of letters seen"], { size: 13.5, bold: true }); if (st.set.length) chips("s", st.set, () => "g2", { min: 34 }); else note("em", ["(rỗng)", "(empty)"], { size: 15, c: "ink" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
