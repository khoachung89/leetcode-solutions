const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2136, Earliest Possible Day of Full Bloom. Planting takes turns but growing overlaps, so the seeds that grow longest go first. Viewers play, pause, step or scrub, switch language, change speed and try random seeds. It reads like a scheduling timeline visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1], [1, 2, 5]] },
    lc: { name: ["Bốn hạt", "Four seeds"], input: [[1, 2, 3, 2], [2, 1, 2, 1]] },
    same: { name: ["Giống hệt nhau", "All alike"], input: [[2, 2, 2], [3, 3, 3]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(3, 5); return [Array.from({ length: n }, () => R(1, 3)), Array.from({ length: n }, () => R(1, 7))]; },
  code: [
    ["xếp hạt theo thời gian lớn, lâu nhất trước", "sort seeds by grow time, longest first"],
    ["ngày = 0;  nở = 0", "day = 0;  bloom = 0"],
    ["với mỗi hạt theo thứ tự đó:", "for each seed in that order:"],
    ["    ngày += thời gian trồng", "    day += its planting time"],
    ["    nở = max(nở, ngày + thời gian lớn)", "    bloom = max(bloom, day + its grow time)"],
    ["return nở", "return bloom"],
  ],

  record([P, Gr]) {
    const n = P.length, sim = (o) => { let d = 0, b = 0; const R = []; for (const i of o) { const s = d; d += P[i]; b = Math.max(b, d + Gr[i]); if (n <= 7) R.push({ i, s, d, e: d + Gr[i], b }); } return { b, R }; }, id = P.map((_, i) => i), ord = [...id].sort((a, b) => Gr[b] - Gr[a]), A = sim(ord), N = sim(id), w = sim([...id].sort((a, b) => Gr[a] - Gr[b])), bad = N.b > A.b ? N : w, ans = A.b, M = Math.max(A.b, bad.b), small = n <= 5 && M <= 30;
    if (n <= 7) { let z = Infinity; const go = (us, d, b) => { if (us === (1 << n) - 1) { z = Math.min(z, b); return; } for (let i = 0; i < n; i++) if (!((us >> i) & 1)) go(us | (1 << i), d + P[i], Math.max(b, d + P[i] + Gr[i])); }; go(0, 0, 0); if (z !== ans) throw new Error("trying every order disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), S = small ? { o: id, R: [] } : {}, dy = (x) => `${e(x)} ${x === 1 ? "day" : "days"}`;
    push(0, ["Ngày cả vườn cùng nở", "The day everything is in bloom"], [`Có ${f(n)} hạt giống. Mỗi ngày chỉ <b>trồng được một hạt</b>, nhưng trồng xong thì hạt <b>tự lớn</b>, nhiều hạt lớn cùng lúc. Sớm nhất là ngày nào mọi cây đều nở?`, `There ${n === 1 ? "is 1 seed" : `are ${e(n)} seeds`}. Each day you can <b>work on planting one seed</b>, but once planted it <b>grows by itself</b>, alongside the others. What is the earliest day all are in bloom?`], S);
    push(1, ["Trồng theo thứ tự nào?", "In what order?"], bad.b > ans ? [`${bad === N ? "Trồng theo thứ tự có sẵn" : "Trồng hạt lớn nhanh trước"} thì tới <b>ngày ${bad.b}</b> mới nở hết: hạt lớn lâu trồng muộn nên <b>phải chờ mỗi nó</b>.`, `${bad === N ? "Planting in the given order" : "Planting the fast growers first"} takes until <b>day ${e(bad.b)}</b>: a slow grower planted late <b>keeps everyone waiting</b>.`] : ["Thứ tự có thể đổi kết quả: hạt lớn lâu mà trồng muộn thì <b>phải chờ mỗi nó</b>. Thử mọi thứ tự thì quá nhiều.", "Order can change the result: a slow grower planted late <b>keeps everyone waiting</b>. Trying every order is far too much."], small ? { o: bad.R.map((r) => r.i), R: bad.R, bad: bad.b > ans, b: bad.b } : {});
    push(2, ["Lớn lâu nhất thì trồng trước", "Slowest growers first"], ["Tổng thời gian trồng <b>luôn như nhau</b>, đổi thứ tự không bớt được. Chỉ có thời gian lớn là <b>chồng lên nhau được</b>, nên cho hạt lâu nhất bắt đầu sớm nhất.", "Total planting time is <b>the same in any order</b>. Only growing can <b>overlap</b>, so let the slowest grower start first."], small ? { o: ord, R: [], lines: [0, 1] } : { lines: [0, 1] });
    if (small) A.R.forEach((r, j) => { const o = j ? A.R[j - 1].b : 0; push(2, [`Trồng hạt ${r.i + 1}`, `Plant seed ${r.i + 1}`], [`Trồng ${P[r.i]} ngày, xong ở ngày ${r.d}. Lớn thêm ${Gr[r.i]} ngày, <b>nở ở ngày ${r.e}</b>.`, `Planting takes ${dy(P[r.i])}, until day ${r.d}. It grows for ${dy(Gr[r.i])} and <b>blooms on day ${r.e}</b>.`], { o: ord, R: A.R.slice(0, j + 1), at: r.i, b: r.b, calc: [{ t: `${r.d} + ${Gr[r.i]} = ${r.e}`, c: "g1" }, ...(r.b > o ? [{ t: [`nở hết: ${o} → ${r.b}`, `all in bloom: ${o} → ${r.b}`], c: "g2" }] : [])], lines: [2, 3, 4] }); });
    else push(2, ["Trồng lần lượt", "Plant in that order"], ["Cộng dồn ngày trồng, và nhớ <b>ngày nở muộn nhất</b>.", "Add up the planting days and keep the <b>latest bloom</b>."], { lines: [2, 3, 4] });
    const F = small ? { o: ord, R: A.R, b: ans, end: true } : {}; push(3, [`Kết quả: ngày ${f(ans)}`, `Result: day ${e(ans)}`], bad.b > ans ? [`Sớm hơn cách vừa rồi <b>${f(bad.b - ans)} ngày</b>, chỉ nhờ đổi thứ tự.`, `<b>${dy(bad.b - ans)} earlier</b> than before, just by changing the order.`] : ["Không thứ tự nào <b>sớm hơn</b> được.", "No order does <b>better</b>."], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Xếp thứ tự một lần, rồi <b>đi một lượt</b>: n log n.", "Sort once, then <b>a single pass</b>: n log n."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Việc làm lần lượt thì không giấu đi đâu được; việc <b>chạy nền</b> thì cho <b>cái dài nhất bắt đầu trước</b>.", "Work done in turn cannot be hidden; of the work running <b>in the background</b>, start <b>the longest first</b>."], F);
    return { answer: ans, steps, P, Gr, n, M, small };
  },

  draw(st, g, { P, Gr, n, M, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} hạt giống`, `${n} ${n === 1 ? "seed" : "seeds"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 58, w = Math.min(560, W - lab - 24), x0 = W / 2 - (lab + w + 14) / 2 + lab, X = (d) => x0 + (d / M) * w, q = Math.max(1, Math.ceil(M / (w < 420 ? 7 : 12))), hh = 38, y0 = 34; for (let d = 0; d <= M; d += q) { g.text("d" + d, X(d), 11, String(d), { size: 14, c: "soft" }); g.line("v" + d, X(d), 22, X(d), y0 + n * hh, { c: "line", w: 1, layer: 0 }); } const by = new Map(st.R.map((r) => [r.i, r])); st.o.forEach((i, k) => { const y = y0 + (k + 0.5) * hh, r = by.get(i), me = i === st.at; g.text("l" + i, x0 - 10, y, [`hạt ${i + 1}`, `seed ${i + 1}`], { size: 14, a: "end", bold: me }); const a = X(r ? r.s : 0), b = X(r ? r.d : P[i]), c = X(r ? r.e : P[i] + Gr[i]); g.box("p" + i, (a + b) / 2, y, b - a - 1, 28, { t: String(P[i]), size: 16, bold: true, c: "g1", fill: r ? "tint" : "pane", on: me, dash: !r, dim: !r, r: 4, layer: 1 }); g.box("g" + i, (b + c) / 2, y, c - b - 1, 28, { t: String(Gr[i]), size: 16, bold: true, c: "g2", fill: r ? "tint" : "pane", on: me, dash: !r, dim: !r, r: 4, layer: 1 }); }); if (st.b) g.line("bl", X(st.b), 22, X(st.b), y0 + n * hh + 4, { c: st.bad ? "red" : st.end ? "g2" : "g3", w: 3, layer: 2 });
    const y = y0 + n * hh + 22; g.text("cap", W / 2, y, ["cam: đang trồng; xanh: đang lớn; trên: ngày", "orange: planting; green: growing; top: days"], { size: 14 }); g.text("floor", 0, y + 16, "");
  },
};
