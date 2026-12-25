const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1300, Sum of Mutated Array Closest to Target. Sort first. Numbers below the cap stay, all others become the cap, so between two neighbors the sum grows in a straight line. Find that stretch, divide, and round to the nearer side. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and targets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 8, 5, 9, 3], 23] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 9, 3], 10] },
    ex1: { name: ["Không cần hạ số nào", "No need to cut"], input: [[2, 3, 5], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 7), () => r(1, 12)), s = a.reduce((x, y) => x + y, 0); return [a, r(1, s + 3)];
  },
  code: [
    ["xếp tăng dần,     còn = target", "sort ascending,     left = target"],
    ["với từng số x, k = số lượng từ x trở đi:", "for each number x, k = how many from x on:"],
    ["    x · k ≥ còn     →     trần nằm ở đây:     v = còn / k,     làm tròn về bên gần hơn          (hòa thì xuống)", "    x · k ≥ left     →     the cap lies here:     v = left / k,     round to the nearer side          (ties down)"],
    ["    không thì x giữ nguyên:     còn − x", "    otherwise x stays:     left − x"],
    ["đi hết     →     trả về số lớn nhất", "all passed     →     return the largest"],
  ],

  record([A0, tg]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...A0].sort((x, y) => x - y), n = A.length, S = (v) => A.reduce((s, x) => s + Math.min(x, v), 0), T = []; let rm = tg, answer = A[n - 1], at = -1, fl = 0, hv = null; for (let i = 0; i < n; i++) { const k = n - i, ok = A[i] * k >= rm; if (T.length < 12) T.push({ i, x: A[i], k, rm, ok, s: tg - rm + A[i] * k }); if (ok) { let v = Math.floor(rm / k); fl = v; hv = [rm - v * k, (v + 1) * k - rm]; if (hv[0] > hv[1]) v++; answer = v; at = i; break; } rm -= A[i]; } const tot = S(A[n - 1]), av = Math.round(tg / n), sm = n <= 9 && A[n - 1] <= 200, ga = Math.abs(S(av) - tg), gb = Math.abs(S(answer) - tg), k = n - at;
    push(0, [`Hạ trần để tổng gần ${num(tg)} nhất`, `Set a cap so the sum is nearest ${numE(tg)}`], ["Chọn một số nguyên v. Số nào <b>lớn hơn v thì bị hạ xuống v</b>. Tổng phải gần đích nhất, hòa thì lấy v nhỏ hơn.", "Choose a whole number v. Every number <b>above v is cut down to v</b>. The sum must be as near the target as possible; on a tie take the smaller v."], {});
    push(0, [`v = ${num(answer)}`, `v = ${numE(answer)}`], [`Tổng thành ${num(S(answer))}, lệch ${num(gb)}.`, `The sum becomes ${numE(S(answer))}, off by ${numE(gb)}.`], { v: answer });
    push(1, ["Lấy đích chia cho số lượng?", "Divide the target by the count?"], ga > gb ? [`${num(tg)} / ${num(n)} làm tròn là ${num(av)}, tổng ra ${num(S(av))}, lệch tới <b>${num(ga)}</b>. Các số nhỏ hơn trần <b>không được nâng lên</b>, nên phần thiếu dồn về các số lớn.`, `${numE(tg)} / ${numE(n)} rounds to ${numE(av)}, the sum is ${numE(S(av))}, off by <b>${numE(ga)}</b>. Numbers below the cap <b>are not raised</b>, so the large ones must make up for them.`] : ["Các số nhỏ hơn trần <b>không được nâng lên</b>, nên thường ra trần quá thấp.", "Numbers below the cap <b>are not raised</b>, so this cap is often too low."], { v: av, bd: ga > gb ? 1 : 0 });
    push(2, ["Xếp lại, rồi tìm trần nằm giữa hai số nào", "Sort, then find between which numbers the cap lies"], ["Trần nằm giữa hai số kề nhau thì các số bên trái <b>giữ nguyên</b>, các số bên phải <b>đều bằng v</b>. Chỉ còn một phép chia.", "With the cap between two neighbors, those on the left <b>stay</b> and those on the right <b>all equal v</b>. Just one division remains."], { so: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`Trần ${t.x} cho tổng ${t.s}: đủ rồi`, `Cap ${t.x} gives ${t.s}: enough`] : [`Trần ${t.x} cho tổng ${t.s}: chưa tới`, `Cap ${t.x} gives ${t.s}: too little`], t.ok ? [`${t.k} số từ đây trở đi đều bằng v, cần tổng ${t.rm}. Trần nằm <b>không quá ${t.x}</b>.`, `The ${t.k} number${es(t.k)} from here on all equal v and must sum to ${t.rm}. The cap is <b>at most ${t.x}</b>.`] : [`Vậy ${t.x} chắc chắn được giữ nguyên. Còn cần ${t.rm} − ${t.x} = <b>${t.rm - t.x}</b>.`, `So ${t.x} surely stays. Still needed: ${t.rm} − ${t.x} = <b>${t.rm - t.x}</b>.`], { so: 1, v: t.x, i: t.i, rm: t.ok ? t.rm : t.rm - t.x, lines: t.ok ? [1, 2] : [1, 3] })); else push(2, ["Đi từ số nhỏ lên", "Go up from the smallest"], ["Dừng ở số đầu tiên đủ lớn.", "Stop at the first that is large enough."], { so: 1, lines: [1, 2, 3] });
    if (at >= 0) push(2, [`${num(rm)} / ${num(k)}: chọn ${num(answer)}`, `${numE(rm)} / ${numE(k)}: choose ${numE(answer)}`], hv[0] === 0 ? ["Chia hết, trúng đúng đích.", "It divides evenly and hits the target."] : [`v = ${num(fl)} thiếu ${num(hv[0])}, v = ${num(fl + 1)} thừa ${num(hv[1])}. ${hv[0] === hv[1] ? "Hòa, lấy số <b>nhỏ hơn</b>." : `Lấy bên <b>gần hơn</b>.`}`, `v = ${numE(fl)} is ${numE(hv[0])} short, v = ${numE(fl + 1)} is ${numE(hv[1])} over. ${hv[0] === hv[1] ? "A tie, take the <b>smaller</b>." : "Take the <b>nearer</b> one."}`], { so: 1, v: answer, lines: [2] }); else push(2, ["Không hạ gì mà vẫn chưa quá đích", "Even uncut, not beyond the target"], [`Tổng cả mảng là ${num(tot)}. Lấy số lớn nhất.`, `The whole sum is ${numE(tot)}. Take the largest number.`], { so: 1, v: answer, lines: [4] });
    end([`v = <b>${num(answer)}</b>, tổng ${num(S(answer))}.`, `v = <b>${numE(answer)}</b>, sum ${numE(S(answer))}.`], ["Sắp xếp rồi đi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Giữa hai mốc liền nhau, hàm là <b>đường thẳng</b>: tìm đúng đoạn rồi giải.", "Between two neighboring marks the function is a <b>straight line</b>: find the stretch, then solve."], { so: 1, v: answer, lines: [] });
    return { answer, steps, A: sm ? A0 : [], tg, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, tg, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá nhiều hoặc quá lớn để vẽ)", "(too many or too large to draw)"]); else { const id = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), pos = Array(n); id.forEach((i, k) => { pos[i] = st.so ? k : i; }); const mx = Math.max(...A, st.v || 0), H = 120, k = H / mx, u = Math.min(52, (W - 60) / n), xs = W / 2 - (n * u) / 2 + 12, X = (i) => xs + (pos[i] + 0.5) * u, yb = y + 16 + H; let s = 0; A.forEach((a, i) => { const v = st.v == null ? a : Math.min(a, st.v), cut = a - v, kp = st.i != null && pos[i] < st.i, cur = st.i === pos[i]; s += v; if (v > 0) g.box("k" + i, X(i), yb - (v * k) / 2, u - 9, v * k, { t: "", r: 3, c: st.bd ? "red" : cut || (st.v != null && a === st.v) ? "g1" : kp ? "g2" : "g0", fill: "tint", on: cur }); if (cut > 0) g.box("c" + i, X(i), yb - (v + cut / 2) * k, u - 9, cut * k, { t: "", r: 3, c: "red", fill: "none", dash: true }); g.text("a" + i, X(i), yb + 13, String(a), { size: 14.5, bold: true }); }); g.line("bs", xs, yb + 1, xs + n * u, yb + 1, { c: "soft", w: 1.5 }); if (st.v != null) { const yv = yb - st.v * k; g.line("cap", xs - 4, yv, xs + n * u + 4, yv, { c: "g1", w: 2.5, dash: true, layer: 2 }); g.text("cv", xs - 9, yv, String(st.v), { size: 14, bold: true, c: "g1", a: "end" }); } y = yb + 28; chips("s", [g.t(["tổng ", "sum "]) + s, g.t(["đích ", "target "]) + tg], (v, i) => (i ? "g3" : s === tg ? "g2" : "g0"), { size: 14.5, h: 28 }); }
    if (st.done) ans(["v = " + out, "v = " + outE]);
    g.text("floor", 0, y, "");
  },
};
