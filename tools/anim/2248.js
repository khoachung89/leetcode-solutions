const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2248, Intersection of Multiple Arrays. No array repeats a value, so each array adds at most one to the count of a value; a value is in every array exactly when its count equals the number of arrays. Viewers play, pause, step or scrub, switch language, change speed and try random 2 to 4 arrays with values from 1 to 8.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1, 2, 4, 5], [1, 2, 3, 4], [3, 4, 5, 6]]] },
    ex1: { name: ["Không có số chung", "Nothing in common"], input: [[[1, 2, 3], [4, 5, 6]]] },
    ex2: { name: ["Chỉ một mảng", "Only one array"], input: [[[5, 1, 9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4); return [arr(m, () => { const p = arr(8, (i) => i + 1); for (let i = 7; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return p.slice(0, r(3, 6)); })];
  },
  code: [
    "count = [0] * 1001",
    "for arr in nums:",
    "    for x in arr:",
    "        count[x] += 1",
    "return [v for v in range(1001)",
    "        if count[v] == len(nums)]",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, mx = Math.max(...A.flat()), C = Array(mx + 1).fill(0), snaps = []; for (const a of A) { for (const x of a) C[x]++; snaps.push(C.slice()); }
    const answer = C.flatMap((c, v) => (c === m ? [v] : [])), toy = mx <= 12, seen = C.flatMap((c, v) => (c ? [v] : []));
    { const p = A[0].filter((x) => A.every((a) => a.includes(x))).sort((a, b) => a - b); if (JSON.stringify(p) !== JSON.stringify(answer)) throw new Error("differs from checking every array"); }
    let cmp = 0; for (const x of A[0]) for (const a of A.slice(1)) { const i = a.indexOf(x); cmp += i < 0 ? a.length : i + 1; if (i < 0) break; }
    const ls = answer.map(num).join(", "), near = seen.filter((v) => C[v] < m && C[v] > 1), k = answer.length, tot = A.flat().length;
    push(0, m === 1 ? ["Những số có trong mọi mảng", "The numbers found in every array"] : [`Những số có trong cả ${m} mảng`, `The numbers found in all ${m} arrays`], ["Trong một mảng <b>không có số lặp</b>. Trả về các số chung, từ nhỏ đến lớn.", "No array <b>repeats a number</b>. Return the common numbers from small to large."], { i: -1 });
    push(0, k ? [`Đáp án: ${ls}`, `The answer: ${ls}`] : ["Không có số chung nào", "There is no common number"], k ? [m === 1 ? "Chỉ có một mảng, nên mọi số của nó đều được lấy." : `Mỗi mảng đều có ${k === 1 ? "số này" : "các số này"}.`, m === 1 ? "There is only one array, so all of its numbers count." : `Every array has ${k === 1 ? "this number" : "these numbers"}.`] : ["Trả về danh sách rỗng.", "Return an empty list."], { i: -1, show: 1 });
    push(1, m === 1 ? ["Còn phải sắp xếp nữa", "The order matters too"] : ["Cầm từng số đi tìm khắp nơi?", "Search everywhere for each number?"], m === 1 ? ["Mảng cho theo thứ tự lộn xộn, còn đáp án phải <b>tăng dần</b>. Sắp xếp tốn O(n log n).", "The array comes in any order, but the answer must be <b>increasing</b>. Sorting costs O(n log n)."] : [`Lấy từng số của mảng đầu rồi dò các mảng khác: ở đây đã <b>${num(cmp)} lần so</b>, mảng dài thì rất chậm, xong vẫn phải sắp xếp.${near.length ? ` Mà có ở 2 mảng vẫn chưa đủ: số ${near[0]} vẫn vắng mặt ở ${m - C[near[0]]} mảng.` : ""}`, `Looking up each number of the first array in the others takes <b>${numE(cmp)} comparisons</b> here and is slow for long arrays; then the result still needs sorting.${near.length ? ` And being in two arrays is not enough: ${near[0]} is missing from ${m - C[near[0]] === 1 ? "one array" : m - C[near[0]] + " arrays"}.` : ""}`], { i: -1, bad: m === 1 ? 0 : near[0] || 0 });
    push(1, ["Mỗi mảng góp nhiều nhất một lần đếm", "Each array adds at most one"], [`Vì không có số lặp, số nào đếm được <b>đúng ${m}</b> lần thì có trong mọi mảng. Ghi số đếm vào một dãy ô theo giá trị, đọc từ trái sang là <b>đã sắp xếp</b>.`, `With no repeats, a number counted <b>exactly ${m} time${es(m)}</b> is in every array. Keep the counts in cells ordered by value, and reading left to right is <b>already sorted</b>.`], { i: -1, C: C.map(() => 0), lines: [0] });
    A.forEach((a, i) => push(2, [`Đếm mảng ${i + 1}`, `Count array ${i + 1}`], [`${a.slice(0, 8).map(num).join(", ")}: mỗi số cộng thêm <b>1</b>.`, a.length === 1 ? `${numE(a[0])}: add <b>1</b> to it.` : `${a.slice(0, 8).map(numE).join(", ")}: add <b>1</b> to each.`], { i, C: snaps[i], lines: [1, 2, 3] }));
    if (toy) { const got = []; seen.forEach((v) => { const ok = C[v] === m; if (ok) got.push(v); push(2, ok ? [`Số ${v}: đếm được ${C[v]}, lấy`, `Number ${v}: count ${C[v]}, take it`] : [`Số ${v}: đếm được ${C[v]}, bỏ`, `Number ${v}: count ${C[v]}, leave it`], ok ? [`Bằng số mảng, nên mảng nào cũng có ${v}.`, `That equals the number of arrays, so every array has ${v}.`] : [`Cần ${m}, nên còn thiếu ở ${m - C[v]} mảng.`, `It takes ${m}, so ${m - C[v]} array${es(m - C[v])} ${m - C[v] === 1 ? "does" : "do"} not have it.`], { i: -1, C, v, got: got.slice(), lines: [4, 5] }); }); }
    end(k ? [`<b>${ls}</b>.`, `<b>${ls}</b>.`] : ["Danh sách <b>rỗng</b>.", "An <b>empty</b> list."], [`Mỗi số chạm vào một lần (ở đây ${num(tot)} số), rồi đọc dãy đếm: <b>O(tổng độ dài + 1.000)</b>.`, `Each number is touched once (${numE(tot)} here), then the counts are read: <b>O(total length + 1,000)</b>.`], ["“Có mặt ở mọi nơi” thường đổi được thành <b>đếm rồi so với số nơi</b>. Nếu một mảng có thể lặp số, phải bỏ số trùng trước.", "“Present everywhere” often becomes <b>count, then compare with the number of places</b>. If an array could repeat a number, remove its duplicates first."], { i: -1, C, v: 99999, got: answer, show: 1, lines: [4, 5] });
    return { answer, steps, A, C0: C, m, mx, toy };
  },

  draw(st, g, { A, C0, m, mx, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else {
      y += 6;
      const len = Math.max(...A.map((a) => a.length));
      table("a", A, (v, i) => (st.v !== undefined && !st.done ? (v === st.v ? (C0[v] === m ? "g2#" : "red#") : "line") : i === st.i ? "g1#" : st.show ? (C0[v] === m ? "g2#" : "line") : st.bad ? (v === st.bad ? "red#" : "line") : "g0"), { side: A.map((_, i) => g.t(["mảng ", "array "]) + (i + 1)), sw: 62, max: 44, h: 38 });
      if (st.C) { y += 8; note("h", ["mỗi số đếm được mấy lần", "how often each number was counted"], { size: 13.5 }); const c = Math.min(42, (W - 12) / mx), X = (v) => W / 2 + (v - (mx + 1) / 2) * c; for (let v = 1; v <= mx; v++) { const n = st.C[v], on = st.v === v, past = st.v > v, now = st.i >= 0 && A[st.i].includes(v); g.text("t" + v, X(v), y + 8, v, { size: 14, bold: true, c: "ink" }); g.box("c" + v, X(v), y + 36, c - 4, 34, { t: n, size: 17, bold: true, r: 6, ...look(on ? (n === m ? "g2#!" : "red#!") : past ? (n === m ? "g2#" : "line") : now ? "g1" : n ? "g0" : "line") }); } y += 62; note("nd", [`cần đủ ${m}`, `it takes ${m}`], { size: 13.5 }); }
      if (st.got && !st.done) note("g", st.got.length ? [`đã lấy: ${st.got.join(", ")}`, `taken: ${st.got.join(", ")}`] : ["đã lấy: chưa có", "taken: none yet"], { size: 16, bold: true, c: "g2" });
    }
    if (st.done) ans(answer.length ? answer.slice(0, 14).join(", ") : ["(rỗng)", "(empty)"]);
    g.text("floor", 0, y, "");
  },
};
