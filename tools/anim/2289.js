const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2289, Steps to Make Array Non-decreasing. Do not replay the rounds. Ask for each number in which round it disappears. It waits until everything between it and the nearest larger number on its left is gone, and then goes one round later. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 2, 5, 3, 3, 6, 10, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 4, 4, 7, 3, 6, 11, 8, 5, 11]] },
    ex1: { name: ["Đã không giảm sẵn", "Already sorted"], input: [[4, 5, 7, 7, 13]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9))];
  },
  code: [
    ["chồng = rỗng,     đáp án = 0          (chồng giữ cặp số, bước bị xoá)", "stack = empty,     answer = 0          (it holds pairs: number, round removed)"],
    ["với mỗi số x:", "for each number x:"],
    ["    b = 0;   khi đỉnh ≤ x:   lấy ra,   b = max(b,   bước của nó)", "    b = 0;   while the top ≤ x:   pop it,   b = max(b,   its round)"],
    ["    chồng còn số (lớn hơn x):   b += 1;     chồng rỗng:   b = 0", "    something larger is left:   b += 1;     stack empty:   b = 0"],
    ["    đáp án = max(đáp án, b),     đẩy (x, b)", "    answer = max(answer, b),     push (x, b)"],
    ["trả về đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 12, R = Array(n).fill(0), K = Array(n).fill(-1), st0 = [], T = []; let ans0 = 0; A.forEach((x, i) => { let b = 0; const out = []; while (st0.length && A[st0[st0.length - 1]] <= x) { const j = st0.pop(); out.push(j); b = Math.max(b, R[j]); } const m = b; if (st0.length) { b++; K[i] = st0[st0.length - 1]; } else b = 0; R[i] = b; ans0 = Math.max(ans0, b); st0.push(i); if (sm) T.push({ i, out, m, b, S: [...st0] }); }); const answer = ans0, gone = R.filter((v) => v > 0).length, last = R.indexOf(answer);
    push(0, ["Xoá các số nhỏ hơn bên trái nó", "Remove numbers smaller than the left one"], ["Mỗi bước, <b>cùng lúc</b> xoá mọi số nhỏ hơn hẳn số đứng ngay bên trái. Bao nhiêu bước thì dừng?", "Each round removes, <b>all at once</b>, every number smaller than the one just left of it. How many rounds until nothing changes?"], {});
    push(0, answer ? [`Cần ${num(answer)} bước`, `${numE(answer)} round${es(answer)}`] : ["Không cần bước nào", "No round at all"], answer ? ["Số dưới mỗi cột là <b>bước mà nó bị xoá</b>, 0 là không bao giờ.", "Below each bar is the <b>round in which it goes</b>, 0 means never."] : ["Mảng đã không giảm.", "The array never goes down."], { k: n, all: true });
    push(1, ["Làm lại từng bước?", "Replay every round?"], ["Có khi mỗi bước chỉ xoá được <b>một số</b>. Với 100.000 số thì phải quét 100.000 lần.", "Sometimes a round removes <b>just one</b> number. With 100,000 numbers that means 100,000 scans."], {});
    push(2, ["Hỏi từng số: khi nào nó bị xoá?", "Ask each number: when does it go?"], ["Nó bị xoá bởi <b>số lớn hơn gần nhất bên trái</b>. Trước đó, mọi số nằm giữa hai số phải biến mất hết.", "It is removed by <b>the nearest larger number on its left</b>. Before that, everything between them must be gone."], { k: 0, S: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.b ? [`Số ${A[t.i]}: bị xoá ở bước ${t.b}`, `Number ${A[t.i]}: gone in round ${t.b}`] : [`Số ${A[t.i]}: ở lại`, `Number ${A[t.i]}: stays`], t.b === 0 ? ["Bên trái không có số nào lớn hơn.", "Nothing on its left is larger."] : t.m ? [`Phải đợi các số nằm giữa đi hết (bước <b>${t.m}</b>), rồi ${A[K[t.i]]} mới xoá nó.`, `It waits until those between are gone (round <b>${t.m}</b>), then ${A[K[t.i]]} removes it.`] : [`Đứng ngay sau ${A[K[t.i]]} lớn hơn: bị xoá <b>ngay bước 1</b>.`, `Right behind the larger ${A[K[t.i]]}: gone <b>in round 1</b>.`], { k: t.i + 1, i: t.i, S: t.S, out: t.out, lines: t.b ? [1, 2, 3, 4] : [1, 2, 3] })); else push(2, ["Chồng các số giảm dần", "A stack of decreasing numbers"], ["Lấy ra các số không lớn hơn x, nhớ bước lớn nhất.", "Pop what is not larger than x and remember the latest round."], { lines: [1, 2, 3, 4] });
    end([answer ? `Dừng sau <b>${num(answer)}</b> bước.` : "Cần <b>0</b> bước.", answer ? `It stops after <b>${numE(answer)}</b> round${es(answer)}.` : "<b>0</b> rounds."], ["Mỗi số lên và xuống chồng một lần: <b>O(n)</b>.", "Each number is pushed and popped once: <b>O(n)</b>."], ["Mô phỏng quá lâu? Tính <b>thời điểm của từng phần tử</b>.", "Too slow to replay? Compute <b>each element's moment</b>."], { k: n, all: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], R: sm ? R : [], K: sm ? K : [], sm, last, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, R, K, sm, last, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, sw = 44, cw = Math.min(42, (W - sw - 8) / n), x0 = W / 2 - (sw + cw * n) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, mx = Math.max(...A), H = 92, top = y + 40, base = top + H, Yt = (i) => base - Math.max(8, (A[i] / mx) * H), kr = ["soft", "g1", "g3", "g4", "red"]; A.forEach((v, i) => { const h = base - Yt(i), seen = st.k != null && i < st.k, inS = st.S && st.S.includes(i), ot = st.out && st.out.includes(i), cur = st.i === i; const c = cur ? "g1" : ot ? "red" : inS ? "g0" : st.all && R[i] ? kr[1 + ((R[i] - 1) % 4)] : st.all ? "g2" : "soft"; g.box("b" + i, X(i), base - h / 2, cw - 6, h, { c, fill: c === "soft" ? "pane" : "tint", r: 4, on: cur, dash: !!ot }); g.text("v" + i, X(i), base + 12, String(v), { size: 15, bold: true }); g.box("r" + i, X(i), base + 37, Math.min(30, cw - 5), 22, { t: seen ? String(R[i]) : "", size: 13.5, bold: true, r: 5, c: seen ? (R[i] ? kr[1 + ((R[i] - 1) % 4)] : "g2") : "line", fill: seen ? "tint" : "none", dash: !seen, on: cur || (st.done && i === last && R[i] > 0) }); }); g.text("l1", x0 - sw / 2, base + 12, ["số", "number"], { size: 12, c: "soft" }); g.text("l2", x0 - sw / 2, base + 37, ["bước", "round"], { size: 12, c: "soft" }); if (st.i != null && K[st.i] >= 0) { const a = K[st.i], b = st.i, yy = Math.min(Yt(a), Yt(b)) - 6; g.line("k", X(a), Yt(a) - 4, X(b), Yt(b) - 4, { c: "red", w: 2.6, arrow: true, bend: Math.min(34, 14 + (b - a) * 5), layer: 2 }); } y = base + 54; if (st.S) note("lg", ["xanh: đang trong chồng, đỏ: vừa lấy ra", "blue: on the stack, red: just popped"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} bước`, `${outE} round${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
