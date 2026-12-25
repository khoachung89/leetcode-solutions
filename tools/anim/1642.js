const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1642, Furthest Building You Can Reach. A ladder covers any climb, so ladders belong on the largest climbs so far. Give each new climb a ladder, and when there are too many, switch the smallest one to bricks. Viewers play, pause, step or scrub, switch language, change speed and try random building heights.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 4, 8, 6, 7, 12, 10, 13], 8, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 7, 6, 9, 14, 12], 5, 1] },
    ex1: { name: ["Không có thang", "No ladders"], input: [[14, 3, 19, 3], 17, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12)), r(0, 12), r(0, 2)];
  },
  code: [
    ["thang = hàng đợi, số nhỏ nhất ở đầu", "onLadder = priority queue, smallest first"],
    ["với i = 0, 1, …     (d = cao[i + 1] − cao[i]):", "for i = 0, 1, …     (d = height[i + 1] − height[i]):"],
    ["    d ≤ 0:     đi luôn", "    d ≤ 0:     just walk"],
    ["    đặt thang cho d", "    put a ladder on d"],
    ["    quá số thang:     lấy d nhỏ nhất ra,     gạch − d nhỏ nhất", "    too many ladders:     take the smallest d,     bricks − that d"],
    ["    gạch &lt; 0:     trả về i", "    bricks &lt; 0:     return i"],
    ["trả về tòa cuối", "return the last building"],
  ],

  record([A, br, ld]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = [], T = []; let b = br, answer = n - 1; for (let i = 0; i + 1 < n; i++) { const d = A[i + 1] - A[i]; let sw = null; const pb = b; if (d > 0) { H.push([d, i + 1]); H.sort((p, q) => p[0] - q[0] || p[1] - q[1]); if (H.length > ld) { sw = H.shift(); b -= sw[0]; } } if (n <= 10) T.push({ i, d, sw, pb, b, L: H.map((h) => h[1]) }); if (b < 0) { answer = i; break; } } let gb = br, gl = ld, ga = n - 1; const GL = [], GB = []; for (let i = 0; i + 1 < n; i++) { const d = A[i + 1] - A[i]; if (d <= 0) continue; if (gl > 0) { gl--; GL.push(i + 1); } else if (gb >= d) { gb -= d; GB.push(i + 1); } else { ga = i; break; } } const sm = n <= 10 && Math.max(...A) <= 30, good = T.filter((t) => t.i < answer), LL = good.length ? good[good.length - 1].L : [], BB = good.filter((t) => t.sw).map((t) => t.sw[1]);
    push(0, ["Đi tới tòa nào thì kẹt?", "How far can you go?"], [`Xuống hay đi ngang thì miễn phí. Leo cao thêm d thì tốn <b>d viên gạch</b>, hoặc <b>một cái thang</b>. Có ${num(br)} gạch và ${num(ld)} thang.`, `Going down or level is free. A climb of d costs <b>d bricks</b> or <b>one ladder</b>. You have ${numE(br)} brick${es(br)} and ${numE(ld)} ladder${es(ld)}.`], { L: [], B: [] });
    push(0, [`Xa nhất là tòa ${num(answer)}`, `Furthest: building ${numE(answer)}`], answer === n - 1 ? ["Tới được tòa cuối (đếm từ 0).", "You reach the last one (counting from 0)."] : ["Bước tiếp theo không đủ gạch hay thang (đếm từ 0).", "The next climb cannot be paid (counting from 0)."], { L: LL, B: BB, at: answer });
    push(1, ["Gặp dốc là dùng thang ngay?", "Use ladders as soon as you can?"], ga < answer ? [`Thang phí vào dốc thấp, nên kẹt ở tòa <b>${num(ga)}</b>. Để dành thì không biết phía trước có dốc nào cao hơn.`, `Ladders get wasted on low climbs, and you are stuck at <b>${numE(ga)}</b>. But saving them means guessing what lies ahead.`] : ["Thang dễ bị phí vào dốc thấp. Còn để dành thì không biết phía trước có dốc nào cao hơn.", "Ladders may be wasted on low climbs, while saving them means guessing what lies ahead."], { L: GL, B: GB, at: ga, bad: ga < answer });
    push(2, ["Thang luôn nằm ở các dốc cao nhất", "Ladders sit on the largest climbs"], ["Thang leo dốc nào cũng tốn một cái. Nên cứ đặt thang trước, khi quá số thang thì <b>đổi dốc thấp nhất sang gạch</b>.", "A ladder costs one whatever the climb. So place a ladder first, and when there are too many, <b>switch the smallest climb to bricks</b>."], { L: [], B: [], at: 0, b: br, lines: [0] });
    const acc = []; if (sm) T.forEach((t) => { if (t.sw && t.b >= 0) acc.push(t.sw[1]); const stop = t.b < 0; push(2, t.d <= 0 ? [`Sang tòa ${t.i + 1}: miễn phí`, `To building ${t.i + 1}: free`] : stop ? [`Lên ${t.d}: không đủ gạch`, `Climb ${t.d}: not enough bricks`] : [`Lên ${t.d}${t.sw ? "" : ": dùng thang"}`, `Climb ${t.d}${t.sw ? "" : ": use a ladder"}`], t.d <= 0 ? ["Không phải leo.", "No climb."] : !t.sw ? [`Còn đủ thang.`, `There are enough ladders.`] : stop ? [`Dốc thấp nhất đang cần đổi là ${t.sw[0]}, mà chỉ còn <b>${t.pb}</b> gạch. Dừng ở tòa ${t.i}.`, `The smallest climb to switch is ${t.sw[0]}, but only <b>${t.pb}</b> brick${es(t.pb)} remain. Stop at ${t.i}.`] : ld === 0 ? [`Không có thang: tốn ${t.sw[0]} gạch, còn <b>${t.b}</b>.`, `No ladders: ${t.sw[0]} brick${es(t.sw[0])}, <b>${t.b}</b> left.`] : t.sw[1] === t.i + 1 ? [`Đây là dốc thấp nhất nên trả bằng ${t.sw[0]} gạch, còn <b>${t.b}</b>.`, `It is the smallest climb, so pay ${t.sw[0]} brick${es(t.sw[0])}, <b>${t.b}</b> left.`] : [`Thang dời sang đây. Dốc ${t.sw[0]} cũ đổi sang gạch, còn <b>${t.b}</b>.`, `The ladder moves here. The old climb of ${t.sw[0]} switches to bricks, <b>${t.b}</b> left.`], { L: stop ? LL : t.L, B: acc.slice(), at: stop ? t.i : t.i + 1, b: stop ? t.pb : t.b, no: stop ? t.i + 1 : null, lines: t.d <= 0 ? [1, 2] : stop ? [1, 3, 4, 5] : t.sw ? [1, 3, 4] : [1, 3] }); }); else push(2, ["Đi lần lượt, sửa lại khi cần", "Walk on, fixing as you go"], ["Hàng đợi ưu tiên cho ngay dốc thấp nhất đang dùng thang.", "The priority queue gives the smallest laddered climb at once."], { L: [], B: [], lines: [1, 2, 3, 4, 5] });
    end([`Tới được tòa <b>${num(answer)}</b>.`, `You reach building <b>${numE(answer)}</b>.`], ["Mỗi dốc vào ra hàng đợi một lần: <b>O(n log n)</b>.", "Each climb enters and leaves the queue once: <b>O(n log n)</b>."], ["Chưa biết tương lai? Cứ quyết tạm, rồi <b>sửa lại quyết định tệ nhất</b> khi hết chỗ.", "Unsure about the future? Decide for now, then <b>undo the worst choice</b> when you run out."], { L: LL, B: BB, at: answer, lines: [answer === n - 1 ? 6 : 5] });
    return { answer, steps, A: sm ? A : [], ld, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, ld, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều tòa nhà để vẽ)", "(too many buildings to draw)"]); else { const mx = Math.max(...A), h = 140 / mx, u = Math.min(46, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yb = y + 28 + 140; A.forEach((v, i) => { const pr = i ? A[i - 1] : v, d = v - pr, kind = st.L.includes(i) ? "g2" : st.B.includes(i) ? "g1" : st.no === i ? "red" : null, base = kind ? pr : v, far = st.at != null && i > st.at; g.box("a" + i, X(i), yb - (base * h) / 2, u - 5, base * h, { t: "", r: 2, c: far ? "line" : "g0", fill: far ? "pane" : "tint", on: false }); if (kind) { const l = d * h; g.box("d" + i, X(i), yb - base * h - l / 2, u - 5, l, { t: l > 14 ? String(d) : "", size: 14, bold: true, r: 2, c: kind, fill: "tint", dash: kind === "red", on: true }); } g.text("n" + i, X(i), yb + 13, String(i), { size: 13, c: st.at === i ? (st.bad ? "red" : "g3") : "soft", bold: st.at === i }); }); if (st.at != null) g.text("me", X(st.at), yb - A[st.at] * h - 13, "▼", { size: 17, c: st.bad ? "red" : "g3" }); y = yb + 28; chips("ch", [st.b != null ? [`gạch còn ${st.b}`, `bricks left ${st.b}`] : ["trả bằng gạch", "paid in bricks"], [`thang: ${st.L.length} / ${ld}`, `ladders: ${st.L.length} / ${ld}`]], (v, i) => (i ? "g2" : "g1"), { size: 14.5, h: 28 }); }
    if (st.done) ans([`tòa ${out}`, `building ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
