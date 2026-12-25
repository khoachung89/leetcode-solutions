const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 825, Friends Of Appropriate Ages. Who writes to whom depends on the ages only, and there are just 120 of them. Count people per age, then each age asks everybody inside one window of ages. Viewers play, pause, step or scrub, switch language, change speed and try random up to nine people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[20, 16, 30, 18, 24, 20, 16]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[16, 17, 18]] },
    ex1: { name: ["Dưới 15 tuổi thì không mời ai", "Nobody under 15 asks anyone"], input: [[14, 14, 14, 13]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const b = r(12, 60); return [arr(r(1, 9), () => Math.min(120, b + r(0, 9) * r(1, 3)))];
  },
  code: [
    ["đếm[a] = số người tuổi a", "count[a] = number of people aged a"],
    ["dồn[a] = số người tuổi ≤ a", "upto[a] = number of people aged ≤ a"],
    ["với mỗi tuổi a từ 15 trở lên có người:", "for each age a from 15 up that occurs:"],
    ["    trong tầm = dồn[a] − dồn[a // 2 + 7]", "    in reach = upto[a] − upto[a // 2 + 7]"],
    ["    kết quả += đếm[a] × (trong tầm − 1)", "    result += count[a] × (in reach − 1)"],
    ["trả về kết quả", "return result"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, c = Array(121).fill(0); G.forEach((a) => c[a]++); const pre = Array(121).fill(0); for (let a = 1; a <= 120; a++) pre[a] = pre[a - 1] + c[a]; const V = []; for (let a = 1; a <= 120; a++) if (c[a]) V.push(a); let answer = 0; const S = [], sm = V.length <= 9; V.forEach((a, k) => { const lo = (a >> 1) + 7, r = a >= 15 ? pre[a] - pre[lo] : 0, ad = a >= 15 ? c[a] * (r - 1) : 0; answer += ad; if (sm) S.push({ k, a, lo, r, ad, tot: answer, w: V.map((v, i) => i).filter((i) => a >= 15 && V[i] > lo && V[i] <= a) }); }); const yg = V.filter((a) => a < 15).length;
    push(0, ["Ai mời ai kết bạn?", "Who asks whom to be friends?"], ["Người x mời người y khi y <b>không lớn tuổi hơn x</b> và <b>không quá trẻ</b>: tuổi y phải lớn hơn nửa tuổi x cộng 7. Có tất cả bao nhiêu lời mời?", "Person x asks person y when y is <b>not older than x</b> and <b>not too young</b>: y must be older than half of x's age plus 7. How many requests are there in all?"], { k: 0 });
    push(0, [`Có ${num(answer)} lời mời`, `${numE(answer)} request${es(answer)}`], [`${num(n)} người, ${num(V.length)} độ tuổi khác nhau.`, `${numE(n)} ${n === 1 ? "person" : "people"}, ${numE(V.length)} different age${es(V.length)}.`], { k: V.length });
    push(1, ["Xét từng cặp người?", "Look at every pair of people?"], [`Ở đây là ${num(n * (n - 1))} cặp có thứ tự. Với 20.000 người thì là <b>400 triệu</b> cặp.`, `That is ${numE(n * (n - 1))} ordered pair${es(n * (n - 1))} here. With 20,000 people it is <b>400 million</b>.`], { k: 0 });
    push(2, ["Chỉ tuổi là quan trọng", "Only the age matters"], ["Tuổi chỉ có 120 giá trị, nên <b>đếm theo tuổi</b>. Người tuổi a mời mọi người có tuổi trong khoảng <b>từ trên a/2 + 7 tới a</b>. Điều kiện \"trên 100 và dưới 100\" đã nằm sẵn trong \"không lớn tuổi hơn\".", "There are just 120 ages, so <b>count by age</b>. Someone aged a asks everyone <b>older than a/2 + 7 and up to a</b>. The rule about 100 is already covered by \"not older\"."], { k: 0, lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, t.a < 15 ? [`Tuổi ${t.a}: không mời ai`, `Age ${t.a}: asks nobody`] : [`Tuổi ${t.a}: mời từ ${t.lo + 1} tới ${t.a}`, `Age ${t.a}: asks ages ${t.lo + 1} to ${t.a}`], t.a < 15 ? [`${t.a} // 2 + 7 = ${t.lo}, không nhỏ hơn ${t.a}, nên khoảng này rỗng.`, `${t.a} // 2 + 7 = ${t.lo}, not below ${t.a}, so the window is empty.`] : [`Trong khoảng có ${t.r} người, trừ chính mình còn ${t.r - 1}. ${c[t.a]} người × ${t.r - 1} = <b>${t.ad}</b>, tổng ${t.tot}.`, `${t.r} ${t.r === 1 ? "person is" : "people are"} inside, minus oneself ${t.r - 1}. ${c[t.a]} × ${t.r - 1} = <b>${t.ad}</b>, total ${t.tot}.`], { k: t.k + 1, cur: t.k, w: t.w, lo: t.lo, lines: t.a < 15 ? [2] : [2, 3, 4] })); else push(2, ["Mỗi độ tuổi một phép trừ", "One subtraction per age"], [`${num(V.length)} độ tuổi có người${yg ? `, ${num(yg)} độ tuổi dưới 15` : ""}.`, `${numE(V.length)} ages occur${yg ? `, ${numE(yg)} below 15` : ""}.`], { k: 0, lines: [2, 3, 4] });
    end([`Tổng cộng <b>${num(answer)}</b> lời mời.`, `<b>${numE(answer)}</b> request${es(answer)} in total.`], ["Đếm một lượt rồi xét 120 tuổi: <b>O(n + 120)</b>.", "Count once, then go through 120 ages: <b>O(n + 120)</b>."], ["Rất nhiều phần tử nhưng <b>ít giá trị khác nhau</b>: gom theo giá trị, rồi dùng tổng dồn cho từng khoảng.", "Many items but <b>few different values</b>: group by value, then use running sums for ranges."], { k: V.length });
    return { answer, steps, V: sm ? V : [], N: V.map((a) => c[a]), A: S.map((t) => t.ad), sm, answer };
  },

  draw(st, g, { V, N, A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều độ tuổi để vẽ)", "(too many ages to draw)"]); else { const l0 = Math.min(...V, ...V.map((a) => (a >= 15 ? (a >> 1) + 7 : a))) - 1, hi = Math.max(...V) + 1, x1 = 22, x2 = W - 22, X = (a) => x1 + ((a - l0) / (hi - l0)) * (x2 - x1), mx = Math.max(...N), s = 15, yb = y + 14 + mx * s; if (st.cur != null && V[st.cur] >= 15) { const a = V[st.cur], p = X(st.lo + 0.5), q = X(a + 0.5); g.box("win", (p + q) / 2, yb - (mx * s) / 2 - 1, q - p, mx * s + 10, { r: 5, c: "g1", fill: "tint", layer: 0 }); g.text("wt", Math.max(50, Math.min(W - 50, (p + q) / 2)), yb + 22, [`tuổi ${st.lo + 1} … ${a}`, `ages ${st.lo + 1} … ${a}`], { size: 13, bold: true, c: "g1" }); } g.line("ax", x1 - 10, yb + 6, x2 + 10, yb + 6, { c: "soft", w: 1.6 }); V.forEach((a, i) => { for (let k = 0; k < N[i]; k++) g.box("d" + i + "_" + k, X(a), yb - (k + 0.5) * s, 12, 12, { r: 6, c: st.cur === i ? "g1" : (st.w || []).includes(i) ? "g2" : "g0", fill: "solid" }); }); y = yb + 40; table("t", [V.map(String), N.map(String), V.map((_, i) => (i < st.k ? String(A[i]) : ""))], (v, r, i) => (st.cur === i ? "g1!" : (st.w || []).includes(i) && r < 2 ? "g2" : r === 2 && i < st.k ? "g0" : ""), { side: [["tuổi", "age"], ["số người", "people"], ["lời mời", "requests"]], sw: 68, max: 44, h: 27 }); }
    if (st.done) ans([`${answer} lời mời`, `${answer} request${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
