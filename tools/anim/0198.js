const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 198, House Robber. For the last house there are just two choices: skip it and keep the best so far, or rob it and add the best from two houses back. Two running numbers are enough. Viewers play, pause, step or scrub, switch language, change speed and try random streets of 3 to 9 houses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 7, 6, 1, 4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 7, 9, 3, 1]] },
    ex1: { name: ["Nghỉ hai nhà liền", "Two skipped in a row"], input: [[2, 1, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 9))];
  },
  code: [
    ["trước nữa = 0,     trước = 0", "two back = 0,     one back = 0"],
    ["với mỗi nhà có x tiền:", "for each house with x money:"],
    ["    mới = max(trước,     trước nữa + x)", "    new = max(one back,     two back + x)"],
    ["    trước nữa = trước,     trước = mới", "    two back = one back,     one back = new"],
    ["trả về trước", "return one back"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = []; A.forEach((x, i) => B.push(Math.max(B[i - 1] || 0, (B[i - 2] || 0) + x))); const answer = B[n - 1], pk = [], gr = [], sm = n <= 10 && answer < 1000; for (let i = n - 1; i >= 0; ) { if (B[i] === (B[i - 1] || 0)) i--; else { pk.unshift(i); i -= 2; } } if (pk.reduce((a, i) => a + A[i], 0) !== answer) throw new Error("pick"); if (n <= 16) { let m = 0; for (let q = 0; q < 1 << n; q++) if (!(q & (q >> 1))) { let t = 0; for (let i = 0; i < n; i++) if ((q >> i) & 1) t += A[i]; m = Math.max(m, t); } if (m !== answer) throw new Error("best"); } A.map((v, i) => i).sort((a, b) => A[b] - A[a] || a - b).forEach((i) => { if (!gr.includes(i - 1) && !gr.includes(i + 1)) gr.push(i); }); const gs = gr.reduce((a, i) => a + A[i], 0), sum = (l, f) => l.map((i) => f(A[i])).join(" + "), shw = pk.length && pk.length < 7;
    push(0, ["Lấy được nhiều tiền nhất là bao nhiêu?", "What is the most money we can take?"], ["Không được lấy ở <b>hai nhà kề nhau</b>. Số trong ô là tiền của từng nhà.", "You may not rob <b>two neighbours</b>. The number in each cell is that house's money."], { k: 0 });
    push(0, [`Nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], [shw ? `${sum(pk, num)} = <b>${num(answer)}</b>.` : `Tổng <b>${num(answer)}</b>.`, shw ? `${sum(pk, numE)} = <b>${numE(answer)}</b>.` : `A total of <b>${numE(answer)}</b>.`], { k: 0, pk });
    push(1, ["Cứ lấy nhà nhiều tiền nhất trước?", "Always the richest house first?"], gs < answer ? [`${sum([...gr].slice(0, 7), num)}${gr.length > 7 ? " + …" : ""} = <b>${num(gs)}</b>, thua ${num(answer)}. Lấy một nhà lớn có thể <b>mất hai nhà</b> bên cạnh.`, `${sum([...gr].slice(0, 7), numE)}${gr.length > 7 ? " + …" : ""} = <b>${numE(gs)}</b>, less than ${numE(answer)}. One big house may <b>cost both</b> of its neighbours.`] : ["Ở đây tình cờ đúng, nhưng với 2, 3, 2 thì lấy 3 trước sẽ <b>mất cả hai nhà</b> bên cạnh, được 3 thay vì 4.", "It happens to work here, but with 2, 3, 2 taking 3 first <b>costs both neighbours</b>: 3 instead of 4."], { k: 0, gr: gs < answer ? gr : null });
    push(2, ["Chỉ hỏi về nhà cuối: bỏ hay lấy?", "Ask only about the last house: skip or rob?"], ["<b>Bỏ</b>: giữ kết quả tốt nhất tới nhà trước. <b>Lấy</b>: cộng tiền nhà này vào kết quả tốt nhất tới <b>hai nhà trước</b>.", "<b>Skip</b>: keep the best up to the house before. <b>Rob</b>: add this money to the best up to <b>two houses back</b>."], { k: 0, dp: 1, lines: [0] });
    if (sm) A.forEach((x, i) => { const p = B[i - 1] || 0, q = B[i - 2] || 0, tk = q + x > p; push(2, [`Nhà ${i + 1}: ${tk ? "lấy" : "bỏ"}, tốt nhất ${B[i]}`, `House ${i + 1}: ${tk ? "rob" : "skip"}, best ${B[i]}`], [`Bỏ: ${p}. Lấy: ${q} + ${x} = ${q + x}. Chọn <b>${B[i]}</b>.`, `Skip: ${p}. Rob: ${q} + ${x} = ${q + x}. Choose <b>${B[i]}</b>.`], { k: i + 1, at: i, tk, dp: 1, lines: [1, 2, 3] }); }); else push(2, ["Đi lần lượt từng nhà", "Go house by house"], [`${num(n)} nhà.`, `${numE(n)} houses.`], { k: n, lines: [1, 2, 3] });
    end([`Nhiều nhất <b>${num(answer)}</b>.`, `At most <b>${numE(answer)}</b>.`], ["Một lượt đi: <b>O(n)</b>. Chỉ nhớ hai số nên bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b>. Only two numbers are kept, so memory is <b>O(1)</b>."], ["Chọn mà <b>không được kề nhau</b>? Hỏi về phần tử cuối: bỏ thì lùi 1, lấy thì lùi 2.", "Choosing with <b>no two neighbours</b>? Ask about the last one: skip goes back 1, take goes back 2."], { k: n, dp: 1, pk });
    return { answer, steps, A, B, n, sm, as: num(answer), answer };
  },

  draw(st, g, { A, B, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều nhà để vẽ)", "(too many houses to draw)"]); else { const P = new Set(st.pk || []), Q = new Set(st.gr || []), R = cells("h", A.map(String), (v, i) => (P.has(i) ? "g2#" : Q.has(i) ? "red#" : i === st.at ? "g1#" : "soft"), { max: 50, base: 1 }); note("l1", ["tiền trong từng nhà", "money in each house"], { size: 13 }); y += 34; const yb = y; if (st.dp) { const C = cells("d", A.map((_, i) => (i < st.k ? String(B[i]) : "")), (v, i) => (i >= st.k ? "line" : i === st.at ? "g1#" : i === st.at - 1 ? (st.tk ? "g0" : "g0!") : i === st.at - 2 ? (st.tk ? "g3!" : "g3") : "soft"), { max: 50, idx: false }); if (st.at > 0) g.line("sk", C.X(st.at - 1), yb - 1, C.X(st.at) - 5, yb - 1, { c: st.tk ? "line" : "g0", w: st.tk ? 1.8 : 3, arrow: true, bend: 9 }); if (st.at > 1) g.line("tk", C.X(st.at - 2), yb - 1, C.X(st.at) + 3, yb - 1, { c: st.tk ? "g3" : "line", w: st.tk ? 3 : 1.8, arrow: true, bend: 15 }); note("l2", ["tốt nhất tính tới nhà đó", "the best up to that house"], { size: 13 }); } else y += 68; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
