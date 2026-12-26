const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 382, Linked List Random Node. Walk the list once without knowing its length. The k-th node takes over with chance one in k, and that is just enough for every node seen so far to keep the same chance. Viewers play, pause, step or scrub, switch language, change speed and try random lists of three to seven nodes and random draws.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 8, 1, 6, 3], [0, 0, 2, 0, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], [0, 1, 0]] },
    ex1: { name: ["Nút đầu trụ tới cùng", "The first node survives"], input: [[7, 5, 9, 2], [0, 1, 2, 3]] },
  },
  input: ([ops, args]) => [args[0][0], args[0][0].map((_, i) => (i * 7 + 3) % 11)],
  expected: (c) => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 7); return [arr(n, () => r(1, 20)), arr(n, () => r(0, 419))];
  },
  code: [
    ["khởi tạo:     chỉ nhớ đầu danh sách", "set up:     remember only the head of the list"],
    ["lấy_ngẫu_nhiên():", "getRandom():"],
    ["    k = 0", "    k = 0"],
    ["    với mỗi nút từ đầu tới cuối:", "    for each node from first to last:"],
    ["        k += 1", "        k += 1"],
    ["        rút một số từ 0 tới k − 1,     ra 0 thì chọn = nút này", "        draw a number from 0 to k − 1,     if it is 0, chosen = this node"],
    ["    trả về giá trị của nút đang chọn", "    return the value of the chosen node"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], sm = n <= 8; let c = -1; A.forEach((v, i) => { const d = K[i] % (i + 1), was = c; if (d === 0) c = i; S.push({ i, d, c, was, k: i + 1 }); }); const answer = A[c]; for (let i = 1; i <= n && n < 60; i++) { let p = 1 / i; for (let k = i + 1; k <= n; k++) p *= (k - 1) / k; if (Math.abs(p - 1 / n) > 1e-9) throw new Error("uneven"); }
    push(0, ["Chọn ngẫu nhiên một nút của danh sách", "Pick a random node of a linked list"], ["Mỗi nút phải có <b>cơ hội như nhau</b>. Danh sách liên kết chỉ đi xuôi được, và ta <b>không biết trước nó dài bao nhiêu</b>.", "Each node must have <b>the same chance</b>. A linked list can only be walked forwards, and its <b>length is not known</b>."], { k: 0 });
    push(0, [`Mỗi nút cơ hội 1/${num(n)}`, `Each node has the chance 1/${numE(n)}`], [`Ví dụ lần này trả về <b>${num(answer)}</b>.`, `This time, for example, it returns <b>${numE(answer)}</b>.`], { k: 0, fi: 1 });
    push(1, ["Chép hết ra mảng, hoặc đếm trước?", "Copy it to an array, or count first?"], ["Chép ra mảng thì tốn <b>O(n) bộ nhớ</b>. Đếm trước thì phải <b>đi hai lượt</b>, và không làm được nếu dữ liệu cứ chảy tới mà không quay lại.", "Copying takes <b>O(n) memory</b>. Counting first means <b>two passes</b>, which is impossible if the data streams by and never comes back."], { k: 0 });
    push(2, ["Nút thứ k giành chỗ với cơ hội 1/k", "The k-th node takes over with chance 1/k"], ["Luôn giữ đúng <b>một nút đang chọn</b>. Nếu trước đó mỗi nút có cơ hội 1/(k − 1), thì sau khi giữ lại với cơ hội (k − 1)/k, nó còn đúng <b>1/k</b>, bằng nút mới.", "Always hold just <b>one chosen node</b>. If each had the chance 1/(k − 1) before, then surviving with chance (k − 1)/k leaves exactly <b>1/k</b>, the same as the new one."], { k: 0, st1: 1, lines: [0, 1, 2] });
    if (sm) S.forEach((t) => { const v = num(A[t.i]), e = numE(A[t.i]), ow = t.was >= 0 ? num(A[t.was]) : "", oe = t.was >= 0 ? numE(A[t.was]) : ""; push(2, t.k === 1 ? [`Nút đầu tiên: chọn luôn ${v}`, `The first node: take ${e} at once`] : t.d === 0 ? [`Nút thứ ${t.k}: rút được 0, đổi sang ${v}`, `Node ${t.k}: draw 0, switch to ${e}`] : [`Nút thứ ${t.k}: rút được ${t.d}, giữ ${ow}`, `Node ${t.k}: draw ${t.d}, keep ${oe}`], t.k === 1 ? ["Rút từ 0 tới 0 thì chắc chắn ra 0.", "A draw from 0 to 0 is always 0."] : [`Rút từ 0 tới ${t.k - 1}. Nút mới có cơ hội 1/${t.k}. Mỗi nút cũ: 1/${t.k - 1} × ${t.k - 1}/${t.k} = <b>1/${t.k}</b>.`, `Draw from 0 to ${t.k - 1}. The new node has 1/${t.k}. Each old one: 1/${t.k - 1} × ${t.k - 1}/${t.k} = <b>1/${t.k}</b>.`], { k: t.k, d: t.d, c: t.c, was: t.d === 0 ? t.was : -1, st1: 1, lines: t.d === 0 ? [3, 4, 5] : [3, 4, 5] }); }); else push(2, ["Đi hết danh sách một lượt", "Walk the list once"], [`${num(n)} nút.`, `${numE(n)} node${es(n)}.`], { k: 0, lines: [3, 4, 5] });
    push(2, ["Hết danh sách: trả về nút đang chọn", "The end: return the chosen node"], [`Đó là <b>${num(answer)}</b>. Gọi lần nữa thì đi lại từ đầu với các lần rút mới.`, `It is <b>${numE(answer)}</b>. Another call walks again with fresh draws.`], { k: sm ? n : 0, c, st1: 1, fin: 1, lines: [6] });
    end([`Mọi nút đều có cơ hội <b>1/${num(n)}</b>.`, `Every node has the chance <b>1/${numE(n)}</b>.`], ["Mỗi lần gọi đi một lượt: <b>O(n)</b>, thêm <b>O(1)</b> bộ nhớ.", "Each call is one pass: <b>O(n)</b>, with <b>O(1)</b> extra memory."], ["Chọn đều từ một dòng dữ liệu <b>không biết độ dài</b>: lấy mẫu hồ chứa.", "Choosing fairly from a stream <b>of unknown length</b>: reservoir sampling."], { k: sm ? n : 0, c, st1: 1, fin: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, as: num(answer), cc: c, answer };
  },

  draw(st, g, { A, n, sm, cc }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const cw = Math.min(62, (W - 4) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, r = Math.min(17, cw / 2 - 7), ya = y + 26; for (let i = 1; i < n; i++) g.line("e" + i, X(i - 1) + r + 1, ya, X(i) - r - 3, ya, { c: "soft", w: 1.8, arrow: true }); A.forEach((v, i) => { const sn = i < st.k, cur = i === st.k - 1 && !st.fin, ch = st.c === i || (st.fi && i === cc); g.box("n" + i, X(i), ya, 2 * r, 2 * r, { t: mi(v), size: Math.max(11, Math.min(17, r)), bold: true, r, c: ch ? "g2" : cur ? "g1" : sn ? "g0" : "soft", fill: ch ? "solid" : sn ? "tint" : "pane", on: cur }); if (sn && st.st1) g.text("p" + i, X(i), ya + r + 14, `1/${st.k}`, { size: 14, bold: true, c: "g3" }); }); y = ya + r + 32; if (st.st1) { g.text("pl", W / 2, y, st.k ? g.t(["cơ hội đang được chọn của mỗi nút", "each node's chance of being the chosen one"]) : " ", { size: 13, c: "g3" }); const by = y + 34; g.text("cl", W / 2 - 34, by, g.t(["đang chọn", "chosen"]), { size: 14, c: "soft", a: "end" }); g.box("ch", W / 2 - 8, by, 38, 32, { t: st.c >= 0 && st.k ? mi(A[st.c]) : "", size: 17, bold: true, r: 7, c: st.k ? "g2" : "line", fill: st.k ? "tint" : "none", on: st.d === 0 }); if (st.d != null) for (let q = 0; q < st.k; q++) { const m = Math.min(24, (W / 2 - 34) / 8); g.box("d" + q, W / 2 + 36 + q * m, by, m - 3, 24, { t: String(q), size: 12.5, bold: q === st.d, r: 4, c: q === st.d ? (q ? "soft" : "g1") : "line", fill: q === st.d ? (q ? "tint" : "solid") : "none" }); } } y += 58; note("dl", st.d != null ? ["bên phải: số rút được", "on the right: the number drawn"] : [" ", " "], { size: 12.5 }); }
    g.text("floor", 0, y, "");
  },
};
