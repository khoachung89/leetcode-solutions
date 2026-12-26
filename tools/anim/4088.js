const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4088, Difference Between Peaks and Valleys. Each inner position is compared with its two neighbours: add it if it is a strict peak, subtract it if it is a strict valley. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 numbers, negatives included.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 3, 3, -2, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 2, 4, 1, 3, 0]] },
    ex1: { name: ["Chỉ đi lên", "Only going up"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(-5, 9))];
  },
  code: [
    "result = 0",
    "for i in range(1, n - 1):",
    "    x, left, right = nums[i], nums[i-1], nums[i+1]",
    "    if x > left and x > right:",
    "        result += x",
    "    elif x < left and x < right:",
    "        result -= x",
    "return result",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, m = (x) => String(x).replace("-", "−"), K = A.map((v, i) => (i < 1 || i > n - 2 ? 0 : v > A[i - 1] && v > A[i + 1] ? 1 : v < A[i - 1] && v < A[i + 1] ? -1 : 0)), answer = K.reduce((s, k, i) => s + k * A[i], 0) + 0;
    { let up = 0, dn = 0; for (let i = 1; i < n - 1; i++) { const l = Math.max(A[i - 1], A[i + 1]), h = Math.min(A[i - 1], A[i + 1]); if (A[i] > l) up += A[i]; if (A[i] < h) dn += A[i]; } if (up - dn !== answer) throw new Error("recorded run differs from peaks minus valleys"); }
    const E = A.map((v, i) => { const N = [A[i - 1], A[i + 1]].filter((x) => x !== undefined); return N.every((x) => v > x) ? 1 : N.every((x) => v < x) ? -1 : 0; }), edge = E.reduce((s, k, i) => s + k * A[i], 0), pk = A.filter((_, i) => K[i] > 0), vl = A.filter((_, i) => K[i] < 0), par = (x) => (x < 0 ? `(${m(x)})` : m(x)), f = pk.concat(vl).length ? (pk.map(par).join(" + ") || "0") + vl.map((x) => " − " + par(x)).join("") : "0";
    push(0, ["Tổng các đỉnh trừ tổng các đáy", "Sum of peaks minus sum of valleys"], ["<b>Đỉnh</b> lớn hơn hẳn cả hai số sát bên. <b>Đáy</b> nhỏ hơn hẳn cả hai. Hai đầu mảng <b>không tính</b>.", "A <b>peak</b> is strictly greater than both numbers beside it. A <b>valley</b> is strictly smaller than both. The two ends <b>never count</b>."], { f: 0 });
    push(0, [`Kết quả là ${m(answer)}`, `The result is ${m(answer)}`], sm && pk.concat(vl).length ? [`${f} = <b>${m(answer)}</b>. Xanh là đỉnh, tím là đáy.`, `${f} = <b>${m(answer)}</b>. Green is a peak, purple a valley.`] : pk.concat(vl).length ? ["Cộng các đỉnh, trừ các đáy.", "Add the peaks, subtract the valleys."] : ["Không có đỉnh hay đáy nào.", "There are no peaks and no valleys."], { f: n });
    push(1, edge !== answer ? [`Tính cả hai đầu mảng thì ra ${m(edge)}, sai`, `Counting the two ends gives ${m(edge)}, wrong`] : ["Hai đầu mảng và chỗ bằng nhau", "The two ends and the ties"], ["Hai đầu chỉ có <b>một</b> số sát bên nên không bao giờ là đỉnh hay đáy. Hai số <b>bằng nhau</b> cạnh nhau cũng không.", "The ends have just <b>one</b> number beside them, so they are never peaks or valleys. Neither are two <b>equal</b> neighbours."], { f: 0, ends: 1 });
    push(1, ["Gặp đâu cộng hoặc trừ luôn", "Add or subtract on the spot"], ["Mỗi chỗ chỉ cần nhìn <b>hai số sát bên</b>, và không thể vừa là đỉnh vừa là đáy. Nhớ: trừ một đáy <b>âm</b> thì kết quả <b>tăng</b>.", "Each place only needs <b>the two numbers beside it</b>, and it cannot be both. Note: subtracting a <b>negative</b> valley makes the result <b>grow</b>."], { f: 0, lines: [0] });
    let s = 0; for (let i = 1; i < n - 1; i++) { const v = A[i], l = A[i - 1], q = A[i + 1], k = K[i]; s += k * v; push(2, k > 0 ? [`${m(v)} là đỉnh: cộng ${m(v)}`, `${m(v)} is a peak: add ${m(v)}`] : k < 0 ? [`${m(v)} là đáy: trừ ${m(v)}`, `${m(v)} is a valley: subtract ${m(v)}`] : [`${m(v)}: không phải đỉnh hay đáy`, `${m(v)}: neither`], k > 0 ? [`Lớn hơn cả ${m(l)} và ${m(q)}.`, `Greater than both ${m(l)} and ${m(q)}.`] : k < 0 ? [`Nhỏ hơn cả ${m(l)} và ${m(q)}.` + (v < 0 ? " Trừ số âm nên kết quả <b>tăng</b>." : ""), `Smaller than both ${m(l)} and ${m(q)}.` + (v < 0 ? " Subtracting a negative makes the result <b>grow</b>." : "")] : v === l || v === q ? [`Bằng số ${m(v)} sát bên, không hơn hẳn cũng không kém hẳn.`, `It equals the ${m(v)} beside it, so it is not strictly above or below.`] : [`Nằm giữa ${m(l)} và ${m(q)}, đang ${l < q ? "đi lên" : "đi xuống"}.`, `It lies between ${m(l)} and ${m(q)}, on the way ${l < q ? "up" : "down"}.`], { i, f: i + 1, lines: k > 0 ? [2, 3, 4] : k < 0 ? [2, 3, 5, 6] : [2, 3, 5], calc: [{ c: "g2", t: [`kết quả <strong>${m(s)}</strong>`, `result <strong>${m(s)}</strong>`] }] }); }
    end([sm ? `${f} = <b>${m(answer)}</b>.` : `Kết quả là <b>${m(answer)}</b>.`, sm ? `${f} = <b>${m(answer)}</b>.` : `The result is <b>${m(answer)}</b>.`], ["Một lượt duyệt: <b>O(n)</b>, không thêm bộ nhớ.", "One pass: <b>O(n)</b>, no extra memory."], ["Bài về đỉnh và đáy: luôn hỏi <b>hai đầu mảng</b> và <b>số bằng nhau</b> được tính thế nào.", "With peaks and valleys, always ask how <b>the ends</b> and <b>equal numbers</b> are treated."], { f: n, lines: [7] });
    return { answer, steps, A, n, sm, K, V: A.map(m), am: m(answer) };
  },

  draw(st, g, { A, n, sm, K, V, am }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    const lo = Math.min(...A), hi = Math.max(...A), c = Math.min(62, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, Y = (v) => 28 + (hi === lo ? 0.5 : (hi - v) / (hi - lo)) * 140, rr = Math.min(18, c / 2 - 2);
    for (let i = 1; i < n; i++) { const on = i === st.i || i - 1 === st.i; g.line("l" + i, X(i - 1), Y(A[i - 1]), X(i), Y(A[i]), { c: on ? "g1" : "soft", w: on ? 3.4 : 2 }); }
    A.forEach((v, i) => { const k = i < st.f ? K[i] : 0, now = i === st.i, end = i === 0 || i === n - 1; g.box("n" + i, X(i), Y(v), 2 * rr, 2 * rr, { t: V[i], size: 16, bold: true, r: rr, c: k > 0 ? "g2" : k < 0 ? "g3" : now ? "g1" : st.ends && end ? "red" : end || i < st.f ? "soft" : "g0", fill: k || now || (st.ends && end) ? "solid" : "tint", on: now }); g.text("i" + i, X(i), 204, i, { size: 12.5 }); });
    y = 218; note("lg", st.ends ? ["đỏ: hai đầu, không xét", "red: the two ends, never checked"] : st.f ? ["xanh: đỉnh (cộng), tím: đáy (trừ)", "green: peak (add), purple: valley (subtract)"] : ["số bên dưới là vị trí", "the numbers below are positions"], { size: 13.5 }); }
    if (st.done) ans(am);
    g.text("floor", 0, y, "");
  },
};
