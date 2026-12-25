const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3170, Lexicographically Minimum String After Removing Stars. The star decides which letter goes, the smallest one on its left, and only the copy is ours to choose. Always drop the latest copy, found at the top of one stack per letter. Viewers play, pause, step or scrub, switch language, change speed and try random short words with a few stars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bacab*da*c*"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaba*"] },
    ex1: { name: ["Không có dấu sao", "No star at all"], input: ["abc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 11); let c = 0; return [arr(n, () => { if (c && r(0, 9) < 4) { c--; return "*"; } c++; return "aabbcd"[r(0, 5)]; }).join("")];
  },
  code: [
    ["26 ngăn xếp,   mỗi chữ cái một ngăn chứa các vị trí", "26 stacks,   one per letter, holding positions"],
    ["với mỗi ký tự từ trái sang phải:", "for each character from left to right:"],
    ["    chữ cái:   đặt vị trí của nó lên ngăn của chữ đó", "    a letter:   put its position on that letter's stack"],
    ["    dấu *:   tìm ngăn khác rỗng đầu tiên, từ a tới z", "    a *:   find the first stack from a to z that is not empty"],
    ["        lấy vị trí trên cùng ra và xoá chữ ở đó", "        take its top position and remove that letter"],
    ["ghép các chữ còn lại", "join the letters that remain"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, K = Array.from({ length: 26 }, () => []), rm = new Uint8Array(n), T = [], cp = () => K.map((w, c) => [c, [...w]]); let from = 0; const used = [...new Set([...s].filter((c) => c !== "*"))].sort().map((c) => c.charCodeAt(0) - 97); for (let i = 0; i < n; i++) { if (s[i] === "*") { rm[i] = 1; let c = 0; while (!K[c].length) c++; const cop = K[c].length, p = K[c].pop(); rm[p] = 1; if (sm) T.push({ i, p, ch: s[p], cop, K: used.map((q) => [...K[q]]), X: [...rm] }); from = i + 1; } else { K[s.charCodeAt(i) - 97].push(i); if (sm && (i + 1 === n || s[i + 1] === "*")) T.push({ i, a: from, K: used.map((q) => [...K[q]]), X: [...rm] }); } } let answer = ""; for (let i = 0; i < n; i++) if (!rm[i]) answer += s[i]; const X = [...rm].slice(0, sm ? n : 0), q = (w) => (w ? `“${w}”` : "∅");
    push(0, ["Mỗi dấu * xoá một chữ bên trái nó", "Each * removes a letter on its left"], ["Phải là <b>chữ nhỏ nhất</b> bên trái. Nếu có nhiều bản thì được chọn, sao cho chuỗi còn lại <b>nhỏ nhất</b>.", "It must be <b>the smallest letter</b> there. With several copies we choose, to make the final word <b>smallest</b>."], {});
    push(0, answer ? [sm ? `Còn lại “${answer}”` : `Còn lại ${num(answer.length)} chữ`, sm ? `What stays is “${answer}”` : `${numE(answer.length)} letters stay`] : ["Không còn chữ nào", "Nothing is left"], ["Mọi dấu * và các chữ bị xoá đã biến mất.", "All stars and the removed letters are gone."], { X });
    push(1, ["Thử mọi bản để xoá?", "Try removing every copy?"], ["Số lựa chọn <b>nhân lên</b> sau mỗi dấu *.", "The choices <b>multiply</b> with every star."], {});
    push(2, ["Xoá bản muộn nhất", "Remove the latest copy"], ["Từ “aba”, xoá chữ a đầu còn “ba”, xoá chữ a cuối còn <b>“ab”</b>. Giữ chữ nhỏ ở đầu <b>càng lâu càng tốt</b>.", "From “aba”, dropping the first a leaves “ba”, the last a leaves <b>“ab”</b>. Keep small letters in front <b>as long as possible</b>."], { i: -1, K: used.map(() => []), X: X.map(() => 0), lines: [0] });
    T.forEach((t) => push(2, t.p != null ? [`Dấu * ở vị trí ${t.i}: xoá ${t.ch} ở vị trí ${t.p}`, `Star at ${t.i}: remove ${t.ch} at ${t.p}`] : t.a === t.i ? [`Đặt chữ ${s[t.i]} vào ngăn của nó`, `Put ${s[t.i]} on its stack`] : [`Đặt “${s.slice(t.a, t.i + 1)}” vào các ngăn`, `Put “${s.slice(t.a, t.i + 1)}” on the stacks`], t.p != null ? [`Chữ nhỏ nhất đang có là <b>${t.ch}</b>${t.cop > 1 ? ", lấy bản <b>trên cùng</b> của ngăn." : ", chỉ có một bản."}`, `The smallest letter present is <b>${t.ch}</b>${t.cop > 1 ? "; take the <b>top</b> of its stack." : "; there is just one copy."}`] : ["Vị trí mới nhất nằm <b>trên cùng</b> (bên phải).", "The latest position is <b>on top</b> (at the right)."], { ...t, lines: t.p != null ? [3, 4] : [1, 2] })); if (!sm) push(2, ["Xét từng ký tự", "Go character by character"], ["Mỗi dấu * tìm trong nhiều nhất 26 ngăn.", "Each star checks at most 26 stacks."], { lines: [1, 2, 3, 4] });
    end(answer ? [sm ? `Kết quả là <b>${answer}</b>.` : `Còn <b>${num(answer.length)}</b> chữ.`, sm ? `The result is <b>${answer}</b>.` : `<b>${numE(answer.length)}</b> letters stay.`] : ["Kết quả là <b>chuỗi rỗng</b>.", "The result is <b>the empty word</b>."], ["Mỗi dấu * xem tối đa 26 ngăn: <b>O(26 · n)</b>.", "Each star looks at up to 26 stacks: <b>O(26 · n)</b>."], ["Cần <b>nhỏ nhất và mới nhất</b>? Chia ngăn xếp theo giá trị.", "Need <b>the smallest, then the latest</b>? Use one stack per value."], { X, lines: [5] });
    return { answer, steps, s, n, sm, U: used.map((c) => String.fromCharCode(97 + c)), shown: answer || "∅", len: answer.length };
  },

  draw(st, g, { s, n, sm, U, shown, len }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const co = ["g0", "g3", "g4", "soft"], cl = (c) => (c === "*" ? "g1" : co[U.indexOf(c) % 4]), nx = st.X || []; cells("s", [...s], (c, i) => (i === st.p ? "red!" : i === st.i && c === "*" ? "g1!" : nx[i] ? "-" : st.i != null && i > st.i ? cl(c) + "-" : st.a != null && i >= st.a && i <= st.i ? cl(c) + "!" : cl(c)), { max: 40, h: 36 }); if (st.K) { y += 4; const x0 = Math.max(40, W / 2 - 90); U.forEach((c, r) => { const yy = y + 13; g.text("u" + r, x0 - 18, yy, c, { size: 16, bold: true, c: "ink" }); g.line("ul" + r, x0 - 4, yy + 13, x0 + 210, yy + 13, { c: "soft", w: 1 }); st.K[r].forEach((p, q) => g.box("k" + p, x0 + 14 + q * 30, yy, 26, 22, { t: p, size: 13, bold: true, r: 4, ...look(cl(c) + (q === st.K[r].length - 1 ? "!" : "")) })); y += 31; }); } }
    if (st.done) ans(sm ? [shown, shown] : [`${len} chữ`, `${len} letters`]);
    g.text("floor", 0, y, "");
  },
};
