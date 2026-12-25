const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3218, Minimum Cost for Cutting Cake I. A cut is paid once for every piece it goes through, and the pieces only become more. So make the expensive cuts first, while they still cross few strips. Viewers play, pause, step or scrub, switch language, change speed and try random small cakes with random prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 4, [4, 1, 7], [5, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2, [1, 3], [5]] },
    ex1: { name: ["Chỉ có các đường dọc", "Only vertical lines"], input: [1, 4, [], [2, 9, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 5); return [m, n, arr(m - 1, () => r(1, 9)), arr(n - 1, () => r(1, 9))];
  },
  code: [
    ["sắp giá các đường ngang và các đường dọc giảm dần", "sort horizontal and vertical prices, largest first"],
    ["dải ngang = 1,     dải dọc = 1", "row strips = 1,     column strips = 1"],
    ["lần lượt lấy đường đắt nhất còn lại:", "keep taking the most expensive line left:"],
    ["    đường ngang:   trả giá × số dải dọc,     dải ngang += 1", "    horizontal:   pay price × column strips,     row strips += 1"],
    ["    đường dọc:   trả giá × số dải ngang,     dải dọc += 1", "    vertical:   pay price × row strips,     column strips += 1"],
    ["trả về tổng tiền", "return the total paid"],
  ],

  record([m, n, H, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = [...H.map((p, i) => ({ h: 1, p, i })), ...V.map((p, i) => ({ h: 0, p, i }))].sort((a, b) => b.p - a.p || b.h - a.h), sm = m <= 5 && n <= 5, T = [], DH = [], DV = []; let answer = 0; for (const e of E) { const k = (e.h ? DV : DH).length + 1; answer += e.p * k; const o = { ...e, k, DH: [...DH], DV: [...DV], tot: answer }; if (sm) T.push(o); (e.h ? DH : DV).push(e.i); }
    push(0, ["Cắt bánh thành từng ô vuông", "Cut the cake into single squares"], ["Mỗi đường có một giá. Cắt qua <b>bao nhiêu miếng</b> thì trả bấy nhiêu lần.", "Each line has a price, paid once for <b>every piece</b> the cut goes through."], {});
    push(0, [`Rẻ nhất là ${num(answer)}`, `The cheapest total is ${numE(answer)}`], ["Chỉ có thứ tự cắt là được chọn.", "Only the order of the cuts is ours to choose."], { DH: sm ? DH : [], DV: sm ? DV : [] });
    push(1, ["Thử mọi cách chia hình chữ nhật?", "Try every way to split rectangles?"], ["Quy hoạch động trên mọi hình con chạy được, nhưng tốn <b>cỡ m²n²(m+n)</b>.", "A table over all sub-rectangles works, but costs <b>about m²n²(m+n)</b>."], {});
    push(2, ["Đường đắt nên cắt sớm", "Cut the expensive lines early"], ["Số miếng <b>chỉ tăng</b>, nên cắt sớm thì đi qua ít miếng. Đổi chỗ hai đường ngược thứ tự luôn có lợi.", "Pieces <b>only grow in number</b>, so an early cut crosses few. Swapping two lines in the wrong order always helps."], { tot: 0, lines: [0, 1] });
    T.forEach((t) => push(2, [`Đường ${t.h ? "ngang" : "dọc"} giá ${num(t.p)}: qua ${t.k} miếng`, `${t.h ? "Horizontal" : "Vertical"} line, price ${numE(t.p)}: ${t.k} piece${es(t.k)}`], [`Trả ${num(t.p)} × ${t.k} = <b>${num(t.p * t.k)}</b>. Tổng ${num(t.tot)}.`, `Pay ${numE(t.p)} × ${t.k} = <b>${numE(t.p * t.k)}</b>. Total ${numE(t.tot)}.`], { ...t, cut: true, lines: [2, t.h ? 3 : 4] })); if (!sm) push(2, ["Lấy lần lượt đường đắt nhất", "Take the priciest line each time"], ["Trả giá nhân với số dải vuông góc.", "Pay its price times the strips across it."], { lines: [2, 3, 4] });
    end([`Tổng tiền ít nhất là <b>${num(answer)}</b>.`, `The least total is <b>${numE(answer)}</b>.`], ["Chủ yếu là sắp xếp: <b>O(m log m + n log n)</b>.", "Mostly sorting: <b>O(m log m + n log n)</b>."], ["Phải chọn <b>thứ tự</b>? Thử đổi chỗ hai việc cạnh nhau xem ai nên đi trước.", "Choosing an <b>order</b>? Swap two neighbors and see which should go first."], { DH: sm ? DH : [], DV: sm ? DV : [], lines: [5] });
    return { answer, steps, m, n, H, V, sm };
  },

  draw(st, g, { m, n, H, V, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bánh quá lớn để vẽ)", "(cake too large to draw)"]); else { const u = Math.min(48, (W - 84) / n), DH = [...(st.DH || [])].sort((a, b) => a - b), DV = [...(st.DV || [])].sort((a, b) => a - b), x0 = W / 2 - (n * u) / 2 + 14, y0 = y + 26, bh = [0, ...DH.map((i) => i + 1), m], bv = [0, ...DV.map((i) => i + 1), n]; for (let a = 0; a + 1 < bh.length; a++) for (let b = 0; b + 1 < bv.length; b++) { const w = (bv[b + 1] - bv[b]) * u - 6, h = (bh[a + 1] - bh[a]) * u - 6, hit = st.cut && (st.h ? st.i + 1 > bh[a] && st.i + 1 < bh[a + 1] : st.i + 1 > bv[b] && st.i + 1 < bv[b + 1]); g.box(`p${bh[a]}_${bv[b]}`, x0 + ((bv[b] + bv[b + 1]) / 2) * u, y0 + ((bh[a] + bh[a + 1]) / 2) * u, w, h, { r: 5, ...look(hit ? "g4!" : st.done ? "g2" : "g4") }); }
    H.forEach((p, i) => { const dn = DH.includes(i), cu = st.cut && st.h && st.i === i, yy = y0 + (i + 1) * u; if (!dn) g.line("h" + i, x0 + 3, yy, x0 + n * u - 3, yy, { c: cu ? "red" : "soft", w: cu ? 4 : 1.5, dash: !cu, layer: 2 }); g.text("ht" + i, x0 - 18, yy, p, { size: cu ? 17 : 14, bold: !dn, c: cu ? "red" : dn ? "soft" : "ink" }); }); V.forEach((p, i) => { const dn = DV.includes(i), cu = st.cut && !st.h && st.i === i, xx = x0 + (i + 1) * u; if (!dn) g.line("v" + i, xx, y0 + 3, xx, y0 + m * u - 3, { c: cu ? "red" : "soft", w: cu ? 4 : 1.5, dash: !cu, layer: 2 }); g.text("vt" + i, xx, y0 - 14, p, { size: cu ? 17 : 14, bold: !dn, c: cu ? "red" : dn ? "soft" : "ink" }); }); y = y0 + m * u + 10; if (st.tot != null) chips("t", [...(st.cut ? [`${st.p} × ${st.k}`] : []), [`tổng: ${st.tot}`, `total: ${st.tot}`]], (_, i) => (st.cut && !i ? "red!" : "g3")); }
    if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
