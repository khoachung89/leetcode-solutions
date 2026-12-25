const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3927, Minimize Array Sum Using Divisible Replacements. Each number can become its smallest divisor present in the array, and a sieve running from small values to large hands that divisor to every multiple exactly once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 10, 12, 5, 9, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 8, 3]] },
    ex1: { name: ["Không ai chia hết ai", "Nobody divides anybody"], input: [[7, 5, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(r(1, 3), 16))];
  },
  code: [
    ["có[x] = đúng với mỗi x trong nums", "present[x] = true for each x in nums"],
    ["nhỏ[1 … max] = 0", "small[1 … max] = 0"],
    ["với d = 1 … max,  nếu có[d]:", "for d = 1 … max,  if present[d]:"],
    ["    với mỗi bội m = d, 2d, 3d, …:", "    for each multiple m = d, 2d, 3d, …:"],
    ["        nếu nhỏ[m] = 0:   nhỏ[m] = d", "        if small[m] = 0:   small[m] = d"],
    ["return tổng nhỏ[x] của mọi x trong nums", "return the sum of small[x] over all x in nums"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mx = Math.max(...A), has = Array(mx + 1).fill(false), B = Array(mx + 1).fill(0); A.forEach((x) => (has[x] = true)); const log = []; for (let d = 1; d <= mx; d++) if (has[d]) { const nw = [], old = []; for (let m = d; m <= mx; m += d) { if (B[m] === 0) { B[m] = d; if (mx < 60) nw.push(m); } else if (mx < 60) old.push(m); } log.push({ d, nw, old, B: mx < 60 ? [...B] : [] }); }
    const to = A.map((x) => B[x]), answer = to.reduce((s, v) => s + v, 0), sum = A.reduce((s, v) => s + v, 0), ch = A.findIndex((x, i) => to[i] !== x), chain = A.find((x) => A.some((p) => p !== x && x % p === 0 && B[p] !== p));
    push(0, ["Ghi đè bằng một ước của nó", "Overwrite with a divisor"], ch >= 0 ? [`Chẳng hạn ${num(A[ch])} chia hết cho ${num(to[ch])}, và ${num(to[ch])} có trong mảng, nên <b>${num(A[ch])} được đổi thành ${num(to[ch])}</b>.`, `For example ${numE(A[ch])} is divisible by ${numE(to[ch])}, which is in the array, so <b>${numE(A[ch])} may become ${numE(to[ch])}</b>.`] : ["Một số được đổi thành số khác trong mảng nếu <b>chia hết cho số đó</b>. Ở đây không có cặp nào.", "A number may become another number of the array when it is <b>divisible by it</b>. No such pair exists here."], {});
    push(0, ["Làm tổng nhỏ nhất", "Make the sum as small as possible"], [`Từ ${num(sum)} xuống còn <b>${num(answer)}</b>.`, `It goes from ${numE(sum)} down to <b>${numE(answer)}</b>.`], { to: true });
    push(1, ["Phải đổi qua nhiều bước?", "Do we need chains of changes?"], ["Không. Ước của ước vẫn là ước, nên đổi <b>thẳng một lần</b> sang ước nhỏ nhất có trong mảng là đủ.", "No. A divisor of a divisor is still a divisor, so <b>one direct change</b> to the smallest one present is enough."], {});
    push(1, ["Mỗi số dò mọi số khác?", "Check every other number?"], ["100.000 số thì có <b>10 tỉ</b> cặp phải thử.", "100,000 numbers make <b>10 billion</b> pairs to test."], {});
    push(2, ["Kẻ một ô cho mỗi giá trị", "One cell for each value"], [`Giá trị nhỏ thôi, ở đây tới ${num(mx)}. Mỗi ô sẽ ghi <b>ước nhỏ nhất có trong mảng</b>.`, `Values are small, up to ${numE(mx)} here. Each cell will hold <b>its smallest divisor in the array</b>.`], { B: Array(mx + 1).fill(0).slice(0, 60), lines: [0, 1] });
    log.slice(0, 9).forEach((l) => push(2, [`d = ${l.d}: đánh dấu các bội`, `d = ${l.d}: mark its multiples`], l.nw.length ? [`Ghi ${l.d} vào ô <b>${l.nw.slice(0, 8).join(", ")}${l.nw.length > 8 ? "…" : ""}</b>.${l.old.length ? ` Ô ${l.old.slice(0, 5).join(", ")} đã có số nhỏ hơn, giữ nguyên.` : ""}`, `Write ${l.d} into <b>${l.nw.slice(0, 8).join(", ")}${l.nw.length > 8 ? "…" : ""}</b>.${l.old.length ? ` ${l.old.slice(0, 5).join(", ")} already ha${l.old.length === 1 ? "s" : "ve"} a smaller one.` : ""}`] : [`Mọi bội của ${l.d}, kể cả chính nó, <b>đã có ước nhỏ hơn</b>.`, `Every multiple of ${l.d}, itself included, <b>already has a smaller divisor</b>.`], { B: l.B, d: l.d, nw: l.nw, lines: [2, 3, 4] }));
    push(2, ["Tra bảng rồi cộng", "Look up and add"], [`${to.slice(0, 9).map(num).join(" + ")} = <b>${num(answer)}</b>.`, `${to.slice(0, 9).map(numE).join(" + ")} = <b>${numE(answer)}</b>.`], { to: true, B: B.slice(0, 60), look: true, lines: [5] });
    end([`Tổng nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest sum is <b>${numE(answer)}</b>.`], ["Đi qua các bội như sàng: khoảng <b>1,2 triệu</b> bước với giá trị tới 100.000.", "Walking the multiples like a sieve: about <b>1.2 million</b> steps for values up to 100,000."], ["Cần ước nhỏ nhất cho mọi số: để <b>mỗi ước tự đi tìm các bội</b>, từ nhỏ đến lớn.", "To give every number its smallest divisor, let <b>each divisor visit its multiples</b>, small ones first."], { to: true, lines: [5] });
    return { answer, steps, A, to, mx };
  },

  draw(st, g, { A, to, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("a", A, (v, i) => (v === st.d ? "g1!" : st.to ? (to[i] !== v ? "g0" : "") : ""), { idx: false, max: 50 });
    if (st.to) { note("dn", ["↓ ước nhỏ nhất có trong mảng", "↓ smallest divisor present"], { size: 13 }); cells("b", to, (v, i) => (v !== A[i] ? "g2!" : "g2"), { idx: false, max: 50 }); }
    if (st.B) { note("sn", ["số nhỏ: giá trị; trong ô: ước nhỏ nhất", "small number: value; in the cell: divisor"], { size: 13 }); const per = 8; for (let i = 1; i <= mx; i += per) { const row = Array.from({ length: per }, (_, j) => i + j); cells("s" + i, row.map((m) => (m <= mx ? st.B[m] || "" : "")), (v, j) => { const m = row[j]; if (m > mx) return "-"; return st.nw && st.nw.includes(m) ? "g1!" : st.look && A.includes(m) ? "g2!" : v ? "g0" : A.includes(m) ? "~" : ""; }, { idx: false, max: 39, h: 32, size: 16 }); row.forEach((m, j) => { if (m <= mx) g.text("x" + m, W / 2 + (j - (per - 1) / 2) * Math.min(39, (W - 14) / per), y + 2, m, { size: 12.5, bold: A.includes(m), c: A.includes(m) ? "ink" : "soft" }); }); y += 14; } }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
