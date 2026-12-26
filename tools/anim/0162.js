const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 162, Find Peak Element. Standing in the middle, look at the next number. The uphill side always holds a peak, so the other half can be dropped. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 4, 2, 6, 8, 7, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 3, 5, 6, 4]] },
    ex1: { name: ["Chỉ có đi xuống", "Downhill all the way"], input: [[9, 7, 6, 4, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 10), A = [r(1, 12)]; while (A.length < n) { const v = r(1, 12); if (v !== A.at(-1)) A.push(v); } return [A];
  },
  code: [
    "lo, hi = 0, len(nums) - 1",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if nums[mid] < nums[mid + 1]: lo = mid + 1",
    "    else: hi = mid",
    "return lo",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, toy = n <= 12 && A.every((v) => Math.abs(v) < 1000), S = [], at = (i) => (i < 0 || i >= n ? -Infinity : A[i]);
    let lo = 0, hi = n - 1; while (lo < hi) { const m = (lo + hi) >> 1, up = A[m] < A[m + 1]; S.push({ lo, hi, m, up }); if (up) lo = m + 1; else hi = m; }
    const answer = lo, peaks = A.map((_, i) => i).filter((i) => A[i] > at(i - 1) && A[i] > at(i + 1));
    if (!peaks.includes(answer)) throw new Error("not a peak");
    const list = peaks.slice(0, 6).join(", ") + (peaks.length > 6 ? ", …" : ""), many = peaks.length > 1;
    push(0, ["Tìm một đỉnh", "Find a peak"], ["Đỉnh là số <b>lớn hơn cả hai số kề nó</b>. Ngoài mảng coi như âm vô cùng. Trả về vị trí, trong O(log n).", "A peak is <b>larger than both neighbours</b>. Outside the array counts as minus infinity. Return its position, in O(log n)."]);
    push(0, many ? [`Có ${num(peaks.length)} đỉnh, đỉnh nào cũng được`, `There are ${numE(peaks.length)} peaks, any will do`] : [`Đỉnh duy nhất ở vị trí ${num(answer)}`, `The only peak is at ${numE(answer)}`], many ? [`Các vị trí ${list} đều là đáp án đúng.`, `Positions ${list} are all right answers.`] : [`Số ${num(A[answer])} lớn hơn các số kề nó.`, `${numE(A[answer])} is larger than its neighbours.`], { peaks });
    push(1, ["Tìm số lớn nhất?", "Look for the largest number?"], ["Nó chắc chắn là đỉnh, nhưng phải xem <b>mọi số</b>. Với 1.000 số là 1.000 lần xem, trong khi O(log n) chỉ cần khoảng <b>10</b>.", "It is surely a peak, but that means looking at <b>every number</b>. For 1,000 numbers that is 1,000 looks, while O(log n) needs about <b>10</b>."], { all: true });
    push(1, ["Cứ leo dốc là gặp đỉnh", "Walk uphill and you reach a peak"], ["Mảng không sắp xếp vẫn bỏ được một nửa. Phía đang <b>lên dốc</b> luôn có đỉnh: hoặc dốc đổi chiều, hoặc lên tới tận mép.", "Half can go even without sorting. The <b>uphill</b> side always has a peak: either the slope turns, or it climbs to the very edge."]);
    if (!toy) push(2, ["Chia đôi liên tục", "Keep halving"], [`${num(S.length)} lần so sánh.`, `${numE(S.length)} comparison${es(S.length)}.`], { lines: [1, 2, 3, 4] });
    else {
      push(2, n > 1 ? ["lo và hi ôm cả mảng", "lo and hi hold the whole array"] : ["Chỉ có một số", "There is only one number"], n > 1 ? ["Giữa lo và hi luôn có ít nhất một đỉnh.", "There is always at least one peak from lo to hi."] : ["Nó là đỉnh luôn.", "It is the peak."], { lo: 0, hi: n - 1, lines: [0] });
      for (const q of S) { const a = A[q.m], b = A[q.m + 1]; push(2, q.up ? [`${num(a)} < ${num(b)}: lên dốc, đi sang phải`, `${numE(a)} < ${numE(b)}: uphill, go right`] : [`${num(a)} > ${num(b)}: xuống dốc, đi sang trái`, `${numE(a)} > ${numE(b)}: downhill, go left`], q.up ? ["Bên phải chắc chắn có đỉnh. mid <b>không phải đỉnh</b> nên bỏ luôn.", "The right side surely has a peak. mid is <b>not a peak</b>, so it goes too."] : ["Từ mid về bên trái chắc chắn có đỉnh. <b>Giữ lại mid</b> vì nó có thể là đỉnh.", "From mid to the left there is surely a peak. <b>Keep mid</b>, it may be the one."], { ...q, go: true, lines: q.up ? [1, 2, 3] : [1, 2, 4] }); }
      if (S.length) push(2, ["lo gặp hi", "lo meets hi"], [`Chỉ còn vị trí <b>${num(answer)}</b>, nên đỉnh ở đó.`, `Only position <b>${numE(answer)}</b> is left, so the peak is there.`], { lo: answer, hi: answer, peaks: [answer], lines: [1, 5] });
    }
    end([`Vị trí <b>${num(answer)}</b>, có giá trị ${num(A[answer])}.`, `Position <b>${numE(answer)}</b>, with the value ${numE(A[answer])}.`], ["Mỗi lần so bỏ được một nửa: <b>O(log n)</b>, thêm O(1) bộ nhớ.", "Each comparison drops half: <b>O(log n)</b>, with O(1) extra memory."], ["Tìm nhị phân cần một nửa <b>chắc chắn có đáp án</b>, không cần mảng sắp xếp. Bài 852 là trường hợp chỉ có một đỉnh.", "Binary search needs a half that <b>surely holds an answer</b>, not a sorted array. Problem 852 is the case with a single peak."], { peaks: [answer] });
    return { answer, steps, A, n, toy };
  },

  draw(st, g, { A, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const neg = (v) => String(v).replace("-", "−");
    if (!toy) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else {
      const mn = Math.min(...A), mx = Math.max(...A), H = 120, c = Math.min(50, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, tall = (v) => (mx === mn ? 60 : 16 + (v - mn) / (mx - mn) * (H - 16)), base = y + H + 26, live = st.lo !== undefined;
      A.forEach((v, i) => {
        const out = live && (i < st.lo || i > st.hi), drop = st.go && !out && (st.up ? i <= st.m : i > st.m);
        const s = st.peaks && st.peaks.includes(i) ? "g2#" : out ? "line-" : st.all ? "red" : i === st.m ? "g1#" : drop ? "red" : "g0";
        g.box("b" + i, X(i), base - tall(v) / 2, c - 7, tall(v), { r: 3, ...look(s) });
        g.text("v" + i, X(i), base + 13, neg(v), { size: 14.5, bold: true, c: out ? "soft" : "ink", dim: out });
        g.text("i" + i, X(i), base + 30, i, { size: 12.5, dim: out });
      });
      if (st.go) g.line("sl", X(st.m), base - tall(A[st.m]) - 9, X(st.m + 1), base - tall(A[st.m + 1]) - 9, { c: "g1", w: 3, arrow: true, layer: 2, bend: 6 + Math.abs(tall(A[st.m]) - tall(A[st.m + 1])) * .3 });
      if (live) { if (st.lo === st.hi) g.text("lo", X(st.lo), base + 49, "lo = hi", { size: 14, bold: true, c: "g3" }); else { g.text("lo", X(st.lo), base + 49, "lo", { size: 14, bold: true, c: "g3" }); g.text("hi", X(st.hi), base + 49, "hi", { size: 14, bold: true, c: "g3" }); } }
      if (st.go) g.text("mid", X(st.m), base + 66, "mid", { size: 14, bold: true, c: "g1" });
      y = base + 78;
      if (st.go) note("k", ["mũi tên: dốc từ mid    đỏ: bị bỏ", "arrow: slope from mid    red: dropped"], { size: 13 });
    }
    if (st.done) ans([`vị trí ${answer}`, `position ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
