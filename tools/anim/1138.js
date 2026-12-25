const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1138, Alphabet Board Path. Go straight to each letter, but the last row holds only z. Moving up and left first, down and right after, never steps off the board and never costs an extra move. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cozy"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leet"] },
    ex1: { name: ["Vào ra chữ z", "In and out of z"], input: ["zdz"] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: r(1, 6) }, () => "abcdefghijklmnopqrstuvwxyzzz"[r(0, 27)]).join("")];
  },
  code: [
    ["chữ thứ i trong bảng chữ cái ở hàng i / 5, cột i mod 5", "letter number i sits in row i / 5, column i mod 5"],
    ["với từng chữ cần gõ:", "for each letter to type:"],
    ["    đi LÊN trước,     rồi sang TRÁI          (chỉ làm toạ độ nhỏ đi,     không thể ra ngoài)", "    go UP first,     then LEFT          (coordinates only shrink,     so no falling off)"],
    ["    rồi mới đi XUỐNG,     sang PHẢI", "    only then DOWN,     RIGHT"],
    ["    bấm \"!\"", "    press \"!\""],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = [], ok = (r, c) => r >= 0 && c >= 0 && c < 5 && (r < 5 || (r === 5 && c === 0)); let r = 0, c = 0, answer = "", bad = null; [...s].forEach((ch, i) => { const k = ch.charCodeAt(0) - 97, R = Math.floor(k / 5), C = k % 5, p = [[r, c]]; let m = ""; const go = (d, q, a, b) => { for (let z = 0; z < q; z++) { r += a; c += b; if (!ok(r, c)) throw new Error("off"); p.push([r, c]); m += d; } }; if (!bad && ((R === 5 && c > 0) || (r === 5 && C > 0))) bad = { f: [r, c], t: [R, C], ch, pv: i ? s[i - 1] : "a" }; if (R < r) go("U", r - R, -1, 0); if (C < c) go("L", c - C, 0, -1); if (R > r) go("D", R - r, 1, 0); if (C > c) go("R", C - c, 0, 1); answer += m + "!"; if (i < 11) T.push({ i, ch, m, p, a: answer }); }); const n = s.length, sm = n <= 11, q = (x) => (x.length > 22 ? "…" + x.slice(-21) : x);
    push(0, [`Gõ "${sm ? s : s.slice(0, 10) + "…"}" bằng phím mũi tên`, `Type "${sm ? s : s.slice(0, 10) + "…"}" with arrow keys`], ["Bắt đầu ở <b>a</b>. U, D, L, R là lên, xuống, trái, phải; <b>!</b> là gõ chữ đang đứng. Không được ra khỏi bảng, và phải ngắn nhất.", "Start on <b>a</b>. U, D, L, R move up, down, left, right; <b>!</b> types the letter. Never leave the board, and be as short as possible."], { k: 0 });
    push(0, [`Cần ${num(answer.length)} thao tác`, `${numE(answer.length)} key press${answer.length === 1 ? "" : "es"}`], [answer.length <= 40 ? `<b>${answer}</b>` : `Bắt đầu bằng ${answer.slice(0, 20)}…`, answer.length <= 40 ? `<b>${answer}</b>` : `It begins with ${answer.slice(0, 20)}…`], { k: 0 });
    push(1, ["Đi hướng nào trước cũng được?", "Does the order of directions matter?"], bad ? [bad.t[0] === 5 ? `Từ ${bad.pv} tới z mà đi xuống trước thì <b>rơi ra ngoài</b>: hàng cuối chỉ có mỗi z.` : `Từ z tới ${bad.ch} mà sang phải trước thì <b>rơi ra ngoài</b>: hàng cuối chỉ có mỗi z.`, bad.t[0] === 5 ? `From ${bad.pv} to z, going down first <b>falls off</b>: the last row holds only z.` : `From z to ${bad.ch}, going right first <b>falls off</b>: the last row holds only z.`] : ["Từ này thì không sao, nhưng với chữ z thì có: hàng cuối <b>chỉ có mỗi z</b>, đi sai thứ tự là rơi ra ngoài.", "Fine for this word, but not with z: the last row holds <b>only z</b>, and the wrong order falls off."], { k: 0, bad });
    push(2, ["Lên và trái trước, xuống và phải sau", "Up and left first, down and right after"], ["Tới z: đã về cột 0 rồi mới xuống. Rời z: lên khỏi hàng cuối rồi mới sang phải. Số bước <b>không hề tăng</b>.", "To z: we reach column 0 before going down. From z: we leave the last row before going right. The number of steps is <b>never larger</b>."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.m ? [`Tới ${t.ch}: ${t.m}, rồi !`, `To ${t.ch}: ${t.m}, then !`] : [`Vẫn là ${t.ch}: chỉ bấm !`, `Still ${t.ch}: just press !`], [`Đã có: <b>${q(t.a)}</b>`, `So far: <b>${q(t.a)}</b>`], { k: t.i + 1, p: t.p, ch: t.ch, lines: t.m ? [1, 2, 3, 4] : [4] })); else push(2, ["Làm vậy với từng chữ", "Do so for every letter"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { k: 0, lines: [1, 2, 3, 4] });
    end([answer.length <= 40 ? `<b>${answer}</b>` : `<b>${num(answer.length)}</b> thao tác.`, answer.length <= 40 ? `<b>${answer}</b>` : `<b>${numE(answer.length)}</b> key presses.`], ["Mỗi chữ tối đa 9 bước và một dấu !: <b>O(n)</b>.", "At most 9 moves and one ! per letter: <b>O(n)</b>."], ["Bảng <b>khuyết một góc</b>? Chọn một thứ tự đi luôn an toàn, khỏi phải xét riêng.", "A board with <b>a missing corner</b>? Choose an order that is always safe, and no special case is needed."], { k: sm ? n : 0 });
    return { answer, steps, s: sm ? s : "", tx: q(answer), n, sm, answer };
  },

  draw(st, g, { s, tx, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = Math.min(46, (W - 60) / 5), h = 38, x0 = W / 2 - 2.5 * u, y0 = y + 6, X = (c) => x0 + (c + 0.5) * u, Y = (r) => y0 + (r + 0.5) * h, now = st.p && !st.done ? st.p[st.p.length - 1] : null; for (let k = 0; k < 26; k++) { const r = Math.floor(k / 5), c = k % 5, on = now && now[0] === r && now[1] === c, vis = st.p && !st.done && st.p.some((q) => q[0] === r && q[1] === c), ch = String.fromCharCode(97 + k); g.box("k" + ch, X(c), Y(r), u - 5, h - 5, { t: ch, size: 16, bold: on || s.includes(ch), r: 7, c: on ? "g2" : vis ? "g1" : s.includes(ch) ? "g3" : "g0", fill: on || vis || s.includes(ch) ? "tint" : "pane", on }); } for (let c = 1; c < 5; c++) g.box("vo" + c, X(c), Y(5), u - 5, h - 5, { t: st.bad && c === (st.bad.t[0] === 5 ? st.bad.f[1] : 1) ? "✗" : "", size: 17, bold: true, r: 7, c: st.bad ? "red" : "line", fill: "pane", dash: true }); const path = (key, P, c) => { const V = P.filter((q, i) => !i || i === P.length - 1 || (P[i - 1][0] === q[0]) !== (P[i + 1][0] === q[0])); for (let i = 1; i < V.length; i++) g.line(key + i, X(V[i - 1][1]) - u * 0.31, Y(V[i - 1][0]) + h * 0.27, X(V[i][1]) - u * 0.31, Y(V[i][0]) + h * 0.27, { c, w: 3.4, arrow: i === V.length - 1, layer: 2 }); }; if (st.p && !st.done && st.p.length > 1) path("ph", st.p, "g1"); if (st.bad) { const [a, b] = st.bad.f, [c, d] = st.bad.t; const P = [[a, b]]; if (c === 5) { for (let q = a + 1; q <= 5; q++) P.push([q, b]); } else { for (let q = b + 1; q <= d; q++) P.push([a, q]); } path("pb", P, "red"); } y = y0 + 6 * h + 14; if (sm) cells("w", [...s], (v, i) => (i < st.k ? "g2" : "g3"), { idx: false, max: 34, h: 28, size: 15 });
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
