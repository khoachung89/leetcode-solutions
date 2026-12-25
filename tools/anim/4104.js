const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4104, Count Valid Substrings II. Count substrings that never contain a, then b, then c in order. For each right end three remembered positions give the latest start that still traps abc, and every start after it is fine. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["babcacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abac"] },
    ex1: { name: ["Ngược chiều", "Backwards"], input: ["cbacba"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["a = ab = abc = −1", "a = ab = abc = −1"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    gặp 'a': a = r          # chữ a gần nhất", "    on 'a': a = r          # latest a"],
    ["    gặp 'b': ab = a         # đầu trái muộn nhất có a…b", "    on 'b': ab = a         # latest start holding a…b"],
    ["    gặp 'c': abc = ab       # đầu trái muộn nhất có a…b…c", "    on 'c': abc = ab       # latest start holding a…b…c"],
    ["    đếm += r − abc", "    count += r − abc"],
    ["return đếm", "return count"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, log = []; let a = -1, ab = -1, abc = -1, answer = 0; [...s].forEach((ch, r) => { if (ch === "a") a = r; else if (ch === "b") ab = a; else abc = ab; answer += r - abc; if (n < 40) log.push({ r, a, ab, abc, tot: answer }); });
    const all = n * (n + 1) / 2, bad = log.find((l) => l.abc >= 0), f = (x) => String(x).replace("-", "−");
    push(0, ["Tránh a, b, c theo đúng thứ tự", "Avoid a, b, c in that order"], [`Đếm các đoạn liền nhau mà ta <b>không thể</b> nhặt ra a rồi b rồi c từ trái sang phải (không cần đứng liền nhau).${bad ? ` Đoạn ${s.slice(bad.abc, bad.r + 1)} thì nhặt được, nên hỏng.` : ""}`, `Count the substrings from which we <b>cannot</b> pick a, then b, then c from left to right (not necessarily adjacent).${bad ? ` From ${s.slice(bad.abc, bad.r + 1)} we can, so it fails.` : ""}`], bad ? { win: [bad.abc, bad.r] } : {});
    push(0, ["Có bao nhiêu đoạn đạt?", "How many pass?"], [`<b>${num(answer)}</b> trong số ${num(all)} đoạn.`, `<b>${numE(answer)}</b> of the ${numE(all)} substrings.`], {});
    push(1, ["Chỉ tránh chữ “abc” đứng liền?", "Only avoid “abc” side by side?"], ["Chưa đủ. Đoạn abac không có “abc” liền nhau, nhưng vẫn nhặt được a, b, c theo thứ tự: <b>hỏng</b>.", "Not enough. The string abac has no adjacent “abc”, yet a, b, c can still be picked in order: <b>it fails</b>."], {});
    push(1, ["Kiểm tra từng đoạn?", "Check each substring?"], ["100.000 chữ có <b>5 tỉ</b> đoạn.", "100,000 letters have <b>5 billion</b> substrings."], {});
    push(2, ["Kéo đầu trái ra xa chỉ làm tệ hơn", "Moving the start left only makes it worse"], ["Cố định đầu phải. Nếu một đoạn đã nhặt được a, b, c thì mọi đoạn dài hơn về bên trái <b>cũng nhặt được</b>. Chỉ cần biết đầu trái <b>muộn nhất</b> còn hỏng.", "Fix the right end. If a substring traps a, b, c, every longer one to the left <b>traps it too</b>. We only need the <b>latest</b> bad start."], { lines: [0] });
    push(2, ["Nhớ ba vị trí", "Remember three positions"], ["<b>a</b>: chữ a gần nhất. <b>ab</b>: đầu trái muộn nhất có a rồi b. <b>abc</b>: đầu trái muộn nhất có đủ a, b, c. Mỗi cái dựng từ cái trước nó.", "<b>a</b>: the latest a. <b>ab</b>: the latest start holding a then b. <b>abc</b>: the latest start holding all three. Each is built from the one before."], { lines: [0, 2, 3, 4] });
    log.forEach((l) => { const ch = s[l.r], add = l.r - l.abc; push(2, [`Chữ ${ch} ở ${l.r}: thêm ${add}`, `Letter ${ch} at ${l.r}: add ${add}`], [`${ch === "a" ? `a = ${l.r}.` : ch === "b" ? `ab chép từ a: ${f(l.ab)}.` : `abc chép từ ab: ${f(l.abc)}.`} Đầu trái phải sau ${f(l.abc)}: ${l.r} − ${l.abc < 0 ? "(−1)" : l.abc} = <b>${add}</b>. Tổng ${l.tot}.`, `${ch === "a" ? `a = ${l.r}.` : ch === "b" ? `ab copies a: ${f(l.ab)}.` : `abc copies ab: ${f(l.abc)}.`} The start must come after ${f(l.abc)}: ${l.r} − ${l.abc < 0 ? "(−1)" : l.abc} = <b>${add}</b>. Total ${l.tot}.`], { l, lines: [1, "abc".indexOf(ch) + 2, 5] }); });
    end([`Có <b>${num(answer)}</b> đoạn.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> substring${es(answer)}.`], ["Một lượt đi qua, nhớ ba vị trí: <b>O(n)</b>.", "One pass, three positions remembered: <b>O(n)</b>."], ["Muốn đầu trái muộn nhất thì ở mỗi chữ hãy lấy <b>lần xuất hiện gần nhất</b>. Các mốc nối tiếp nhau như một dây chuyền.", "For the latest start, always take <b>the most recent occurrence</b> of each letter. The markers form a chain."], { lines: [6] });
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
    const l = st.l, hue = { a: "g0", b: "g1", c: "g3" }, f = (x) => String(x).replace("-", "−");
    const c = cells("s", [...s], (v, i) => (l ? (i > l.r ? "-" : hue[v] + (i === l.r ? "!" : "")) : st.win ? (i >= st.win[0] && i <= st.win[1] ? "red" : "") : hue[v]));
    if (l) { cells("v", [...s].map((_, i) => (i > l.r ? "" : i <= l.abc ? "×" : "→")), (v) => (v === "→" ? "g2" : v ? "red" : "-"), { idx: false, h: 24 }); note("vn", ["đầu trái: → được, × hỏng", "left end: → fine, × fails"]);
      chips("k", [["a", l.a], ["ab", l.ab], ["abc", l.abc]].map(([k, v]) => `${k} = ${f(v)}`), (v, i) => ["g0", "g1", "g3"][i] + ("abc"[i] === s[l.r] ? "!" : "")); chips("t", [[`tổng ${l.tot}`, `total ${l.tot}`]], () => "g2"); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
