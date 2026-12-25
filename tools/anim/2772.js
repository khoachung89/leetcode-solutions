const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2772, Apply Operations to Make All Array Elements Equal to Zero. The leftmost number still above zero can only be lowered by windows that start right there, so their count is forced. Units are drawn as blocks, coloured by the window that removes them. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of small numbers with a window length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 4, 3, 2, 1], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3, 1, 1, 0], 3] },
    ex1: { name: ["Bị trừ quá tay", "Lowered too much"], input: [[1, 3, 1, 1], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8), k = r(1, Math.min(4, n)), a = arr(n, () => 0); for (let i = r(2, 4); i; i--) { const s = r(0, n - k); for (let j = 0; j < k; j++) if (a[s + j] < 6) a[s + j]++; } if (r(0, 3) === 0) a[r(0, n - 1)]++; return [a, k];
  },
  code: [
    ["đang trừ = 0,     hết hạn[] = 0", "active = 0,     expire[] = 0"],
    ["với mỗi vị trí i từ trái sang:", "for each place i from the left:"],
    ["    đang trừ += hết hạn[i],     cần = nums[i] − đang trừ", "    active += expire[i],     need = nums[i] − active"],
    ["    cần < 0:   trả về sai          (bị trừ quá tay)", "    need < 0:   return false          (lowered too much)"],
    ["    cần > 0:   không đủ chỗ (i + k > n) thì trả về sai", "    need > 0:   no room (i + k > n), return false"],
    ["        đang trừ += cần,     hết hạn[i + k] −= cần", "        active += need,     expire[i + k] −= need"],
    ["trả về đúng", "return true"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v <= 7), D = Array(n + 1).fill(0), O = [], T = []; let act = 0, answer = true, F = null; for (let i = 0; i < n; i++) { act += D[i]; const nd = A[i] - act, ok = nd === 0 || (nd > 0 && i + k <= n); const t = { i, act, nd, ok }; if (nd > 0 && ok) { act += nd; D[i + k] -= nd; if (sm) O.push([i, nd]); } if (sm) { t.O = O.map((e) => [...e]); T.push(t); } if (!ok) { answer = false; F = [i, nd]; break; } }
    push(0, [`Mỗi lần giảm ${num(k)} số liền nhau đi 1`, `Each time lower ${numE(k)} neighbour${es(k)} by 1`], ["Có đưa được <b>mọi số về 0</b> không? Mỗi khối vuông là một đơn vị.", "Can <b>every number reach 0</b>? Each block is one unit."], {});
    push(0, answer ? ["Được", "Yes, it can"] : ["Không được", "No, it cannot"], answer ? ["Mỗi màu là các cửa sổ bắt đầu ở <b>cùng một vị trí</b>.", "Each colour marks windows that start at <b>the same place</b>."] : [`Bị kẹt ở vị trí <b>${num(F[0])}</b>.`, `It gets stuck at place <b>${numE(F[0])}</b>.`], { O: sm ? O : null, f: F ? F[0] : null });
    push(1, ["Trừ trực tiếp từng cửa sổ?", "Subtract every window directly?"], ["Mỗi lần trừ tốn k bước, tổng cộng tới <b>10.000.000.000</b>.", "Each one costs k steps, up to <b>10,000,000,000</b> in all."], {});
    push(2, ["Số trái nhất không có lựa chọn", "The leftmost number has no choice"], ["Chỉ các cửa sổ <b>bắt đầu đúng tại đó</b> còn giảm được nó. Còn bao nhiêu thì phải mở bấy nhiêu.", "Only windows <b>starting right there</b> can still lower it. What is left is exactly how many to open."], { lines: [0, 1] });
    T.forEach((t) => push(2, !t.ok ? (t.nd < 0 ? [`Vị trí ${t.i}: bị trừ quá tay`, `Place ${t.i}: lowered too much`] : [`Vị trí ${t.i}: hết chỗ`, `Place ${t.i}: no room`]) : t.nd ? [`Vị trí ${t.i}: mở ${t.nd} cửa sổ`, `Place ${t.i}: open ${t.nd} window${es(t.nd)}`] : [`Vị trí ${t.i}: vừa đủ`, `Place ${t.i}: exactly right`], !t.ok ? (t.nd < 0 ? [`Đang bị trừ ${t.act} mà chỉ có ${A[t.i]}: <b>không cứu được</b>.`, `It is lowered by ${t.act} but holds only ${A[t.i]}: <b>no way out</b>.`] : [`Còn thiếu ${t.nd}, mà cửa sổ dài ${k} sẽ <b>vượt khỏi mảng</b>.`, `${t.nd} still to go, but a window of ${k} would <b>leave the array</b>.`]) : [`${A[t.i]} − ${t.act} đang bị trừ = <b>${t.nd}</b>.`, `${A[t.i]} − ${t.act} already active = <b>${t.nd}</b>.`], { ...t, on: true, f: t.ok ? null : t.i, lines: !t.ok ? (t.nd < 0 ? [1, 2, 3] : [1, 2, 4]) : t.nd ? [1, 2, 4, 5] : [1, 2] })); if (!sm) push(2, ["Đi từ trái sang phải", "Go from left to right"], ["Chỉ cần nhớ tổng đang trừ và chỗ nó hết hạn.", "Keep only the active total and where it expires."], { lines: [1, 2, 3, 4, 5] });
    end(answer ? ["Mọi số về 0: <b>đúng</b>.", "Everything reaches 0: <b>true</b>."] : ["Bị kẹt: <b>sai</b>.", "Stuck: <b>false</b>."], ["Nhờ mảng hiệu, mỗi vị trí O(1): <b>O(n)</b>.", "With a difference array, O(1) per place: <b>O(n)</b>."], ["Phần tử ngoài cùng <b>không có lựa chọn</b>? Bắt đầu từ đó, tham lam là đúng.", "The outermost element <b>has no choice</b>? Start there and greedy is right."], { O: sm ? O : null, f: F ? F[0] : null, lines: [answer ? 6 : F[1] < 0 ? 3 : 4] });
    return { answer, steps, A, k, sm, answer };
  },

  draw(st, g, { A, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const n = A.length, c = Math.min(42, (W - 16) / n), X = (i) => W / 2 + (i + 0.5 - n / 2) * c, u = 19, O = st.O || [], cv = A.map((_, j) => O.flatMap(([s, q]) => (j >= s && j < s + k ? Array(q).fill(s) : []))), top = Math.max(1, ...A, ...cv.map((q) => q.length)); const hp = Math.max(...A, 1), Yb = y + (Math.max(hp, answer ? hp : top)) * u; A.forEach((v, j) => { for (let q = 0; q < Math.max(v, cv[j].length); q++) { const s = cv[j][q]; g.box(`u${j}_${q}`, X(j), Yb - (q + 0.5) * u, c - 7, u - 3, { r: 3, ...look(s == null ? (st.f === j ? "red~" : "") : q >= v ? "red!" : "g" + (O.findIndex((e) => e[0] === s) % 5)) }); } g.box("n" + j, X(j), Yb + 17, c - 6, 26, { t: String(v), size: 15, bold: true, ...look(st.f === j ? "red!" : st.on && st.i === j ? "g1!" : "soft") }); }); y = Yb + 40; }
    chips("z", [`k = ${k}`, ...(st.on ? [[`đang trừ: ${st.act}`, `active: ${st.act}`], [`cần thêm: ${String(st.nd).replace("-", "−")}`, `need: ${String(st.nd).replace("-", "−")}`]] : [])], (_, i) => ["soft", "", st.ok ? "g2" : "red!"][i], { size: 13 });
    if (st.done) ans(answer ? ["được", "yes"] : ["không được", "no"]);
    g.text("floor", 0, y, "");
  },
};
