const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3733, Minimum Time to Complete All Deliveries. Binary search the number of hours. A time is enough exactly when each drone alone has enough free hours, and the hours usable by at least one of them cover both jobs together. Viewers play, pause, step or scrub, switch language, change speed and try random deliveries and charging.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3], [2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1], [2, 3]] },
    ex1: { name: ["Cùng sạc một lúc", "Charging at the same hours"], input: [[1, 3], [2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [[r(1, 4), r(1, 3)], [r(2, 5), r(2, 5)]];
  },
  code: [
    ["đủ(T):   T − ⌊T / r1⌋ ≥ d1   và   T − ⌊T / r2⌋ ≥ d2   và   T − ⌊T / bcnn(r1, r2)⌋ ≥ d1 + d2", "ok(T):   T − ⌊T / r1⌋ ≥ d1   and   T − ⌊T / r2⌋ ≥ d2   and   T − ⌊T / lcm(r1, r2)⌋ ≥ d1 + d2"],
    ["lo = 1,   hi = 2 · (d1 + d2)", "lo = 1,   hi = 2 · (d1 + d2)"],
    ["khi lo < hi:", "while lo < hi:"],
    ["    mid = ⌊(lo + hi) / 2⌋", "    mid = ⌊(lo + hi) / 2⌋"],
    ["    nếu đủ(mid):   hi = mid,   ngược lại:   lo = mid + 1", "    if ok(mid):   hi = mid,   otherwise:   lo = mid + 1"],
    ["return lo", "return lo"],
  ],

  record([d, r]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gcd = (a, b) => (b ? gcd(b, a % b) : a), [a, b] = d, [p, q] = r, l = p / gcd(p, q) * q, F = (T) => [T - Math.floor(T / p), T - Math.floor(T / q), T - Math.floor(T / l)], ok = (T) => { const f = F(T); return f[0] >= a && f[1] >= b && f[2] >= a + b; }; let lo = 1, hi = 2 * (a + b); const top = hi, L = []; while (lo < hi) { const m = Math.floor((lo + hi) / 2), g = ok(m), was = [lo, hi]; g ? (hi = m) : (lo = m + 1); L.push({ m, g, f: F(m), was, lo, hi }); } const answer = lo; const sch = {}; if (top <= 40) { const f1 = [], f2 = []; for (let t = 1; t <= answer; t++) { if (t % p) f1.push(t); if (t % q) f2.push(t); } const o1 = f1.filter((t) => !f2.includes(t)), o2 = f2.filter((t) => !f1.includes(t)), sh = f1.filter((t) => f2.includes(t)), u1 = [...o1, ...sh].slice(0, a), rest = [...o2, ...sh.filter((t) => !u1.includes(t))].slice(0, b); u1.forEach((t) => (sch[t] = 1)); rest.forEach((t) => (sch[t] = 2)); }
    push(0, ["Hai drone, mỗi giờ một chuyến", "Two drones, one flight per hour"], [`Cần giao ${num(a)} và ${num(b)} đơn. Drone 1 <b>sạc</b> ở giờ chia hết cho ${p}, drone 2 ở giờ chia hết cho ${q}.`, `Deliver ${numE(a)} and ${numE(b)} parcels. Drone 1 <b>charges</b> at multiples of ${p}, drone 2 at multiples of ${q}.`], { T: null });
    push(0, [`Ít nhất ${num(answer)} giờ`, `At least ${numE(answer)} hour${es(answer)}`], ["Mỗi giờ <b>nhiều nhất một</b> drone được bay.", "In each hour <b>at most one</b> drone may fly."], { T: answer, sc: true });
    push(1, ["Xếp lịch từng giờ?", "Schedule hour by hour?"], ["Có tới <b>1 tỉ</b> đơn mỗi drone, và giờ nào giao cho ai cũng phải chọn khéo.", "Up to <b>1 billion</b> parcels per drone, and who takes which hour matters."], { T: null });
    push(1, ["Chỉ cần từng drone đủ giờ?", "Is it enough that each drone has time?"], ["Chưa. Hai drone <b>tranh nhau</b> cùng một giờ trống, nên phải xét cả hai gộp lại.", "Not yet. They <b>compete</b> for the same free hours, so look at both together."], { T: null });
    push(2, ["Đủ trong T giờ thì cũng đủ trong T + 1", "Enough in T hours means enough in T + 1"], [`Nên <b>tìm nhị phân</b> trong khoảng 1 đến ${num(top)}. Kiểm tra bằng cách đếm giờ trống.`, `So <b>binary search</b> between 1 and ${numE(top)}. Check a time by counting free hours.`], { T: null, r: [1, top], lines: [1] });
    L.slice(0, 12).forEach((s) => { const f = s.f; push(2, [`Thử T = ${num(s.m)}: ${s.g ? "đủ" : "chưa đủ"}`, `Try T = ${numE(s.m)}: ${s.g ? "enough" : "not enough"}`], s.g ? [`Drone 1: ${num(f[0])} ≥ ${num(a)}. Drone 2: ${num(f[1])} ≥ ${num(b)}. Gộp: ${num(f[2])} ≥ ${num(a + b)}. <b>Giảm hi</b>.`, `Drone 1: ${numE(f[0])} ≥ ${numE(a)}. Drone 2: ${numE(f[1])} ≥ ${numE(b)}. Together: ${numE(f[2])} ≥ ${numE(a + b)}. <b>Lower hi</b>.`] : f[0] < a ? [`Drone 1 chỉ có ${num(f[0])} giờ trống, <b>cần ${num(a)}</b>. Tăng lo.`, `Drone 1 has only ${numE(f[0])} free hour${es(f[0])}, <b>needs ${numE(a)}</b>. Raise lo.`] : f[1] < b ? [`Drone 2 chỉ có ${num(f[1])} giờ trống, <b>cần ${num(b)}</b>. Tăng lo.`, `Drone 2 has only ${numE(f[1])} free hour${es(f[1])}, <b>needs ${numE(b)}</b>. Raise lo.`] : [`Gộp lại chỉ có ${num(f[2])} giờ dùng được, <b>cần ${num(a + b)}</b>. Tăng lo.`, `Together only ${numE(f[2])} hour${es(f[2])} can be used, <b>${numE(a + b)} needed</b>. Raise lo.`], { T: s.m, r: s.was, f, g: s.g, lines: [2, 3, 0, 4] }); });
    push(2, ["Vì sao ba điều kiện là đủ?", "Why are three conditions enough?"], ["Giờ chỉ một drone bay được thì cho drone đó trước, <b>giờ chung</b> bù phần còn thiếu. Không ai bị kẹt.", "Give one-drone hours to that drone first; <b>shared hours</b> fill the rest. Nobody gets stuck."], { T: answer, sc: true, r: [answer, answer], lines: [0] });
    end([`Cần <b>${num(answer)}</b> giờ.`, `It takes <b>${numE(answer)}</b> hour${es(answer)}.`], ["Mỗi lần kiểm tra chỉ vài phép tính: <b>O(log(d1 + d2))</b>.", "Each check is a few operations: <b>O(log(d1 + d2))</b>."], ["Hỏi thời gian nhỏ nhất, kiểm tra thì dễ? <b>Tìm nhị phân trên đáp án</b>.", "Smallest time, easy to check? <b>Binary search on the answer</b>."], { T: answer, sc: true, lines: [5] });
    return { answer, steps, d, r, top, sch };
  },

  draw(st, g, { d, r, top, sch, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const N = Math.min(top, 20), sw = 60, c = Math.min(34, (W - sw - 6) / N), x0 = (W - sw - c * N) / 2 + sw, X = (t) => x0 + (t - 0.5) * c, T = st.T; for (let t = 1; t <= N; t++) if (c > 15 || t % 2) g.text("h" + t, X(t), y + 8, t, { size: 12, bold: t === T, c: t === T ? "ink" : undefined }); y += 18;
    [0, 1].forEach((k) => { const yy = y + 15 + k * 34; g.text("n" + k, x0 - 32, yy, [`drone ${k + 1}`, `drone ${k + 1}`], { size: 14, bold: true, c: k ? "g1" : "g0" }); for (let t = 1; t <= N; t++) { const ch = t % r[k] === 0, use = st.sc && sch[t] === k + 1, out = T != null && t > T; g.box(`b${k}_${t}`, X(t), yy, c - 3, 28, { t: use ? "●" : "", size: Math.min(14, c * 0.6), r: 4, ...look(out ? "-" : ch ? "red~" : use ? (k ? "g1!" : "g0!") : st.sc ? "" : k ? "g1" : "g0") }); } }); y += 70;
    if (T != null) g.line("tl", X(T) + c / 2, y - 72, X(T) + c / 2, y - 2, { c: "g2", w: 2.5, layer: 2 }); note("nn", st.sc ? ["● giao hàng; đỏ: đang sạc", "● delivers; red: charging"] : ["đỏ: đang sạc; màu: giờ trống", "red: charging; colored: free hours"], { size: 13 });
    if (st.f) chips("f", [[`1: ${st.f[0]} / ${d[0]}`, `1: ${st.f[0]} / ${d[0]}`], [`2: ${st.f[1]} / ${d[1]}`, `2: ${st.f[1]} / ${d[1]}`], [`gộp: ${st.f[2]} / ${d[0] + d[1]}`, `both: ${st.f[2]} / ${d[0] + d[1]}`]], (v, i) => (st.f[i] >= [d[0], d[1], d[0] + d[1]][i] ? "g2" : "red!"), { size: 14 }); if (st.r) chips("r", [`lo = ${st.r[0]}`, `hi = ${st.r[1]}`], () => "g3", { size: 14 });
    if (st.done) ans([`${answer} giờ`, `${answer} hour${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
