const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 153, Find Minimum in Rotated Sorted Array. A rotated sorted array is two rising runs. Comparing the middle with the right end tells which run it is in, so half of the array is dropped each time. Viewers play, pause, step or scrub, switch language, change speed and try random rotated arrays of 3 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 11, 13, 15, 17, 2, 3, 5, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 5, 6, 7, 0, 1, 2]] },
    ex1: { name: ["Không bị xoay", "Not rotated"], input: [[11, 13, 15, 17]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 10), k = r(0, n - 1), A = []; let v = r(-5, 5); for (let i = 0; i < n; i++) { A.push(v); v += r(1, 5); } return [[...A.slice(k), ...A.slice(0, k)]];
  },
  code: [
    "lo, hi = 0, len(nums) - 1",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if nums[mid] > nums[hi]: lo = mid + 1",
    "    else: hi = mid",
    "return nums[lo]",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 12, S = [];
    let lo = 0, hi = n - 1; while (lo < hi) { const m = (lo + hi) >> 1, right = A[m] > A[hi]; S.push({ lo, hi, m, right }); if (right) lo = m + 1; else hi = m; }
    const answer = A[lo], at = lo; if (answer !== A.reduce((a, b) => Math.min(a, b))) throw new Error("differs from scanning");
    // The trap: comparing with the left end.
    let a = 0, b = n - 1; while (a < b) { const m = (a + b) >> 1; if (A[m] >= A[a]) a = m + 1; else b = m; }
    const bad = A[a] !== answer, cut = A.findIndex((v, i) => i && v < A[i - 1]);
    push(0, ["Tìm số nhỏ nhất trong mảng bị xoay", "Find the smallest in a rotated array"], ["Mảng vốn tăng dần, rồi một phần đầu bị <b>chuyển xuống cuối</b>. Phải tìm trong O(log n).", "The array was rising, then a front part was <b>moved to the end</b>. Find it in O(log n)."]);
    push(0, [`Nhỏ nhất: ${num(answer)}`, `The smallest is ${numE(answer)}`], cut > 0 ? ["Nó đứng ngay sau chỗ các số <b>tụt xuống</b>.", "It stands right after the place where the numbers <b>drop</b>."] : ["Mảng này không có chỗ tụt nên nó đứng đầu.", "This array has no drop, so it comes first."], { ans: at });
    push(1, ["So mid với đầu trái?", "Compare mid with the left end?"], bad ? [`Thấy mid lớn hơn đầu trái thì đi sang phải: ra <b>${num(A[a])}</b>, sai. Khi đoạn còn lại đã tăng đều, nó vẫn bỏ mất số nhỏ nhất.`, `Going right whenever mid is above the left end gives <b>${numE(A[a])}</b>, wrong. When what is left is already rising, it still drops the smallest.`] : ["Ở đây tình cờ đúng. Với 1, 2, 3 thì hỏng: 2 lớn hơn 1 nên đi sang phải, ra 3 thay vì <b>1</b>.", "It happens to work here. With 1, 2, 3 it fails: 2 is above 1, so it goes right and gives 3 instead of <b>1</b>."], bad ? { bad: a } : {});
    push(1, ["So với đầu phải thì luôn rõ", "The right end always tells"], cut > 0 ? ["Mảng là hai đoạn tăng, đoạn trước <b>cao hơn hẳn</b> đoạn sau. Lớn hơn đầu phải là thuộc đoạn trước; nhỏ hơn là thuộc đoạn sau.", "There are two rising runs, and the first is <b>entirely higher</b>. Above the right end means the first run, below it means the second."] : ["Chỉ có một đoạn tăng: mid luôn <b>nhỏ hơn đầu phải</b>, nên luôn đi sang trái, đúng hướng.", "There is one rising run: mid is always <b>below the right end</b>, so it always goes left, the right way."], { runs: cut > 0 ? cut : 0 });
    if (!toy) push(2, ["Chia đôi liên tục", "Keep halving"], [`${num(S.length)} lần so sánh.`, `${numE(S.length)} comparison${es(S.length)}.`], { lines: [1, 2, 3, 4] });
    else {
      push(2, n > 1 ? ["lo và hi ôm cả mảng", "lo and hi hold the whole array"] : ["Chỉ có một số", "There is only one number"], n > 1 ? ["Số nhỏ nhất luôn nằm giữa lo và hi, tính cả hai đầu.", "The smallest always lies from lo to hi, both ends included."] : ["Nó là đáp án luôn.", "It is the answer."], { lo: 0, hi: n - 1, lines: [0] });
      for (const q of S) { const x = A[q.m], e = A[q.hi]; push(2, q.right ? [`${num(x)} > ${num(e)}: bỏ bên trái`, `${numE(x)} > ${numE(e)}: drop the left`] : [`${num(x)} < ${num(e)}: bỏ bên phải`, `${numE(x)} < ${numE(e)}: drop the right`], q.right ? ["mid thuộc đoạn cao, chỗ tụt nằm <b>sau nó</b>. Bỏ cả mid.", "mid is in the high run, and the drop comes <b>after it</b>. Drop mid too."] : ["Từ mid tới hi tăng đều. <b>Giữ lại mid</b> vì nó có thể là số nhỏ nhất.", "From mid to hi it only rises. <b>Keep mid</b>, it may be the smallest."], { ...q, go: true, lines: q.right ? [1, 2, 3] : [1, 2, 4] }); }
      if (S.length) push(2, ["lo gặp hi", "lo meets hi"], [`Chỉ còn một số: <b>${num(answer)}</b>.`, `One number is left: <b>${numE(answer)}</b>.`], { lo: at, hi: at, ans: at, lines: [1, 5] });
    }
    end([`Số nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest: <b>${numE(answer)}</b>.`], ["Mỗi lần so bỏ được một nửa: <b>O(log n)</b>, thêm O(1) bộ nhớ.", "Each comparison drops half: <b>O(log n)</b>, with O(1) extra memory."], ["Tìm nhị phân không cần mảng sắp xếp hẳn, chỉ cần biết <b>nửa nào bỏ được</b>. Bài 33 và 154 cũng là mảng xoay.", "Binary search does not need a fully sorted array, only to know <b>which half can go</b>. Problems 33 and 154 use rotated arrays too."], { ans: at });
    return { answer, steps, A, n, toy };
  },

  draw(st, g, { A, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const neg = (v) => String(v).replace("-", "−");
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const mn = Math.min(...A), mx = Math.max(...A), H = 120, c = Math.min(50, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, tall = (v) => (mx === mn ? 60 : 16 + (v - mn) / (mx - mn) * (H - 16)), base = y + H + 14, live = st.lo !== undefined;
      A.forEach((v, i) => {
        const out = live && (i < st.lo || i > st.hi), drop = st.go && !out && (st.right ? i <= st.m : i > st.m);
        const s = i === st.ans ? "g2#" : i === st.bad ? "red#" : out ? "line-" : i === st.m ? "g1#" : drop ? "red" : st.runs ? (i < st.runs ? "g4" : "g0") : st.go && i === st.hi ? "g3" : "g0";
        g.box("b" + i, X(i), base - tall(v) / 2, c - 7, tall(v), { r: 3, ...look(s) });
        g.text("v" + i, X(i), base + 13, neg(v), { size: 14.5, bold: true, c: out ? "soft" : "ink", dim: out });
      });
      if (st.go) { const yy = base - tall(A[st.hi]); g.line("lv", X(st.lo) - c / 2, yy, X(st.hi) + c / 2, yy, { c: "g3", w: 2, dash: true, layer: 2 }); }
      if (live) { if (st.lo === st.hi) g.text("lo", X(st.lo), base + 33, "lo = hi", { size: 14, bold: true, c: "g3" }); else { g.text("lo", X(st.lo), base + 33, "lo", { size: 14, bold: true, c: "g3" }); g.text("hi", X(st.hi), base + 33, "hi", { size: 14, bold: true, c: "g3" }); } }
      if (st.go) g.text("mid", X(st.m), base + 50, "mid", { size: 14, bold: true, c: "g1" });
      y = base + 62;
      if (st.runs) note("k", ["ô liu: đoạn cao    xanh: đoạn thấp", "olive: high run    blue: low run"], { size: 13 });
      if (st.go) note("k", ["đường tím: mức của hi    đỏ: bị bỏ", "purple line: level of hi    red: dropped"], { size: 13 });
    }
    if (st.done) ans(neg(answer));
    g.text("floor", 0, y, "");
  },
};
