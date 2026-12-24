const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2334, Subarray With Elements Greater Than Varying Threshold. Only the smallest element of a stretch matters, so spread each number as far as it stays the smallest and test that one length. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a monotonic stack visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 5, 4, 1, 3], 7] },
    lc: { name: ["Năm số", "Five numbers"], input: [[1, 3, 4, 3, 1], 6] },
    none: { name: ["Không có đoạn nào", "No such stretch"], input: [[2, 1, 3, 1], 9] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); return [Array.from({ length: R(5, 7) }, () => R(1, 7)), R(5, 14)]; },
  code: [
    ["trái[i] = số nhỏ hơn gần nhất bên trái", "left[i] = nearest smaller on the left"],
    ["phải[i] = số nhỏ hơn gần nhất bên phải", "right[i] = nearest smaller on the right"],
    ["với mỗi i:", "for each i:"],
    ["    k = phải[i] − trái[i] − 1", "    k = right[i] − left[i] − 1"],
    ["    nếu số[i] · k > ngưỡng: return k", "    if nums[i] · k > threshold: return k"],
    ["return −1", "return −1"],
  ],

  record([A, T]) {
    const n = A.length, L = Array(n).fill(-1), R = Array(n).fill(n); let st = []; for (let i = 0; i < n; i++) { while (st.length && A[st.at(-1)] >= A[i]) st.pop(); if (st.length) L[i] = st.at(-1); st.push(i); } st = []; for (let i = n - 1; i >= 0; i--) { while (st.length && A[st.at(-1)] >= A[i]) st.pop(); if (st.length) R[i] = st.at(-1); st.push(i); } let ans = -1, at = -1; for (let i = 0; i < n && ans < 0; i++) if (A[i] * (R[i] - L[i] - 1) > T) { ans = R[i] - L[i] - 1; at = i; } const small = n <= 8 && A.every((x) => x <= 12);
    if (n <= 100) { const good = new Set(); for (let i = 0; i < n; i++) { let m = Infinity; for (let j = i; j < n; j++) { m = Math.min(m, A[j]); if (m * (j - i + 1) > T) good.add(j - i + 1); } } if (ans < 0 ? good.size : !good.has(ans)) throw new Error("checking every stretch disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), K = small ? { k: 0 } : {};
    push(0, ["Đoạn mà mọi số đều đủ lớn", "A stretch where all are big enough"], [`Tìm một đoạn dài k mà <b>mọi số trong đó đều lớn hơn ${f(T)} / k</b>. Trả về k, đoạn nào cũng được. Không có thì trả −1.`, `Find a stretch of length k where <b>every number is above ${e(T)} / k</b>. Return k for any such stretch, or −1 if there is none.`], {});
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], ["Đoạn càng dài thì yêu cầu <b>càng dễ</b>, nhưng lại dễ dính số nhỏ. Không biết nên dài bao nhiêu, mà thử hết thì tốn <b>n² đoạn</b>.", "Longer stretches ask for <b>less</b>, but pick up small numbers. The right length is unclear, and trying them all is <b>n² stretches</b>."], {});
    push(2, ["Chỉ số nhỏ nhất quyết định", "Only the smallest decides"], ["Mọi số đều đạt khi <b>số nhỏ nhất × k > ngưỡng</b>. Vậy với mỗi số, kéo đoạn ra <b>xa nhất có thể</b> mà nó vẫn là nhỏ nhất.", "All pass exactly when <b>smallest × k > threshold</b>. So for each number, stretch <b>as far as possible</b> while it stays the smallest."], { lines: [0, 1, 4] });
    if (small) for (let i = 0; i <= (at < 0 ? n - 1 : at); i++) { const k = R[i] - L[i] - 1, ok = A[i] * k > T; push(2, [`Số ${A[i]}: kéo dài được ${k}`, `Number ${A[i]}: stretches to ${k}`], ok ? [`<b>Vượt ngưỡng ${T}</b>. Dừng ngay ở đây.`, `<b>Above the threshold ${T}</b>. Stop right here.`] : [k === n ? "Kéo được <b>hết cả dãy</b>, nhưng chưa vượt ngưỡng." : `Bị chặn bởi <b>số nhỏ hơn</b>, và chưa vượt ngưỡng ${T}.`, k === n ? "It covers <b>the whole array</b>, but is not above the threshold." : `Stopped by a <b>smaller number</b>, and not above ${T}.`], { i, l: L[i], r: R[i], k: i + 1, ok, calc: [{ t: `${A[i]} × ${k} = ${A[i] * k} ${ok ? ">" : "≤"} ${T}`, c: ok ? "g2" : "red" }], lines: ok ? [2, 3, 4] : [2, 3] }); }
    else push(2, ["Ngăn xếp tìm hai đầu", "A stack finds both ends"], ["Hai lượt quét cho biết <b>số nhỏ hơn gần nhất</b> ở mỗi bên của mọi số.", "Two passes give the <b>nearest smaller number</b> on each side of every element."], { lines: [0, 1, 2, 3, 4] });
    const F = small ? { k: at < 0 ? n : at + 1, end: true, ...(at < 0 ? {} : { i: at, l: L[at], r: R[at], ok: true }) } : {}; push(3, ans < 0 ? ["Kết quả: −1", "Result: −1"] : [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], ans < 0 ? ["Không số nào <b>vượt được ngưỡng</b>.", "No number <b>gets above the threshold</b>."] : [`Đoạn dài ${f(ans)} có số nhỏ nhất là <b>${f(A[at])}</b>. Bài này có thể có <b>nhiều đáp án đúng</b>.`, `The stretch of length ${e(ans)} has smallest number <b>${e(A[at])}</b>. This problem may have <b>several right answers</b>.`], { ...F, lines: ans < 0 ? [5] : [4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào và ra ngăn xếp <b>một lần</b>: O(n).", "Every number enters and leaves the stack <b>once</b>: O(n)."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Điều kiện cho <b>mọi phần tử</b> thường gói gọn ở <b>phần tử nhỏ nhất</b>. Rồi hỏi: nó làm nhỏ nhất được tới đâu?", "A condition on <b>every element</b> usually rests on <b>the smallest</b>. Then ask: how far does it stay smallest?"], F);
    return { answer: ans, steps, A, T, n, L, R, small };
  },

  draw(st, g, { A, T, n, L, R, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 56, u = Math.min(74, (W - lab - 6) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, Y = 142, h = 104 / Math.max(...A), on = st.i !== undefined; if (on) { const a = X(st.l + 1) - u / 2 + 1, b = X(st.r - 1) + u / 2 - 1; g.box("sp", (a + b) / 2, Y - 50, b - a, 120, { c: st.ok ? "g2" : "g3", fill: "none", dash: true, r: 8, layer: 0 }); }
    A.forEach((v, i) => { const me = on && i === st.i, ins = on && i > st.l && i < st.r, bl = on && (i === st.l || i === st.r); g.box("b" + i, X(i), Y - (v * h) / 2, u - 16, v * h, { c: me ? (st.ok ? "g2" : "g3") : bl ? "red" : ins || !on ? "g0" : "line", fill: me ? "solid" : ins || !on || bl ? "tint" : "pane", r: 4 }); g.text("n" + i, X(i), Y + 24, String(v), { size: 17, bold: true, c: me ? (st.ok ? "g2" : "g3") : bl ? "red" : "ink" }); }); g.text("l0", x0 - 8, Y + 24, ["số", "nums"], { size: 14, a: "end" }); g.text("l1", x0 - 8, Y + 58, ["số × k", "× k"], { size: 14, a: "end", c: "g2" }); A.forEach((v, i) => { const z = st.k && i < st.k, w = v * (R[i] - L[i] - 1), ok = w > T; g.box("p" + i, X(i), Y + 58, u - 10, 30, { t: z ? String(w) : "", size: 16, bold: true, c: z ? (ok ? "g2" : "soft") : "line", fill: z && ok ? "tint" : "pane", on: z && ok, r: 5 }); }); g.text("t", W / 2, Y + 96, [`cần lớn hơn ${T}`, `must be above ${T}`], { size: 15 }); g.text("floor", 0, Y + 114, "");
  },
};
