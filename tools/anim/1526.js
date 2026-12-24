const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1526, Minimum Number of Increments on Subarrays to Form a Target Array. The target is drawn as a skyline of flat layers, and only the rises start new ones. Viewers play, pause, step or scrub, switch language, change speed and try random skylines. It reads like a counting layers visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 1, 3, 5, 3, 4]] },
    lc: { name: ["Lên rồi xuống", "Up then down"], input: [[1, 2, 3, 2, 1]] },
    saw: { name: ["Răng cưa", "Saw teeth"], input: [[1, 3, 1, 3, 1, 3]] },
  },
  random() { return [Array.from({ length: 8 }, () => 1 + Math.floor(Math.random() * 5))]; },
  code: [
    "ops = target[0]",
    "for i in 1 .. n-1:",
    ["    if target[i] > target[i-1]:   # cao lên", "    if target[i] > target[i-1]:   # a rise"],
    "        ops += target[i] - target[i-1]",
    ["    # bằng hoặc thấp hơn: không tốn gì", "    # level or lower: costs nothing"],
    "return ops",
  ],

  record([T]) {
    const n = T.length, mx = Math.max(...T), small = n <= 8 && mx <= 6, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), op = (x) => `${x} ${x === 1 ? "operation" : "operations"}`; let ops = 0; const tr = T.map((h, i) => { const p = i ? T[i - 1] : 0, d = Math.max(0, h - p); ops += d; return { i, h, p, d, ops }; });
    if (mx <= 400 && n <= 400) { let z = 0; for (let l = 1; l <= mx; l++) for (let i = 0; i < n; i++) if (T[i] >= l && (i === 0 || T[i - 1] < l)) z++; if (z !== ops) throw new Error(`counting the layers gives ${z}, not ${ops}`); } if (n <= 6 && mx <= 5) { const m = new Map(), f = (a, b, base) => { if (a > b) return 0; const k = `${a},${b},${base}`; if (m.has(k)) return m.get(k); let r = Infinity; const lo = Math.min(...T.slice(a, b + 1)); let q = lo - base, s = a; for (let i = a; i <= b + 1; i++) if (i > b || T[i] === lo) { q += f(s, i - 1, lo); s = i + 1; } r = Math.min(b - a + 1 > 0 ? q : 0, Infinity); m.set(k, r); return r; }; if (f(0, n - 1, 0) !== ops) throw new Error("splitting at the lowest column disagrees"); }
    const sum = T.reduce((a, b) => a + b, 0);

    push(0, ["Dựng dãy từ toàn số 0", "Build the list from zeros"], ["Bắt đầu với mọi cột cao 0. Mỗi thao tác chọn <b>một đoạn liền nhau</b> và cộng 1 cho cả đoạn. Cần <b>ít nhất mấy thao tác</b> để ra dãy này?", "Every column starts at 0. One operation picks <b>a contiguous range</b> and adds 1 to all of it. How <b>few operations</b> build this list?"], small ? { done: n } : {});
    push(1, ["Cộng từng ô một?", "Add cell by cell?"], [`Làm riêng từng ô thì mất <b>${op(sum).replace(/ operations?/, "")} thao tác</b>. Một thao tác phủ được cả đoạn dài, nên phải tận dụng.`, `Cell by cell takes <b>${op(sum)}</b>. One operation can cover a long range, so make use of that.`], small ? { done: n, cells: true } : {});
    push(2, ["Mỗi lớp ngang là một thao tác", "Each flat layer is one operation"], ["Nhìn dãy như dãy nhà xếp từ các <b>lớp ngang liền nhau</b>. Đi từ trái sang, chỉ cần đếm <b>lớp nào bắt đầu ở đâu</b>.", "See the list as a skyline of <b>unbroken flat layers</b>. Going left to right, just count <b>where layers begin</b>."], small ? { done: 0, lines: [] } : {});
    if (small) tr.forEach((r) => { const { i, h, p, d, ops: o } = r; push(2, [`Cột ${i + 1}: cao ${h}`, `Column ${i + 1}: height ${h}`], !i ? [`Cột đầu cao ${h} nên <b>${h} lớp</b> bắt đầu ở đây.`, `The first column is ${h} high, so <b>${h} ${h === 1 ? "layer starts" : "layers start"}</b> here.`] : d ? [`Cao hơn cột trước ${d}: ${p} lớp cũ đi tiếp, thêm <b>${d} lớp mới</b>.`, `${d} higher than before: the ${p} old ${p === 1 ? "layer goes" : "layers go"} on, plus <b>${d} new ${d === 1 ? "layer" : "layers"}</b>.`] : h === p ? ["Bằng cột trước: các lớp cũ <b>đi tiếp</b>, không tốn thêm.", "Same height: the old layers <b>just go on</b>, at no cost."] : [`Thấp hơn: ${p - h} lớp <b>dừng lại</b>, ${h} lớp đi tiếp. Không tốn thêm.`, `Lower: ${p - h} ${p - h === 1 ? "layer stops" : "layers stop"}, ${h} ${h === 1 ? "goes" : "go"} on. <b>No cost</b>.`], { done: i + 1, i, d, tot: o, calc: d && i ? [{ t: `${o - d} + ${d} = ${o}`, c: "g2" }] : [], lines: !i ? [0] : d ? [1, 2, 3] : [1, 2, 4] }); });
    else push(2, ["Chỉ cộng những chỗ cao lên", "Add up only the rises"], ["Cao hơn cột trước bao nhiêu thì thêm bấy nhiêu lớp mới. Bằng hoặc thấp hơn thì không tốn gì.", "Each rise adds that many new layers. Level or lower costs nothing."], { lines: [0, 1, 2, 3, 4] });
    const E = small ? { done: n, fin: true } : {};
    push(3, [`Kết quả: ${ops}`, `Result: ${ops}`], [`Cần ít nhất <b>${ops} thao tác</b>${small ? ", mỗi lớp là một thao tác" : ""}.`, `At least <b>${op(ops)}</b>${small ? ", one per layer" : ""}.`], { ...E, tot: small ? ops : undefined, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Đi qua dãy <b>một lần</b>, chỉ nhớ cột trước: O(n) bước, O(1) bộ nhớ.", "<b>One pass</b>, remembering only the previous column: O(n) steps and O(1) memory."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thao tác trên đoạn liền nhau? <b>Nhìn hiệu của hai ô kề nhau</b>. Mỗi lần tăng phải trả tiền, mỗi lần giảm thì miễn phí.", "Operations on ranges? <b>Look at the difference between neighbours</b>. Each rise is paid for; each fall is free."], E);
    return { answer: ops, steps, T, n, mx, small };
  },

  draw(st, g, { T, n, mx, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} cột`, `${n} ${n === 1 ? "column" : "columns"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(side ? 66 : 44, (W - 10) / n), v = 34, X = (i) => W / 2 + (i - (n - 1) / 2) * u, base = 16 + mx * v, Y = (l) => base - (l - 0.5) * v, cs = ["g0", "g1", "g3", "g4", "g2"]; let q = 0;
    for (let l = 1; l <= mx; l++) for (let i = 0; i < n; i++) { if (T[i] < l) continue; let j = i; while (j + 1 < n && T[j + 1] >= l) j++; const id = q++, c = cs[id % 5]; if (st.cells) for (let z = i; z <= j; z++) g.box(`u${l}-${z}`, X(z), Y(l), u - 5, v - 6, { t: "+1", size: 14, c: "red", fill: "tint", r: 5 }); else { if (st.done < n) g.box("g" + id, (X(i) + X(j)) / 2, Y(l), (j - i + 1) * u - 5, v - 6, { c: "line", fill: "none", dash: true, r: 5, layer: 0 }); const e = Math.min(j, st.done - 1); if (e >= i) { const nw = st.i === i && !st.fin; g.box("r" + id, (X(i) + X(e)) / 2, Y(l), (e - i + 1) * u - 5, v - 6, { c, fill: "tint", on: nw, t: st.fin ? String(id + 1) : nw ? "+1" : "", bold: true, size: 15, r: 5, layer: 1 }); } } i = j; }
    T.forEach((h, i) => g.text("h" + i, X(i), base + 18, String(h), { size: 17, bold: st.i === i, c: st.i === i ? "g1" : "ink" })); if (st.tot !== undefined) g.text("tot", W / 2, base + 48, [`số lớp: ${st.tot}`, `layers: ${st.tot}`], { size: 16, bold: true, c: "g2" }); g.text("floor", 0, base + 62, "");
  },
};
