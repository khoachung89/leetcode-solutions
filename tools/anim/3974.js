const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3974, Maximum Total Sum of K Selected Elements. The multipliers do not depend on which numbers we pick, so they form a fixed falling list that never goes below 1; lay the k largest numbers against it in falling order. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 2, 7, 6], 4, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 1, 2, 9], 3, 2] },
    ex1: { name: ["Bộ đếm luôn lớn", "A large counter"], input: [[2, 8, 3, 7], 3, 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(1, 20)), r(1, n), r(1, 9)];
  },
  code: [
    ["sắp nums giảm dần", "sort nums descending"],
    ["tổng = 0", "total = 0"],
    ["với j = 0 … k − 1:", "for j = 0 … k − 1:"],
    ["    hệ_số = max(1, mul − j)        (dưới 1 thì khỏi nhân)", "    factor = max(1, mul − j)        (below 1, do not multiply)"],
    ["    tổng += nums[j] · hệ_số", "    total += nums[j] · factor"],
    ["return tổng", "return total"],
  ],

  record([A, k, mul]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...A].sort((a, b) => b - a), F = Array.from({ length: k }, (_, j) => Math.max(1, mul - j)), raw = F.map((_, j) => mul - j); let s = 0; const log = F.map((f, j) => { s += D[j] * f; return { j, x: D[j], f, c: D[j] * f, s }; }), answer = s;
    const rev = D.slice(0, k).reverse(), bad = rev.reduce((t, x, j) => t + x * F[j], 0), zero = raw.findIndex((v) => v < 1);
    push(0, ["Chọn k số, xử lý lần lượt", "Pick k numbers and process them"], [`Bộ đếm bắt đầu từ <b>${num(mul)}</b>, xử lý xong một số thì giảm 1. Mỗi số được cộng thẳng, hoặc nhân với bộ đếm rồi cộng.`, `A counter starts at <b>${numE(mul)}</b> and drops by 1 after each number. Each number is added as it is, or multiplied by the counter first.`], { cnt: true });
    push(0, ["Tổng lớn nhất", "The largest total"], [`Chọn ${k} số thật khéo thì được <b>${num(answer)}</b>.`, `Picking ${k} number${es(k)} well gives <b>${numE(answer)}</b>.`], { cnt: true });
    push(1, ["Để dành số lớn cho sau?", "Save the big ones for later?"], bad < answer ? [`Bộ đếm chỉ giảm dần. Xử lý số nhỏ trước chỉ được <b>${num(bad)}</b>, kém ${num(answer)}.`, `The counter only falls. Small numbers first gives just <b>${numE(bad)}</b>, short of ${numE(answer)}.`] : ["Bộ đếm <b>chỉ giảm dần</b>, nên để dành số lớn thì chỉ được nhân ít hơn.", "The counter <b>only falls</b>, so waiting just gives the big ones a smaller factor."], bad < answer ? { sorted: true, wrong: true, n: k } : { cnt: true });
    push(1, ["Lúc nào cũng nhân?", "Always multiply?"], zero >= 0 ? [`Ở số thứ ${zero + 1} bộ đếm đã là ${num(raw[zero])}: nhân vào thì <b>mất hết</b>. Khi đó cộng thẳng.`, `At number ${zero + 1} the counter is already ${numE(raw[zero])}: multiplying would <b>lose it all</b>. Add it plainly instead.`] : ["Nếu bộ đếm xuống dưới 1 thì nhân sẽ <b>mất hết</b>. Khi đó cộng thẳng.", "Once the counter falls below 1, multiplying would <b>lose it all</b>. Add plainly instead."], { cnt: true, zero });
    push(2, ["Hệ số thật là max(1, bộ đếm)", "The real factor is max(1, counter)"], [`Vị trí thứ j luôn có hệ số cố định, <b>không phụ thuộc chọn số nào</b>: ${F.slice(0, 8).map(num).join(", ")}.`, `Position j always has the same factor, <b>whatever number we pick</b>: ${F.slice(0, 8).map(numE).join(", ")}.`], { sorted: false, fac: true, lines: [3] });
    push(2, ["Số lớn đi với hệ số lớn", "Big numbers with big factors"], [`Sắp giảm dần và lấy <b>${k}</b> số đầu. Mọi hệ số đều dương nên số lớn hơn luôn có lợi hơn.`, `Sort descending and take the first <b>${k}</b>. All factors are positive, so a larger number is always better.`], { sorted: true, n: 0, lines: [0, 1] });
    log.slice(0, 8).forEach((l) => push(2, [`${num(l.x)} × ${num(l.f)} = ${num(l.c)}`, `${numE(l.x)} × ${numE(l.f)} = ${numE(l.c)}`], raw[l.j] < 1 ? [`Bộ đếm là ${num(raw[l.j])} nên cộng thẳng <b>${num(l.x)}</b>. Tổng ${num(l.s)}.`, `The counter is ${numE(raw[l.j])}, so add <b>${numE(l.x)}</b> plainly. Total ${numE(l.s)}.`] : [`Số lớn thứ ${l.j + 1} gặp bộ đếm ${num(raw[l.j])}: thêm <b>${num(l.c)}</b>. Tổng ${num(l.s)}.`, `Number ${l.j + 1} in size meets the counter at ${numE(raw[l.j])}: add <b>${numE(l.c)}</b>. Total ${numE(l.s)}.`], { sorted: true, n: l.j + 1, cur: l.j, s: l.s, lines: [2, 3, 4] }));
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Một lần <b>sắp xếp</b>, rồi cộng k số.", "One <b>sort</b>, then add k numbers."], ["Gỡ lựa chọn nhỏ trước (cộng hay nhân), rồi <b>ghép lớn với lớn</b>.", "Settle the small choice first (add or multiply), then <b>pair big with big</b>."], { sorted: true, n: k, lines: [5] });
    return { answer, steps, A, D, F, raw, k };
  },

  draw(st, g, { A, D, F, raw, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const a = st.sorted ? (st.wrong ? [...D.slice(0, k)].reverse().concat(D.slice(k)) : D) : A, f = (st.sorted || st.fac ? F : raw), pad = [...f, ...Array(a.length - k).fill("")], on = (i) => i < (st.n || 0);
    note("an", st.sorted && !st.wrong ? ["các số, giảm dần", "numbers, descending"] : ["các số", "numbers"], { size: 13 }); const t = cells("a", a, (v, i) => (st.wrong ? (i < k ? "red" : "-") : i === st.cur ? "g0!" : on(i) ? "g2" : st.sorted ? (i < k ? "g0" : "-") : ""), { idx: false, max: 56 }); y += st.n ? 26 : 0;
    const u = cells("f", pad.map((v) => (v === "" ? "" : st.sorted || st.fac ? "×" + v : String(v).replace("-", "−"))), (v, i) => (i >= k ? "-" : st.zero === i ? "red!" : st.wrong ? "red" : i === st.cur ? "g1!" : "g1"), { idx: false, max: 56, h: 34 }); note("fn", st.sorted || st.fac ? ["hệ số ở mỗi vị trí", "factor at each position"] : ["bộ đếm ở mỗi vị trí", "counter at each position"], { size: 13 });
    for (let i = 0; i < (st.n || 0); i++) g.line("l" + i, t.X(i), t.y + 20, u.X(i), u.y - 18, { c: st.wrong ? "red" : i === st.cur ? "g0" : "g2", w: i === st.cur ? 4 : 2.5 });
    if (st.s !== undefined) chips("s", [[`tổng ${st.s}`, `total ${st.s}`]], () => (st.s === answer ? "g2" : "")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
