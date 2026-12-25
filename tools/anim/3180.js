const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3180, Maximum Total Reward Using Operations I. Any valid pick also works in increasing order, so go through the distinct values from small to large. Keep the set of reachable totals, and let each value jump on from every total smaller than itself. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of small rewards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 7, 3, 8, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 6, 4, 3, 2]] },
    ex1: { name: ["Số bằng nhau không dùng hai lần", "Equal values cannot both be used"], input: [[2, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 8))];
  },
  code: [
    ["sắp các giá trị khác nhau tăng dần", "sort the distinct values increasingly"],
    ["tới được = {0}", "reachable = {0}"],
    ["với mỗi giá trị v:", "for each value v:"],
    ["    với mỗi tổng s tới được   mà s < v:", "    for each reachable total s   with s < v:"],
    ["        s + v cũng tới được", "        s + v is reachable too"],
    ["trả về tổng lớn nhất tới được", "return the largest reachable total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = [...new Set(A)].sort((a, b) => a - b), mx = V[V.length - 1], R = new Uint8Array(2 * mx + 1), fr = {}, sm = mx <= 8 && A.length <= 9, T = []; R[0] = 1; for (const v of V) { const F = []; for (let s = Math.min(v, mx) - 1; s >= 0; s--) if (R[s]) { if (!R[s + v]) { R[s + v] = 1; if (sm) fr[s + v] = [s, v]; } if (sm) F.push(s); } if (sm) T.push({ v, F: F.reverse(), R: [...R] }); } let answer = 2 * mx; while (!R[answer]) answer--; const way = []; if (sm) for (let s = answer; s; s = fr[s][0]) way.unshift(fr[s][1]);
    push(0, ["Chỉ lấy được số lớn hơn tổng đang có", "Take only what beats the total so far"], ["Bắt đầu từ tổng 0. Mỗi phần thưởng dùng tối đa một lần. Tổng cuối phải <b>lớn nhất</b>.", "Start at total 0. Each reward is used at most once. Make the final total <b>largest</b>."], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], sm ? [`Lấy lần lượt <b>${way.join(", ")}</b>.`, `Take <b>${way.join(", ")}</b> in this order.`] : ["Lấy từ nhỏ tới lớn.", "Take from small to large."], { way });
    push(1, ["Thử mọi thứ tự lấy?", "Try every order?"], ["Có tới <b>n!</b> thứ tự.", "There are up to <b>n!</b> orders."], {});
    push(2, ["Cứ lấy từ nhỏ tới lớn", "Always go from small to large"], ["Số lấy sau <b>lớn hơn tổng trước nó</b>, nên cũng lớn hơn mọi số trước. Vậy thứ tự luôn tăng dần, và <b>không lấy hai số bằng nhau</b>.", "Each number <b>beats the total before it</b>, so it beats all earlier numbers. The order always rises, and <b>equals never both fit</b>."], { R: sm ? [1, ...Array(2 * mx - 1).fill(0)] : null, z: true, lines: [0, 1] });
    T.forEach((t) => push(2, [`Giá trị ${t.v}: nhảy từ các tổng nhỏ hơn ${t.v}`, `Value ${t.v}: jump from totals below ${t.v}`], [`Từ ${t.F.join(", ")} tới được <b>${t.F.map((s) => s + t.v).join(", ")}</b>.`, `From ${t.F.join(", ")} we reach <b>${t.F.map((s) => s + t.v).join(", ")}</b>.`], { ...t, z: true, lines: [2, 3, 4] })); if (!sm) push(2, ["Mỗi giá trị mở thêm các tổng mới", "Each value opens new totals"], ["Có thể làm bằng một phép dịch bit cho cả tập.", "One bit shift can do it for the whole set."], { lines: [2, 3, 4] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Mỗi giá trị xét tối đa max tổng: <b>O(n × max)</b>, dùng bit còn nhanh hơn.", "Each value checks at most max totals: <b>O(n × max)</b>, faster with bits."], ["Đừng nhớ cách lấy, chỉ cần nhớ <b>những tổng nào tới được</b>.", "Do not remember the picks, only <b>which totals can be reached</b>."], { R: sm ? [...R] : null, z: true, way, lines: [5] });
    return { answer, steps, A, V: sm ? V : [], mx, sm };
  },

  draw(st, g, { A, V, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { cells("a", st.z ? V : A, (v) => (st.way ? (st.way.includes(v) ? "g2!" : "-") : st.v ? (v === st.v ? "g1!" : v < st.v ? "" : "-") : ""), { max: 42, h: 34, idx: false }); if (st.R) { const N = 2 * mx, u = Math.min(30, (W - 4) / N); y += st.F ? 28 + 4 * st.v : 8; const X = (s) => W / 2 + (s - (N - 1) / 2) * u, yy = y + 12, T = st.F ? st.F.map((s) => s + st.v) : []; for (let s = 0; s < N; s++) { g.box("r" + s, X(s), yy, u - 3, 26, { t: st.R[s] ? s : "", size: u < 21 ? 12 : 13, bold: true, r: 4, ...look(st.done && s === answer ? "g2#" : T.includes(s) ? "g2!" : st.F && st.F.includes(s) ? "g1!" : st.R[s] ? "g0" : "") }); } (st.F || []).forEach((s) => g.line("j" + s, X(s), yy - 14, X(s + st.v), yy - 14, { c: "g1", w: 2, arrow: true, bend: 12 + 4 * st.v, layer: 2 })); y = yy + 18; note("n", ["các tổng tới được", "the reachable totals"], { size: 13 }); } }
    if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
