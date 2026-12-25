const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3186, Maximum Total Damage With Spell Casting. Equal spells never clash, so take all copies of a power or none. Over the sorted powers, taking one rules out only the few just below it, and a running best does the rest. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of small powers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 6, 5, 3, 1, 9, 6, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 3, 4]] },
    ex1: { name: ["Mọi mức đều cách xa nhau", "All powers far apart"], input: [[1, 4, 7, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => r(1, 11))];
  },
  code: [
    ["đếm mỗi mức có bao nhiêu phép,   sắp các mức khác nhau tăng dần", "count the spells of each power,   sort the distinct powers"],
    ["nhất[0] = 0", "best[0] = 0"],
    ["với mỗi mức v theo thứ tự:", "for each power v in order:"],
    ["    j = số mức nhỏ hơn v − 2          (con trỏ chỉ tiến lên)", "    j = how many powers are below v − 2          (a pointer that only advances)"],
    ["    bỏ v:   nhất trước đó,          lấy v:   nhất[j] + v × số phép", "    skip v:   the best before it,          take v:   best[j] + v × count"],
    ["    nhất mới = max(bỏ,   lấy)", "    new best = max(skip,   take)"],
    ["trả về nhất cuối cùng", "return the last best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); for (const x of A) C.set(x, (C.get(x) || 0) + 1); const V = [...C.keys()].sort((a, b) => a - b), m = V.length, S = V.map((v) => v * C.get(v)), dp = [0], J = [], sm = m <= 8 && A.length <= 11 && V[m - 1] < 100, T = []; let j = 0; for (let i = 0; i < m; i++) { while (V[j] < V[i] - 2) j++; J.push(j); const tk = dp[j] + S[i], sk = dp[i]; dp.push(Math.max(tk, sk)); if (sm) T.push({ i, j, tk, sk, win: tk > sk }); } const answer = dp[m], PK = []; for (let i = m - 1; i >= 0; ) { if (dp[i + 1] === dp[i]) i--; else { PK.push(i); i = J[i] - 1; } } PK.reverse();
    push(0, ["Lấy mức v thì cấm v ± 1 và v ± 2", "Taking v forbids v ± 1 and v ± 2"], ["Các phép <b>cùng mức</b> thì không cấm nhau. Tổng sát thương phải lớn nhất.", "Spells of <b>the same power</b> do not clash. Make the total damage largest."], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], sm ? [`Lấy mọi phép mức <b>${PK.map((i) => V[i]).join(", ")}</b>.`, `Cast every spell of power <b>${PK.map((i) => V[i]).join(", ")}</b>.`] : ["Chọn các mức cách nhau hơn 2.", "Pick powers more than 2 apart."], { PV: PK.map((i) => V[i]) });
    push(1, ["Thử mọi tập phép?", "Try every set of spells?"], ["Có <b>2ⁿ</b> tập.", "There are <b>2ⁿ</b> sets."], {});
    push(2, ["Gộp các phép cùng mức", "Merge equal spells"], ["Đã lấy một phép mức v thì <b>lấy hết</b> mức v. Chỉ còn chọn giữa các mức khác nhau.", "Once one spell of power v is cast, <b>cast them all</b>. Only distinct powers are left to choose."], { tb: true, k: 0, lines: [0, 1] });
    T.forEach((t) => push(2, [`Mức ${V[t.i]}: lấy ${num(t.tk)}, bỏ ${num(t.sk)}`, `Power ${V[t.i]}: take ${numE(t.tk)}, skip ${numE(t.sk)}`], [`Lấy: ${num(S[t.i])} cộng ${t.j ? `tổng tốt nhất tới mức ${V[t.j - 1]}` : "0"}${t.i > t.j ? `, vì ${V.slice(t.j, t.i).join(" và ")} <b>bị cấm</b>` : ""}. Chọn <b>${t.win ? "lấy" : "bỏ"}</b>.`, `Take: ${numE(S[t.i])} plus ${t.j ? `the best up to power ${V[t.j - 1]}` : "0"}${t.i > t.j ? `, since ${V.slice(t.j, t.i).join(" and ")} <b>${t.i - t.j > 1 ? "are" : "is"} forbidden</b>` : ""}. We <b>${t.win ? "take" : "skip"}</b>.`], { tb: true, k: t.i + 1, ...t, lines: [2, 3, 4, 5] })); if (!sm) push(2, ["Mỗi mức: lấy hoặc bỏ", "Each power: take or skip"], ["Lấy thì cộng với tổng tốt nhất của các mức đủ xa.", "Taking adds the best over powers far enough away."], { lines: [2, 3, 4, 5] });
    end([`Tổng sát thương lớn nhất là <b>${num(answer)}</b>.`, `The largest total damage is <b>${numE(answer)}</b>.`], ["Chủ yếu là sắp xếp: <b>O(n log n)</b>.", "Mostly sorting: <b>O(n log n)</b>."], ["Chỉ cấm các giá trị <b>gần nhau</b>? Sắp xếp rồi mỗi giá trị lấy hoặc bỏ.", "Only <b>close values</b> clash? Sort, then take or skip each value."], { tb: true, k: m, PV: PK.map((i) => V[i]), lines: [6] });
    return { answer, steps, A, sm, m, V: sm ? V : [], S: sm ? S : [], dp: sm ? dp : [], N: sm ? V.map((v) => C.get(v)) : [], out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, sm, m, V, S, dp, N, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const PV = st.PV || [], bn = (v) => st.i != null && v !== V[st.i] && Math.abs(v - V[st.i]) <= 2 && v < V[st.i]; cells("a", A, (v) => (st.PV ? (PV.includes(v) ? "g2!" : "-") : st.i != null && v === V[st.i] ? "g1!" : bn(v) ? "red" : ""), { max: 40, h: 34, idx: false }); if (st.tb) { const c0 = Math.min(42, (W - 74) / m), X = (i) => W / 2 + 32 + (i - (m - 1) / 2) * c0, rw = (key, lb, list, h, lk) => { g.text(key + "l", X(0) - c0 / 2 - 30, y + h / 2, lb, { size: 12, c: "soft" }); list.forEach((v, i) => g.box(key + i, X(i), y + h / 2, c0 - 4, h, { t: v, size: 15, bold: true, r: 5, ...look(lk(i)) })); y += h + 5; }, vl = (i) => (st.PV ? (PV.includes(V[i]) ? "g2!" : "-") : i === st.i ? "g1!" : bn(V[i]) ? "red" : ""); y += 6; rw("v", ["mức", "power"], V, 28, vl); rw("n", ["số phép", "count"], N, 24, (i) => (vl(i) || "").replace("!", "")); rw("s", ["cộng lại", "sum"], S, 28, vl); const b1 = y; y += 24; const by = y + 15; rw("d", ["tốt nhất", "best"], V.map((_, i) => (i < st.k ? dp[i + 1] : "")), 30, (i) => (i >= st.k ? "-" : st.i === i ? "g0!" : st.i != null && st.j - 1 === i && st.win ? "g2!" : st.i != null && !st.win && i === st.i - 1 ? "g2!" : st.done && i === m - 1 ? "g2#" : "g0")); if (st.i != null && (st.win ? st.j > 0 : st.i > 0)) { const f = st.win ? st.j - 1 : st.i - 1; g.line("e", X(f), by - 16, X(st.i), by - 16, { c: "g2", w: 2.4, arrow: true, bend: 9 + 2 * (st.i - f), layer: 2 }); } } }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
