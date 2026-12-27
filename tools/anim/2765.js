const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2765, Longest Alternating Subarray. Follow each run of differences +1, −1, +1 as far as it goes, then restart from its last element, because that element may open the next run. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 2, 3, 2, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 4, 3, 4]] },
    ex1: { name: ["Không có bước +1", "No step of +1"], input: [[7, 5, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let v = r(2, 5); return [arr(r(4, 9), () => { const k = v; v = Math.max(1, v + [1, 1, -1, -1, 1, -1, 0, 2][r(0, 7)]); return k; })];
  },
  code: [
    "best = -1,  i = 0",
    "while i < n - 1:",
    "    if nums[i + 1] - nums[i] != 1:",
    "        i += 1;  continue",
    "    j = i + 1",
    "    while next step is the opposite sign:",
    "        j += 1",
    "    best = max(best, j - i + 1)",
    "    i = j",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = (k) => A[k + 1] - A[k], sg = (x) => (x > 0 ? "+" + num(x) : num(x)), sgE = (x) => (x > 0 ? "+" + numE(x) : numE(x));
    let brute = -1, bw = null; for (let a = 0; a < n; a++) for (let b = a + 1; b < n && D(b - 1) === ((b - a) % 2 ? 1 : -1); b++) if (b - a + 1 > brute) { brute = b - a + 1; bw = [a, b]; }
    let sk = -1, r0 = null; for (let i = 0; i < n - 1;) { if (D(i) !== 1) { i++; continue; } let j = i + 1; while (j + 1 < n && D(j) === ((j - i) % 2 ? -1 : 1)) j++; sk = Math.max(sk, j - i + 1); if (!r0 && j < n - 1) r0 = [i, j]; i = j + 1; }
    const answer = brute;
    push(0, ["Đoạn nhảy +1, −1, +1, … dài nhất", "The longest +1, −1, +1, … run"], ["Các số phải liền nhau, bước đầu tiên là <b>+1</b>, rồi −1, +1 xen kẽ. Không có đoạn nào thì trả về −1.", "The numbers must be neighbours. The first step is <b>+1</b>, then −1, +1 in turn. If there is no such run, return −1."]);
    push(0, answer > 0 ? [`Dài nhất: ${answer} số`, `The longest has ${answer} numbers`] : ["Không có đoạn nào: −1", "No run at all: −1"], answer > 0 ? [`${A.slice(bw[0], bw[1] + 1).slice(0, 10).map(num).join(", ")}${answer > 10 ? ", …" : ""}.`, `${A.slice(bw[0], bw[1] + 1).slice(0, 10).map(numE).join(", ")}${answer > 10 ? ", …" : ""}.`] : ["Không chỗ nào tăng đúng 1.", "Nowhere does it go up by exactly 1."], { bw });
    push(1, ["Đứt đoạn thì bỏ cả đoạn cũ?", "When a run breaks, skip all of it?"], sk !== answer ? [`Nhảy hẳn qua đoạn cũ thì chỉ tìm được <b>${sk}</b>. <b>Sai</b>: số cuối của đoạn cũ cũng là số đầu của đoạn mới.`, `Jumping past the old run finds only <b>${sk}</b>. <b>Wrong</b>: the last number of the old run also opens the new one.`] : ["Mảng này không lộ lỗi, nhưng với 1, 2, 1, 2, 3, 2, 3, 2 thì sót: số cuối của đoạn cũ có thể <b>mở đầu đoạn mới</b>.", "This array hides the bug, but 1, 2, 1, 2, 3, 2, 3, 2 shows it: the last number of a run may <b>open the next one</b>."], { r0, c: "red#" });
    push(1, ["Bắt đầu lại từ số cuối", "Restart from the last number"], ["Các chỗ ở giữa chỉ cho <b>đuôi ngắn hơn</b> của đoạn cũ, khỏi thử. Chỉ số cuối là còn hy vọng.", "Places in the middle only give a <b>shorter tail</b> of the old run, so skip them. Only the last number is worth a try."], { r0, c: "g1#" });
    let best = -1, i = 0;
    push(2, ["Chưa có đoạn nào", "No run yet"], ["Đặt best = −1. Số nhỏ phía trên là bước nhảy giữa hai số cạnh nhau.", "Set best = −1. The small numbers on top are the steps between neighbours."], { i: 0, best, d: 1, lines: [0] });
    while (i < n - 1) {
      if (D(i) !== 1) { push(2, [`Bước ${sg(D(i))}, không phải +1`, `A step of ${sgE(D(i))}, not +1`], [`Đoạn không thể mở đầu ở số ${num(A[i])} này. Đi tiếp.`, `No run can open at this ${numE(A[i])}. Move on.`], { i, best, d: 1, no: i, lines: [1, 2, 3] }); i++; continue; }
      let j = i + 1; push(2, [`Bước +1: mở đoạn ở số ${num(A[i])}`, `A step of +1: a run opens at ${numE(A[i])}`], [`${num(A[i])} → ${num(A[j])}. Bước sau phải là −1.`, `${numE(A[i])} → ${numE(A[j])}. The next step must be −1.`], { i, j, best, d: 1, lines: [4] });
      while (j + 1 < n && D(j) === ((j - i) % 2 ? -1 : 1)) { const s = D(j); j++; push(2, [`Bước ${sg(s)}: nối dài thành ${j - i + 1}`, `A step of ${sgE(s)}: now ${j - i + 1} long`], [`Đúng dấu cần có. Bước sau phải là ${s > 0 ? "−1" : "+1"}.`, `The sign we need. The next step must be ${s > 0 ? "−1" : "+1"}.`], { i, j, best, d: 1, lines: [5, 6] }); }
      const len = j - i + 1, up = len > best; best = Math.max(best, len); const last = j === n - 1;
      push(2, last ? [`Hết mảng, đoạn dài ${len}`, `End of the array, length ${len}`] : [`Bước ${sg(D(j))}: đứt, đoạn dài ${len}`, `A step of ${sgE(D(j))}: it breaks at length ${len}`], [(up ? `Dài nhất tới giờ: <b>${best}</b>.` : `Không hơn ${best}.`) + (last ? "" : ` Thử lại từ số ${num(A[j])} cuối đoạn.`), (up ? `The longest so far: <b>${best}</b>.` : `Not better than ${best}.`) + (last ? "" : ` Try again from its last number, ${numE(A[j])}.`)], { i, j, best, d: 1, no: last ? -1 : j, nx: last ? -1 : j, lines: [5, 7, 8] });
      i = j; }
    if (best !== answer) throw new Error("runs differ from trying every start");
    end(answer > 0 ? [`Đoạn dài nhất có <b>${answer}</b> số.`, `The longest run has <b>${answer}</b> numbers.`] : ["Không có đoạn nào: <b>−1</b>.", "There is no such run: <b>−1</b>."], ["Con trỏ chỉ đi tới, mỗi số được xét tối đa hai lần: <b>O(n)</b>.", "The pointer only moves forward and looks at each number at most twice: <b>O(n)</b>."], ["Khi một đoạn bị đứt, hỏi: <b>phần nào của nó còn dùng được</b> cho đoạn sau? Ở đây là đúng số cuối.", "When a run breaks, ask <b>which part can still serve</b> the next one. Here it is just the last number."], { bw, d: 1, best, lines: [9] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += st.d ? 24 : 6;
    const R = cells("a", A, (x, i) => (st.r0 ? (i === st.r0[1] ? st.c : i >= st.r0[0] && i < st.r0[1] ? "soft-" : "g0") : st.done || !st.d ? (st.bw && i >= st.bw[0] && i <= st.bw[1] ? "g2#" : st.bw ? "soft-" : "g0") : i === st.nx ? "g1#" : st.j !== undefined && i >= st.i && i <= st.j ? "g0#" : i === st.i && st.no === st.i ? "g1#" : i < st.i ? "soft-" : "line"), { h: 42 });
    if (st.d) for (let k = 0; k < n - 1; k++) { const d = A[k + 1] - A[k], on = st.j !== undefined && k >= st.i && k < st.j; g.text("d" + k, (R.X(k) + R.X(k + 1)) / 2, R.y - 34, (d > 0 ? "+" : "") + String(d).replace("-", "−"), { size: Math.min(15, R.c * .44), bold: true, c: k === st.no ? "red" : on ? "g0" : st.done && st.bw && k >= st.bw[0] && k < st.bw[1] ? "g2" : "ink", dim: !on && k !== st.no && k < st.i }); }
    if (st.d && !st.done) { y += 2; note("b", [`dài nhất tới giờ: ${String(st.best).replace("-", "−")}`, `best so far: ${String(st.best).replace("-", "−")}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
