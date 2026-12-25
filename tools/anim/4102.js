const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4102, Count Valid Substrings I. Count the substrings that do not contain abc as a solid block. With the right end fixed, only the start of the latest abc matters: every left end after it works. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["babcabac"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc"] },
    ex1: { name: ["Hai khối", "Two blocks"], input: ["abcabc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = ""; while (s.length < 5) s += r(0, 1) ? "abc" : "abc"[r(0, 2)]; return [s.slice(0, r(4, 9))];
  },
  code: [
    ["cuối = −1            # nơi bắt đầu của \"abc\" gần nhất", "last = −1            # where the latest \"abc\" starts"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    nếu s[r−2..r] = \"abc\": cuối = r − 2", "    if s[r−2..r] = \"abc\": last = r − 2"],
    ["    đếm += r − cuối", "    count += r − last"],
    ["return đếm", "return count"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, log = []; let last = -1, answer = 0; for (let r = 0; r < n; r++) { const hit = s.slice(Math.max(0, r - 2), r + 1) === "abc"; if (hit) last = r - 2; answer += r - last; if (n < 40) log.push({ r, last, hit, tot: answer }); }
    const all = n * (n + 1) / 2, p = s.indexOf("abc");
    push(0, ["Không chứa khối “abc”", "No block “abc” inside"], [`Đếm các đoạn liền nhau mà bên trong <b>không có ba chữ a, b, c đứng liền</b>. Hai đoạn ở vị trí khác nhau thì tính riêng.`, `Count the substrings that <b>do not hold a, b, c side by side</b>. Substrings at different positions count separately.`], p >= 0 ? { win: [p, p + 2] } : {});
    push(0, ["Có bao nhiêu đoạn đạt?", "How many pass?"], [`<b>${num(answer)}</b> trong số ${num(all)} đoạn.`, `<b>${numE(answer)}</b> of the ${numE(all)} substrings.`], {});
    push(1, ["Lấy tất cả trừ đi số khối abc?", "Everything minus the abc blocks?"], [`Chỉ trừ các khối thì sai: mọi đoạn <b>dài hơn bao quanh khối</b> cũng hỏng. ${num(all)} − ${s.split("abc").length - 1} không phải là ${num(answer)}${all - (s.split("abc").length - 1) === answer ? " nói chung, dù ở đây tình cờ đúng" : ""}.`, `Subtracting only the blocks is wrong: every <b>longer substring around a block</b> fails too. ${numE(all)} − ${s.split("abc").length - 1} is ${all - (s.split("abc").length - 1) === answer ? "right here only by luck" : `not ${numE(answer)}`}.`], p >= 0 ? { win: [Math.max(0, p - 1), Math.min(n - 1, p + 3)] } : {});
    push(1, ["Kiểm tra từng đoạn?", "Check each substring?"], ["100.000 chữ có <b>5 tỉ</b> đoạn.", "100,000 letters have <b>5 billion</b> substrings."], {});
    push(2, ["Cố định đầu phải", "Fix the right end"], ["Đoạn đã chứa abc mà kéo thêm sang trái thì <b>vẫn chứa</b>. Vậy có một ngưỡng: đầu trái ở <b>sau chỗ bắt đầu của khối abc gần nhất</b> thì được, còn lại thì không.", "A substring that holds abc <b>still holds it</b> when stretched left. So there is a threshold: left ends <b>after the start of the latest abc</b> work, the others fail."], { lines: [0] });
    log.forEach((l) => push(2, l.hit ? [`Ở ${l.r} vừa khép một khối abc`, `At ${l.r} a block abc just closed`] : [`Đầu phải ${l.r}: thêm ${l.r - l.last}`, `Right end ${l.r}: add ${l.r - l.last}`], [`${l.hit ? `Khối bắt đầu ở <b>${l.last}</b>. ` : ""}Đầu trái từ ${l.last + 1} đến ${l.r}: ${l.r} − ${l.last < 0 ? "(−1)" : l.last} = <b>${l.r - l.last}</b>. Tổng ${l.tot}.`, `${l.hit ? `It starts at <b>${l.last}</b>. ` : ""}Left ends from ${l.last + 1} to ${l.r}: ${l.r} − ${l.last < 0 ? "(−1)" : l.last} = <b>${l.r - l.last}</b>. Total ${l.tot}.`], { l, lines: l.hit ? [1, 2, 3] : [1, 3] }));
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> substring${es(answer)}.`], ["Mỗi chữ một phép so và một phép cộng: <b>O(n)</b>.", "One comparison and one addition per letter: <b>O(n)</b>."], ["Điều xấu <b>không mất đi khi kéo dài đoạn</b>? Vậy với mỗi đầu phải chỉ cần nhớ một ngưỡng.", "Does the bad thing <b>stay when the window grows</b>? Then one threshold per right end is enough."], { lines: [4] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const l = st.l, inAbc = (i) => [0, 1, 2].some((d) => i - d >= 0 && s.slice(i - d, i - d + 3) === "abc");
    cells("s", [...s], (v, i) => (l ? (i > l.r ? "-" : l.last >= 0 && i >= l.last && i < l.last + 3 ? "red" + (l.hit ? "!" : "") : i === l.r ? "g0!" : "g0") : st.win ? (i >= st.win[0] && i <= st.win[1] ? "red!" : "") : inAbc(i) ? "red" : ""));
    if (l) { cells("v", [...s].map((_, i) => (i > l.r ? "" : i <= l.last ? "×" : "→")), (v) => (v === "→" ? "g2" : v ? "red" : "-"), { idx: false, h: 24 }); note("vn", ["đầu trái: → được, × hỏng", "left end: → fine, × fails"]); chips("t", [[`cuối = ${l.last < 0 ? "−1" : l.last}`, `last = ${l.last < 0 ? "−1" : l.last}`], [`tổng ${l.tot}`, `total ${l.tot}`]], (v, i) => (i ? "g2" : "red")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
