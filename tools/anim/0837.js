const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 837, New 21 Game. Let p[i] be the chance that the score is ever exactly i. It gets an equal share from each earlier score that can still draw into it, and that sum is a window sliding along. Viewers play, pause, step or scrub, switch language, change speed and try random small limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 6, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, 1, 10] },
    ex1: { name: ["Luôn luôn thắng", "Always a win"], input: [7, 5, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const k = r(0, 7), n = k + r(0, 4); return [n, k, r(1, 6)];
  },
  code: [
    ["k = 0 hoặc n ≥ k − 1 + m: trả về 1", "k = 0 or n ≥ k − 1 + m: return 1"],
    ["p[0] = 1,     cửa sổ = 1", "p[0] = 1,     window = 1"],
    ["với i = 1 … n:", "for i = 1 … n:"],
    ["    p[i] = cửa sổ / m", "    p[i] = window / m"],
    ["    i < k (còn rút tiếp):     cửa sổ += p[i]", "    i < k (still drawing):     window += p[i]"],
    ["    i ≥ k (đã dừng):     kết quả += p[i]", "    i ≥ k (stopped):     result += p[i]"],
    ["    i − m < k: cửa sổ −= p[i − m]", "    i − m < k: window −= p[i − m]"],
    ["trả về kết quả", "return result"],
  ],

  record([n, k, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const top = k ? k - 1 + m : 0, P = Array(top + 1).fill(0); P[0] = 1; let w = 1, answer = 0; for (let i = 1; i <= top; i++) { P[i] = w / m; if (i < k) w += P[i]; if (i - m >= 0 && i - m < k) w -= P[i - m]; } const sc = k === 0 || n >= top; if (sc) answer = 1; else for (let i = k; i <= n; i++) answer += P[i]; answer = +answer.toFixed(6); const sm = top <= 13, pe = (v) => { const q = v * 100; return (q > 0 && q < 0.05 ? "<0.1" : String(+q.toFixed(1))) + "%"; }, vi = (t) => t.replace(".", ","), ae = String(+answer.toFixed(4)), nf = Math.max(0, Math.min(n, top) - k + 1), nv = top ? nf / m : 1; const fin = { u: top, cl: 1 };
    push(0, ["Xác suất không vượt quá n", "The chance not to go over n"], [`Bắt đầu từ 0 điểm. Còn <b>dưới ${num(k)}</b> thì rút thêm một số từ 1 tới <b>${num(m)}</b>, số nào cũng như nhau. Từ ${num(k)} trở lên thì dừng. Xác suất dừng ở điểm <b>không quá ${num(n)}</b> là bao nhiêu?`, `Start at 0. While <b>below ${numE(k)}</b>, draw a number from 1 to <b>${numE(m)}</b>, all equally likely. From ${numE(k)} on, stop. What is the chance to stop <b>at ${numE(n)} or less</b>?`], { u: -1 });
    push(0, [`Khoảng ${vi(ae)}`, `About ${ae}`], [sc ? "Điểm dừng lớn nhất cũng không vượt n, nên chắc chắn thắng." : "Cộng xác suất của các điểm dừng màu xanh.", sc ? "Even the largest final score is not above n, so it is certain." : "Add up the chances of the green final scores."], fin);
    push(1, ["Các điểm dừng có khả năng như nhau?", "Are all final scores equally likely?"], Math.abs(nv - answer) > 1e-4 ? [`Có ${num(m)} điểm dừng, ${num(nf)} điểm là tốt, vậy ${vi(String(+nv.toFixed(4)))}? <b>Sai</b>: điểm dừng nhỏ có nhiều đường tới hơn. Còn xét mọi dãy rút thì số dãy tăng theo hàm mũ.`, `There are ${numE(m)} final scores, ${numE(nf)} good, so ${+nv.toFixed(4)}? <b>Wrong</b>: smaller final scores can be reached in more ways. And listing all draws grows exponentially.`] : ["Ở đây trùng kết quả, nhưng thường thì điểm dừng nhỏ có nhiều đường tới hơn. Còn xét mọi dãy rút thì số dãy tăng theo hàm mũ.", "It agrees here, but usually smaller final scores can be reached in more ways. And listing all draws grows exponentially."], fin);
    push(2, sc ? ["Xem trường hợp chắc chắn trước", "Check the sure case first"] : ["Xác suất từng đi qua mỗi điểm", "The chance to ever be at each score"], sc ? [k ? `Dừng muộn nhất là ${num(k - 1)} + ${num(m)} = ${num(top)}, không quá ${num(n)}. Trả về 1 ngay.` : "k = 0 thì không rút lần nào, điểm là 0. Trả về 1 ngay.", k ? `The latest stop is ${numE(k - 1)} + ${numE(m)} = ${numE(top)}, not above ${numE(n)}. Return 1 at once.` : "With k = 0 nothing is drawn, the score is 0. Return 1 at once."] : [`Tới được điểm i từ ${num(m)} điểm ngay trước, nếu ở đó <b>còn được rút</b>, mỗi điểm góp <b>1/${num(m)}</b> xác suất của nó. Tổng của các điểm ấy là một <b>cửa sổ trượt</b>.`, `Score i is entered from the ${numE(m)} scores just before it, if you <b>still draw</b> there, each giving <b>1/${numE(m)}</b> of its chance. Their sum is a <b>sliding window</b>.`], sc ? { ...fin, lines: [0] } : { u: 0, lines: [0, 1] });
    if (!sc) { if (sm) { let q = 0; for (let i = 1; i <= n; i++) { const a = Math.max(0, i - m), b = Math.min(k - 1, i - 1), S = P.slice(a, b + 1).reduce((x, y) => x + y, 0); if (i >= k) q += P[i]; push(2, [`p[${i}] = ${vi(pe(P[i]))}`, `p[${i}] = ${pe(P[i])}`], [`Cửa sổ: ${a === b ? `điểm ${a}` : `điểm ${a} tới ${b}`}, tổng ${vi(pe(S))}, chia ${m}. ${i < k ? "Dưới k, còn rút tiếp." : `Đã dừng ở đây, cộng vào kết quả: <b>${vi(pe(q))}</b>.`}`, `Window: ${a === b ? `score ${a}` : `scores ${a} to ${b}`}, sum ${pe(S)}, divided by ${m}. ${i < k ? "Below k, still drawing." : `It stops here, add to the result: <b>${pe(q)}</b>.`}`], { u: i, a, b, lines: [2, 3, i < k ? 4 : 5, ...(i - m >= 0 && i - m < k ? [6] : [])] }); } } else push(2, ["Trượt cửa sổ từ 1 tới n", "Slide the window from 1 to n"], [`${num(n)} bước, mỗi bước thêm một số và bớt một số.`, `${numE(n)} steps, each adds one value and drops one.`], { u: -1, lines: [2, 3, 4, 5, 6] }); }
    end([`Xác suất: <b>${vi(ae)}</b>.`, `The chance: <b>${ae}</b>.`], [sc ? "Trường hợp này O(1). Bình thường mỗi điểm O(1): <b>O(n)</b>." : "Nhờ cửa sổ trượt, mỗi điểm chỉ O(1): <b>O(n)</b>.", sc ? "This case is O(1). Otherwise each score is O(1): <b>O(n)</b>." : "With the sliding window each score is O(1): <b>O(n)</b>."], ["Công thức cộng <b>một đoạn liền trước</b> thì giữ tổng trượt, đừng cộng lại từ đầu.", "When a formula adds up <b>the stretch just before</b>, keep a sliding sum instead of adding again."], fin);
    return { answer, steps, n, k, m, top, sm, P: sm ? P : [], L: sm ? P.map(pe) : [], ae, answer };
  },

  draw(st, g, { n, k, m, top, sm, P, L, ae }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều điểm để vẽ)", "(too many scores to draw)"]); else { const c = top + 1, u = Math.min(52, (W - 10) / c), X = (i) => W / 2 + (i - (c - 1) / 2) * u, H = 130, yb = y + H + 20, mx = Math.max(0.05, ...P.slice(1)), zone = (i) => (i < k ? "g0" : i <= n ? "g2" : "red"); for (let i = 0; i < c; i++) { const on = i <= st.u, iw = st.a != null && i >= st.a && i <= st.b, h = on ? Math.max(3, Math.min(1.12, P[i] / mx) * (H - 22)) : 3; if (on) g.box("b" + i, X(i), yb - h / 2, u - 6, h, { r: 4, c: iw ? "g1" : zone(i), fill: "tint", on: st.u === i && !st.cl }); if (i === 0 && on && !(u >= 36 || c <= 8)) g.text("one", X(0), yb - h - 9, "100%", { size: 11, bold: true }); g.line("f" + i, X(i) - u / 2 + 3, yb + 1, X(i) + u / 2 - 3, yb + 1, { c: iw ? "g1" : zone(i), w: 3 }); g.text("n" + i, X(i), yb + 15, String(i), { size: 13, bold: st.u === i && !st.cl, c: iw ? "g1" : "soft" }); if (on && (u >= 36 || c <= 8)) g.text("p" + i, X(i), yb - h - 9, g.t([L[i].replace(".", ","), L[i]]), { size: 11, bold: true }); } y = yb + 28; if (st.a != null) note("w", [`cửa sổ: ${st.a} tới ${st.b}`, `window: ${st.a} to ${st.b}`], { size: 13, c: "g1", bold: true }); else note("w", [" ", " "], { size: 13 }); chips("lg", [g.t(["còn rút", "drawing"]), g.t(["dừng, tốt", "stop, good"]), g.t(["dừng, quá n", "stop, over n"])], (v, i) => ["g0", "g2", "red"][i], { size: 12, h: 23 }); }
    if (st.done) ans([ae.replace(".", ","), ae]);
    g.text("floor", 0, y, "");
  },
};
