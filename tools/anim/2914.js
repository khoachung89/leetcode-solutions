const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2914, Minimum Number of Changes to Make Binary String Beautiful. Every even block of equal bits can be cut into pairs, so only the fixed pairs at places 0-1, 2-3, 4-5 matter. A pair with two different bits needs exactly one flip, and pairs never affect each other. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings of even length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1011000110"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1001"] },
    ex1: { name: ["Đã đẹp sẵn", "Already beautiful"], input: ["11001100"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(1, 6), () => r(0, 1)).join("")];
  },
  code: [
    ["lật = 0", "flips = 0"],
    ["với mỗi cặp (s[0], s[1]),  (s[2], s[3]),  (s[4], s[5]), ...", "for each pair (s[0], s[1]),  (s[2], s[3]),  (s[4], s[5]), ..."],
    ["    hai bit khác nhau:   lật += 1", "    the two bits differ:   flips += 1"],
    ["trả về lật", "return flips"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 14, T = [], w = [...s]; let answer = 0; for (let i = 0; i < n; i += 2) { const d = s[i] !== s[i + 1]; if (d) { answer++; w[i + 1] = s[i]; } if (sm) T.push({ i, d, w: [...w], c: answer }); }
    const o = (x) => (sm ? x : {});
    push(0, ["Cắt được thành các đoạn chẵn cùng loại", "Cut into even blocks of one kind"], ["Mỗi đoạn dài <b>chẵn</b> và chỉ gồm 0 hoặc chỉ gồm 1. Lật ít bit nhất để làm được.", "Each block has <b>even</b> length and holds only 0s or only 1s. Flip as few bits as possible."], {});
    push(0, [`Ít nhất ${num(answer)} lần lật`, `At least ${numE(answer)} flip${es(answer)}`], answer ? ["Các ô xanh lá là bit đã lật.", "Green cells are flipped bits."] : ["Chuỗi đã đẹp sẵn.", "The string is fine already."], o({ w, u: n }));
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Quy hoạch động làm được, nhưng <b>thừa</b>.", "Dynamic programming works but is <b>more than needed</b>."], {});
    push(2, ["Đoạn chẵn cắt nhỏ được thành cặp", "An even block splits into pairs"], ["000000 = 00 | 00 | 00. Vậy chỉ cần mỗi cặp <b>0-1, 2-3, 4-5, ...</b> gồm hai bit giống nhau.", "000000 = 00 | 00 | 00. So each pair <b>0-1, 2-3, 4-5, ...</b> just needs two equal bits."], o({ pr: true, lines: [0, 1] }));
    T.forEach((t) => push(2, [`Cặp ${s[t.i]}${s[t.i + 1]}: ${t.d ? "lật một bit" : "ổn"}`, `Pair ${s[t.i]}${s[t.i + 1]}: ${t.d ? "flip one bit" : "fine"}`], t.d ? ["Khác nhau, <b>đúng một</b> lần lật là đủ. Lật bit nào cũng được.", "They differ, and <b>exactly one</b> flip fixes it. Either bit will do."] : ["Đã giống nhau.", "They are equal."], { pr: true, ...t, u: t.i + 2, on: true, lines: t.d ? [1, 2] : [1] })); if (!sm) push(2, ["Đếm các cặp lệch", "Count the mismatched pairs"], [`Có ${num(n / 2)} cặp.`, `There are ${numE(n / 2)} pairs.`], { lines: [1, 2] });
    end([`Ít nhất <b>${num(answer)}</b> lần lật.`, `At least <b>${numE(answer)}</b> flip${es(answer)}.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Chia bài thành <b>những mảnh độc lập nhỏ nhất</b>, mỗi mảnh tự trả lời.", "Break the task into the <b>smallest independent pieces</b>; each answers for itself."], o({ w, u: n, pr: true, lines: [3] }));
    return { answer, steps, s, sm, n, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { s, sm, n, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const C = cells("a", [...s], (v, i) => (st.on && i >= st.i && i < st.i + 2 ? (st.d ? "red!" : "g2!") : st.pr ? (Math.floor(i / 2) % 2 ? "g3" : "g0") : ""), { max: 42 }); if (st.pr) { for (let i = 0; i < n; i += 2) g.line("p" + i, C.X(i) - C.c / 2 + 4, y + 2, C.X(i + 1) + C.c / 2 - 4, y + 2, { c: Math.floor(i / 2) % 2 ? "g3" : "g0", w: 3.2 }); y += 12; } if (st.w) { note("wn", ["sau khi lật:", "after flipping:"], { size: 13 }); cells("w", st.w.map((v, i) => (i < st.u ? v : "")), (v, i) => (v === "" ? "-" : v !== s[i] ? "g2#" : ""), { max: 42, idx: false }); } if (st.on) chips("z", [[`lật: ${st.c}`, `flips: ${st.c}`]], () => "g4", { size: 13 }); }
    if (st.done) ans([`${out} lần lật`, `${outE} ${one ? "flip" : "flips"}`]);
    g.text("floor", 0, y, "");
  },
};
