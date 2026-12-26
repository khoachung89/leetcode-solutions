const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4120, Count Dominant Elements. An element only depends on its one or two neighbours, and multiplying by their number instead of dividing avoids fractions. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 1 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 6, 2, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 2, 1, 2]] },
    ex1: { name: ["Chỉ có một số", "Just one number"], input: [[7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 9))];
  },
  code: [
    "count = 0",
    "for i in range(n):",
    "    near = nums[max(0, i-1):i] + nums[i+1:i+2]",
    "    if nums[i] * len(near) >= sum(near):",
    "        count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, S = [], av = (a) => a.reduce((x, v) => x + v, 0) / a.length; let answer = 0, fl = 0;
    A.forEach((v, i) => { const near = A.slice(Math.max(0, i - 1), i).concat(A.slice(i + 1, i + 2)), s = near.reduce((a, b) => a + b, 0), ok = v * near.length >= s; answer += ok; fl += !near.length || v >= Math.floor(s / near.length); S.push({ i, near, s, ok, v }); });
    const plain = A.filter((v, i) => n === 1 || (i === 0 ? v >= A[1] : i === n - 1 ? v >= A[i - 1] : v - A[i - 1] >= A[i + 1] - v)).length; if (plain !== answer) throw new Error("recorded run differs from the case by case count");
    const t = S.find((q) => !q.ok && q.v >= Math.floor(q.s / q.near.length)), yes = S.map((q) => q.ok), h = (x) => [String(x).replace(".", ","), String(x)];
    push(0, ["Số nào không thua trung bình hàng xóm?", "Which numbers match their neighbours’ average?"], ["Đếm các số <b>lớn hơn hoặc bằng trung bình cộng</b> của những số ngay sát bên. Số ở mép chỉ có một hàng xóm.", "Count the numbers <b>at least as large as the average</b> of the ones right beside them. A number at the edge has just one neighbour."], { f: 0 });
    push(0, [`Có ${num(answer)} số như vậy`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Cột xanh là số được đếm.", "Green bars are counted."], { f: n });
    push(1, fl !== answer ? [`Làm tròn xuống thì ra ${num(fl)}, sai`, `Rounding the average down gives ${numE(fl)}, wrong`] : ["Trung bình có thể là số lẻ", "The average can be a fraction"], t ? [`Quanh ${t.v} là ${t.near.join(" và ")}, trung bình <b>${h(t.s / t.near.length)[0]}</b>. Chia lấy phần nguyên còn ${Math.floor(t.s / t.near.length)}, thế là ${t.v} bị đếm nhầm.`, `Around ${t.v} are ${t.near.join(" and ")}, average <b>${h(t.s / t.near.length)[1]}</b>. Whole-number division makes it ${Math.floor(t.s / t.near.length)}, and ${t.v} is counted by mistake.`] : ["Ví dụ hàng xóm 4 và 5 có trung bình 4,5. Chia lấy phần nguyên thành 4 là <b>sai</b>.", "For example, neighbours 4 and 5 average 4.5. Whole-number division makes it 4, which is <b>wrong</b>."], t ? { f: 0, i: t.i, near: t.near, s: t.s, trap: 1 } : { f: 0 });
    push(1, ["Đừng chia, hãy nhân", "Do not divide, multiply"], ["Thay vì so số đó với tổng ÷ số hàng xóm, hãy so <b>số đó × số hàng xóm</b> với <b>tổng</b>. Toàn số nguyên, không sai số.", "Instead of comparing with sum ÷ neighbours, compare <b>number × neighbours</b> with the <b>sum</b>. All whole numbers, no rounding."], { f: 0 });
    let c = 0; S.forEach((q) => { c += q.ok; const k = q.near.length; push(2, k ? [`${q.v} × ${k} ${q.ok ? "≥" : "<"} ${q.s}: ${q.ok ? "đếm" : "bỏ qua"}`, `${q.v} × ${k} ${q.ok ? "≥" : "<"} ${q.s}: ${q.ok ? "count it" : "skip it"}`] : [`${q.v} đứng một mình: đếm`, `${q.v} stands alone: count it`], k ? [k === 2 ? `Hai hàng xóm: ${q.near.join(" + ")} = ${q.s}. Vạch ngang là trung bình ${h(q.s / 2)[0]}.` : `Ở mép nên chỉ có một hàng xóm: ${q.s}.`, k === 2 ? `Two neighbours: ${q.near.join(" + ")} = ${q.s}. The dashed line is their average, ${h(q.s / 2)[1]}.` : `At the edge there is just one neighbour: ${q.s}.`] : ["Không có hàng xóm: 0 ≥ 0 vẫn đúng, không cần xét riêng.", "No neighbours: 0 ≥ 0 still holds, so no special case is needed."], { i: q.i, near: q.near, s: q.s, f: q.i + 1, lines: q.ok ? [1, 2, 3, 4] : [1, 2, 3], calc: [{ c: "g2", t: [`đã đếm <strong>${c}</strong>`, `counted <strong>${c}</strong>`] }] }); });
    end([`Đếm được <b>${num(answer)}</b> số.`, `Counted <b>${numE(answer)}</b> number${es(answer)}.`], ["Mỗi số chỉ nhìn hai bên: <b>O(n)</b>, không cần thêm bộ nhớ.", "Each number only looks at its two sides: <b>O(n)</b>, with no extra memory."], ["So với một <b>trung bình</b>? <b>Nhân chéo</b> lên để chỉ còn số nguyên.", "Comparing with an <b>average</b>? <b>Multiply across</b> so only whole numbers remain."], { f: n, lines: [5] });
    return { answer, steps, A, n, sm, yes };
  },

  draw(st, g, { A, n, sm, yes, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    y += 10; const R = bars("a", A, 130, (v, i) => (i === st.i ? (st.trap ? "red#" : yes[i] ? "g2#!" : "red#") : st.i !== undefined && Math.abs(i - st.i) === 1 ? "g1" : i < st.f ? (yes[i] ? "g2" : "line") : "g0"), { max: 58 });
    if (st.near && st.near.length) { const a = R.Y(st.s / st.near.length), l = Math.max(0, st.i - 1), q = Math.min(n - 1, st.i + 1); g.line("av", R.X(l) - R.c / 2 + 2, a, R.X(q) + R.c / 2 - 2, a, { c: "g1", w: 3, dash: true, layer: 2 }); }
    note("lg", st.near && st.near.length ? ["vạch đứt: trung bình của các hàng xóm", "dashed line: average of the neighbours"] : [" ", " "], { size: 13.5 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
