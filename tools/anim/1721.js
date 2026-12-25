const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1721, Swapping Nodes in a Linked List. Keep two pointers k − 1 nodes apart. When the front one reaches the last node, the back one stands on the k-th from the end, so one pass finds both nodes. Viewers play, pause, step or scrub, switch language, change speed and try random linked lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 8, 1, 7, 3, 9, 2], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], 2] },
    ex1: { name: ["Hai nút trùng nhau", "Both are the same node"], input: [[1, 2, 3], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(0, 20)), r(1, n)];
  },
  code: [
    ["đầu = nút thứ k          (đi k − 1 bước từ nút đầu)", "front = the k-th node          (k − 1 steps from the head)"],
    ["sau = nút đầu,     chạy = đầu", "back = head,     runner = front"],
    ["khi chạy chưa ở nút cuối:     chạy tiến 1,     sau tiến 1", "while runner is not at the last node:     runner steps,     back steps"],
    ["đổi giá trị của hai nút đầu và sau", "swap the values of front and back"],
    ["trả về danh sách", "return the list"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, f = k - 1, b = n - k, answer = A.slice(); answer[f] = A[b]; answer[b] = A[f]; const sm = n <= 9 && Math.max(...A) <= 999;
    push(0, [`Đổi nút thứ ${num(k)} từ đầu với nút thứ ${num(k)} từ cuối`, `Swap node ${numE(k)} from the start and end`], ["Danh sách liên kết <b>chỉ đi được một chiều</b>, và ta không biết trước nó dài bao nhiêu.", "A linked list can only be walked <b>one way</b>, and its length is not known in advance."], { v: 0 });
    push(0, ["Danh sách sau khi đổi", "The list after swapping"], f === b ? ["Hai nút là một, không có gì đổi.", "Both are the same node, nothing changes."] : [`${num(A[f])} và ${num(A[b])} đổi chỗ cho nhau.`, `${numE(A[f])} and ${numE(A[b])} trade places.`], { v: 1, h: [f, b] });
    push(1, ["Đi một lượt để đếm trước?", "Walk once just to count?"], ["Được, nhưng phải đi <b>hai lượt</b>: một lượt đếm độ dài, một lượt tới nút cần tìm. Có thể chỉ một lượt.", "It works, but takes <b>two walks</b>: one to count, one to reach the node. One walk is enough."], { v: 0 });
    push(2, [`Hai con trỏ cách nhau ${num(k - 1)} nút`, `Two pointers ${numE(k - 1)} node${es(k - 1)} apart`], ["Cho cả hai cùng tiến. Khi con trước tới nút cuối thì con sau đang ở <b>nút thứ k từ cuối</b>.", "Move both together. When the first reaches the end, the second stands on <b>the k-th from the end</b>."], { v: 0, lines: [0, 1] });
    if (sm) { push(2, [`Nút thứ ${k} từ đầu: ${num(A[f])}`, `Node ${k} from the start: ${numE(A[f])}`], [k > 1 ? `Đi ${k - 1} bước từ nút đầu. Ghi nhớ nút này.` : "Chính là nút đầu. Ghi nhớ nút này.", k > 1 ? `${k - 1} step${es(k - 1)} from the head. Remember this node.` : "It is the head itself. Remember this node."], { v: 0, f, lines: [0] }); for (let s = 0; s <= b; s++) push(2, s ? [`Cả hai tiến một bước`, `Both take a step`] : ["Con sau đứng ở nút đầu", "The back one starts at the head"], s === b ? [`Con chạy ở nút cuối, nên con sau đang ở nút thứ ${k} từ cuối: <b>${num(A[b])}</b>.`, `The runner is on the last node, so back is on node ${k} from the end: <b>${numE(A[b])}</b>.`] : [`Con chạy còn cách cuối ${b - s} nút.`, `The runner is ${b - s} node${es(b - s)} from the end.`], { v: 0, f, rn: f + s, bk: s, lines: [s ? 2 : 1] }); if (f !== b) push(2, ["Đổi hai giá trị", "Swap the two values"], ["Chỉ đổi giá trị, <b>không đụng tới các mối nối</b>, nên không sợ hai nút kề nhau.", "Only the values move, <b>the links stay</b>, so adjacent nodes are no problem."], { v: 1, h: [f, b], lines: [3] }); } else push(2, ["Một lượt là xong", "One walk is enough"], ["Cả hai con trỏ chỉ tiến, không lùi.", "Both pointers only move forward."], { v: 1, lines: [2, 3] });
    end(f === b ? ["Hai nút trùng nhau, danh sách <b>giữ nguyên</b>.", "Both are one node, the list <b>stays the same</b>."] : [`Đã đổi <b>${num(A[f])}</b> và <b>${num(A[b])}</b>.`, `Swapped <b>${numE(A[f])}</b> and <b>${numE(A[b])}</b>.`], ["Đi một lượt: <b>O(n)</b>, nhớ <b>O(1)</b>.", "One walk: <b>O(n)</b>, memory <b>O(1)</b>."], ["Cần nút thứ k <b>từ cuối</b>? Hai con trỏ <b>cách nhau cố định</b>.", "Need the k-th node <b>from the end</b>? Two pointers <b>a fixed distance apart</b>."], { v: 1, h: [f, b], lines: [4] });
    return { answer, steps, A: sm ? A : [], n, f0: f, b0: b, sm, answer };
  },

  draw(st, g, { A, n, f0, b0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const u = Math.min(64, (W - 10) / n), bw = Math.min(40, u * 0.66), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 40; for (let i = 0; i + 1 < n; i++) g.line("l" + i, X(i) + bw / 2 + 1, y0, X(i + 1) - bw / 2 - 2, y0, { c: "soft", w: 2, arrow: true }); A.forEach((v, i) => { const p = st.v ? (i === f0 ? b0 : i === b0 ? f0 : i) : i, hot = st.h && st.h.includes(p), isF = st.f === i, isB = st.bk === i; g.box("n" + i, X(p), y0, bw, 38, { t: String(v), size: bw < 26 ? 14 : 18, bold: true, r: 8, c: hot ? "g2" : isF || isB ? (isF ? "g1" : "g3") : "g0", fill: "tint", on: hot || isF || isB }); }); const lb = (k, i, up, t, c) => { const x = X(i); g.text(k, Math.max(28, Math.min(W - 28, x)), y0 + (up ? -32 : up === 0 ? 32 : 50), t, { size: 13, bold: true, c }); }; if (st.f != null) lb("lf", st.f, 1, ["đầu", "front"], "g1"); if (st.bk != null) { g.text("ab", X(st.bk), y0 + 30, "▲", { size: 12, c: "g3" }); g.text("tb", Math.max(28, Math.min(W - 28, X(st.bk))), y0 + 46, ["sau", "back"], { size: 13, bold: true, c: "g3" }); g.text("ar", X(st.rn), y0 + (st.rn === st.bk ? 64 : 30), "▲", { size: 12, c: "ink" }); g.text("tr", Math.max(28, Math.min(W - 28, X(st.rn))), y0 + (st.rn === st.bk ? 78 : 46), ["chạy", "runner"], { size: 13, bold: true, c: "ink" }); } y = y0 + (f0 === 0 ? 92 : 60); }
    if (st.done) ans(sm ? answer.join(" → ") : "✓");
    g.text("floor", 0, y, "");
  },
};
