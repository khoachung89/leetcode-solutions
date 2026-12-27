const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2154, Keep Multiplying Found Values by Two. The only question ever asked is whether a value is in the array. Put the values in a set, then double the number as long as the set contains it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 5, 6, 3, 12], 3] },
    ex1: { name: ["Số đầu không có trong mảng", "The start is missing"], input: [[2, 7, 9], 4] },
    ex2: { name: ["Tìm thấy tất cả", "Every value is found"], input: [[1, 2, 4, 8, 16], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const x = r(1, 6), A = arr(r(4, 7), () => (r(0, 1) ? x * 2 ** r(0, 3) : r(1, 20))); return [A, x];
  },
  code: [
    "present = set(nums)",
    "while original in present:",
    "    original *= 2",
    "return original",
  ],

  record([A, x0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...new Set(A)], T = [x0]; let x = x0; const set = new Set(A); while (set.has(x)) { x *= 2; T.push(x); }
    const answer = x; let p = x0; for (let t = 0; t <= A.length; t++) if (A.indexOf(p) >= 0) p += p; if (p !== answer) throw new Error("recorded run differs from scanning the array");
    let once = x0; for (const v of A) if (v === once) once *= 2;
    const k = T.length - 1;
    push(0, [`Còn thấy số đó thì còn nhân đôi`, `Keep doubling while the number is found`], [`Bắt đầu với <b>${num(x0)}</b>. Nếu nó có trong mảng thì nhân đôi rồi tìm tiếp. Không thấy nữa thì dừng.`, `Start with <b>${numE(x0)}</b>. If it is in the array, double it and look again. Stop when it is not there.`], { t: 0, row: true });
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], k ? [`Nhân đôi ${k} lần, tới ${num(answer)} thì không có trong mảng.`, `Doubled ${k} time${es(k)}; ${numE(answer)} is not in the array.`] : [`Số ${num(x0)} vốn không có trong mảng nên giữ nguyên.`, `${numE(x0)} is not in the array, so it stays as it is.`], { t: k, row: true, hit: true });
    push(1, ["Đi qua mảng một lượt là đủ?", "Is one pass over the array enough?"], once !== answer ? [`Đi từ trái sang phải chỉ tới <b>${num(once)}</b> là hết mảng, <b>sai</b>. Số ${num(once)} nằm ở bên trái, đã đi qua mất rồi.`, `Going left to right we end with <b>${numE(once)}</b>, which is <b>wrong</b>. The number ${numE(once)} was further left, already passed.`] : ["Ở đây tình cờ vẫn đúng. Nhưng nếu số cần tìm nằm <b>bên trái</b> chỗ đang đứng thì bị bỏ sót.", "Here it happens to work. But if the number we need lies <b>further left</b>, we miss it."], { t: 0, row: true, once: once !== answer ? once : undefined });
    push(1, ["Chỉ có một câu hỏi, hỏi đi hỏi lại", "One question, asked again and again"], ["“Số này có trong mảng không?” Mỗi lần quét lại cả mảng thì phí. Bỏ các số vào một <b>tập băm</b> để trả lời ngay.", "“Is this number in the array?” Scanning everything each time is a waste. A <b>hash set</b> answers at once."], { t: 0, row: true });
    push(2, [`Bỏ ${A.length} số vào tập`, `Put ${A.length} number${es(A.length)} into a set`], S.length < A.length ? [`Số trùng chỉ giữ một, còn ${S.length} giá trị. Thứ tự không còn quan trọng.`, `Repeats are kept once, leaving ${S.length} value${es(S.length)}. The order no longer matters.`] : ["Thứ tự không còn quan trọng, chỉ cần biết có hay không.", "The order no longer matters, only whether a value is there."], { t: 0, set: true, lines: [0] });
    T.forEach((v, i) => { const yes = i < k; push(2, yes ? [`Có ${num(v)}: nhân đôi thành ${num(v * 2)}`, `${numE(v)} is there: double it to ${numE(v * 2)}`] : [`Không có ${num(v)}: dừng`, `${numE(v)} is not there: stop`], yes ? ["Tra trong tập chỉ mất một bước.", "Looking it up in the set takes a single step."] : [i ? "Số này là đáp án." : "Chưa nhân đôi lần nào, trả về luôn số ban đầu.", i ? "This number is the answer." : "Nothing was doubled, so return the starting number."], { t: yes ? i + 1 : i, set: true, look: v, yes, lines: yes ? [1, 2] : [1, 3] }); });
    end([`Dừng ở <b>${num(answer)}</b>.`, `We stop at <b>${numE(answer)}</b>.`], ["Dựng tập mất <b>O(n)</b>. Số lần nhân đôi rất ít, vì số lớn gấp đôi mỗi lần. Bộ nhớ <b>O(n)</b>.", "Building the set takes <b>O(n)</b>. There are few doublings, since the number grows twofold each time. Memory: <b>O(n)</b>."], ["Hỏi “có trong đó không?” <b>nhiều lần</b> trên cùng dữ liệu? Dựng tập băm một lần, như bài 0217.", "Asking “is it in there?” <b>many times</b> about the same data? Build a hash set once, as in problem 0217."], { t: k, set: true, hit: true, lines: [3] });
    return { answer, steps, A, S, T };
  },

  draw(st, g, { A, S, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const used = T.slice(0, -1);
    note("l1", st.set ? ["tập các giá trị", "the set of values"] : ["mảng", "the array"], { bold: true, c: "ink" });
    if (st.set) { chips("s", S, (v) => (v === st.look ? "g1#" : (st.hit ? used : T.slice(0, st.look === undefined ? st.t : T.indexOf(st.look))).includes(v) ? "g2" : "g0"), { min: 44, h: 38, size: 18 }); } else cells("a", A, (v) => (v === st.once ? "red#" : st.hit && used.includes(v) ? "g2#" : "g0"), { max: 52, idx: false });
    y += 6; note("l2", ["số hiện tại", "the current number"], { bold: true, c: "ink" });
    const L = st.once !== undefined ? T.slice(0, T.indexOf(st.once) + 1) : T.slice(0, st.t + 1), per = Math.max(1, Math.min(5, Math.floor((W - 8) / 66))), n = L.length, p = Math.min(72, (W - 8) / per), rows = Math.ceil(n / per);
    L.forEach((v, i) => { const q = Math.floor(i / per), m = rows > 1 ? per : n, xx = W / 2 + (i % per - (m - 1) / 2) * p, yy = y + 38 + q * 54, last = i === n - 1; g.box("x" + i, xx, yy, 44, 36, { t: v, size: Math.min(18, 76 / String(v).length), bold: true, r: 8, ...look(last ? (st.once !== undefined ? "red#" : v === answer && (st.hit || st.look === v) ? "g2#" : "g1#") : "soft") }); if (i && i % per) { g.line("ar" + i, xx - p + 24, yy, xx - 24, yy, { c: "g1", arrow: true, w: 2 }); g.text("m" + i, xx - p / 2, yy - 25, "× 2", { size: 13, bold: true, c: "g1" }); } });
    y += rows * 54 + 12;
    if (st.look !== undefined) note("q", st.yes ? [`${st.look} có trong tập`, `${st.look} is in the set`] : [`${st.look} không có trong tập`, `${st.look} is not in the set`], { size: 15, bold: true, c: st.yes ? "g1" : "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
