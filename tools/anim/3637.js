const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3637, Trionic Array I. The turning points do not have to be guessed. Climb as far as possible, then go down as far as possible, then climb again; the array is trionic when each leg has at least one move and the walk reaches the end. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 5, 4, 2, 6]] },
    ex1: { name: ["Hai chỗ rẽ nhưng xuống trước", "Two turns, but down first"], input: [[5, 4, 3, 4, 5, 4]] },
    ex2: { name: ["Có hai số bằng nhau", "Two equal numbers"], input: [[1, 2, 2, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); if (Math.random() < 0.4) return [arr(n, () => r(1, 12))]; const p = r(1, n - 3), q = r(p + 1, n - 2), A = [r(2, 6)]; for (let i = 1; i < n; i++) A.push(A[i - 1] + (i <= p || i > q ? 1 : -1) * r(1, 3)); return [A];
  },
  code: [
    "i, n = 0, len(nums)",
    "while i + 1 < n and nums[i] < nums[i+1]: i += 1",
    "p = i",
    "while i + 1 < n and nums[i] > nums[i+1]: i += 1",
    "q = i",
    "while i + 1 < n and nums[i] < nums[i+1]: i += 1",
    "return 0 < p < q < n - 1 and i == n - 1",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sg = A.slice(1).map((v, i) => Math.sign(v - A[i])), answer = /^(\+)+(-)+(\+)+$/.test(sg.map((s) => (s > 0 ? "+" : s < 0 ? "-" : "0")).join("")), M = Array(n - 1).fill(-1), pairs = (n - 2) * (n - 3) / 2;
    push(0, ["Lên, xuống, rồi lại lên?", "Up, down, then up again?"], ["Cả mảng phải <b>tăng</b>, rồi <b>giảm</b>, rồi lại <b>tăng</b>. Mỗi đoạn có ít nhất một bước, và hai số bằng nhau thì không được tính là tăng hay giảm.", "The whole array must <b>rise</b>, then <b>fall</b>, then <b>rise</b> again. Each leg needs at least one move, and two equal numbers are neither a rise nor a fall."], { M: [...M], i: -1 });
    const why = answer ? 0 : sg[0] <= 0 ? 1 : 2;
    push(0, answer ? ["Đáp án: true", "The answer: true"] : ["Đáp án: false", "The answer: false"], [["Đủ ba đoạn lên, xuống, lên, đi hết cả mảng.", "Up, down, up: three legs that cover the whole array."], ["Bước đầu tiên không đi lên.", "The very first move does not go up."], ["Mảng không chia được thành đúng ba đoạn lên, xuống, lên.", "The array cannot be cut into exactly three legs: up, down, up."]][why], { M: [...M], i: -1, res: true });
    push(1, ["Thử mọi cặp chỗ rẽ?", "Try every pair of turning points?"], [`Ở đây có <b>${num(pairs)}</b> cặp, mỗi cặp lại phải dò cả mảng. Với 100 số là <b>4.753</b> cặp.`, `Here there ${pairs === 1 ? "is" : "are"} <b>${numE(pairs)}</b> pair${es(pairs)}, each needing a pass over the array. With 100 numbers it is <b>4,753</b> pairs.`], { M: [...M], i: -1 });
    push(1, ["Chỗ rẽ không cần đoán", "The turns need no guessing"], ["Đang lên thì phải <b>lên hết mức</b>: dừng sớm thì bước kế tiếp vẫn đi lên, không thể là đoạn xuống. Vậy chỉ cần đi một lượt.", "While rising, you must <b>rise as far as you can</b>: stop early and the next move still goes up, so it cannot start the fall. One walk is enough."], { M: [...M], i: -1 });
    let i = 0; const stop = [], nm = [["lên", "xuống", "lên lần hai"], ["rise", "fall", "second rise"]], ln = [[1], [3], [5]], wd = [["Lên", "Xuống", "Lên"], ["Up", "Down", "Up"]];
    for (let ph = 0; ph < 3; ph++) { const from = i, want = ph === 1 ? -1 : 1;
    while (i + 1 < n && sg[i] === want) { M[i] = ph; i++; push(2, [`${wd[0][ph]}: ${num(A[i - 1])} → ${num(A[i])}`, `${wd[1][ph]}: ${numE(A[i - 1])} → ${numE(A[i])}`], i - from === 1 ? [`Đoạn ${nm[0][ph]} đã có bước đầu tiên.`, `The ${nm[1][ph]} has its first move.`] : ["Đi tiếp.", "Keep going."], { M: [...M], i, ph, stop: [...stop], lines: ln[ph] }); }
    stop.push(i); const none = i === from, at = i === n - 1;
    if (ph < 2) push(2, none ? [`Không có bước ${nm[0][ph]} nào`, `No ${nm[1][ph]} at all`] : [`Hết đoạn ${nm[0][ph]}: ${"pq"[ph]} = ${i}`, `The ${nm[1][ph]} ends: ${"pq"[ph]} = ${i}`], [at ? "Đã tới cuối mảng, không còn chỗ cho đoạn sau." : `Tiếp theo ${num(A[i])} → ${num(A[i + 1])} ${sg[i] === 0 ? "là đứng yên" : sg[i] > 0 ? "là đi lên" : "là đi xuống"}${none ? ", nên đoạn này <b>trống</b>" : ""}.`, at ? "The array has ended, with no room for the next leg." : `Next, ${numE(A[i])} → ${numE(A[i + 1])} ${sg[i] === 0 ? "stays level" : sg[i] > 0 ? "goes up" : "goes down"}${none ? ", so this leg is <b>empty</b>" : ""}.`], { M: [...M], i, ph, stop: [...stop], miss: none, lines: [ph * 2 + 2] }); }
    const [p, q] = stop, end0 = i === n - 1, run = 0 < p && p < q && q < n - 1 && end0;
    if (run !== answer) throw new Error("recorded run differs from the pattern test");
    push(2, answer ? ["Đủ ba đoạn và tới cuối mảng", "Three legs, and the end is reached"] : !end0 ? [`Dừng ở ô ${i}, chưa tới cuối`, `Stopped at cell ${i}, short of the end`] : ["Tới cuối nhưng thiếu một đoạn", "At the end, but a leg is missing"], answer ? [`p = ${p}, q = ${q}, đi hết ${n} số.`, `p = ${p}, q = ${q}, and all ${n} numbers are covered.`] : [`${p === 0 ? "Đoạn lên đầu tiên cũng trống. " : ""}Trả về <b>false</b>.`, `${p === 0 ? "The first rise is empty as well. " : ""}Return <b>false</b>.`], { M: [...M], i, stop: [...stop], res: true, lines: [6] });
    end(answer ? ["<b>true</b>: lên, xuống, lên, đúng cả mảng.", "<b>true</b>: up, down, up across the whole array."] : ["<b>false</b>: không đúng dạng lên, xuống, lên.", "<b>false</b>: it is not an up, down, up shape."], ["Con trỏ i chỉ đi tới: <b>O(n)</b>. Bộ nhớ thêm O(1).", "The pointer i only moves forward: <b>O(n)</b>. Extra memory O(1)."], ["Kiểm tra hình dạng: đi <b>từng pha, hết mức</b>, rồi xem có tới cuối không. Bài 941 làm y như vậy với hai pha.", "To check a shape, walk <b>phase by phase, as far as it goes</b>, then see whether you reached the end. Problem 941 does the same with two phases."], { M: [...M], i, stop: [...stop], res: true, lines: [6] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lo = Math.min(...A), hi = Math.max(...A), c = Math.min(58, (W - 14) / n), H = 130, X = (i) => W / 2 + (i - (n - 1) / 2) * c, Y = (i) => 22 + (1 - (A[i] - lo) / Math.max(1, hi - lo)) * H, HUE = ["g0", "g1", "g3"], w = Math.min(38, c - 6);
    for (let i = 0; i + 1 < n; i++) { const m = st.M[i], bad = st.res && !answer && st.stop && i >= st.stop[2]; g.line("e" + i, X(i), Y(i), X(i + 1), Y(i + 1), { c: bad ? "red" : m < 0 ? "soft" : HUE[m], w: m < 0 && !bad ? 2 : 4.5, dash: m < 0 }); }
    A.forEach((v, i) => { const now = st.i === i && !st.done, end = st.stop && st.res && answer; g.box("a" + i, X(i), Y(i), w, 28, { t: String(v).replace("-", "−"), size: 16, bold: true, r: 7, ...look(end ? "g2#" : now ? (st.miss || st.res && !answer ? "red#" : "ink!") : "line") }); g.text("i" + i, X(i), H + 56, i, { size: 12.5, c: "soft" }); });
    y = H + 68;
    const S = st.stop || [], mk = [S[0], S[1]];
    mk.forEach((v, j) => { g.text("m" + j, v === undefined ? X(0) : X(v), y + 8 + (j && S[0] === S[1] ? 18 : 0), v === undefined ? "" : "pq"[j], { size: 15, bold: true, c: j ? "g3" : "g1" }); });
    y += S.length > 1 && S[0] === S[1] ? 38 : 20;
    [["lên", "up"], ["xuống", "down"], ["lên", "up"]].forEach((t, j) => g.box("ph" + j, W / 2 + (j - 1) * 92, y + 16, 84, 28, { t, size: 14, bold: true, r: 8, ...look(st.M.includes(j) ? HUE[j] + "#" : st.ph === j ? HUE[j] : "line~") }));
    y += 40;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
