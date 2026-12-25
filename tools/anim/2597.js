const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2597, The Number of Beautiful Subsets. Two numbers can clash only when they share a remainder mod k, so split them into groups and multiply. In one group, sorted, only neighbours exactly k apart clash (red links): for each, count the ways that skip it and that take it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 6, 4, 1, 3, 7], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 6], 2] },
    ex1: { name: ["Toàn số giống nhau", "All the same"], input: [[1, 1, 1], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(1, 9)), r(1, 3)];
  },
  code: [
    ["chia các số thành nhóm theo số dư cho k,     tích = 1", "split numbers into groups by remainder mod k,     product = 1"],
    ["với mỗi nhóm:   bỏ = 1,     lấy = 0", "for each group:   skip = 1,     take = 0"],
    ["    với mỗi giá trị x tăng dần,   có c bản:", "    for each value x going up,   with c copies:"],
    ["        x cách giá trị trước đúng k:     lấy mới = bỏ × (2ᶜ − 1)", "        x is exactly k above the one before:     new take = skip × (2ᶜ − 1)"],
    ["        ngược lại:     lấy mới = (bỏ + lấy) × (2ᶜ − 1)", "        otherwise:     new take = (skip + take) × (2ᶜ − 1)"],
    ["        bỏ mới = bỏ + lấy", "        new skip = skip + take"],
    ["    tích ×= bỏ + lấy", "    product ×= skip + take"],
    ["trả về tích − 1          (trừ tập rỗng)", "return product − 1          (minus the empty set)"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(), M0 = new Map(); A.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); [...C].forEach(([v, c]) => { const q = v % k; if (!M0.has(q)) M0.set(q, []); M0.get(q).push({ v, c }); }); const GR = [...M0.values()]; GR.forEach((L) => L.sort((a, b) => a.v - b.v)); GR.sort((a, b) => b.length - a.length || a[0].v - b[0].v); let answer = 1; const T = []; GR.forEach((L, z) => { let sk = 1, tk = 0; L.forEach((o, i) => { const cl = i > 0 && o.v - L[i - 1].v === k, w = 2 ** o.c - 1, a = sk, b = tk; sk = a + b; tk = (cl ? a : a + b) * w; o.sk = sk; o.tk = tk; o.cl = cl; T.push({ z, i, cl, w, a, b, sk, tk, c: o.c, v: o.v }); }); L.tot = sk + tk; answer *= sk + tk; }); answer--; const sm = GR.length <= 4 && GR.every((L) => L.length <= 7) && T.length <= 9, tt = GR.map((L) => L.tot);
    push(0, ["Đếm các tập con đẹp", "Count the beautiful subsets"], [`Tập con khác rỗng mà <b>không có hai số</b> chênh nhau đúng ${num(k)}. Hai số bằng nhau vẫn là hai lựa chọn.`, `A non-empty subset with <b>no two numbers</b> exactly ${numE(k)} apart. Equal numbers are still separate choices.`], {});
    push(0, [`Có ${num(answer)} tập đẹp`, `${numE(answer)} beautiful subset${es(answer)}`], [`Trong tổng số ${num(2 ** n - 1)} tập con khác rỗng.`, `Out of ${numE(2 ** n - 1)} non-empty subsets.`], { grp: true });
    push(1, ["Thử hết mọi tập con?", "Try every subset?"], [`<b>2ⁿ</b> tập, mỗi tập còn phải xét từng cặp. n = 18 đã là 262.144 tập.`, `<b>2ⁿ</b> of them, each checked pair by pair. n = 18 already means 262,144.`], {});
    push(2, ["Chia nhóm theo số dư", "Group by remainder"], [`Chênh nhau đúng ${num(k)} thì phải <b>cùng số dư</b>. Các nhóm không đụng nhau: tính riêng rồi <b>nhân lại</b>.`, `Being ${numE(k)} apart needs <b>the same remainder</b>. Groups never clash: solve each, then <b>multiply</b>.`], { grp: true, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.i ? [`Số ${t.v}: bỏ ${t.sk}, lấy ${t.tk}`, `${t.v}: skip ${t.sk}, take ${t.tk}`] : [`Nhóm mới, số ${t.v}: bỏ ${t.sk}, lấy ${t.tk}`, `New group, ${t.v}: skip ${t.sk}, take ${t.tk}`], t.cl ? [`Đụng số trước, chỉ lấy khi đã bỏ nó: ${t.a} × ${t.w} = <b>${t.tk}</b>.`, `It clashes with the one before; take only if that was skipped: ${t.a} × ${t.w} = <b>${t.tk}</b>.`] : [`${t.i ? "Không đụng số trước" : "Chưa có gì trước nó"}: (${t.a} + ${t.b}) × ${t.w} = <b>${t.tk}</b>.${t.c > 1 ? ` Có ${t.c} bản nên 2ᶜ − 1 = ${t.w}.` : ""}`, `${t.i ? "No clash with the one before" : "Nothing comes before it"}: (${t.a} + ${t.b}) × ${t.w} = <b>${t.tk}</b>.${t.c > 1 ? ` ${t.c} copies give 2ᶜ − 1 = ${t.w}.` : ""}`], { grp: true, z: t.z, i: t.i, cur: t, lines: [1, 2, t.cl ? 3 : 4, 5] })); else push(2, ["Đi qua từng nhóm", "Go through each group"], ["Mỗi giá trị: bỏ hoặc lấy.", "Each value: skip or take."], { lines: [1, 2, 3, 4, 5] });
    push(2, ["Nhân các nhóm lại", "Multiply the groups"], tt.length <= 6 ? [`${tt.join(" × ")}${tt.length > 1 ? ` = ${answer + 1}` : ""}, trừ tập rỗng còn <b>${answer}</b>.`, `${tt.join(" × ")}${tt.length > 1 ? ` = ${answer + 1}` : ""}, minus the empty set: <b>${answer}</b>.`] : [`Trừ tập rỗng còn <b>${num(answer)}</b>.`, `Minus the empty set: <b>${numE(answer)}</b>.`], { grp: true, tt: true, lines: [6, 7] });
    end([`Có <b>${num(answer)}</b> tập con đẹp.`, `<b>${numE(answer)}</b> beautiful subset${es(answer)}.`], ["Sắp xếp trong các nhóm: <b>O(n log n)</b>.", "Sorting inside groups: <b>O(n log n)</b>."], ["Các phần không đụng nhau? <b>Tính riêng rồi nhân</b>. Kề nhau bị cấm? Nghĩ <b>bỏ / lấy</b>.", "Independent parts? <b>Solve apart, multiply</b>. Neighbours banned? Think <b>skip / take</b>."], { grp: true, tt: true, lines: [7] });
    return { answer, steps, A, k, sm, GR: sm ? GR : [], tt, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k, sm, GR, tt, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else if (!st.grp) chips("a", A, () => "", { size: 15, h: 30, min: 34 }); else { const kd = ["g0", "g3", "g4", "g1"], ml = Math.max(...GR.map((L) => L.length)), dx = Math.min(58, (W - 112) / ml); GR.forEach((L, z) => { const yy = y + 18, x0 = W / 2 - dx * ml / 2 + dx / 2 - 30; L.forEach((o, i) => { if (o.cl) g.line(`c${z}_${i}`, x0 + dx * (i - 1), yy, x0 + dx * i, yy, { c: "red", w: 3 }); g.box(`n${z}_${i}`, x0 + dx * i, yy, 32, 32, { t: o.c > 1 ? `${o.v}×${o.c}` : String(o.v), size: o.c > 1 ? 12.5 : 15, bold: true, r: 16, c: kd[z], fill: "tint", on: st.z === z && st.i === i }); }); if (st.tt || (st.z != null && (z < st.z || (z === st.z && st.i === L.length - 1)))) g.text("s" + z, x0 + dx * (ml - 1) + 22, yy, g.t([`${tt[z]} cách`, `${tt[z]} ways`]), { size: 13, bold: true, c: "g2", a: "start" }); y += 42; }); y += 2; if (st.z != null) { const L = GR[st.z]; table("t", [L.map((o, i) => (i <= st.i ? o.sk : "")), L.map((o, i) => (i <= st.i ? o.tk : ""))], (v, r, j) => (v === "" ? "~" : j === st.i ? (r ? "g2!" : "g2") : st.i && j === st.i - 1 && (!r || !st.cur.cl) ? "g1" : ""), { top: L.map((o) => String(o.v)), side: [["bỏ", "skip"], ["lấy", "take"]].map((q) => g.t(q)), sw: 42, max: 46, h: 29, size: 15 }); } else note("n", [`vạch đỏ: chênh nhau đúng ${k}`, `red link: exactly ${k} apart`], { size: 12.5 }); }
    if (st.done) ans([`${out} tập`, `${outE} subset${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
