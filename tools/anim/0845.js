const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 845, Longest Mountain in Array. Stand at a left foot, climb while it goes up, walk down while it goes down. The right foot is the next possible left foot, so nothing in between is ever looked at again. Viewers play, pause, step or scrub, switch language, change speed and try random up to twelve heights.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 4, 2, 2, 3, 6, 9, 7, 8, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 4, 7, 3, 2, 5]] },
    ex1: { name: ["Đỉnh phẳng thì không tính", "A flat top does not count"], input: [[0, 1, 2, 2, 1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 12); let v = r(1, 8); return [arr(n, () => { v = Math.max(0, Math.min(12, v + r(-3, 3))); return v; })];
  },
  code: [
    ["chân = 0, dài nhất = 0", "base = 0, best = 0"],
    ["chừng nào chân < n:", "while base < n:"],
    ["    cuối = chân,     leo hết dốc lên", "    end = base,     climb as far as it goes up"],
    ["    có leo và có dốc xuống:     đi hết dốc xuống,     xét cuối − chân + 1", "    climbed and it goes down:     walk all the way down,     consider end − base + 1"],
    ["    chân = cuối     (không đi được thì chân + 1)", "    base = end     (or base + 1 if stuck)"],
    ["trả về dài nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 14, S = []; let answer = 0, bs = null, b = 0; while (b < n) { let e = b; while (e + 1 < n && A[e] < A[e + 1]) e++; const pk = e; let m = false; if (pk > b) { while (e + 1 < n && A[e] > A[e + 1]) e++; m = e > pk; if (m && e - b + 1 > answer) { answer = e - b + 1; bs = [b, e, pk]; } } if (sm) { if (pk === b) { const L = S.at(-1); if (L && L.no) L.e = b; else S.push({ no: 1, b, e: b, best: bs }); } else S.push({ b, pk, e, m, best: bs, len: e - b + 1 }); } b = Math.max(e, b + 1); } const pc = []; for (let i = 1; i + 1 < n; i++) if (A[i] > A[i - 1] && A[i] > A[i + 1]) pc.push(i); const wk = (() => { let c = 0; for (let i = 0; i < n; i++) { let l = i, q = i; while (l > 0 && A[l - 1] < A[l]) { l--; c++; } while (q + 1 < n && A[q + 1] < A[q]) { q++; c++; } } return c; })();
    push(0, ["Ngọn núi dài nhất", "The longest mountain"], ["Một ngọn núi là một đoạn liền <b>tăng hẳn lên đỉnh rồi giảm hẳn xuống</b>, dài ít nhất 3 số. Dài nhất là bao nhiêu? Không có thì trả về 0.", "A mountain is a stretch that goes <b>strictly up to a peak, then strictly down</b>, at least 3 numbers long. How long is the longest? 0 if there is none."], {});
    push(0, bs ? [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`] : ["Không có núi nào", "There is no mountain"], bs ? [`Từ vị trí ${num(bs[0])} tới ${num(bs[1])}, đỉnh ở ${num(bs[2])}.`, `From index ${numE(bs[0])} to ${numE(bs[1])}, the peak at ${numE(bs[2])}.`] : ["Phải vừa có dốc lên vừa có dốc xuống, và không có chỗ phẳng.", "It needs a way up and a way down with nothing flat."], { best: bs });
    push(1, ["Thử từng chỗ làm đỉnh rồi lan hai bên?", "Try every place as the peak?"], [`Ở đây mất ${num(wk)} bước lan. Nhưng mảng tăng dần 10.000 số thì chỗ nào cũng lan về tận đầu: <b>50 triệu</b> bước.`, `That takes ${numE(wk)} step${es(wk)} here. But with 10,000 rising numbers every place walks back to the start: <b>50 million</b> steps.`], { pc });
    push(2, ["Hai núi kề nhau chỉ chung một chân", "Neighbouring mountains share only a foot"], ["Đi hết một ngọn núi rồi thì ngọn tiếp theo <b>sớm nhất cũng bắt đầu ở chân phải</b> của nó. Vậy cứ leo, xuống, rồi đi tiếp từ đó, không phải quay lại.", "After one mountain the next can <b>start no earlier than its right foot</b>. So climb, walk down and go on from there, never back."], { lines: [0] });
    if (sm) S.forEach((t) => push(2, t.no ? [t.e > t.b ? `Vị trí ${t.b} tới ${t.e}: không leo được` : `Vị trí ${t.b}: không leo được`, t.e > t.b ? `Indices ${t.b} to ${t.e}: no way up` : `Index ${t.b}: no way up`] : t.m ? [`Leo tới ${A[t.pk]}, xuống tới ${A[t.e]}: dài ${t.len}`, `Up to ${A[t.pk]}, down to ${A[t.e]}: length ${t.len}`] : [`Leo tới ${A[t.pk]} nhưng không có dốc xuống`, `Up to ${A[t.pk]} but no way down`], t.no ? [t.e >= n - 1 ? "Số kế tiếp không lớn hơn, hoặc đã hết mảng." : "Số kế tiếp không lớn hơn, bước sang phải.", t.e >= n - 1 ? "The next number is not larger, or the array ends." : "The next number is not larger, step right."] : t.m ? [`Dài nhất tới giờ: <b>${t.best[1] - t.best[0] + 1}</b>. Chân phải ở vị trí ${t.e} là chân trái kế tiếp.`, `Longest so far: <b>${t.best[1] - t.best[0] + 1}</b>. The right foot at index ${t.e} is the next left foot.`] : [t.e < n - 1 ? "Gặp chỗ phẳng nên không thành núi." : "Hết mảng nên không thành núi.", t.e < n - 1 ? "It is flat there, so no mountain." : "The array ends, so no mountain."], { t, best: t.best, lines: t.no ? [1, 2, 4] : t.m ? [1, 2, 3, 4] : [1, 2, 4] })); else push(2, ["Leo, xuống, đi tiếp", "Up, down, go on"], [`${num(pc.length)} chỗ cao hơn hai bên.`, `${numE(pc.length)} place${es(pc.length)} higher than both sides.`], { lines: [1, 2, 3, 4] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Chân chỉ đi về phía trước: <b>O(n)</b>, bộ nhớ O(1).", "The foot only moves forward: <b>O(n)</b> time, O(1) memory."], ["Các đoạn cần tìm <b>gần như không chồng lên nhau</b> thì xong đoạn này nhảy thẳng tới đoạn sau.", "When the stretches you look for <b>barely overlap</b>, jump from one straight to the next."], { best: bs });
    return { answer, steps, A: sm ? A : [], sm, answer };
  },

  draw(st, g, { A, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const t = st.t, bs = st.best, b = bars("a", A, 130, (v, i) => { if (t) { if (t.no) return i >= t.b && i <= t.e ? "soft!" : ""; if (i >= t.b && i <= t.e) return i === t.pk ? "g1!" : i < t.pk ? (t.m ? "g0" : "red") : "g3"; return ""; } if (st.pc) return st.pc.includes(i) ? "g1!" : ""; if (bs && i >= bs[0] && i <= bs[1]) return i === bs[2] ? "g2!" : "g2"; return ""; }, { max: 34, idx: true }); y += 6; const yy = y + 4; if (bs) { const x1 = b.X(bs[0]), x2 = b.X(bs[1]); g.line("bs", x1 - 8, yy, x2 + 8, yy, { c: "g2", w: 3.5 }); g.text("bt", (x1 + x2) / 2, yy + 15, [`dài nhất: ${bs[1] - bs[0] + 1}`, `longest: ${bs[1] - bs[0] + 1}`], { size: 13.5, bold: true, c: "g2" }); } else g.text("bt", W / 2, yy + 15, ["dài nhất: 0", "longest: 0"], { size: 13.5, c: "soft" }); y = yy + 30; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
