const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3133, Minimum Array End. Every element must keep the ones of x, so only the zero places of x are free. Counting up through such numbers is plain binary counting in the free places, so pour the bits of n − 1 into them. Viewers play, pause, step or scrub, switch language, change speed and try random small n and x.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 4] },
    ex1: { name: ["x không có chỗ trống ở dưới", "No free place low down"], input: [2, 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 14), r(1, 14)];
  },
  code: [
    ["kết quả = x,     còn = n − 1", "result = x,     rest = n − 1"],
    ["đi từ bit thấp nhất lên cao,   khi còn > 0:", "from the lowest bit upward,   while rest > 0:"],
    ["    bit này của x là 1:   giữ nguyên, bỏ qua", "    this bit of x is 1:   keep it, move on"],
    ["    bit này của x là 0:   đặt vào đó bit cuối của còn,     còn = còn / 2", "    this bit of x is 0:   put the last bit of rest there,     rest = rest / 2"],
    ["trả về kết quả", "return result"],
  ],

  record([n, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let res = x, q = n - 1, bit = 1, p = 0, j = 0; const T = [], sm = n <= 40 && x <= 63, src = []; while (q > 0) { const one = Math.floor(x / bit) % 2 === 1; if (!one) { const b = q % 2; if (b) res += bit; q = Math.floor(q / 2); if (sm) { src.push([j, p]); T.push({ p, one, b, j, res, ok: [...src] }); } j++; } else if (sm) T.push({ p, one, res, ok: [...src] }); bit *= 2; p++; } const answer = res, bn = (v) => v.toString(2), L = [], N = Math.max(bn(answer).length, 3), K = Math.max(1, bn(n - 1).length); if (sm) for (let i = 0; i < Math.min(n, 40); i++) { let v = x, w = i, b = 1; while (w) { if (!(x & b)) { if (w & 1) v |= b; w >>= 1; } b <<= 1; } L.push(v); }
    push(0, [`${num(n)} số tăng dần, AND bằng ${num(x)}`, `${numE(n)} increasing number${es(n)}, AND is ${numE(x)}`], ["Tìm giá trị <b>nhỏ nhất</b> có thể của số cuối cùng.", "Find the <b>smallest</b> possible last number."], {});
    push(0, [`Số cuối nhỏ nhất là ${num(answer)}`, `The smallest last number is ${numE(answer)}`], sm ? (L.length <= 8 ? [`Dãy đó là <b>${L.join(", ")}</b>.`, `The list is <b>${L.join(", ")}</b>.`] : [`Dãy đó bắt đầu bằng <b>${L.slice(0, 5).join(", ")}, …</b>`, `The list starts with <b>${L.slice(0, 5).join(", ")}, …</b>`]) : ["Mọi số trong dãy đều giữ các bit 1 của x.", "Every number keeps the ones of x."], { res: true });
    push(1, ["Đếm dần lên từ x?", "Count up from x?"], ["n tới <b>100 triệu</b>, các số lại cách xa nhau.", "n goes up to <b>100 million</b> and the numbers lie far apart."], {});
    push(2, ["Bit 1 của x phải giữ, bit 0 thì tự do", "Ones of x stay, zeros are free"], ["Các số hợp lệ tăng dần như <b>đếm nhị phân trên các ô tự do</b>. Số cuối cách x đúng n − 1 bước.", "Valid numbers grow like <b>binary counting in the free places</b>. The last is n − 1 steps after x."], { fr: true, cur: x, ok: [], lines: [0] });
    T.forEach((t) => push(2, t.one ? [`Cột ${2 ** t.p}: x có 1, giữ nguyên`, `Column ${2 ** t.p}: x has 1, keep it`] : [`Cột ${2 ** t.p}: ô tự do, nhận bit ${t.b}`, `Column ${2 ** t.p}: free, takes bit ${t.b}`], t.one ? ["Bỏ qua cột này, <b>chưa dùng</b> bit nào của n − 1.", "Skip it; <b>no bit</b> of n − 1 is used."] : [`Bit thứ ${t.j + 1} từ phải của n − 1 rơi vào đây. Kết quả: <b>${t.res}</b>.`, `Bit ${t.j + 1} from the right of n − 1 lands here. Result: <b>${t.res}</b>.`], { fr: true, cur: t.res, ...t, lines: [1, t.one ? 2 : 3] })); if (!sm) push(2, ["Rải các bit của n − 1", "Pour the bits of n − 1"], ["Từ thấp lên cao, chỉ vào ô tự do.", "From low to high, only into free places."], { lines: [1, 2, 3] });
    end([`Số cuối nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest last number is <b>${numE(answer)}</b>.`], ["Mỗi bit xét một lần: <b>O(log n + log x)</b>.", "Each bit once: <b>O(log n + log x)</b>."], ["Có những bit <b>bị cố định</b>? Phần còn lại vẫn đếm như số nhị phân thường.", "Some bits are <b>fixed</b>? The rest still counts like plain binary."], { fr: true, cur: answer, ok: src, res: true, lines: [4] });
    return { answer, steps, n, x, sm, N, K, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, x, sm, N, K, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const u = Math.min(40, (W - 84) / N), X = (p) => W / 2 + 36 + ((N - 1) / 2 - p) * u, bt = (v, p) => Math.floor(v / 2 ** p) % 2, rw = (key, lb, v, len, lk, h) => { g.text(key + "l", X(N - 1) - u / 2 - 36, y + h / 2, lb, { size: 13, c: "ink" }); for (let p = 0; p < len; p++) g.box(key + p, X(p), y + h / 2, u - 4, h, { t: bt(v, p), size: 17, bold: true, r: 5, ...look(lk(p)) }); y += h; }; for (let p = 0; p < N; p++) g.text("c" + p, X(p), y + 6, 2 ** p, { size: 11.5, c: "soft" }); y += 18; rw("x", `x = ${x}`, x, N, (p) => (st.p === p ? "g1!" : bt(x, p) ? "g0" : st.fr ? "~" : ""), 32); if (st.fr) { y += 12; const used = new Map(st.ok || []); rw("n", `n − 1 = ${n - 1}`, n - 1, K, (p) => (st.j === p ? "g3!" : used.has(p) ? "g3" : ""), 32); y += 34; const y0 = y; rw("r", ["kết quả", "result"], st.cur, N, (p) => (st.p === p ? (st.one ? "g0!" : "g3!") : bt(x, p) ? "g0" : [...used.values()].includes(p) ? "g3" : "~"), 32); (st.ok || []).forEach(([a, p]) => g.line("a" + a, X(a), y0 - 32, X(p), y0 - 3, { c: "g3", w: a === st.j ? 3 : 1.6, arrow: true, dim: st.j != null && a !== st.j, layer: 2 })); y += 4; } else if (st.res) { y += 12; rw("r", ["kết quả", "result"], answer, N, (p) => (bt(x, p) ? "g0" : bt(answer, p) ? "g3" : ""), 32); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
