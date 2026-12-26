const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 386, Lexicographical Numbers. Dictionary order is a walk through the tree of digits, where 1 leads to 10 up to 19. The next number follows from the current one alone, by going down, sideways or back up. Viewers play, pause, step or scrub, switch language, change speed and try random limits from 5 to 45.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [23] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [13] },
    ex1: { name: ["Đúng mười số", "Exactly ten numbers"], input: [10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(5, 45)];
  },
  code: [
    ["x = 1", "x = 1"],
    ["lặp n lần:     ghi x, rồi tìm số kế tiếp:", "repeat n times:     write x, then find the next one:"],
    ["    x × 10 ≤ n:     đi xuống,     x = x × 10", "    x × 10 ≤ n:     go down,     x = x × 10"],
    ["    không thì:", "    otherwise:"],
    ["        trong khi x tận cùng là 9, hoặc x + 1 > n:     đi lên,     x = x / 10", "        while x ends in 9, or x + 1 > n:     go up,     x = x / 10"],
    ["        sang bên cạnh,     x = x + 1", "        go sideways,     x = x + 1"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], S = []; let x = 1; for (let q = 0; q < n; q++) { answer.push(x); if (q === n - 1) break; let y0 = x, up = 0, t; if (x * 10 <= n) { x *= 10; t = "down"; } else { while (x % 10 === 9 || x + 1 > n) { x = Math.floor(x / 10); up++; } x++; t = up ? "up" : "side"; } const L = S.at(-1); if (t === "side" && L && L.t === "side") { L.to = x; L.e = q + 2; } else S.push({ t, fr: y0, to: x, a: q + 1, e: q + 2, up }); } const sm = n <= 99, sh = (a, f) => (a.length > 13 ? a.slice(0, 12).map(f).join(", ") + ", …" : a.map(f).join(", ")), lg = n >= 10;
    push(0, ["Xếp các số theo thứ tự từ điển", "Put the numbers in dictionary order"], [`Từ 1 tới ${num(n)}, so như <b>so chữ trong từ điển</b>: ${lg ? "10 đứng trước 2 vì 1 đứng trước 2" : "chỉ có số một chữ số nên cũng như thường"}. Phải làm trong O(n), không thêm bộ nhớ.`, `From 1 to ${numE(n)}, compared <b>like words in a dictionary</b>: ${lg ? "10 comes before 2 because 1 comes before 2" : "with one-digit numbers only it is the usual order"}. Do it in O(n) with no extra memory.`], { k: 0 });
    push(0, ["Thứ tự ấy là", "The order is"], [`<b>${sh(answer, num)}</b>`, `<b>${sh(answer, numE)}</b>`], { k: n, al: 1 });
    push(1, ["Đổi ra chữ rồi sắp xếp?", "Turn them into text and sort?"], ["Đúng, nhưng mất <b>O(n log n)</b> và phải cất mọi chuỗi. Đề đòi O(n) và O(1) bộ nhớ thêm.", "Correct, but it costs <b>O(n log n)</b> and stores all the strings. We are asked for O(n) and O(1) extra memory."], { k: 0 });
    push(2, ["Vẽ ra thì thành một cái cây", "Drawn out, it is a tree"], ["Số x có các con <b>x0, x1, …, x9</b>. Thứ tự từ điển chính là: <b>nút trước, rồi các con, rồi nút bên cạnh</b>. Cây không cần dựng, vì xuống là × 10 và lên là chia 10.", "The number x has the children <b>x0, x1, …, x9</b>. Dictionary order is: <b>the node, then its children, then the next node</b>. No tree is built: down is × 10, up is ÷ 10."], { k: 1, lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, t.t === "down" ? [`${t.fr} × 10 = ${t.to} ≤ ${n}: đi xuống`, `${t.fr} × 10 = ${t.to} ≤ ${n}: go down`] : t.t === "side" ? [t.e - t.a > 1 ? `Đi ngang tới ${t.to}` : `${t.fr} + 1 = ${t.to}: đi ngang`, t.e - t.a > 1 ? `Sideways up to ${t.to}` : `${t.fr} + 1 = ${t.to}: sideways`] : [`${t.fr} hết đường: đi lên, rồi sang ${t.to}`, `${t.fr} is a dead end: up, then over to ${t.to}`], t.t === "down" ? [`Mọi số bắt đầu bằng ${t.fr} phải đứng ngay sau ${t.fr}.`, `Everything starting with ${t.fr} comes right after ${t.fr}.`] : t.t === "side" ? [`Nhân 10 thì vượt ${n}, nên mỗi lần cộng 1.`, `Times 10 would pass ${n}, so add 1 each time.`] : [t.fr % 10 === 9 ? `Tận cùng là 9 nên không còn số bên cạnh. Chia 10 được ${Math.floor(t.fr / 10)}, cộng 1.` : `${t.fr} + 1 vượt ${n}. Chia 10 được ${Math.floor(t.fr / 10)}, cộng 1.`, t.fr % 10 === 9 ? `It ends in 9, so there is no neighbour. Divide by 10 to get ${Math.floor(t.fr / 10)}, add 1.` : `${t.fr} + 1 passes ${n}. Divide by 10 to get ${Math.floor(t.fr / 10)}, add 1.`], { k: t.e, a: t.a, t: t.t, fr: t.fr, to: t.to, lines: t.t === "down" ? [1, 2] : t.t === "side" ? [1, 3, 5] : [1, 3, 4, 5] })); else push(2, ["Cứ thế cho đủ n số", "Go on until all n are written"], [`${num(n)} số.`, `${numE(n)} numbers.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([`Đủ <b>${num(n)}</b> số, đúng thứ tự.`, `All <b>${numE(n)}</b> number${es(n)}, in order.`], ["Mỗi bước lên trả lại một bước xuống: <b>O(n)</b>, thêm O(1) bộ nhớ.", "Every step up pays back a step down: <b>O(n)</b>, O(1) extra memory."], ["Thứ tự từ điển là <b>duyệt cây tiền tố</b>. Cây có thể ẩn trong phép × 10 và chia 10.", "Dictionary order is <b>a walk through a prefix tree</b>, which may be hidden in × 10 and ÷ 10."], { k: n, al: 1 });
    return { answer, steps, n, sm, ord: sm ? answer : [], answer };
  },

  draw(st, g, { n, sm, ord }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const m = Math.min(9, n), kc = (d) => Math.max(0, Math.min(10, n - d * 10 + 1)), wk = Math.max(0, ...Array.from({ length: m }, (_, i) => kc(i + 1))), cw = Math.min(34, (W - 14) / (wk + 1)), rh = 29, x0 = (W - (wk + 1) * cw - 10) / 2, pos = (v) => { const d = v < 10 ? v : Math.floor(v / 10), j = v < 10 ? 0 : v % 10; return [v < 10 ? x0 + cw / 2 : x0 + cw + 10 + (j + 0.5) * cw, y1 + (d - 1) * rh]; }, y1 = y + 18, seen = new Map(ord.slice(0, st.k).map((v, q) => [v, q])); for (let d = 1; d <= m; d++) { const c = kc(d); if (c) { const [a, b] = pos(d), [e] = pos(d * 10 + c - 1); g.line("t" + d, a, b, e, b, { c: "line", w: 2 }); } } for (let v = 1; v <= n; v++) { const [x, yy] = pos(v), q = seen.get(v), nw = q != null && st.a != null && q >= st.a, last = q === st.k - 1 && !st.al; g.box("n" + v, x, yy, cw - 4, rh - 5, { t: String(v), size: Math.max(11, Math.min(14, cw * 0.46)), bold: true, r: v < 10 ? 12 : 5, c: last ? "g1" : nw ? "g1" : q != null ? "g2" : "g0", fill: last ? "solid" : q != null ? "tint" : "pane" }); } if (st.t === "up" || st.t === "down") { const a = pos(st.fr), b = pos(st.to); if (st.t === "up") { const gy = a[1] + rh / 2, ex = x0 + cw + 6; if (a[0] > ex + 4) g.line("mh", a[0], gy, ex, gy, { c: "red", w: 2.4, layer: 2 }); g.line("mv", a[0] > ex + 4 ? ex : a[0], gy, b[0] + (cw - 4) / 2 - 1, b[1] - 6, { c: "red", w: 2.4, arrow: true, layer: 2 }); } } y = y1 + (m - 1) * rh + 22; const o = ord.slice(0, st.k), tl = o.length > 9 ? "…, " + o.slice(-9).join(", ") : o.join(", "); note("o", st.k ? [st.al ? `đủ ${n} số` : tl, st.al ? `all ${n}` : tl] : [" ", " "], { size: 14, bold: true, c: "g2" }); }
    g.text("floor", 0, y, "");
  },
};
