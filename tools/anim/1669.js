const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1669, Merge In Between Linked Lists. Only two seams matter: the node just before the cut and the node just after it. Find both first, then change two pointers. The nodes in between simply fall away. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of linked lists and cut points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7], 2, 4, [8, 9, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 1, 1, [7]] },
    ex1: { name: ["Bỏ gần hết danh sách đầu", "Cut nearly all of the first list"], input: [[5, 6, 7, 8, 9], 1, 3, [0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8), a = r(1, n - 2), b = r(a, n - 2); return [arr(n, () => r(1, 9)), a, b, arr(r(1, 5), () => r(1, 9))];
  },
  code: [
    ["trước = nút thứ a − 1 của danh sách 1", "before = node a − 1 of list 1"],
    ["sau = nút thứ b + 1", "after = node b + 1"],
    ["trước.next = đầu danh sách 2", "before.next = head of list 2"],
    ["đuôi = nút cuối của danh sách 2", "tail = last node of list 2"],
    ["đuôi.next = sau", "tail.next = after"],
    ["trả về danh sách 1", "return list 1"],
  ],

  record([A, a, b, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = B.length, answer = A.slice(0, a).concat(B, A.slice(b + 1)), sm = n <= 8 && m <= 7 && Math.max(...A, ...B) <= 999, cut = b - a + 1, cs = cut <= 5 ? A.slice(a, b + 1).join(", ") : "…", sh = answer.length <= 13 ? answer.join(", ") : "…";
    push(0, ["Thay một đoạn bằng danh sách khác", "Swap a stretch for another list"], [`Bỏ các nút từ vị trí <b>${num(a)}</b> tới <b>${num(b)}</b> (đếm từ 0) của danh sách trên, lắp cả danh sách dưới vào chỗ đó.`, `Remove nodes <b>${numE(a)}</b> to <b>${numE(b)}</b> (from 0) of the top list and fit the whole bottom list in their place.`], { hi: true });
    push(0, ["Danh sách sau khi ghép", "The joined list"], sh !== "…" ? [`${sh}.`, `${sh}.`] : [`Còn ${num(answer.length)} nút.`, `${numE(answer.length)} nodes.`], { j1: true, j2: true });
    push(1, ["Nối vào ngay lập tức?", "Join right away?"], [`Nếu đổi mũi tên của nút ${num(a - 1)} trước khi nhớ nút ${num(b + 1)}, ta <b>mất đường</b> tới phần đuôi.`, `If node ${numE(a - 1)}'s arrow changes before node ${numE(b + 1)} is saved, the way to the rest is <b>lost</b>.`], { j1: true, lost: true });
    push(2, ["Chỉ có hai mối nối", "Only two seams"], ["Cần <b>nút ngay trước</b> chỗ cắt và <b>nút ngay sau</b> chỗ cắt. Các nút ở giữa không phải đụng tới.", "We need the <b>node just before</b> the cut and the <b>node just after</b>. Nothing in between needs touching."], { hi: true });
    push(2, [`Trước: nút ${num(a - 1)}`, `Before: node ${numE(a - 1)}`], [`Đi từ đầu ${num(a - 1)} bước. Nút này chắc chắn có, vì a ≥ 1.`, `Walk ${numE(a - 1)} step${es(a - 1)} from the head. It always exists, since a ≥ 1.`], { hi: true, be: true, lines: [0] });
    push(2, [`Sau: nút ${num(b + 1)}`, `After: node ${numE(b + 1)}`], ["Đi tiếp qua đoạn sẽ bỏ, <b>nhớ lại</b> nút đứng sau nó.", "Walk on past the stretch and <b>remember</b> the node behind it."], { hi: true, be: true, af: true, lines: [1] });
    push(2, ["Mối thứ nhất", "First seam"], [`Mũi tên của nút trước trỏ sang <b>đầu</b> danh sách dưới.`, `The before node now points to the <b>head</b> of the bottom list.`], { be: true, af: true, j1: true, now: 1, lines: [2] });
    push(2, ["Tìm đuôi danh sách dưới", "Find the tail of the bottom list"], [m > 1 ? `Đi ${num(m - 1)} bước tới nút cuối.` : "Chỉ có một nút, nó cũng là đuôi.", m > 1 ? `Walk ${numE(m - 1)} step${es(m - 1)} to the last node.` : "It has one node, which is also the tail."], { be: true, af: true, j1: true, tl: true, lines: [3] });
    push(2, ["Mối thứ hai", "Second seam"], [`Đuôi trỏ tới nút sau. ${cs === "…" ? "Đoạn giữa" : cs} <b>tự rơi ra</b>, không ai trỏ tới nữa.`, `The tail points to the after node. ${cs === "…" ? "The middle" : cs} <b>fall${cut > 1 || cs === "…" ? "" : "s"} away</b>, with nothing pointing there.`], { be: true, af: true, j1: true, j2: true, tl: true, now: 2, lines: [4] });
    end([sh !== "…" ? `Kết quả: <b>${sh}</b>.` : `Ghép xong, còn ${num(answer.length)} nút.`, sh !== "…" ? `The result: <b>${sh}</b>.` : `Joined, ${numE(answer.length)} nodes.`], ["Đi qua mỗi danh sách một lần: <b>O(n + m)</b>, nhớ <b>O(1)</b>.", "Walk each list once: <b>O(n + m)</b>, memory <b>O(1)</b>."], ["Sửa danh sách liên kết: tìm <b>các mối nối</b>, nhớ chúng lại, rồi mới đổi mũi tên.", "Editing a linked list: find <b>the seams</b>, save them, then change the arrows."], { j1: true, j2: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], a, b, n, m, sm, sh, answer };
  },

  draw(st, g, { A, B, a, b, n, m, sm, sh }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(lists too long to draw)"]); else { const u = Math.min(48, (W - 10) / n), bw = Math.min(30, u - 11), y0 = y + 37, y1 = y0 + 100, X = (i) => W / 2 + (i - (n - 1) / 2) * u, mid = Math.max((m * u) / 2 + 4, Math.min(W - (m * u) / 2 - 4, (X(a) + X(b)) / 2)), Q = (q) => mid + (q - (m - 1) / 2) * u; for (let i = 0; i + 1 < n; i++) { const rep = i === a - 1 && st.j1, gone = (i >= a && i <= b) && st.j1; if (!rep) g.line("e" + i, X(i) + bw / 2 + 1, y0, X(i + 1) - bw / 2 - 1, y0, { c: st.lost && i > b ? "red" : "soft", w: 1.8, arrow: true, dim: gone }); } for (let q = 0; q + 1 < m; q++) g.line("f" + q, Q(q) + bw / 2 + 1, y1, Q(q + 1) - bw / 2 - 1, y1, { c: "soft", w: 1.8, arrow: true }); if (st.j1) g.line("j1", X(a - 1), y0 + 18, Q(0) - 3, y1 - 19, { c: st.lost ? "red" : "g2", w: st.now === 1 ? 3.4 : 2.4, arrow: true }); if (st.j2) g.line("j2", Q(m - 1) + 3, y1 - 18, X(b + 1), y0 + 19, { c: "g2", w: st.now === 2 ? 3.4 : 2.4, arrow: true }); A.forEach((v, i) => { const cu = i >= a && i <= b, seam = (st.be && i === a - 1) || (st.af && i === b + 1); g.box("a" + i, X(i), y0, bw, 34, { t: String(v), size: v > 99 ? 12 : 17, bold: true, r: 7, c: st.lost && i > b ? "red" : seam ? "g2" : cu ? (st.hi || st.j1 ? "line" : "g0") : "g0", fill: cu && (st.hi || st.j1) ? "pane" : "tint", dash: cu && (st.hi || st.j1), on: seam, dim: cu && st.j1 && !st.lost }); g.text("i" + i, X(i), y0 - 27, String(i), { size: 12 }); }); B.forEach((v, q) => g.box("b" + q, Q(q), y1, bw, 34, { t: String(v), size: v > 99 ? 12 : 17, bold: true, r: 7, c: "g1", fill: "tint", on: st.tl && q === m - 1 })); y = y1 + 26; }
    if (st.done) ans(sh === "…" ? "✓" : sh);
    g.text("floor", 0, y, "");
  },
};
