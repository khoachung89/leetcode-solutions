const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3659, Partition Array Into K-Distinct Groups. The number of groups is forced: n / k. Copies of one value need different groups, so none may exceed that count, and dealing the sorted array around the groups shows this is enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 2, 3, 1, 2, 4, 3, 5], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 2, 2], 2] },
    ex1: { name: ["Quá nhiều bản sao", "Too many copies"], input: [[1, 1, 1, 2, 2, 3], 3] },
    ex2: { name: ["Không chia hết", "Does not divide"], input: [[1, 5, 2, 3], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(2, 4), g = r(2, 4); return [arr(k * g + (r(0, 5) ? 0 : 1), () => r(1, k + 2)), k];
  },
  code: [
    ["nếu n không chia hết cho k:   return sai", "if n is not divisible by k:   return false"],
    ["g = n / k      (số nhóm)", "g = n / k      (number of groups)"],
    ["đếm số lần xuất hiện của từng giá trị", "count how often each value appears"],
    ["return (số lần nhiều nhất ≤ g)", "return (largest count ≤ g)"],
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, bad = n % k > 0, g = bad ? Math.ceil(n / k) : n / k, S = [...A].sort((a, b) => a - b), C = new Map(); S.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); const V = [...C.keys()], mx = Math.max(...C.values()), mv = V.find((v) => C.get(v) === mx), answer = !bad && mx <= g;
    push(0, [`Chia mảng thành các nhóm ${k} số`, `Split into groups of ${k}`], ["Trong một nhóm <b>không có hai số bằng nhau</b>. Phải dùng hết mọi số.", "No group may hold <b>two equal values</b>. Every number must be used."], { raw: true });
    push(0, answer ? ["Ở đây chia được", "Here it works"] : ["Ở đây không chia được", "Here it is impossible"], [`Có ${n} số, mỗi nhóm ${k} số.`, `There are ${n} numbers, ${k} per group.`], { raw: true, ...(answer ? { t: n } : {}) });
    push(1, ["Thử xếp từng số vào nhóm?", "Try placing each number?"], ["Số cách xếp <b>bùng nổ</b> rất nhanh, mà đề chỉ hỏi có hay không.", "The number of ways <b>explodes</b>, and only yes or no is asked."], { raw: true });
    push(1, ["Lấy đại k số khác nhau?", "Grab any k different numbers?"], ["Lấy sai có thể <b>dồn các bản sao</b> về cuối. Số lặp nhiều mới là chỗ khó.", "A poor choice may <b>pile up copies</b> at the end. The most repeated value is what matters."], { raw: true, hot: mv });
    push(2, ["Số nhóm là bắt buộc", "The number of groups is forced"], bad ? [`${n} không chia hết cho ${k}: <b>không thể</b>.`, `${n} is not divisible by ${k}: <b>impossible</b>.`] : [`${n} / ${k} = <b>${g}</b> nhóm.`, `${n} / ${k} = <b>${g}</b> group${es(g)}.`], { raw: true, t: 0, lines: bad ? [0] : [0, 1] });
    if (!bad) { push(2, ["Đếm từng giá trị", "Count each value"], [`Số <b>${mv}</b> xuất hiện nhiều nhất: <b>${mx}</b> lần.`, `The value <b>${mv}</b> appears most: <b>${mx}</b> time${es(mx)}.`], { cnt: true, lines: [2] });
    push(2, ["Mỗi bản sao cần một nhóm riêng", "Each copy needs its own group"], [`${mx} bản sao, ${g} nhóm: ${mx <= g ? "<b>đủ chỗ</b>" : "<b>không đủ chỗ</b>"}.`, `${mx} cop${mx === 1 ? "y" : "ies"}, ${g} group${es(g)}: ${mx <= g ? "<b>enough</b>" : "<b>not enough</b>"}.`], { cnt: true, lines: [3] });
    if (answer) { push(2, ["Vậy đã đủ chưa?", "Is that enough?"], ["Sắp xếp rồi <b>chia vòng tròn</b> như chia bài. Các bản sao đứng liền nhau nên vào các nhóm khác nhau.", "Sort, then <b>deal around</b> like cards. Equal values sit together, so they land in different groups."], { t: 0, lines: [3] }); let i = 0; V.slice(0, 10).forEach((v) => { i += C.get(v); push(2, [`Chia các số ${v}`, `Deal the ${v}s`], [`${C.get(v)} bản sao vào ${C.get(v)} nhóm <b>khác nhau</b>.`, `${C.get(v)} cop${C.get(v) === 1 ? "y" : "ies"} into ${C.get(v)} <b>different</b> group${es(C.get(v))}.`], { t: i, v, lines: [3] }); }); }
    else push(2, ["Chia thử sẽ bị trùng", "Dealing shows the clash"], [`Có nhóm phải nhận <b>hai số ${mv}</b>.`, `Some group must take <b>two ${mv}s</b>.`], { t: n, v: mv, lines: [3] }); }
    end([answer ? "<b>Chia được</b>." : "<b>Không chia được</b>.", answer ? "<b>Possible</b>." : "<b>Impossible</b>."], ["Chỉ đếm một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Hỏi có xếp được không? Tìm <b>điều kiện cần</b>, rồi chỉ một cách xếp khi điều kiện đúng.", "Can it be arranged? Find a <b>necessary condition</b>, then show an arrangement whenever it holds."], bad ? { raw: true, lines: [0] } : { t: n, lines: [3] });
    return { answer, steps, A, k, n, G: g, S, V, bad };
  },

  draw(st, g, { A, k, n, G, S, V, bad, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = (v) => "g" + (V.indexOf(v) % 5), src = st.raw ? A : S;
    if (n > 11) for (let i = 0; i < n; i += 9) cells("a" + i, src.slice(i, i + 9), (v, q) => (!st.raw && st.t != null && i + q >= st.t ? "" : col(v) + (v === st.hot ? "!" : "")), { max: 40, h: 34, idx: false, size: 16 }); else cells("a", src, (v, i) => (!st.raw && st.t != null && i >= st.t ? "" : col(v) + (v === st.hot ? "!" : "")), { max: 44, h: 38, idx: false, size: 17 });
    if (!st.raw) note("so", ["đã sắp xếp", "sorted"], { size: 13 }); y += 4;
    if (st.cnt) { const C = V.map((v) => A.filter((q) => q === v).length), mx = Math.max(...C); note("cn", [`số lần xuất hiện (${G} nhóm)`, `how often each appears (${G} group${G === 1 ? "" : "s"})`], { size: 13 }); const u = 24, H = Math.max(mx, G) * u, c = Math.min(56, (W - 40) / V.length), bs = y + H + 6, X = (i) => W / 2 + (i - (V.length - 1) / 2) * c; V.forEach((v, i) => { for (let q = 0; q < C[i]; q++) g.box(`u${i}_${q}`, X(i), bs - (q + 0.5) * u, c - 12, u - 4, { r: 4, ...look((q >= G ? "red" : col(v)) + (C[i] === mx ? "!" : "")) }); g.text("v" + i, X(i), bs + 14, v, { size: 16, bold: true, c: "ink" }); }); const hw = c * V.length / 2 + 6; g.line("lm", W / 2 - hw, bs - G * u - 1, W / 2 + hw, bs - G * u - 1, { c: "g2", w: 3, dash: true, layer: 2 }); y = bs + 28; }
    if (st.t != null) { const h = 34, c = Math.min(72, (W - 8) / G), X = (i) => W / 2 + (i - (G - 1) / 2) * c, y0 = y + 26; for (let i = 0; i < G; i++) { g.box("p" + i, X(i), y0 + (k * h) / 2, c - 8, k * h + 8, { r: 8, ...look("") }); g.text("pt" + i, X(i), y0 - 14, [`nhóm ${i + 1}`, `group ${i + 1}`], { size: 13 }); } for (let i = 0; i < Math.min(st.t, n); i++) { const a = i % G, b = Math.floor(i / G), dup = S.slice(0, i).some((v, q) => v === S[i] && q % G === a); g.box("c" + i, X(a), y0 + (b + 0.5) * h, c - 20, h - 6, { t: S[i], size: 16, bold: true, r: 5, ...look(dup ? "red!" : col(S[i]) + (S[i] === st.v ? "!" : "")) }); } y = y0 + k * h + 14; }
    if (st.done) ans(answer ? ["Chia được", "true"] : ["Không chia được", "false"]);
    g.text("floor", 0, y, "");
  },
};
