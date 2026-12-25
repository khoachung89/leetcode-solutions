const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 918, Maximum Sum Circular Subarray. A piece that wraps around the seam is the whole ring minus a middle piece. So look for the largest piece and the smallest piece in one walk, and compare. Viewers play, pause, step or scrub, switch language, change speed and try random short rings with negatives.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, -1, 2, -7, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, -3, 5]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-3, -2, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(-9, 9))];
  },
  code: [
    ["với mỗi số x:", "for each number x:"],
    ["    tổng += x", "    total += x"],
    ["    lớn = lớn hơn của (lớn + x, x),     nhớ kỷ lục lớn nhất", "    high = max(high + x, x),     remember the record"],
    ["    bé = nhỏ hơn của (bé + x, x),     nhớ kỷ lục nhỏ nhất", "    low = min(low + x, x),     remember the record"],
    ["mọi số đều âm:     trả về lớn nhất", "all numbers negative:     return the largest"],
    ["không thì trả về lớn hơn của (lớn nhất, tổng − nhỏ nhất)", "otherwise return max(largest, total − smallest)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = [], L = [], S = []; let t = 0, h = 0, l = 0, bh = -Infinity, bl = Infinity, hs = 0, ls = 0, H1 = null, L1 = null; A.forEach((x, i) => { t += x; if (h + x > x) h += x; else { h = x; hs = i; } if (l + x < x) l += x; else { l = x; ls = i; } H.push(h); L.push(l); const u = h > bh, d = l < bl; if (u) { bh = h; H1 = [hs, i]; } if (d) { bl = l; L1 = [ls, i]; } S.push({ i, h, l, bh, bl, H1, L1, u, d, hs, ls, t }); }); const neg = bh < 0, wr = t - bl, answer = neg ? bh : Math.max(bh, wr), isw = !neg && wr > bh, sm = n <= 10 && A.every((v) => Math.abs(v) < 1000), m = (v) => String(v).replace("-", "−"), rg = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; }, best = isw ? A.map((_, i) => i).filter((i) => i < L1[0] || i > L1[1]) : rg(...H1), js = (a) => a.map((v, i) => (i ? (v < 0 ? "− " + -v : "+ " + v) : m(v))).join(" "), od = isw ? [...best.filter((i) => i > L1[1]), ...best.filter((i) => i < L1[0])] : best;
    push(0, ["Đoạn có tổng lớn nhất trên vòng tròn", "The piece of a ring with the largest sum"], ["Số cuối nối liền với số đầu, nên đoạn được phép <b>vòng qua chỗ nối</b>. Mỗi số dùng tối đa một lần, ít nhất một số.", "The last number is joined to the first, so a piece may <b>run across the seam</b>. Each number at most once, and at least one."], {});
    push(0, [`Lớn nhất: ${m(answer)}`, `The largest: ${m(answer)}`], [sm ? `${js(od.map((i) => A[i]))} = ${m(answer)}${isw ? ", vòng qua chỗ nối" : ""}.` : "Xem các bước sau.", sm ? `${js(od.map((i) => A[i]))} = ${m(answer)}${isw ? ", across the seam" : ""}.` : "See the next steps."], { g2: best });
    push(1, ["Chỉ tìm đoạn không qua chỗ nối?", "Only look at pieces that do not cross?"], bh < answer ? [`Được ${m(bh)}, <b>chưa đủ</b>: đoạn vòng cho ${m(answer)}. Còn thử mọi điểm đầu và mọi độ dài thì mất O(n²).`, `It gives ${m(bh)}, <b>not enough</b>: a crossing one gives ${m(answer)}. Trying every start and length takes O(n²).`] : [`Lần này cũng ra ${m(bh)}, nhưng đoạn vòng qua có khi lớn hơn. Còn thử mọi điểm đầu và mọi độ dài thì mất O(n²).`, `It gives ${m(bh)} here too, but a crossing piece may be larger. Trying every start and length takes O(n²).`], { g2: rg(...H1), dm: bh < answer ? 1 : 0 });
    push(2, ["Đoạn vòng = cả vòng bỏ một đoạn giữa", "A crossing piece = the ring minus a middle"], ["Phần bỏ đi là một đoạn <b>không qua chỗ nối</b>. Muốn phần còn lại lớn nhất thì đoạn bỏ đi phải <b>nhỏ nhất</b>. Vậy tìm cùng lúc đoạn lớn nhất và đoạn nhỏ nhất.", "The part left out <b>does not cross the seam</b>. To keep the most, leave out the <b>smallest</b> piece. So look for the largest and the smallest piece at once."], { k: 0 });
    if (sm) S.forEach((s) => push(2, [`Số ${m(A[s.i])}: lớn ${m(s.h)}, bé ${m(s.l)}`, `Number ${m(A[s.i])}: high ${m(s.h)}, low ${m(s.l)}`], [`Kỷ lục: lớn nhất <b>${m(s.bh)}</b>${s.u ? " (mới)" : ""}, nhỏ nhất <b>${m(s.bl)}</b>${s.d ? " (mới)" : ""}.`, `Records: largest <b>${m(s.bh)}</b>${s.u ? " (new)" : ""}, smallest <b>${m(s.bl)}</b>${s.d ? " (new)" : ""}.`], { k: s.i + 1, u: s.i, g2: rg(...s.H1), rd: rg(...s.L1), lines: [0, 1, 2, 3] })); else push(2, ["Đi qua dãy một lần", "One walk over the row"], [`${num(n)} số.`, `${numE(n)} numbers.`], { k: 0, lines: [0, 1, 2, 3] });
    push(2, neg ? ["Mọi số đều âm", "All numbers are negative"] : [`Bỏ đoạn nhỏ nhất: ${m(t)} ${bl < 0 ? "+ " + -bl : "− " + bl} = ${m(wr)}`, `Leave out the smallest: ${m(t)} ${bl < 0 ? "+ " + -bl : "− " + bl} = ${m(wr)}`], neg ? ["Bỏ đoạn nhỏ nhất thì chẳng còn số nào, không hợp lệ. Lấy số lớn nhất.", "Leaving out the smallest piece leaves nothing, which is not allowed. Take the largest number."] : [`Cả vòng có tổng ${m(t)}. So với đoạn không vòng ${m(bh)}: lấy <b>${m(answer)}</b>.`, `The whole ring sums to ${m(t)}. Against ${m(bh)} without crossing: take <b>${m(answer)}</b>.`], { k: n, g2: neg ? best : best, rd: neg ? [] : isw ? rg(...L1) : [], lines: [neg ? 4 : 5] });
    end([`Tổng lớn nhất: <b>${m(answer)}</b>.`, `The largest sum: <b>${m(answer)}</b>.`], ["Một lượt đi: <b>O(n)</b>, nhớ O(1).", "One walk: <b>O(n)</b>, O(1) memory."], ["Phần cần tìm rắc rối thì tìm <b>phần còn lại</b>.", "If the wanted part is awkward, look for <b>what is left over</b>."], { k: n, g2: best });
    return { answer, steps, A: sm ? A : [], H: sm ? H : [], L: sm ? L : [], n, sm, tx: m(answer), answer };
  },

  draw(st, g, { A, H, L, n, sm, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(vòng quá dài để vẽ)", "(ring too long to draw)"]); else { const mn = (v) => String(v).replace("-", "−"), G2 = new Set(st.g2 || []), RD = new Set(st.rd || []); const q = ring("r", A.map(mn), (v, i) => (RD.has(i) && G2.has(i) && st.u != null ? "g3" : G2.has(i) ? (st.dm ? "red" : "g2") : RD.has(i) ? "red" : "") + (st.u === i ? "!" : ""), { R: 72, r: 16 }); const a = q.at(n - 0.5, q.R - 17), b = q.at(n - 0.5, q.R + 17); g.line("sm", a[0], a[1], b[0], b[1], { c: "g1", w: 3, dash: true }); if (st.k != null) table("t", [A.map(mn), H.map((v, i) => (i < st.k ? mn(v) : "")), L.map((v, i) => (i < st.k ? mn(v) : ""))], (v, i, j) => (v === "" ? "line" : (i === 1 ? "g2" : i === 2 ? "red" : "") + (st.u === j ? "!" : "")), { side: [["số", "number"], ["lớn", "high"], ["bé", "low"]], sw: 58, max: 42, h: 27, size: 14 }); else note("lg", ["vạch cam: chỗ nối cuối với đầu", "orange mark: the seam"], { size: 12.5, c: "g1" }); }
    if (st.done) ans([`tổng ${tx}`, `sum ${tx}`]);
    g.text("floor", 0, y, "");
  },
};
