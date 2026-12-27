const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2335, Minimum Amount of Time to Fill Cups. Two bounds are clear: at most 2 cups each second, and at most 1 cup of each type each second. Pouring the two types with the most cups left always reaches the larger bound. Viewers play, pause, step or scrub, switch language, change speed and try random amounts from 0 to 6.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 4, 4]] },
    ex1: { name: ["Một loại quá nhiều", "One type dominates"], input: [[7, 2, 1]] },
    ex2: { name: ["Không cần rót cốc nào", "Nothing to fill"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [[r(1, 6), r(1, 6), r(0, 6)]];
  },
  code: [
    "most = max(amount)",
    "half = (sum(amount) + 1) // 2",
    "return max(most, half)",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const total = A.reduce((s, v) => s + v, 0), most = Math.max(...A), half = Math.ceil(total / 2), answer = Math.max(most, half), VI = ["lạnh", "ấm", "nóng"], EN = ["cold", "warm", "hot"];
    const run = (pick) => { const c = [...A], plan = []; while (c.some((v) => v)) { const o = [0, 1, 2].filter((t) => c[t]).sort((a, b) => pick(c[a], c[b]) || a - b).slice(0, 2); o.forEach((t) => c[t]--); plan.push(o); } return plan; };
    const good = run((a, b) => b - a), bad = run((a, b) => a - b);
    if (good.length !== answer) throw new Error("recorded run differs from pouring the two largest");
    push(0, ["Rót đủ các cốc trong ít giây nhất", "Fill all the cups in the fewest seconds"], ["Mỗi giây máy rót được <b>hai cốc khác loại</b>, hoặc chỉ một cốc.", "Each second the machine fills <b>two cups of different types</b>, or just one cup."], { plan: [] });
    push(0, [`Ít nhất ${answer} giây`, `The fewest: ${answer} second${es(answer)}`], total ? [`Tất cả ${total} cốc, xếp vào ${answer} giây. Mỗi cột bên dưới là một giây.`, `All ${total} cup${es(total)} fit into ${answer} second${es(answer)}. Each column below is one second.`] : ["Không có cốc nào phải rót nên không tốn giây nào.", "There are no cups to fill, so it takes no time."], { plan: good });
    push(1, ["Rót cho xong hai loại ít trước?", "Finish the two smaller types first?"], !total ? ["Không có cốc nào thì cách nào cũng là 0 giây. Hãy xem ví dụ chính.", "With no cups, every way takes 0 seconds. See the main example."] : bad.length > answer ? [`Hai loại ít hết sớm, loại nhiều phải rót <b>một mình</b> ở cuối: mất ${bad.length} giây thay vì ${answer}.`, `The small types run out early and the big one is poured <b>alone</b> at the end: ${bad.length} seconds instead of ${answer}.`] : ["Lần này cũng vừa đủ, nhưng dễ còn lại một loại phải rót <b>một mình</b>.", "This time it works out, but it can easily leave one type to be poured <b>alone</b>."], { plan: bad, wrong: bad.length > answer });
    push(1, ["Có hai giới hạn không thể vượt", "Two limits that nothing can beat"], ["Một giây được nhiều nhất <b>2 cốc</b>. Và một loại được nhiều nhất <b>1 cốc</b> mỗi giây. Xét từng giới hạn xem sao.", "A second fills at most <b>2 cups</b>. And one type gets at most <b>1 cup</b> per second. Let us look at each limit."], { plan: [] });
    push(2, [`Loại nhiều nhất cần ${most} giây`, `The largest type needs ${most} second${es(most)}`], [`Loại nhiều nhất có <b>${most}</b> cốc, mỗi giây chỉ rót được một.`, `The largest type has <b>${most}</b> cup${es(most)}, and only one can be filled per second.`], { plan: [], most: A.indexOf(most), b1: most, lines: [0] });
    push(2, [`${total} cốc cần ít nhất ${half} giây`, `${total} cup${es(total)} need${total === 1 ? "s" : ""} at least ${half} second${es(half)}`], [`${total} / 2, làm tròn lên: <b>${half}</b>.`, `${total} / 2, rounded up: <b>${half}</b>.`], { plan: [], b1: most, b2: half, lines: [1] });
    push(2, [`Lấy số lớn hơn: ${answer}`, `Take the larger one: ${answer}`], total ? ["Không cách nào nhanh hơn thế. Có đạt được không? Thử mỗi giây rót <b>hai loại còn nhiều nhất</b>.", "Nothing can be faster. Can it be reached? Each second, pour the <b>two types with the most left</b>."] : ["Cả hai giới hạn đều là 0.", "Both limits are 0."], { plan: [], b1: most, b2: half, lines: [2] });
    const c = [...A];
    if (answer <= 12) good.forEach((o, i) => { o.forEach((t) => c[t]--); push(2, [`Giây ${i + 1}: ${o.map((t) => VI[t]).join(" và ")}`, `Second ${i + 1}: ${o.map((t) => EN[t]).join(" and ")}`], [`Còn lại: ${c.map((v, t) => v + " " + VI[t]).join(", ")}.${o.length < 2 ? " Chỉ còn một loại nên rót một cốc." : ""}`, `Left: ${c.map((v, t) => v + " " + EN[t]).join(", ")}.${o.length < 2 ? " Only one type was left, so just one cup." : ""}`], { plan: good.slice(0, i + 1), b1: most, b2: half, now: i, lines: [2] }); });
    end([`Cần ít nhất <b>${answer}</b> giây.`, `At least <b>${answer}</b> second${es(answer)} ${answer === 1 ? "is" : "are"} needed.`], ["Chỉ có ba số: một phép lấy lớn nhất và một phép cộng, <b>O(1)</b>.", "Only three numbers: one maximum and one sum, <b>O(1)</b>."], ["Tìm các <b>giới hạn dưới</b> dễ thấy, rồi chỉ ra có cách đạt được giới hạn lớn nhất. Khi đó công thức là đáp án.", "Find the obvious <b>lower bounds</b>, then show that the largest one can be reached. The formula is then the answer."], { plan: good, b1: most, b2: half });
    return { answer, steps, A, most, half, bad: bad.length };
  },

  draw(st, g, { A, most, half, bad, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = ["g0", "g1", "g3"], nm = [["lạnh", "cold"], ["ấm", "warm"], ["nóng", "hot"]], top = Math.max(1, most), h = Math.min(24, 150 / top), base = 12 + top * h, cx = (t) => W / 2 + (t - 1) * Math.min(100, W / 3.4), T = Math.max(5, bad, answer), p = Math.min(44, (W - 12) / T), TX = (i) => W / 2 + (i - (T - 1) / 2) * p, tb = base + 104, at = {};
    st.plan.forEach((o, i) => o.forEach((t, j) => { const k = Object.keys(at).filter((x) => x[0] === String(t)).length; at[t + "_" + (A[t] - 1 - k)] = [i, j, o.length]; }));
    [0, 1, 2].forEach((t) => { g.line("bl" + t, cx(t) - 34, base + 2, cx(t) + 34, base + 2, { c: "soft", w: 2 }); const used = Object.keys(at).filter((x) => x[0] === String(t)).length; g.text("nm" + t, cx(t), base + 17, `${A[t] - used} ${g.t(nm[t])}`, { size: 14, bold: true, c: "ink" }); for (let k = 0; k < A[t]; k++) { const a = at[t + "_" + k]; g.box("c" + t + "_" + k, a ? TX(a[0]) : cx(t), a ? tb - 14 - a[1] * 27 : base - (k + .5) * h, a ? p - 6 : 52, a ? 24 : h - 3, { t: "", c: col[t], fill: "solid", r: 5, on: a ? a[0] === st.now : st.most === t }); } });
    y = base + 32;
    if (st.plan.length || st.now !== undefined) { g.line("tl", TX(0) - p / 2, tb + 1, TX(T - 1) + p / 2, tb + 1, { c: "soft", w: 2 }); for (let i = 0; i < Math.max(st.plan.length, 1); i++) g.text("tn" + i, TX(i), tb + 14, i + 1, { size: 13, c: st.wrong && i >= answer ? "red" : "ink", bold: true }); g.text("ts", W / 2, tb + 32, g.t(["giây thứ mấy", "second"]), { size: 13 }); y = tb + 44; }
    if (st.b1 !== undefined) chips("bd", [[`loại nhiều nhất: ${st.b1}`, `largest type: ${st.b1}`], ...(st.b2 !== undefined ? [[`nửa tổng: ${st.b2}`, `half the total: ${st.b2}`]] : [])], (v, i) => (st.b2 !== undefined && (i ? half : most) === answer ? "g2" : "line"));
    if (st.done) ans([`${answer} giây`, `${answer} second${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
