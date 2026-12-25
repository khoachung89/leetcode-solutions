const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2327, Number of People Aware of a Secret. People who learn on the same day behave the same, so only count how many learn each day. That number is the sum over a sliding window of earlier days, those who may talk and have not yet forgotten. Viewers play, pause, step or scrub, switch language, change speed and try random a few days, short delays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 2, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, 2, 4] },
    ex1: { name: ["Quên rất nhanh", "Forgetting very fast"], input: [5, 4, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 10), f = r(2, n); return [n, r(1, f - 1), f];
  },
  code: [
    ["mới[1] = 1,     kể = 0          (kể = số người đang đi kể)", "new[1] = 1,     talk = 0          (talk = people telling today)"],
    ["với ngày d từ 2 tới n:", "for day d from 2 to n:"],
    ["    kể += mới[d − delay]          (hôm nay bắt đầu kể)", "    talk += new[d − delay]          (they start telling today)"],
    ["    kể −= mới[d − forget]          (hôm nay quên)", "    talk −= new[d − forget]          (they forget today)"],
    ["    mới[d] = kể          (mỗi người kể cho một người mới)", "    new[d] = talk          (each tells one new person)"],
    ["trả về tổng mới của forget ngày cuối", "return the sum of new over the last forget days"],
  ],

  record([n, D, F]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007, L = Array(n + 1).fill(0), T = []; L[1] = 1; let k = 0; for (let d = 2; d <= n; d++) { const a = d - D >= 1 ? L[d - D] : 0, b = d - F >= 1 ? L[d - F] : 0; k = (((k + a - b) % M) + M) % M; L[d] = k; if (n <= 12) T.push({ d, a, b, k }); } let answer = 0, all = 0; for (let d = 1; d <= n; d++) { all = (all + L[d]) % M; if (d >= n - F + 1) answer = (answer + L[d]) % M; } const sm = n <= 12;
    push(0, ["Bí mật lan ra thế nào?", "How does a secret spread?"], [`Ngày 1 có một người biết. Biết được <b>${num(D)}</b> ngày thì bắt đầu kể mỗi ngày cho một người mới. Biết được <b>${num(F)}</b> ngày thì quên.`, `On day 1 one person knows. After <b>${numE(D)}</b> day${es(D)} each tells one new person a day. After <b>${numE(F)}</b> days they forget.`], { d: 1 });
    push(0, [`Cuối ngày ${num(n)}: ${num(answer)} người còn nhớ`, `End of day ${numE(n)}: ${numE(answer)} remember`], n > 12 ? ["Số rất lớn nên lấy phần dư cho 1.000.000.007.", "The count is huge, so take it modulo 1,000,000,007."] : ["Tính cả những người biết rồi mà chưa được kể.", "Those who know but may not tell yet count too."], { d: n, fin: true });
    push(1, ["Theo dõi từng người?", "Track every person?"], all !== answer && n <= 30 ? [`Số người tăng rất nhanh. Cộng hết mọi người từng biết thì được ${num(all)}, <b>thừa những người đã quên</b>.`, `Numbers grow very fast. Adding everyone who ever knew gives ${numE(all)}, which <b>includes those who forgot</b>.`] : ["Số người tăng <b>rất nhanh</b>, không thể lưu từng người.", "Numbers grow <b>very fast</b>; we cannot store each person."], { d: 1 });
    push(2, ["Gom người theo ngày họ biết", "Group people by the day they learn"], ["Cùng ngày biết thì cùng ngày bắt đầu kể và cùng ngày quên. Mỗi ngày chỉ cần <b>một con số</b>.", "Same day means same start of telling and same day of forgetting. <b>One number</b> per day is enough."], { d: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Ngày ${t.d}: ${num(t.k)} người mới`, `Day ${t.d}: ${numE(t.k)} new`], t.d - D < 1 ? ["Chưa ai được kể.", "Nobody may tell yet."] : [`Người biết từ ngày ${Math.max(1, t.d - F + 1)} tới ${t.d - D} đang kể${t.d - F >= 1 ? `. Nhóm ngày ${t.d - F} vừa <b>quên</b>` : ""}. Tổng: <b>${num(t.k)}</b>.`, `Those from day ${Math.max(1, t.d - F + 1)} to ${t.d - D} are telling${t.d - F >= 1 ? `. Day ${t.d - F} just <b>forgot</b>` : ""}. Total: <b>${numE(t.k)}</b>.`], { d: t.d, now: true, lines: [1, 2, 3, 4] })); else push(2, ["Cửa sổ trượt mỗi ngày một ô", "The window slides one day at a time"], ["Thêm nhóm vừa được kể, bớt nhóm vừa quên.", "Add the group that may start, remove the group that forgets."], { lines: [1, 2, 3, 4] });
    push(2, [`Còn nhớ: ${num(F)} ngày cuối`, `Still remembering: the last ${numE(F)} days`], sm ? [`${L.slice(Math.max(1, n - F + 1)).map((v) => num(v)).join(" + ")} = <b>${num(answer)}</b>.`, `${L.slice(Math.max(1, n - F + 1)).map((v) => numE(v)).join(" + ")} = <b>${numE(answer)}</b>.`] : ["Cộng các nhóm chưa quên.", "Add the groups that have not forgotten."], { d: n, fin: true, lines: [5] });
    end([`Còn <b>${num(answer)}</b> người nhớ bí mật.`, `<b>${numE(answer)}</b> ${answer === 1 ? "person remembers" : "people remember"} the secret.`], ["Mỗi ngày một phép cộng, một phép trừ: <b>O(n)</b>.", "One addition and one subtraction a day: <b>O(n)</b>."], ["Quá nhiều cá thể giống nhau? <b>Gom thành nhóm</b> rồi đếm.", "Too many identical individuals? <b>Group them</b> and count."], { d: n, fin: true, lines: [5] });
    return { answer, steps, LS: sm ? L.slice(1).map((v) => [num(v), numE(v)]) : [], n, D, F, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { LS, n, D, F, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const sw = 46, cw = Math.min(42, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (d) => x0 + (d - 0.5) * cw, y0 = y + 10, yc = y0 + 78; g.text("l1", x0 - sw / 2, y0, ["ngày", "day"], { size: 12.5, c: "soft" }); g.text("l2", x0 - sw / 2, yc, ["mới", "new"], { size: 12.5, c: "soft" }); for (let i = 1; i <= n; i++) { const sh = i <= st.d, age = st.d - i, fg = age >= F, tk = age >= D && !fg, cur = i === st.d; const c = !sh ? "line" : st.fin ? (fg ? "soft" : "g2") : st.now && cur ? "g3" : fg ? "soft" : tk ? "g1" : "g0"; g.text("d" + i, X(i), y0, String(i), { size: 13.5, bold: cur && !!st.now, c: cur && st.now ? "g3" : "soft" }); g.box("c" + i, X(i), yc, cw - 4, 36, { t: sh ? LS[i - 1] : "", size: LS[i - 1][1].length > 3 ? 11 : Math.min(16, cw * 0.48), bold: true, r: 6, c, fill: !sh ? "none" : fg ? "pane" : "tint", dash: !sh || fg, on: (cur && !!st.now) || (st.fin && !fg) }); if (st.now && tk && !st.fin) { const s = st.d - i; g.line("a" + i, X(i), yc - 19, X(st.d), yc - 19, { c: "g1", w: 2, arrow: true, bend: Math.min(44, 14 + s * 5) }); } } y = yc + 30; if (!st.fin) chips("lg", [["đang chờ", "waiting"], ["đang kể", "telling"], ["đã quên", "forgot"]], (_, i) => ["g0", "g1", "~"][i], { size: 12.5, h: 24 }); else note("lf", ["xanh: còn nhớ, nét đứt: đã quên", "green: remember, dashed: forgot"], { size: 13, c: "soft" }); }
    if (st.done) ans([`${out} người`, `${outE} ${answer === 1 ? "person" : "people"}`]);
    g.text("floor", 0, y, "");
  },
};
