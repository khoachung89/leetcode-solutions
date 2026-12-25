const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3804, Number of Centered Subarrays. Fix the left end and stretch to the right: the sum and the set of values both grow by one element, so asking whether the sum is inside takes one lookup. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -1, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 1, 0]] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(-3, 4))];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["với mỗi đầu trái i:   tổng = 0,   tập = rỗng", "for each left end i:   sum = 0,   seen = empty set"],
    ["    với j = i → n − 1:", "    for j = i → n − 1:"],
    ["        tổng += nums[j],   thêm nums[j] vào tập", "        sum += nums[j],   add nums[j] to seen"],
    ["        nếu tổng có trong tập:   đếm += 1", "        if sum is in seen:   count += 1"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = (v) => String(v).replace("-", "−"), S = [], O = []; let t = 0; const rc = []; for (let i = 0; i < n; i++) { const s = new Set(); let u = 0, c = 0; const a = [], o = []; for (let j = i; j < n; j++) { s.add(A[j]); u += A[j]; a.push(u); o.push(s.has(u)); if (s.has(u)) { c++; t++; } } S.push(a); O.push(o); rc.push(c); } const answer = t; let e = null; for (let i = 0; i < n && !e; i++) for (let k = 1; k < S[i].length; k++) if (O[i][k]) { e = [i, i + k]; break; }
    const eq = (i, j) => A.slice(i, j + 1).slice(0, 7).map((v, k) => (k ? (v < 0 ? " − " : " + ") + Math.abs(v) : m(v))).join("");
    push(0, ["Tổng bằng một phần tử bên trong", "The sum equals an element inside"], e ? [`Đoạn từ ${e[0]} tới ${e[1]}: ${eq(...e)} = <b>${m(S[e[0]][e[1] - e[0]])}</b>, và số đó nằm ngay trong đoạn.`, `Places ${e[0]} to ${e[1]}: ${eq(...e)} = <b>${m(S[e[0]][e[1] - e[0]])}</b>, which is right there in the part.`] : ["Đoạn chỉ có một số thì <b>luôn thỏa</b>: tổng chính là số đó.", "A part with one number <b>always qualifies</b>: the sum is that number."], e ? { w: e } : { w: [0, 0] });
    push(0, [`Có ${answer} đoạn như vậy`, `There ${answer === 1 ? "is 1 such part" : `are ${answer} such parts`}`], [`Trong tất cả ${n * (n + 1) / 2} đoạn liền nhau.`, `Out of all ${n * (n + 1) / 2} contiguous part${es(n * (n + 1) / 2)}.`], {});
    push(1, ["Cộng và quét lại cho từng đoạn?", "Add up and rescan each part?"], ["Mỗi đoạn tốn O(n), tổng là <b>O(n³)</b>. Hai đoạn chỉ hơn nhau một phần tử mà phải làm lại hết.", "Each part costs O(n), <b>O(n³)</b> in all, though neighbouring parts differ by just one element."], {});
    push(1, ["Dùng tổng tiền tố tra bảng băm?", "Prefix sums in a hash map?"], ["Cách đó cần một <b>đích cố định</b>. Ở đây đích phải nằm trong chính đoạn đang xét, nên thay đổi liên tục.", "That needs a <b>fixed target</b>. Here the target must lie inside the part itself, so it keeps changing."], {});
    push(2, ["Cố định đầu trái, kéo đầu phải", "Fix the left end, stretch the right"], ["Mỗi lần thêm đúng một số: cộng vào <b>tổng</b>, thêm vào <b>tập</b>, rồi tra một lần.", "Each step adds one number: to the <b>sum</b> and to the <b>set</b>, then one lookup."], { r: 0, c: 0, cnt: 0, lines: [0, 1] });
    let c = 0; for (let j = 0; j < Math.min(n, 7); j++) { const ok = O[0][j]; if (ok) c++; const sv = [...new Set(A.slice(0, j + 1))].map(m).join(", "); push(2, [`Đoạn 0..${j}: tổng ${m(S[0][j])}`, `Places 0..${j}: sum ${m(S[0][j])}`], ok ? [`Tập {${sv}} <b>có ${m(S[0][j])}</b>. Đếm ${c}.`, `The set {${sv}} <b>has ${m(S[0][j])}</b>. Count ${c}.`] : [`Tập {${sv}} <b>không có ${m(S[0][j])}</b>.`, `The set {${sv}} <b>has no ${m(S[0][j])}</b>.`], { r: 0, c: j + 1, w: [0, j], cnt: c, lines: [2, 3, 4] }); }
    c = rc[0]; for (let i = 1; i < Math.min(n, 7); i++) { c += rc[i]; push(2, [`Bắt đầu từ ${i}: thêm ${rc[i]}`, `Starting at ${i}: ${rc[i]} more`], [`Tập và tổng <b>làm lại từ đầu</b>. Các tổng: ${S[i].slice(0, 7).map(m).join(", ")}.`, `The set and the sum <b>start over</b>. The sums: ${S[i].slice(0, 7).map(m).join(", ")}.`], { r: i, c: n - i, w: [i, n - 1], cnt: c, lines: [1, 2, 3, 4] }); }
    end([`Có <b>${num(answer)}</b> đoạn.`, `The count is <b>${numE(answer)}</b>.`], ["Mỗi đoạn chỉ một phép cộng và một lần tra: <b>O(n²)</b>, tốt với n = 500.", "One addition and one lookup per part: <b>O(n²)</b>, fine for n = 500."], ["Kéo dài thêm một phần tử thì <b>cập nhật</b>, đừng tính lại.", "When a part grows by one element, <b>update</b> instead of recomputing."], { r: n - 1, c: 1, cnt: answer, lines: [5] });
    return { answer, steps, A, S, O, n };
  },

  draw(st, g, { A, S, O, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), w = st.w; note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A.map(m), (v, i) => (w && i >= w[0] && i <= w[1] ? "g0!" : ""), { max: 46, h: 36 });
    if (st.r != null) { note("sn", ["tổng từ i (hàng) tới j (cột); xanh lá: tổng nằm trong đoạn", "sum from i (row) to j (column); green: it is inside"], { size: 13 }); table("t", S.map((q, i) => Array.from({ length: n }, (_, j) => (j < i ? null : i < st.r || (i === st.r && j - i < st.c) ? m(q[j - i]) : ""))), (v, i, j) => (v === "" ? "" : (O[i][j - i] ? "g2" : "red") + (i === st.r && !st.done && (st.r > 0 || j === st.c - 1) ? "!" : "")), { top: A.map((_, j) => j), side: A.map((_, i) => i), sw: 16, max: 46, h: 30 }); chips("z", [[`đếm = ${st.cnt}`, `count = ${st.cnt}`]], () => "g2"); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
