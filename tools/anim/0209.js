const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 209, Minimum Size Subarray Sum. All numbers are positive, so stretching the window raises the sum and cutting it on the left lowers it. Add on the right until the target is reached, then cut from the left as long as it still holds. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12, [4, 1, 6, 2, 7, 5, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7, [2, 3, 1, 2, 4, 3]] },
    ex1: { name: ["Cộng hết vẫn chưa đủ", "Even all of it falls short"], input: [11, [1, 1, 1, 1, 1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(3, 9), () => r(1, 9)); return [r(3, 20), A];
  },
  code: [
    ["trái = 0,     tổng = 0,     ngắn nhất = ∞", "left = 0,     sum = 0,     shortest = ∞"],
    ["với phải = 0, 1, 2, …:", "for right = 0, 1, 2, …:"],
    ["    tổng += nums[phải]", "    sum += nums[right]"],
    ["    khi tổng ≥ đích:", "    while sum ≥ target:"],
    ["        ghi lại độ dài phải − trái + 1 nếu ngắn hơn", "        keep the length right − left + 1 if shorter"],
    ["        tổng −= nums[trái],     trái += 1", "        sum −= nums[left],     left += 1"],
    ["trả về ngắn nhất,     hoặc 0 nếu chưa đủ lần nào", "return the shortest,     or 0 if it was never enough"],
  ],

  record([T, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let L = 0, s = 0, b = n + 1, bw = null, mx = T; for (let R = 0; R < n; R++) { s += A[R]; mx = Math.max(mx, s); S.push({ t: 0, L, R, s, b, x: A[R] }); while (s >= T) { const len = R - L + 1, up = len < b; if (up) { b = len; bw = [L, R]; } S.push({ t: 1, L, R, s, b, up, len, x: A[L] }); s -= A[L]; L++; } } const answer = b <= n ? b : 0, sm = n <= 9 && T <= 60 && A.every((v) => v <= 40), all = A.reduce((a, v) => a + v, 0), ls = (a, c, f) => A.slice(a, c + 1).slice(0, 8).map(f).join(" + ") + (c - a > 7 ? " + …" : "");
    push(0, [`Đoạn ngắn nhất có tổng từ ${num(T)} trở lên`, `The shortest stretch with a sum of ${numE(T)} or more`], ["Các số đều <b>dương</b>, đoạn phải liền nhau. Không đoạn nào đủ thì trả về 0.", "All numbers are <b>positive</b> and the stretch must be contiguous. If nothing is enough, return 0."], { L: 0, R: -1 });
    push(0, answer ? [`Ngắn nhất: ${num(answer)} số`, `The shortest has ${numE(answer)} number${es(answer)}`] : ["Không đoạn nào đủ: 0", "Nothing is enough: 0"], [answer ? `${ls(bw[0], bw[1], num)} = <b>${num(A.slice(bw[0], bw[1] + 1).reduce((a, v) => a + v, 0))}</b>.` : `Cả mảng cộng lại chỉ được ${num(all)}.`, answer ? `${ls(bw[0], bw[1], numE)} = <b>${numE(A.slice(bw[0], bw[1] + 1).reduce((a, v) => a + v, 0))}</b>.` : `The whole array adds up to only ${numE(all)}.`], { L: 0, R: -1, bw });
    push(1, ["Thử mọi chỗ bắt đầu?", "Try every starting place?"], ["Từ mỗi chỗ lại cộng dần từ đầu: <b>O(n²)</b>. Hai chỗ bắt đầu cạnh nhau cộng gần như <b>y hệt nhau</b>, phí công.", "Adding up afresh from each place is <b>O(n²)</b>. Neighbouring starts add <b>nearly the same</b> numbers, a waste."], { L: 0, R: -1 });
    push(2, ["Kéo phải thì tăng, cắt trái thì giảm", "Stretch right: more. Cut left: less"], ["Vì mọi số đều dương. Khi đã đủ thì <b>cắt bớt bên trái</b> xem còn đủ không. Mép trái <b>không bao giờ phải lùi lại</b>.", "Because all numbers are positive. Once it is enough, <b>cut on the left</b> while it stays enough. The left edge <b>never has to move back</b>."], { L: 0, R: -1, g: 1, s: 0, lines: [0] });
    if (sm) S.forEach((q) => push(2, q.t ? [`Đủ ${num(q.s)} ≥ ${num(T)}: dài ${num(q.len)}, cắt bỏ ${num(q.x)}`, `${numE(q.s)} ≥ ${numE(T)}: length ${numE(q.len)}, cut off ${numE(q.x)}`] : [`Thêm ${num(q.x)}: tổng ${num(q.s)}`, `Add ${numE(q.x)}: sum ${numE(q.s)}`], q.t ? [q.up ? `Ngắn nhất tới giờ: <b>${num(q.b)}</b>. Thử cắt bên trái.` : `Không ngắn hơn ${num(q.b)}. Cắt bên trái.`, q.up ? `The shortest so far: <b>${numE(q.b)}</b>. Try cutting on the left.` : `Not shorter than ${numE(q.b)}. Cut on the left.`] : [q.s >= T ? "Đã đủ." : `Còn thiếu ${num(T - q.s)}, kéo tiếp sang phải.`, q.s >= T ? "That is enough." : `${numE(T - q.s)} short, stretch to the right.`], { L: q.L, R: q.R, g: 1, s: q.s, cut: q.t, b: q.b <= n ? q.b : 0, lines: q.t ? [3, 4, 5] : [1, 2] })); else push(2, ["Trượt cửa sổ hết mảng", "Slide the window along"], [`${num(n)} số.`, `${numE(n)} numbers.`], { L: 0, R: -1, lines: [1, 2, 3, 4, 5] });
    end(answer ? [`Ngắn nhất: <b>${num(answer)}</b>.`, `The shortest: <b>${numE(answer)}</b>.`] : ["Không đoạn nào đủ: <b>0</b>.", "Nothing is enough: <b>0</b>."], ["Mỗi số vào và ra cửa sổ một lần: <b>O(n)</b>.", "Each number enters and leaves the window once: <b>O(n)</b>."], ["Thêm thì chỉ tăng, bớt thì chỉ giảm? Dùng <b>cửa sổ trượt</b>. Có số âm là cách này hỏng.", "Does adding only raise and removing only lower? Use a <b>sliding window</b>. With negatives it breaks."], { L: 0, R: -1, bw, lines: [6] });
    return { answer, steps, A, T, n, mx, sm, as: num(answer), answer };
  },

  draw(st, g, { A, T, n, mx, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else { y += 6; const bw = st.bw, R = cells("a", A.map(String), (v, i) => (bw && i >= bw[0] && i <= bw[1] ? "g2#" : i >= st.L && i <= st.R ? (st.cut && i === st.L ? "red" : i === st.R && !st.cut ? "g0#" : "g0") : i < st.L ? "line" : "soft"), { max: 48, h: 36 }), cw = n > 1 ? R.X(1) - R.X(0) : 48; if (st.R >= st.L && st.g) g.box("wn", (R.X(st.L) + R.X(st.R)) / 2, R.y, (st.R - st.L + 1) * cw + 2, 44, { t: "", r: 8, c: "g0", fill: "none", on: true, layer: 0 }); y += 14; if (st.g) { const sc = (W - 40) / Math.max(mx, T) * 0.92, x0 = 12, yy = y + 34; g.text("gl", x0, y + 6, g.t(["tổng của cửa sổ", "sum of the window"]) + ": " + st.s, { size: 13.5, bold: true, a: "start", c: st.s >= T ? "g2" : "g0" }); let x = x0; for (let i = st.L; i <= st.R; i++) { const w = A[i] * sc; g.box("s" + i, x + w / 2, yy, Math.max(2, w - 2), 26, { t: w > 15 ? String(A[i]) : "", size: 13.5, bold: true, r: 4, c: st.cut && i === st.L ? "red" : st.s >= T ? "g2" : "g0", fill: "tint" }); x += w; } const xt = x0 + T * sc; g.line("tg", xt, yy - 24, xt, yy - 14, { c: "g1", w: 3.4 }); g.line("tg2", xt, yy + 14, xt, yy + 22, { c: "g1", w: 3.4 }); g.line("tg3", xt, yy - 14, xt, yy + 14, { c: "g1", w: 1.6, dash: true, layer: 0 }); g.text("tt", Math.min(W - 40, xt), yy + 32, g.t(["đích ", "target "]) + T, { size: 13, bold: true, c: "g1" }); } y += 78; note("b", st.b ? [`ngắn nhất tới giờ: ${st.b}`, `shortest so far: ${st.b}`] : [" ", " "], { size: 14.5, bold: true, c: "g2" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
