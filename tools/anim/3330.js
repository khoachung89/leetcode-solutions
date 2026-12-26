const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3330, Find the Original Typed String I. Either nothing was held, or one run of equal letters was held. Every position that repeats the letter before it gives exactly one more possible string. Viewers play, pause, step or scrub, switch language, change speed and try random words of 4 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbcccc"] },
    ex1: { name: ["Một đoạn duy nhất", "One single run"], input: ["aaaa"] },
    ex2: { name: ["Không chữ nào lặp", "Nothing repeats"], input: ["abcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 8); let s = ""; while (s.length < n) s += "abc"[r(0, 2)].repeat(r(1, 3)); return [s.slice(0, n)];
  },
  code: [
    "count = 1",
    "for i in range(1, len(word)):",
    "    if word[i] == word[i - 1]:",
    "        count += 1",
    "return count",
  ],

  record([w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, runs = w.match(/(.)\1*/g), all = new Set([w]), mul = runs.reduce((a, x) => a * x.length, 1); let at = 0; for (const x of runs) { for (let k = 1; k < x.length; k++) all.add(w.slice(0, at) + x.slice(k) + w.slice(at + x.length)); at += x.length; }
    push(0, ["Có phím bị giữ quá lâu", "A key may have been held too long"], [`Màn hình hiện “${w}”. Có thể <b>nhiều nhất một lần</b> phím bị giữ lâu, làm chữ đó lặp thêm. Chuỗi định gõ có thể là bao nhiêu chuỗi khác nhau?`, `The screen shows “${w}”. <b>At most once</b> a key was held too long and its letter repeated. How many different strings could have been meant?`], {});
    push(0, [`Có ${all.size} khả năng`, `${all.size} possibilit${all.size === 1 ? "y" : "ies"}`], all.size > 1 ? ["Kể cả trường hợp <b>không gõ thừa</b> gì.", "That includes the case where <b>nothing</b> was held."] : ["Chỉ có thể là <b>chính nó</b>: không chữ nào đứng cạnh chữ giống mình.", "It can only be <b>the string itself</b>: no letter sits next to its twin."], { S: n < 12 ? [...all] : [] });
    push(1, [`Nhân độ dài các đoạn? Ra ${num(mul)}`, `Multiply the run lengths? That gives ${numE(mul)}`], mul === all.size ? [`${runs.map((x) => x.length).join(" × ")} = ${num(mul)} tình cờ đúng ở đây. Nhân là cho phép rút ngắn <b>nhiều đoạn cùng lúc</b>, mà phím chỉ bị giữ một lần.`, `${runs.map((x) => x.length).join(" × ")} = ${numE(mul)} happens to be right here. But multiplying lets <b>several runs</b> shrink at once, and only one press was held.`] : [`${runs.map((x) => x.length).join(" × ")} = ${num(mul)} là <b>thừa</b>: nhân là cho phép rút ngắn nhiều đoạn cùng lúc, mà phím chỉ bị giữ <b>một lần</b>.`, `${runs.map((x) => x.length).join(" × ")} = ${numE(mul)} is <b>too many</b>: multiplying lets several runs shrink at once, but only <b>one</b> press was held.`], { runs: 1 });
    push(1, ["Mỗi lần chỉ rút ngắn một đoạn", "Shrink just one run at a time"], ["Đoạn dài L có thể vốn dài 1, 2, …, L − 1: thêm <b>L − 1</b> khả năng. Đó cũng là số chữ <b>giống chữ ngay trước nó</b> trong đoạn.", "A run of length L may have been 1, 2, …, L − 1 long: <b>L − 1</b> more options. That is also how many of its letters <b>repeat the one before</b>."], { runs: 1 });
    let count = 1, k = 0; const S = [w]; push(2, ["Không gõ thừa: 1 khả năng", "Nothing held: 1 option"], ["Chuỗi định gõ chính là chuỗi đang thấy.", "The string meant is the string we see."], { i: 0, S: [...S], count, lines: [0] });
    for (let i = 1; i < n; i++) { const eq = w[i] === w[i - 1]; if (eq) { k++; count++; if (n < 12) S.push(w.slice(0, i - k) + w.slice(i)); } else k = 0; const last = S.at(-1); push(2, eq ? [`${w[i]} giống chữ trước: thêm 1, được ${count}`, `${w[i]} repeats: add 1, now ${count}`] : [`${w[i]} khác ${w[i - 1]}: không thêm`, `${w[i]} is not ${w[i - 1]}: nothing to add`], eq ? [`Bỏ bớt ${k} chữ ${w[i]}, ta có chuỗi mới <b>${last}</b>.`, `Drop ${k} ${k === 1 ? "copy" : "copies"} of ${w[i]} to get a new string, <b>${last}</b>.`] : ["Sang một đoạn mới.", "A new run begins."], { i, eq, S: [...S], count, lines: eq ? [1, 2, 3] : [1, 2] }); }
    const answer = count; if (answer !== all.size || (n < 12 && new Set(S).size !== all.size)) throw new Error("differs from the full list");
    end([`Có <b>${answer}</b> chuỗi có thể.`, `<b>${answer}</b> possible string${es(answer)}.`], ["So mỗi chữ với chữ trước nó: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Compare each letter with the one before: <b>O(n)</b> time, <b>O(1)</b> memory."], ["“Nhiều nhất một lần” thì <b>cộng</b> các trường hợp. “Mỗi chỗ tùy ý” thì mới <b>nhân</b>, như bài 3333.", "“At most once” means <b>add</b> the cases. “Freely at each place” means <b>multiply</b>, as in problem 3333."], { S: [...S], lines: [4] });
    return { answer, steps, w, count };
  },

  draw(st, g, { w, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const A = [...w], id = []; A.forEach((c, i) => id.push(i && c === A[i - 1] ? id[i - 1] : i ? id[i - 1] + 1 : 0)); y += 2;
    const R = cells("a", A, (v, i) => (st.i !== undefined ? (i > st.i ? "line" : i === st.i ? (st.eq ? "g2#" : "g1#") : i && A[i] === A[i - 1] ? "g2" : "g0") : st.runs ? (id[i] % 2 ? "g1" : "g0") + "#" : "g0"), { max: 48 });
    if (st.runs) { const m = id.at(-1) + 1; for (let k = 0; k < m; k++) { const a = id.indexOf(k), b = id.lastIndexOf(k), x1 = R.X(a) - R.c / 2 + 5, x2 = R.X(b) + R.c / 2 - 5; g.line("r" + k, x1, y + 2, x2, y + 2, { c: k % 2 ? "g1" : "g0", w: 3 }); g.text("rt" + k, (x1 + x2) / 2, y + 17, b - a + 1, { size: 16, bold: true, c: k % 2 ? "g1" : "g0" }); } y += 32; note("rl", ["độ dài từng đoạn", "length of each run"], { size: 13.5 }); }
    if (st.S && st.S.length) { note("sl", ["có thể đã định gõ", "could have been meant"], { size: 13.5 }); chips("s", st.S, (v, i) => (st.eq && i === st.S.length - 1 ? "g2#" : i ? "g2" : "g0"), { size: 15, min: 54 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
