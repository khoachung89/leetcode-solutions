const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3980, Minimum Operations to Transform Binary String. Counting replaces simulating: the total depends only on how many pairs are cleared, so cover every 1 that must vanish with as few neighbouring pairs as possible. Viewers play, pause, step or scrub, switch language, change speed and try random bits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["101101", "001010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["01", "10"] },
    ex1: { name: ["Một ô thì bó tay", "A single cell is stuck"], input: ["1", "0"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), w = () => arr(n, () => "01"[r(0, 1)]).join(""); return [w(), w()];
  },
  code: [
    ["cặp = 0,  i = 0", "pairs = 0,  i = 0"],
    ["khi i < n:", "while i < n:"],
    ["    nếu s1[i] = 1 và s2[i] = 0:        (số 1 phải mất)", "    if s1[i] = 1 and s2[i] = 0:        (this 1 must go)"],
    ["        nếu n = 1:   return −1", "        if n = 1:   return −1"],
    ["        cặp += 1;   i += 2        (xóa ô i và ô i + 1)", "        pairs += 1;   i += 2        (clear cells i and i + 1)"],
    ["    ngược lại:   i += 1", "    otherwise:   i += 1"],
    ["return 3 · cặp + (số 1 của s2) − (số 1 của s1)", "return 3 · pairs + (1s in s2) − (1s in s1)"],
  ],

  record([S, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, c1 = (x) => [...x].filter((c) => c === "1").length, o1 = c1(S), o2 = c1(T), bad = [...S].map((c, i) => i).filter((i) => S[i] === "1" && T[i] === "0"), log = []; let i = 0, no = false; const P = [];
    while (i < n) { if (S[i] === "1" && T[i] === "0") { if (n === 1) { no = true; log.push({ i, no }); break; } const p = i === n - 1 ? [n - 2, n - 1] : [i, i + 1]; P.push(p); log.push({ i, p, cnt: P.length, also: p[1] !== i && bad.includes(p[1]) }); i += 2; } else i++; }
    const k = P.length, answer = no ? -1 : 3 * k + o2 - o1, sets = 2 * k + o2 - o1, sg = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`);
    push(0, ["Hai thao tác được phép", "Two allowed operations"], ["Bật một số 0 thành 1, hoặc xóa hai số 1 <b>đứng cạnh nhau</b> thành 00. Không xóa riêng một số 1 được.", "Turn one 0 into 1, or clear two <b>neighbouring</b> 1s into 00. A lone 1 cannot be cleared."], {});
    push(0, ["Biến s1 thành s2", "Turn s1 into s2"], no ? ["Chỉ có một ô, không có cặp nào để xóa: <b>−1</b>.", "There is a single cell and no pair to clear: <b>−1</b>."] : [`Cần ít nhất <b>${answer}</b> thao tác.`, `The fewest is <b>${answer}</b> operation${es(answer)}.`], {});
    push(1, ["Mỗi ô khác nhau tốn một thao tác?", "One operation per different cell?"], ["Không. Muốn 01 thành 10 phải đi vòng <b>01 → 11 → 00 → 10</b>, hết 3 thao tác.", "No. Turning 01 into 10 needs the detour <b>01 → 11 → 00 → 10</b>, three operations."], { det: true });
    push(1, ["Loang qua mọi chuỗi?", "Search through all strings?"], ["Chuỗi dài 100.000 có <b>2¹⁰⁰⁰⁰⁰</b> trạng thái. Phải đếm, không thể dò.", "A string of length 100,000 has <b>2¹⁰⁰⁰⁰⁰</b> states. We must count, not search."], {});
    push(2, ["Tổng chỉ phụ thuộc số lần xóa cặp", "The total depends only on pair clears"], [`Mỗi lần bật thêm một số 1, mỗi lần xóa bớt hai. Vậy tổng = <b>3 × số lần xóa ${sg(o2 - o1)}</b>.`, `Each turn-on adds a 1, each clear removes two. So the total = <b>3 × clears ${sg(o2 - o1)}</b>.`], { eq: true, lines: [6] });
    push(2, ["Những số 1 bắt buộc phải mất", "The 1s that must vanish"], bad.length ? [`Có <b>${bad.length}</b> ô s1 là 1 mà s2 là 0 (đỏ). Mỗi ô này phải nằm trong ít nhất một cặp bị xóa.`, `<b>${bad.length}</b> cell${es(bad.length)} hold${bad.length === 1 ? "s" : ""} 1 in s1 but 0 in s2 (red). Each must lie in at least one cleared pair.`] : ["Không ô nào phải mất số 1, nên <b>không cần xóa cặp nào</b>.", "No 1 has to vanish, so <b>no pair is cleared</b>."], { bad: true, eq: true, lines: [0, 1, 2] });
    log.slice(0, 8).forEach((l) => push(2, l.no ? ["Chỉ có một ô", "Only one cell"] : [`Ô ${l.i} phải mất: cặp thứ ${l.cnt}`, `Cell ${l.i} must go: pair ${l.cnt}`], l.no ? ["Không có ô bên cạnh để ghép cặp. <b>Không thể</b>.", "There is no neighbour to pair with. <b>Impossible</b>."] : l.p[1] === l.i ? [`Đây là ô cuối, nên ghép với ô <b>${l.p[0]}</b> bên trái.`, `This is the last cell, so pair it with cell <b>${l.p[0]}</b> on the left.`] : [`Ghép với ô <b>${l.p[1]}</b> bên phải${l.also ? ", ô đó cũng phải mất: một cặp lo cả hai" : ", vươn sang phải xa nhất có thể"}.`, `Pair it with cell <b>${l.p[1]}</b> on the right${l.also ? ", which must go too: one pair handles both" : ", reaching as far right as possible"}.`], { bad: true, i: l.i, pn: l.cnt || 0, eq: !l.no, lines: l.no ? [2, 3] : [2, 4] }));
    if (!no) push(2, ["Cộng lại", "Put it together"], [`3 × ${k} ${sg(o2 - o1)} = <b>${answer}</b>. Trong đó có ${k} lần xóa và ${sets} lần bật.`, `3 × ${k} ${sg(o2 - o1)} = <b>${answer}</b>. That is ${k} clear${es(k)} and ${sets} turn-on${es(sets)}.`], { bad: true, pn: k, eq: true, f: true, lines: [6] });
    end(no ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${answer}</b> thao tác.`, `The fewest is <b>${answer}</b> operation${es(answer)}.`], ["Đi qua chuỗi <b>một lần</b>, chỉ nhớ một con số.", "<b>One pass</b> over the string, remembering one number."], ["Tìm đại lượng mỗi thao tác <b>luôn đổi như nhau</b>, rồi đếm thay vì mô phỏng.", "Find a quantity each operation <b>always changes the same way</b>, then count instead of simulating."], { bad: true, pn: k, eq: !no, f: !no, lines: [no ? 3 : 6] });
    return { answer, steps, S, T, n, bad, P, o1, o2, k };
  },

  draw(st, g, { S, T, n, bad, P, o1, o2, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const isB = (i) => st.bad && bad.includes(i), ps = P.slice(0, st.pn || 0), inP = (i) => ps.some((p) => p.includes(i));
    const t = table("t", [[...S], [...T]], (v, i, j) => (j === st.i ? "red!" : isB(j) ? "red" : v === "1" ? "g0" : ""), { top: [...S].map((_, i) => i), side: ["s1", "s2"], sw: 28, max: 48, h: 42 });
    if (st.pn !== undefined) { const y0 = y + 4; ps.forEach((p, q) => { const lv = q && ps[q - 1][1] >= p[0] ? 26 : 0, a = t.X(p[0]) - t.c / 2 + 5, b = t.X(p[1]) + t.c / 2 - 5, c = lv ? "g3" : "g1"; g.line("u" + q, a, y0 + lv, b, y0 + lv, { c, w: 5 }); g.text("q" + q, (a + b) / 2, y0 + lv + 13, [`cặp ${q + 1}`, `pair ${q + 1}`], { size: 13, bold: true, c }); }); y = y0 + (k > 1 && P[k - 2][1] >= P[k - 1][0] ? 56 : 32); }
    if (st.det) { note("dn", ["chẳng hạn từ 01 sang 10", "for example from 01 to 10"], { size: 13 }); chips("d", ["01", "11", "00", "10"], (v, i) => (i === 2 ? "red" : i ? "g2" : ""), { size: 18, h: 34, min: 46 }); }
    if (st.eq) { chips("e", [[`số 1: ${o1} → ${o2}`, `1s: ${o1} → ${o2}`], ...(st.pn !== undefined ? [[`xóa ${st.pn} cặp`, `${st.pn} pair${st.pn === 1 ? "" : "s"}`]] : [])], (v, i) => (i ? "g1" : "g0")); }
    if (st.f) chips("f", [`3 × ${k} ${o2 < o1 ? "− " + (o1 - o2) : "+ " + (o2 - o1)} = ${answer}`], () => "g3"); if (st.done) ans([`đáp án ${answer}`.replace("-", "−"), `answer ${answer}`.replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
