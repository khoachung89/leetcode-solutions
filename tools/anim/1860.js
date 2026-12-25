const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1860, Incremental Memory Leak. Estimate before optimising. The amount taken grows every second, so even billions of units are gone in under a hundred thousand steps, and plain simulation is enough. Viewers play, pause, step or scrub, switch language, change speed and try random sizes of two memory sticks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [14, 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [8, 11] },
    ex1: { name: ["Rất nhiều bộ nhớ", "A lot of memory"], input: [2147483647, 2147483647] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 24), r(0, 24)];
  },
  code: [
    ["i = 1", "i = 1"],
    ["lặp mãi:", "repeat:"],
    ["    chọn thanh còn trống nhiều hơn          (bằng nhau thì thanh 1)", "    choose the stick with more free          (tie: stick 1)"],
    ["    thanh đó còn ít hơn i:     trả về (i, thanh 1, thanh 2)", "    it has less than i:     return (i, stick 1, stick 2)"],
    ["    lấy i đơn vị từ thanh đó,     i + 1", "    take i units from it,     i + 1"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let a = A, b = B, i = 1; const T = []; for (;;) { const f = a >= b, h = f ? a : b; if (h < i) { T.push({ i, f, a, b, no: true }); break; } if (f) a -= i; else b -= i; if (T.length < 12) T.push({ i, f, a, b }); i++; } const answer = [i, a, b], S = A + B; let k = 0; while ((k + 1) * (k + 2) / 2 <= S) k++; const sm = Math.max(A, B) <= 40 && T.length <= 12;
    push(0, ["Hai thanh nhớ cạn dần", "Two memory sticks running low"], ["Giây thứ i lấy <b>i</b> đơn vị từ thanh đang trống nhiều hơn (bằng nhau thì thanh 1). Không đủ thì chương trình sập. Sập ở giây nào?", "Second i takes <b>i</b> units from the stick with more free memory (tie: stick 1). If it isn’t enough, the program crashes. At which second?"], { a: A, b: B });
    push(0, [`Sập ở giây ${num(i)}`, `It crashes at second ${numE(i)}`], [`Còn lại ${num(a)} và ${num(b)}.`, `${numE(a)} and ${numE(b)} are left.`], { a, b, no: true });
    push(1, ["Chỉ cần tính tổng?", "Is the total enough?"], k + 1 !== i ? [`Tổng ${num(S)} đủ cho 1 + 2 + … + ${num(k)}, nhưng sập ngay ở giây <b>${num(i)}</b>: mỗi lần phải lấy <b>trọn từ một thanh</b>.`, `The total ${numE(S)} covers 1 + 2 + … + ${numE(k)}, yet it crashes at second <b>${numE(i)}</b>: each amount must come <b>whole from one stick</b>.`] : [`Ở đây tổng ${num(S)} cho đúng kết quả, nhưng mỗi lần phải lấy <b>trọn từ một thanh</b> nên có khi sập sớm hơn.`, `Here the total ${numE(S)} happens to give the right second, but each amount must come <b>whole from one stick</b>, so it may crash earlier.`], { a: A, b: B });
    push(2, ["Mô phỏng có quá lâu không?", "Would simulation take too long?"], ["Sau k giây đã lấy k(k + 1) / 2. Tổng nhiều nhất khoảng 4,3 tỉ, nên <b>k chưa tới 100.000</b>. Cứ mô phỏng thẳng.", "After k seconds, k(k + 1) / 2 is gone. The total is at most about 4.3 billion, so <b>k stays under 100,000</b>. Just simulate."], { a: A, b: B, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.no ? [`Giây ${t.i}: không đủ`, `Second ${t.i}: not enough`] : [`Giây ${t.i}: lấy ${t.i} từ thanh ${t.f ? 1 : 2}`, `Second ${t.i}: take ${t.i} from stick ${t.f ? 1 : 2}`], t.no ? [`Thanh nhiều nhất chỉ còn <b>${t.f ? t.a : t.b}</b>, cần ${t.i}. Sập.`, `The fuller stick has only <b>${t.f ? t.a : t.b}</b>, and ${t.i} is needed. Crash.`] : [`Còn ${t.a} và ${t.b}.`, `${t.a} and ${t.b} left.`], { a: t.a, b: t.b, i: t.i, f: t.f, no: t.no, lines: t.no ? [2, 3] : [2, 4] })); else push(2, [`Chạy ${num(i - 1)} giây`, `Run ${numE(i - 1)} seconds`], [`Tới giây ${num(i)} thì không thanh nào đủ.`, `At second ${numE(i)} neither stick has enough.`], { a, b, no: true, lines: [1, 2, 3, 4] });
    end([`Kết quả: <b>${num(i)}, ${num(a)}, ${num(b)}</b>.`, `The result: <b>${numE(i)}, ${numE(a)}, ${numE(b)}</b>.`], ["Số giây chỉ cỡ căn bậc hai của tổng: <b>O(√(a + b))</b>.", "Seconds grow like the square root of the total: <b>O(√(a + b))</b>."], ["<b>Ước lượng số bước</b> trước khi tìm công thức phức tạp.", "<b>Estimate the number of steps</b> before hunting for a clever formula."], { a, b, no: true, lines: [3] });
    return { answer, steps, A, B, sm, out: `${num(i)} · ${num(a)} · ${num(b)}`, outE: `${numE(i)} · ${numE(a)} · ${numE(b)}`, answer };
  },

  draw(st, g, { A, B, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mx = Math.max(A, B, 1), H = 168, w = 84, y0 = y + 34, yb = y0 + H, F = (v) => { const t = String(v); return [t.replace(/\B(?=(\d{3})+$)/g, "."), t.replace(/\B(?=(\d{3})+$)/g, ",")]; }; [[A, st.a, 1], [B, st.b, 2]].forEach(([z, v, q]) => { const x = W / 2 + (q === 1 ? -1 : 1) * 62, sel = st.i && (st.f ? q === 1 : q === 2), hz = (z / mx) * H, hv = (v / mx) * H, c = sel && st.no ? "red" : q === 1 ? "g0" : "g3"; g.text("n" + q, x, y + 14, [`thanh ${q}`, `stick ${q}`], { size: 14, bold: true, c }); if (z) g.box("z" + q, x, yb - hz / 2, w, hz, { t: "", r: 6, c: "line", fill: "pane", layer: 0 }); if (v) g.box("v" + q, x, yb - hv / 2, w, hv, { t: "", r: 6, c, fill: "tint", on: sel }); g.text("t" + q, x, yb + 16, F(v), { size: 17, bold: true, c }); if (sel && !st.no) { const ht = (st.i / mx) * H; g.box("k" + q, x, yb - hv - ht / 2, w, ht, { t: ht > 15 ? `−${st.i}` : "", size: 14, bold: true, r: 4, c: "g1", fill: "tint", dash: true }); if (ht <= 15) g.text("kt" + q, x + (q === 1 ? -1 : 1) * (w / 2 + 18), yb - hv - ht / 2, `−${st.i}`, { size: 14, bold: true, c: "g1" }); } }); g.line("ax", W / 2 - 116, yb, W / 2 + 116, yb, { c: "soft", w: 1.8 }); y = yb + 34; if (st.i) chips("i", [[`giây ${st.i}`, `second ${st.i}`]], () => (st.no ? "red!" : "g1"), { size: 14, h: 28 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
