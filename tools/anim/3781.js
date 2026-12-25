const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3781, Maximum Score After Binary Swaps. Swaps only carry a 1 to the left, so each 1 may pick any earlier place not taken yet. Walk right, drop every value into a heap, and let each 1 take the largest one there. Viewers play, pause, step or scrub, switch language, change speed and try random values and bits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 7, 2, 6, 3, 5], "0101001"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 5, 2, 3], "01010"] },
    ex1: { name: ["Đi qua hết mà không có số 1", "No 1 at all"], input: [[4, 7, 2, 9], "0000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(n, () => r(1, 9)), arr(n, () => r(0, 1)).join("")];
  },
  code: [
    ["kho = max-heap rỗng,   điểm = 0", "heap = empty max-heap,   score = 0"],
    ["với mỗi vị trí i từ trái sang:", "for each place i from the left:"],
    ["    cho nums[i] vào kho", "    push nums[i] into the heap"],
    ["    nếu s[i] = 1:", "    if s[i] = 1:"],
    ["        lấy giá trị lớn nhất ra khỏi kho,  cộng vào điểm", "        pop the largest value,  add it to the score"],
    ["return điểm", "return score"],
  ],

  record([A, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = new Set(), T = [], L = [], on = []; let sc = 0; for (let i = 0; i < n; i++) { H.add(i); L.push({ i, h: [...H], T: [...T], sc }); if (s[i] === "1") { on.push(i); let b = -1; for (const j of H) if (b < 0 || A[j] > A[b]) b = j; H.delete(b); T.push(b); sc += A[b]; L.push({ i, got: b, h: [...H], T: [...T], sc }); } } const answer = sc, fin = [...T].sort((a, b) => a - b), now = on.reduce((a, i) => a + A[i], 0), sum = (Q, f) => Q.length ? Q.map((i) => f(A[i])).join(" + ") + (Q.length > 1 ? ` = <b>${f(Q.reduce((a, i) => a + A[i], 0))}</b>` : "") : "<b>0</b>", mv = on.filter((v, i) => v !== fin[i]).length;
    push(0, ["Đẩy các số 1 sang trái", "Push the ones to the left"], [`Được đổi <b>01</b> thành <b>10</b> bao nhiêu lần tùy ý. Điểm là tổng giá trị ở chỗ có số 1, hiện là ${num(now)}.`, `You may turn <b>01</b> into <b>10</b> any number of times. The score sums the values under the ones, now ${numE(now)}.`], { T: on });
    push(0, [`Điểm lớn nhất: ${num(answer)}`, `The best score: ${numE(answer)}`], !on.length ? ["Không có số 1 nào nên điểm là <b>0</b>.", "There are no ones, so the score is <b>0</b>."] : [`Các số 1 dừng ở: ${sum(fin, (v) => num(v))}.`, `The ones end at: ${sum(fin, (v) => numE(v))}.`], { T: fin, arc: true });
    push(1, ["Mô phỏng từng lần đổi?", "Simulate the swaps?"], ["Có quá nhiều cách đổi. Hãy hỏi: <b>các số 1 dừng được ở đâu</b>?", "Far too many ways. Ask instead: <b>where can the ones end up</b>?"], { T: on });
    push(1, ["Lấy luôn các giá trị lớn nhất?", "Just take the largest values?"], ["Không được: số 1 <b>không bao giờ sang phải</b>, nên giá trị phía sau nó thì nó không với tới.", "Not allowed: a 1 <b>never moves right</b>, so it cannot reach values after it."], { T: on });
    push(2, ["Mỗi số 1 mở thêm một suất chọn", "Each 1 opens one more pick"], ["Đi tới số 1 nào thì được chọn thêm <b>một chỗ còn trống</b> trong phần đã đi qua. Chọn <b>chỗ lớn nhất</b>.", "On reaching a 1 we may choose <b>one more free place</b> among those passed. Choose <b>the largest</b>."], { h: [], T: [], sc: 0, lines: [0] });
    L.slice(0, 20).forEach((q) => { if (q.got == null) push(2, [`Vị trí ${q.i}: thêm ${num(A[q.i])}`, `Place ${q.i}: add ${numE(A[q.i])}`], s[q.i] === "1" ? ["Có số 1 ở đây: <b>được chọn một giá trị</b>.", "There is a 1 here: <b>we get one pick</b>."] : ["Ở đây là số 0, chỉ cất giá trị vào kho.", "It is a 0: just store the value."], { h: q.h, T: q.T, sc: q.sc, at: q.i, lines: s[q.i] === "1" ? [1, 2, 3] : [1, 2] }); else push(2, [`Lấy lớn nhất: ${num(A[q.got])}`, `Take the largest: ${numE(A[q.got])}`], [`${q.got === q.i ? "Chính chỗ này" : `Vị trí ${q.got}`}. Điểm thành <b>${num(q.sc)}</b>.`, `${q.got === q.i ? "It is this very place" : `Place ${q.got}`}. The score becomes <b>${numE(q.sc)}</b>.`], { h: q.h, T: q.T, sc: q.sc, at: q.i, got: q.got, lines: [4] }); });
    if (on.length) push(2, ["Đưa các số 1 về chỗ đã chọn", "Move the ones to the chosen places"], [mv ? "Số 1 thứ nhất về chỗ chọn thứ nhất tính từ trái, cứ thế. <b>Không số nào phải sang phải</b>." : "Ở đây các số 1 <b>đã đứng đúng chỗ</b> rồi.", mv ? "The first 1 goes to the leftmost chosen place, and so on. <b>None has to move right</b>." : "Here the ones <b>already stand there</b>."], { T: fin, arc: true, sc, lines: [5] });
    end([`Điểm lớn nhất là <b>${num(answer)}</b>.`, `The best score is <b>${numE(answer)}</b>.`], ["Mỗi giá trị vào và ra kho nhiều nhất một lần: <b>O(n log n)</b>.", "Each value enters and leaves the heap at most once: <b>O(n log n)</b>."], ["Suất chọn mở dần theo đường đi? Dùng <b>heap giữ các ứng viên đã qua</b>.", "Picks open up as you walk? Keep <b>a heap of candidates seen</b>."], { T: fin, arc: true, lines: [5] });
    return { answer, steps, A, s, n, on, fin };
  },

  draw(st, g, { A, s, n, on, fin, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(50, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, T = new Set(st.T), h = st.h ? new Set(st.h) : null;
    note("bn", ["các bit ban đầu", "the bits at the start"], { size: 13 }); const y0 = y + 14; [...s].forEach((b, i) => g.box("b" + i, X(i), y0, c - 10, 24, { t: b, size: 15, bold: b === "1", r: 5, ...look((b === "1" ? "g1" : "") + (i === st.at ? "!" : "")) }));
    const gap = st.arc ? 38 : 18, y1 = y0 + gap + 32; if (st.arc) on.forEach((p, i) => g.line("m" + i, X(p), y0 + 13, X(fin[i]), y1 - 20, { c: "g1", w: 2.2, arrow: true, layer: 2 }));
    A.forEach((v, i) => { g.box("v" + i, X(i), y1, c - 6, 36, { t: v, size: 17, bold: true, r: 6, ...look(T.has(i) ? "g2" + (i === st.got ? "#" : "!") : h ? (h.has(i) ? "g0" + (i === st.at ? "!" : "") : "-") : "") }); g.text("i" + i, X(i), y1 + 28, i, { size: 12.5 }); }); y = y1 + 42;
    if (h) { note("hn", st.h.length ? ["kho (lớn nhất trước)", "heap (largest first)"] : ["kho đang rỗng", "the heap is empty"], { size: 13 }); if (st.h.length) chips("h", [...st.h].sort((a, b) => A[b] - A[a]).map((i) => A[i]), (v, i) => (i ? "g0" : "g0!"), { size: 15, min: 34 }); }
    if (st.sc != null && !st.done) chips("s", [[`điểm = ${st.sc}`, `score = ${st.sc}`]], () => "g2"); if (st.done) ans([`điểm ${answer}`, `score ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
