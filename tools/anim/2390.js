const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2390, Removing Stars From a String. Read left to right and keep the living letters in a pile. A star is a backspace key, it removes the letter on top, which is always the closest one on its left. Viewers play, pause, step or scrub, switch language, change speed and try random short strings with stars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cat*r*b**od"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcod*e"] },
    ex1: { name: ["Xoá sạch", "Everything goes"], input: ["erase*****"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 12); let d = 0, s = ""; for (let i = 0; i < n; i++) { if (d > 0 && r(0, 2) === 0) { s += "*"; d--; } else { s += "abcdefgh"[r(0, 7)]; d++; } } return [s];
  },
  code: [
    ["chồng = rỗng", "pile = empty"],
    ["với mỗi ký tự c, từ trái sang:", "for each character c, left to right:"],
    ["    c là '*':    bỏ chữ trên cùng của chồng", "    c is '*':    pop the top letter of the pile"],
    ["    c là chữ:    đặt c lên chồng", "    c is a letter:    push c on the pile"],
    ["trả về các chữ trong chồng, từ đáy lên đỉnh", "return the letters in the pile, bottom to top"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 16, by = Array(n).fill(-1), P = [], stars = [...s].filter((c) => c === "*").length; let mx = 0;
    const Q = []; for (let i = 0; i < n; i++) { if (s[i] === "*") by[Q.pop()] = i; else { Q.push(i); mx = Math.max(mx, Q.length); } } const answer = Q.map((i) => s[i]).join("");
    push(0, ["Mỗi dấu * xoá một chữ", "Each * erases one letter"], ["Dấu * xoá chính nó và <b>chữ còn lại gần nhất bên trái</b>, như phím xoá lùi.", "A * erases itself and the <b>closest remaining letter on its left</b>, like a backspace key."], { i: -1, p: [] });
    push(0, [answer ? `Còn lại ${answer.length} chữ` : "Không còn chữ nào", answer ? `${answer.length} letter${es(answer.length)} remain${answer.length === 1 ? "s" : ""}` : "Nothing remains"], ["Đề bảo đảm dấu * nào cũng có chữ để xoá.", "Every * is sure to have a letter to erase."], { i: n, p: Q.slice(), fin: true });
    push(1, ["Cắt thẳng trong chuỗi?", "Cut from the string itself?"], [`Mỗi lần cắt ở giữa phải <b>dồn cả phần sau</b> lên. Có ${num(stars)} dấu * thì dồn ${num(stars)} lần: chậm với chuỗi dài.`, `Every cut in the middle <b>shifts all that follows</b>. ${numE(stars)} star${es(stars)} mean${stars === 1 ? "s" : ""} ${numE(stars)} shift${es(stars)}: slow for a long string.`], { i: -1, p: [], cut: true });
    if (sm) for (let i = 0; i < n; i++) { if (s[i] === "*") { const j = P.pop(); push(2, [`Dấu * xoá chữ ${s[j]}`, `The * erases ${s[j]}`], ["Chữ <b>trên cùng</b> chính là chữ còn lại gần nhất bên trái.", "The <b>top</b> letter is the closest one still on the left."], { i, p: P.slice(), out: j, lines: [1, 2] }); } else { P.push(i); push(2, [`Chữ ${s[i]}: đặt lên chồng`, `Letter ${s[i]}: on the pile`], [i ? "Chữ mới nằm trên cùng, sẽ bị xoá trước." : "Đọc từ trái sang phải.", i ? "The newest letter is on top and goes first." : "Read from left to right."], { i, p: P.slice(), lines: [1, 3] }); } }
    else push(2, ["Chồng các chữ còn lại", "A pile of living letters"], ["Gặp chữ thì đặt lên, gặp * thì bỏ chữ trên cùng.", "A letter goes on top; a * takes the top one off."], { i: n, p: Q.slice(), lines: [1, 2, 3] });
    end([answer ? (answer.length <= 16 ? `Còn lại: <b>${answer}</b>.` : `Còn lại <b>${num(answer.length)}</b> chữ.`) : "Còn lại <b>chuỗi rỗng</b>.", answer ? (answer.length <= 16 ? `What remains: <b>${answer}</b>.` : `<b>${numE(answer.length)}</b> letters remain.`) : "<b>An empty string</b> remains."], ["Mỗi ký tự vào hoặc ra một lần: <b>O(n)</b>.", "Each character goes in or takes one out: <b>O(n)</b>."], ["“Cái gần nhất còn lại” là việc của <b>ngăn xếp</b>.", "“The closest one still there” is a job for a <b>stack</b>."], { i: n, p: Q.slice(), fin: true, lines: [4] });
    return { answer, steps, s: sm ? s : "", sm, by, mx, answer };
  },

  draw(st, g, { s, sm, by, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, dead = (i) => (s[i] === "*" ? i <= st.i : by[i] >= 0 && by[i] <= st.i); cells("s", [...s], (c, i) => (i === st.i ? (c === "*" ? "red!" : "g0!") : st.cut ? (c === "*" ? "red" : "") : i === st.out ? "red!~" : dead(i) ? "-~" : i <= st.i ? "g2" : c === "*" ? "red" : ""), { idx: false, max: 34 }); note("l", ["Chồng (đỉnh ở trên)", "Pile (top is up)"], { c: "soft" }); const h = Math.min(25, 150 / Math.max(1, mx)), y0 = y + 8, bot = y0 + mx * h; g.line("bs", W / 2 - 38, bot + 3, W / 2 + 38, bot + 3, { c: "soft", w: 2.4 }); st.p.forEach((i, k) => g.box("p" + i, W / 2, bot - (k + 0.5) * h, 60, h - 3, { t: s[i], size: Math.min(15, h - 7), bold: true, r: 5, c: "g2", fill: "tint", on: k === st.p.length - 1 && !st.fin })); if (st.out != null) g.box("p" + st.out, W / 2 + 88, bot - (st.p.length + 0.5) * h, 60, h - 3, { t: s[st.out], size: Math.min(15, h - 7), bold: true, r: 5, c: "red", fill: "tint", dash: true }); y = bot + 18; }
    if (st.done) ans([answer ? (answer.length <= 16 ? answer : answer.slice(0, 14) + "…") : "chuỗi rỗng", answer ? (answer.length <= 16 ? answer : answer.slice(0, 14) + "…") : "empty string"]);
    g.text("floor", 0, y, "");
  },
};
