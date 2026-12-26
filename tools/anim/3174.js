const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3174, Clear Digits. Read left to right. A digit always removes the newest letter still alive, which is last in, first out, so a stack does it in one pass. Viewers play, pause, step or scrub, switch language, change speed and try random strings of letters and digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abc12de3"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cb34"] },
    ex1: { name: ["Không có chữ số", "No digits"], input: ["abc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = "", d = 0; const n = r(4, 9); for (let i = 0; i < n; i++) if (d && r(0, 4) < 2) { s += r(1, 9); d--; } else { s += "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]; d++; } return [s];
  },
  code: [
    "stack = []",
    "for ch in s:",
    "    if ch.isdigit():",
    "        stack.pop()",
    "    else:",
    "        stack.append(ch)",
    "return \"\".join(stack)",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, dg = (c) => c >= "0" && c <= "9", D = [...s].filter(dg).length; let t = s; while (/\d/.test(t)) t = t.replace(/[a-z](\d)/, ""); const plain = t, K = [], by = {}; 
    const S = [...s].map((c, i) => { let x = null; if (dg(c)) { x = K.pop(); by[x] = i; } else K.push(i); return { x, K: [...K] }; }), answer = K.map((i) => s[i]).join(""); if (answer !== plain) throw new Error("differs from deleting one at a time");
    const gone = Object.entries(by).flatMap(([a, b]) => [+a, b]), show = answer ? `"${answer}"` : "", two = s.search(/\d\d/);
    push(0, ["Mỗi chữ số xóa một chữ cái", "Each digit removes one letter"], ["Chữ số biến mất cùng <b>chữ cái gần nhất bên trái</b> nó. Làm tới khi hết chữ số.", "A digit goes away together with the <b>closest letter on its left</b>. Repeat until no digits are left."], { i: -1, K: [], gone: [] });
    push(0, answer ? [`Còn lại ${show}`, `What is left: ${show}`] : ["Không còn chữ nào", "Nothing is left"], D ? [`${D} chữ số xóa ${D} chữ cái.`, `${D} digit${es(D)} remove${D === 1 ? "s" : ""} ${D} letter${es(D)}.`] : ["Không có chữ số nên giữ nguyên.", "No digits, so nothing changes."], { i: -1, K: [], gone, win: 1 });
    push(1, ["Xóa thẳng trong chuỗi?", "Delete inside the string?"], [`Mỗi lần xóa phải <b>dồn cả phần sau</b> lại.${two > 0 ? ` Và chữ ${s[two + 1]} đứng ngay sau chữ số ${s[two]}, nên phải <b>lùi xa hơn</b> mới gặp chữ cái.`.replace("chữ " + s[two + 1] + " đứng", "chữ số " + s[two + 1] + " đứng") : ""} Tất cả là O(n²).`, `Each deletion <b>shifts everything after it</b>.${two > 0 ? ` And ${s[two + 1]} comes right after the digit ${s[two]}, so it must look <b>further back</b> for a letter.` : ""} In all, O(n²).`], { i: -1, K: [], gone: [] });
    push(1, ["Chữ vào sau bị xóa trước", "Last in, first removed"], ["Chữ số luôn xóa chữ cái <b>mới nhất còn sống</b>. Đó là cách làm của <b>ngăn xếp</b>.", "A digit always removes the <b>newest letter still alive</b>. That is how a <b>stack</b> works."], { i: -1, K: [], gone: [], lines: [0], k: 1 });
    const G = []; S.forEach((q, i) => { const c = s[i], d = dg(c), k = q.K.map((j) => s[j]).join(""); if (d) G.push(q.x, i); push(2, d ? [`Chữ số ${c}: bỏ "${s[q.x]}" trên đỉnh`, `Digit ${c}: pop "${s[q.x]}" off the top`] : [`Chữ "${c}": đặt lên đỉnh`, `Letter "${c}": push it on top`], d ? [k ? `Trong ngăn xếp còn "${k}".` : "Ngăn xếp trống.", k ? `The stack still holds "${k}".` : "The stack is empty."] : [`Nó đang là chữ cái <b>gần nhất bên trái</b> của những gì đọc tiếp theo.`, `It is now the <b>closest letter on the left</b> for whatever comes next.`], { i, k: 1, K: q.K, gone: [...G], out: d ? q.x : -1, lines: d ? [1, 2, 3] : [1, 4, 5] }); });
    end(answer ? [`Đọc ngăn xếp từ đáy lên: <b>${answer}</b>.`, `Read the stack from the bottom: <b>${answer}</b>.`] : ["Ngăn xếp trống: chuỗi <b>rỗng</b>.", "The stack is empty: an <b>empty</b> string."], ["Mỗi ký tự vào hoặc ra ngăn xếp một lần: <b>O(n)</b>.", "Each character pushes or pops once: <b>O(n)</b>."], ["Ký tự này xóa ký tự <b>gần nhất phía trước</b>? Nghĩ tới ngăn xếp, như bài 844 và 2390.", "Does a character cancel the <b>closest one before it</b>? Think of a stack, as in 844 and 2390."], { i: -1, k: 1, K, gone, lines: [6] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 16) note("b", ["(chuỗi dài)", "(long string)"]); else {
    const D = (c) => c >= "0" && c <= "9", R = cells("a", [...s], (c, i) => (i === st.i ? (D(c) ? "red#" : "g1#") : st.gone.includes(i) ? "line-" : D(c) ? "red" : st.win ? "g2#" : "g0"), { max: 48, idx: false });
    if (st.k) { y += 16; const y1 = y + 4, q = Math.min(48, R.c), h = 40, x0 = 14, w = Math.min(W - 20, n * q + 12);
    g.text("sl", 10, y1, ["ngăn xếp: đáy bên trái, đỉnh bên phải", "stack: bottom on the left, top on the right"], { a: "start", size: 13.5 });
    const yc = y1 + 20 + h / 2; g.line("s1", x0 - 6, yc - h / 2 - 3, x0 - 6, yc + h / 2 + 3, { c: "soft", w: 3 }); g.line("s2", x0 - 6, yc + h / 2 + 3, x0 + w - 6, yc + h / 2 + 3, { c: "soft", w: 3 });
    st.K.forEach((e, j) => g.box("k" + e, x0 + (j + .5) * q, yc, q - 6, h - 6, { t: s[e], size: 18, bold: true, r: 6, from: [R.X(e), R.y], ...look(st.done ? "g2#" : e === st.i ? "g1#" : "g0") }));
    if (st.out >= 0) g.box("k" + st.out, x0 + (st.K.length + .5) * q, yc, q - 6, h - 6, { t: s[st.out], size: 18, bold: true, r: 6, ...look("red~") });
    y = yc + h / 2 + 14; } }
    if (st.done) ans(answer || ["(chuỗi rỗng)", "(empty string)"]);
    g.text("floor", 0, y, "");
  },
};
