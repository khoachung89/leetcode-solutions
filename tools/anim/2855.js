const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2855, Minimum Right Shifts to Sort the Array. A right shift only rotates the array, so it must be a rotated increasing list: at most one drop, with the last number below the first, and the part after the drop is what has to travel to the front. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 7, 8, 9, 1, 3]] },
    ex1: { name: ["Rơi một lần mà vẫn hỏng", "One drop, still impossible"], input: [[2, 1, 4]] },
    ex2: { name: ["Đã tăng sẵn", "Already sorted"], input: [[1, 3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 7), s = new Set(); while (s.size < n) s.add(r(1, 15)); const A = [...s]; if (r(0, 3)) { A.sort((a, b) => a - b); const c = r(1, n - 1); return [[...A.slice(c), ...A.slice(0, c)]]; } return [A];
  },
  code: [
    "n, drop = len(nums), -1",
    "for i in range(n - 1):",
    "    if nums[i] > nums[i + 1]:",
    "        if drop != -1: return -1",
    "        drop = i",
    "if drop == -1: return 0",
    "if nums[-1] > nums[0]: return -1",
    "return n - 1 - drop",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, up = (a) => a.every((v, i) => !i || a[i - 1] < v); let brute = -1; for (let s = 0; s < n; s++) if (up([...A.slice(n - s), ...A.slice(0, n - s)])) { brute = s; break; }
    const ds = []; for (let i = 0; i + 1 < n; i++) if (A[i] > A[i + 1]) ds.push(i);
    push(0, ["Mỗi lần dịch, số cuối vòng lên đầu", "Each shift sends the last number to the front"], ["Cần ít nhất mấy lần <b>dịch phải</b> để dãy tăng dần? Không thể thì trả về −1.", "How few <b>right shifts</b> make the list increasing? If it cannot be done, return −1."], { sh: 0 });
    push(0, brute < 0 ? ["Không thể: −1", "Impossible: −1"] : [`Đáp án: ${brute} lần dịch`, `The answer: ${brute} shift${es(brute)}`], brute < 0 ? ["Dịch bao nhiêu lần dãy cũng không tăng.", "No number of shifts makes the list increasing."] : brute ? [`Sau ${brute} lần dịch phải, dãy tăng dần từ đầu tới cuối.`, `After ${brute} right shift${es(brute)}, the list increases from start to end.`] : ["Dãy đã tăng dần sẵn.", "The list is already increasing."], { sh: Math.max(0, brute), ok: brute >= 0 });
    push(1, ds.length === 1 && brute > 0 && brute !== ds[0] + 1 ? [`Có ${ds[0] + 1} số đứng trước chỗ rơi, vậy dịch ${ds[0] + 1} lần?`, `${ds[0] + 1} number${es(ds[0] + 1)} before the drop, so ${ds[0] + 1} shift${es(ds[0] + 1)}?`] : ["Dịch thử từng lần rồi kiểm tra?", "Shift and check, again and again?"], ds.length === 1 && brute > 0 && brute !== ds[0] + 1 ? [`Đó là số lần dịch <b>trái</b>. Dịch phải ${ds[0] + 1} lần thì dãy như trên hình, chưa tăng. Còn thử từng lần rồi kiểm tra thì tốn <b>O(n²)</b>.`, `That counts <b>left</b> shifts. After ${ds[0] + 1} right shift${es(ds[0] + 1)} the list looks like this, not increasing. Trying each shift and checking takes <b>O(n²)</b>.`] : [`Tới ${n} lần dịch, mỗi lần xem lại cả ${n} số: <b>O(n²)</b>. Phép dịch chỉ xoay vòng, đâu có đổi thứ tự hàng xóm.`, `Up to ${n} shifts, each followed by a look at all ${n} numbers: <b>O(n²)</b>. A shift only rotates; neighbours stay neighbours.`], { sh: ds.length === 1 && brute > 0 && brute !== ds[0] + 1 ? ds[0] + 1 : 0, wrong: ds.length === 1 && brute > 0 && brute !== ds[0] + 1 });
    push(1, ["Dãy tăng bị xoay chỉ rơi một lần", "A rotated increasing list drops only once"], ["Nó đi lên, <b>tụt xuống đúng một chỗ</b>, rồi lại đi lên. Phần sau chỗ rơi phải vòng lên đầu: mỗi số một lần dịch.", "It climbs, <b>drops at exactly one place</b>, then climbs again. The part after the drop must travel to the front, one shift per number."], { sh: 0 });
    push(2, ["Chưa thấy chỗ rơi nào", "No drop found yet"], ["So từng cặp số cạnh nhau.", "Compare each pair of neighbours."], { sh: 0, lines: [0] });
    let drop = -1, answer = null; for (let i = 0; i + 1 < n && answer === null; i++) { const d = A[i] > A[i + 1]; if (d && drop >= 0) { answer = -1; push(2, [`${A[i]} > ${A[i + 1]}: rơi lần thứ hai`, `${A[i]} > ${A[i + 1]}: a second drop`], ["Dãy tăng bị xoay không thể rơi hai lần. Trả về <b>−1</b>.", "A rotated increasing list cannot drop twice. Return <b>−1</b>."], { sh: 0, cmp: [i, i + 1], d: [drop, i], lines: [1, 2, 3] }); break; } if (d) drop = i; push(2, d ? [`${A[i]} > ${A[i + 1]}: đây là chỗ rơi`, `${A[i]} > ${A[i + 1]}: here is the drop`] : [`${A[i]} < ${A[i + 1]}: vẫn đi lên`, `${A[i]} < ${A[i + 1]}: still climbing`], d ? [`Phía sau còn <b>${n - 1 - i} số</b>.`, `<b>${n - 1 - i} number${es(n - 1 - i)}</b> come${n - 1 - i === 1 ? "s" : ""} after it.`] : ["Đi tiếp.", "Move on."], { sh: 0, cmp: [i, i + 1], d: drop < 0 ? [] : [drop], lines: d ? [1, 2, 4] : [1, 2] }); }
    if (answer === null) { if (drop < 0) { answer = 0; push(2, ["Không rơi lần nào", "Not a single drop"], ["Dãy đã tăng dần, cần <b>0</b> lần dịch.", "The list is already increasing: <b>0</b> shifts."], { sh: 0, ok: 1, lines: [5] }); } else { const ok = A[n - 1] < A[0]; push(2, ok ? [`Nối vòng được: ${A[n - 1]} < ${A[0]}`, `The ends join: ${A[n - 1]} < ${A[0]}`] : [`Nối vòng hỏng: ${A[n - 1]} > ${A[0]}`, `The ends do not join: ${A[n - 1]} > ${A[0]}`], ok ? [`Sau khi xoay, số cuối ${A[n - 1]} sẽ đứng ngay trước số đầu ${A[0]}, vẫn tăng.`, `After rotating, the last number ${A[n - 1]} will stand right before the first number ${A[0]}, still increasing.`] : [`Dịch rồi thì ${A[n - 1]} đứng ngay trước ${A[0]}, lại có chỗ rơi. Trả về <b>−1</b>.`, `Once shifted, ${A[n - 1]} stands right before ${A[0]}, a drop again. Return <b>−1</b>.`], { sh: 0, cmp: [n - 1, 0], d: [drop], bad: !ok, lines: [6] }); if (!ok) answer = -1; else { answer = n - 1 - drop; for (let s = 1; s <= answer; s++) push(2, [`Dịch lần ${s}: ${A[n - s]} lên đầu`, `Shift ${s}: ${A[n - s]} moves to the front`], s === answer ? ["Cả phần sau chỗ rơi đã lên đầu, dãy <b>tăng dần</b>.", "Everything after the drop is now in front: the list is <b>increasing</b>."] : [`Còn ${answer - s} số nữa.`, `${answer - s} more to go.`], { sh: s, hot: n - s, ok: s === answer, lines: [7] }); } } }
    if (answer !== brute) throw new Error("recorded run differs from shifting one by one");
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`<b>${answer}</b> lần dịch phải.`, `<b>${answer}</b> right shift${es(answer)}.`], ["Một lượt so các cặp cạnh nhau: <b>O(n)</b>, O(1) bộ nhớ. Không phải dịch thật.", "One pass over neighbouring pairs: <b>O(n)</b> time, O(1) memory. No real shifting needed."], ["Dịch vòng = <b>xoay</b>. Dãy tăng bị xoay có nhiều nhất một chỗ rơi, và số cuối phải nhỏ hơn số đầu. Họ hàng: bài 1752, 153.", "Cyclic shifts are a <b>rotation</b>. A rotated increasing list has at most one drop, and its last number is below its first. Related: problems 1752, 153."], { sh: Math.max(0, answer), ok: answer >= 0, d: answer < 0 ? ds : [], lines: [answer < 0 ? (ds.length > 1 ? 3 : 6) : answer ? 7 : 5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const H = 120, c = Math.min(52, (W - 14) / n), P = (i) => (i + st.sh) % n, X = (i) => W / 2 + (P(i) - (n - 1) / 2) * c, mx = Math.max(...A), base = y + H + 28, T = (i) => base - Math.max(8, A[i] / mx * H), D = st.d || [];
    A.forEach((v, i) => { const q = st.cmp && st.cmp.includes(i), col = q ? (st.bad ? "red" : "g1") : st.hot === i ? "g1" : st.ok ? "g2" : "g0", so = q || st.hot === i; g.box("b" + i, X(i), (base + T(i)) / 2, c - 9, base - T(i), { t: "", r: 4, c: col, fill: so ? "solid" : "tint" }); g.text("v" + i, X(i), base + 14, String(v), { size: 16, bold: true, c: "ink" }); });
    D.forEach((i) => { const x = (X(i) + X(i + 1)) / 2; g.line("d" + i, x, y + 24, x, base + 22, { c: "red", w: 2.4, dash: true }); g.text("dt" + i, Math.max(24, Math.min(W - 24, x)), y + 14, ["rơi", "drop"], { size: 13, bold: true, c: "red" }); });
    y = base + 28; note("s", [`đã dịch phải: ${st.sh} lần`, `right shifts so far: ${st.sh}`], { size: 14.5, bold: true, c: st.wrong ? "red" : st.ok ? "g2" : "ink" });
    if (st.done) ans(answer < 0 ? "−1" : String(answer));
    g.text("floor", 0, y, "");
  },
};
