const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 529, Minesweeper. Opening one square lets the empty area spread like spilled water. Each opened square counts the mines around it, and a square with a number is the shore where the water stops. Viewers play, pause, step or scrub, switch language, change speed and try random boards up to 5 by 6.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["EEEEEE".split(""), "EEEEME".split(""), "EEEEEE".split(""), "EEEEEE".split(""), "MEEEEE".split("")], [0, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["EEEEE".split(""), "EEMEE".split(""), "EEEEE".split(""), "EEEEE".split("")], [3, 0]] },
    ex1: { name: ["Nhấp trúng mìn", "Clicking a mine"], input: [["B1E1B".split(""), "B1M1B".split(""), "B111B".split(""), "BBBBB".split("")], [1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 5), b = r(1, 6), M = Array.from({ length: a }, () => Array.from({ length: b }, () => (r(0, 6) ? "E" : "M"))); return [M, [r(0, a - 1), r(0, b - 1)]];
  },
  code: [
    ["nhấp trúng mìn:     ghi X, xong", "clicked a mine:     write X, done"],
    ["hàng đợi = [ô nhấp]", "queue = [the clicked square]"],
    ["lấy ô ra, đếm mìn trong 8 ô quanh nó:", "take a square, count mines in the 8 around it:"],
    ["    có mìn:     ghi con số, không lan tiếp", "    some mines:     write the number, spread no further"],
    ["    không có:     ghi B, thêm mọi ô E quanh nó", "    none:     write B, add every E around it"],
  ],

  record([G, ck]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = G.map((q) => [...q]), m = B.length, n = B[0].length, [r0, c0] = ck, hit = B[r0][c0] === "M", nb = (i, j) => { const o = []; for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) if ((a !== i || b !== j) && a >= 0 && b >= 0 && a < m && b < n) o.push([a, b]); return o; }, sn = () => B.map((q) => q.join("")), S0 = sn(), L = []; let opened = 0; if (hit) { B[r0][c0] = "X"; } else { let F = [[r0, c0]]; const Q = new Set([r0 * n + c0]); while (F.length) { const N = []; let nn = 0; for (const [i, j] of F) { const k = nb(i, j).filter(([a, b]) => B[a][b] === "M").length; opened++; if (k) { B[i][j] = String(k); nn++; } else { B[i][j] = "B"; for (const [a, b] of nb(i, j)) if (B[a][b] === "E" && !Q.has(a * n + b)) { Q.add(a * n + b); N.push([a, b]); } } } L.push({ F: F.map(([a, b]) => a * n + b), nn, b: sn() }); F = N; } } const answer = B, fin = sn(), left = fin.join("").split("E").length - 1, sm = L.length <= 12; const at = r0 * n + c0;
    push(0, ["Bàn cờ dò mìn sau một cú nhấp", "The minesweeper board after one click"], ["● là mìn, ô xám chưa mở. Ô mở ra <b>ghi số mìn trong 8 ô quanh nó</b>; không có mìn nào thì để trống và <b>mở luôn các ô quanh nó</b>.", "● is a mine, grey squares are closed. An opened square <b>shows the mines in the 8 around it</b>; with none it stays blank and <b>opens its neighbours too</b>."], { b: S0, hl: [at] });
    push(0, hit ? ["Trúng mìn: ghi X", "A mine: write X"] : [`Mở ra ${num(opened)} ô`, `${numE(opened)} square${es(opened)} open${opened === 1 ? "s" : ""}`], hit ? ["Các ô khác giữ nguyên.", "All other squares stay."] : left ? [`Còn ${num(left)} ô không được chạm tới nên vẫn đóng.`, `${numE(left)} square${es(left)} ${left === 1 ? "is" : "are"} never reached and stay${left === 1 ? "s" : ""} closed.`] : ["Mọi ô trống đều được mở.", "Every empty square is opened."], { b: fin, hl: [at] });
    push(1, ["Mở hết mọi ô không có mìn?", "Open every square without a mine?"], [left && !hit ? `<b>Sai</b>: ở đây ${num(left)} ô phải nằm yên. Ô có số <b>chặn</b> không cho lan qua.` : "Không được: ô có số <b>chặn</b> không cho lan qua, nên phía sau nó có thể vẫn đóng.", left && !hit ? `<b>Wrong</b>: ${numE(left)} here must stay closed. A square with a number <b>blocks</b> the spread.` : "No: a square with a number <b>blocks</b> the spread, so squares behind it may stay closed."], { b: S0, hl: [at] });
    if (hit) push(2, ["Ô nhấp là mìn", "The clicked square is a mine"], ["Đổi M thành <b>X</b> và dừng ngay.", "Turn M into <b>X</b> and stop at once."], { b: fin, hl: [at], lines: [0] });
    else { push(2, ["Lan ra từ ô được nhấp", "Spread from the clicked square"], ["Giống nước tràn: cho ô nhấp vào <b>hàng đợi</b>, mỗi ô chỉ vào một lần. Lan theo <b>8 hướng</b>.", "Like spilled water: put the clicked square in a <b>queue</b>; each square enters once. Spread in <b>8 directions</b>."], { b: S0, hl: [at], lines: [1] });
    if (sm) L.forEach((t, k) => { const c = t.F.length, w = c - t.nn; push(2, k ? [`Vòng ${k}: mở ${c} ô`, `Ripple ${k}: open ${c}`] : ["Mở ô được nhấp", "Open the clicked square"], [t.nn && w ? `<b>${t.nn}</b> ô có mìn kề: ghi số, dừng. <b>${w}</b> ô trống: lan tiếp.` : t.nn ? `${c > 1 ? "Ô nào cũng" : "Ô này"} có mìn kề: ghi số và <b>dừng tại đây</b>.` : `Không có mìn kề: để trống${k + 1 < L.length ? ", <b>lan tiếp</b> ra các ô đóng xung quanh" : ", và không còn ô đóng nào quanh đó"}.`, t.nn && w ? `<b>${t.nn}</b> touch${t.nn === 1 ? "es" : ""} a mine: write the number, stop. <b>${w}</b> blank: spread on.` : t.nn ? `${c > 1 ? "They all touch" : "It touches"} a mine: write the number and <b>stop here</b>.` : `No mine next to ${c > 1 ? "them" : "it"}: leave blank${k + 1 < L.length ? " and <b>spread on</b> to the closed squares around" : ", and no closed square is left around"}.`], { b: t.b, hl: t.F, lines: t.nn && w ? [2, 3, 4] : t.nn ? [2, 3] : [2, 4] }); }); else push(2, ["Lan cho tới khi hàng đợi hết", "Spread until the queue is empty"], [`${num(L.length)} vòng.`, `${numE(L.length)} ripples.`], { b: fin, hl: [], lines: [2, 3, 4] }); }
    end(hit ? ["Trúng mìn: ô đó thành <b>X</b>.", "A mine: the square becomes <b>X</b>."] : [`Đã mở <b>${num(opened)}</b> ô.`, `<b>${numE(opened)}</b> square${es(opened)} opened.`], ["Mỗi ô vào hàng đợi nhiều nhất một lần, nhìn 8 ô: <b>O(m · n)</b>.", "Each square enters the queue at most once and looks at 8: <b>O(m · n)</b>."], ["Loang trên lưới: <b>nói rõ ô nào được lan tiếp</b>, ô nào là bờ.", "Flooding a grid: <b>say which cells spread on</b> and which are the shore."], { b: fin, hl: [] });
    return { answer, steps, n, at, answer };
  },

  draw(st, g, { n, at }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const hl = new Set(st.hl); table("t", st.b.map((q) => [...q].map((c) => (c === "M" ? "●" : c === "X" ? "X" : c === "E" || c === "B" ? "" : c))), (v, i, j) => { const c = st.b[i][j], o = hl.has(i * n + j) ? "!" : ""; if (c === "M") return "red" + o; if (c === "X") return "red#"; if (c === "E") return "soft" + (o ? "!" : ""); if (c === "B") return o ? "g0!" : "g0-"; return (c === "1" ? "g0" : c === "2" ? "g2" : "g1") + o; }, { max: 48, h: 42, size: 18 });
    note("lg", ["xám: chưa mở", "grey: closed"], { size: 13, c: "soft" });
    g.text("floor", 0, y, "");
  },
};
