const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1262, Greatest Sum Divisible by Three. Two sums with the same remainder have the same future, so keep only the largest sum for each remainder 0, 1 and 2. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 3, 2, 5, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 6, 5, 1, 8]] },
    ex1: { name: ["Không chọn được số nào", "Nothing can be taken"], input: [[4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 15))];
  },
  code: [
    ["lớn nhất = [0, chưa có, chưa có]          (tổng lớn nhất cho số dư 0, 1, 2)", "best = [0, none, none]          (largest sum for remainder 0, 1, 2)"],
    ["với từng số x:", "for each number x:"],
    ["    chép lại bảng          (bỏ qua x)", "    copy the table          (x is skipped)"],
    ["    với từng số dư đã có tổng:     tổng mới = tổng + x", "    for each remainder having a sum:     new = sum + x"],
    ["        ghi vào ô (tổng mới chia 3 dư mấy) nếu lớn hơn", "        write it at (new mod 3) if it is larger"],
    ["trả về lớn nhất[0]", "return best[0]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let b = [0, -1, -1]; const T = []; A.forEach((x, i) => { const c = [...b], ar = []; for (let r = 0; r < 3; r++) if (b[r] >= 0) { const v = b[r] + x, t = v % 3; if (v > c[t]) c[t] = v; ar.push([r, t, v]); } if (i < 11) T.push({ i, x, b, c, ar: ar.map(([r, t, v]) => [r, t, v, c[t] === v && v > b[t]]) }); b = c; }); const answer = b[0], tot = A.reduce((s, x) => s + x, 0), sm = n <= 10 && tot < 1000, R = tot % 3, f = (q) => A.filter((x) => x % 3 === q).sort((p, q) => p - q), one = f(R)[0], two = f(3 - R).slice(0, 2), S = (v) => (v < 0 ? "–" : num(v)), SE = (v) => (v < 0 ? "–" : numE(v));
    push(0, ["Chọn vài số, tổng chia hết cho 3", "Pick numbers with a sum divisible by 3"], ["Tổng phải <b>lớn nhất có thể</b>. Không chọn số nào thì tổng là 0.", "The sum should be <b>as large as possible</b>. Taking none gives 0."], { b: [0, -1, -1] });
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [R ? `Cộng hết được ${num(tot)}, dư ${R}, nên phải bỏ bớt ${num(tot - answer)}.` : `Cộng hết được ${num(tot)}, vừa chia hết.`, R ? `All together make ${numE(tot)}, remainder ${R}, so ${numE(tot - answer)} has to go.` : `All together make ${numE(tot)}, already divisible.`], { b: [0, -1, -1] });
    push(1, ["Cộng hết rồi bỏ số nhỏ nhất?", "Add all, then drop the smallest?"], !R ? ["Ở đây không cần bỏ gì. Nhưng nói chung phải xét: bỏ một số, hay bỏ hai số?", "Nothing to drop here. In general one must weigh: drop one number, or two?"] : one !== undefined && two.length === 2 ? [`Bỏ một số dư ${R} thì mất ${num(one)}. Nhưng bỏ hai số dư ${3 - R} chỉ mất ${num(two[0])} + ${num(two[1])} = ${num(two[0] + two[1])}. <b>Dễ quên một trường hợp.</b>`, `Dropping one with remainder ${R} costs ${numE(one)}. Dropping two with remainder ${3 - R} costs ${numE(two[0])} + ${numE(two[1])} = ${numE(two[0] + two[1])}. <b>Easy to miss a case.</b>`] : [`Phải bỏ một số dư ${R}, hoặc hai số dư ${3 - R}. <b>Dễ quên một trường hợp.</b>`, `Drop one with remainder ${R}, or two with remainder ${3 - R}. <b>Easy to miss a case.</b>`], { b: [0, -1, -1] });
    push(2, ["Mỗi số dư chỉ nhớ tổng lớn nhất", "For each remainder, keep the largest sum"], ["Hai tổng <b>cùng số dư</b> thì sau này đi giống hệt nhau, nên cái nhỏ hơn bỏ được. Bảng chỉ có <b>3 ô</b>.", "Two sums with the <b>same remainder</b> behave alike from here on, so the smaller can go. The table has just <b>3 cells</b>."], { b: [0, -1, -1], lines: [0] });
    if (sm) T.forEach((t) => { const w = t.ar.filter((a) => a[3]); push(2, [`Số ${t.x} (dư ${t.x % 3})`, `Number ${t.x} (remainder ${t.x % 3})`], w.length ? [`${w.map((a) => `${t.b[a[0]]} + ${t.x} = <b>${a[2]}</b>`).join(", ")}.${w.length < 3 ? " Ô còn lại giữ như cũ." : ""}`, `${w.map((a) => `${t.b[a[0]]} + ${t.x} = <b>${a[2]}</b>`).join(", ")}.${w.length < 3 ? " The rest stay as they were." : ""}`] : ["Không tổng nào khá hơn.", "Nothing gets better."], { b: t.b, c: t.c, ar: t.ar, i: t.i, lines: [1, 2, 3, 4] }); }); else push(2, ["Mỗi số làm mới 3 ô", "Each number refreshes 3 cells"], [`Cuối cùng: ${b.map(S).join(", ")}.`, `In the end: ${b.map(SE).join(", ")}.`], { b, i: n, lines: [1, 2, 3, 4] });
    push(2, ["Lấy ô số dư 0", "Take the cell for remainder 0"], [`Tổng <b>${num(answer)}</b>.`, `The sum is <b>${numE(answer)}</b>.`], { b, i: n, f: true, lines: [5] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `Largest sum: <b>${numE(answer)}</b>.`], ["Mỗi số 3 phép cộng: <b>O(n)</b>, nhớ 3 số.", "Three additions per number: <b>O(n)</b>, three values kept."], ["Hỏi: tương lai <b>cần biết gì</b> về những gì đã chọn? Ở đây chỉ cần số dư.", "Ask what the future <b>needs to know</b> about the past choices. Here it is just the remainder."], { b, i: n, f: true });
    return { answer, steps, A: sm ? A : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (sm) cells("a", A.map(String), (v, i) => (i === st.i ? "g1!" : i < (st.i ?? -1) ? "g0-" : "g0"), { idx: false, max: 42, h: 32, size: 15.5 }); else note("b", ["(mảng quá dài để vẽ)", "(the array is too long to draw)"]);
    y += 4; const u = Math.min(96, (W - 12) / 3), X = (r) => W / 2 + (r - 1) * u, y0 = y + 8; [0, 1, 2].forEach((r) => g.text("h" + r, X(r), y0, [`dư ${r}`, `remainder ${r}`], { size: 12.5, c: r === 0 ? "g2" : "soft", bold: r === 0 })); const y1 = y0 + 30, y2 = y1 + 92, show = (k, v, r, yy, on) => g.box(k + r, X(r), yy, u - 22, 34, { t: v < 0 ? "–" : g.t([out.length > 6 ? String(v) : String(v), String(v)]), size: 17, bold: true, r: 9, c: v < 0 ? "line" : on ? "g2" : "g3", fill: v < 0 ? "pane" : "tint", on });
    [0, 1, 2].forEach((r) => show("p", st.b[r], r, y1, !!st.f && r === 0)); if (st.c) { st.ar.forEach(([r, t, v, win]) => { const s = 0; if (r === t) g.line("r" + r, X(r), y1 + 19, X(t), y2 - 19, { c: win ? "g1" : "line", w: win ? 2.8 : 1.5, arrow: true }); else g.line("r" + r, X(r), y1 + 19, X(t) + (t > r ? -10 : 10), y2 - 19, { c: win ? "g1" : "line", w: win ? 2.8 : 1.5, arrow: true }); }); [0, 1, 2].forEach((r) => show("q", st.c[r], r, y2, st.c[r] !== st.b[r])); y = y2 + 26; } else y = y1 + 26;
    if (st.done) ans([`tổng ${out}`, `sum ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
