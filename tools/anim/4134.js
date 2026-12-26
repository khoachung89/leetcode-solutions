const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4134, K-Step Array Simulation. Every comparison in a step reads the old array, so write the new values into a copy and swap at the end of the step. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 5 numbers and 1 to 3 steps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 3, 5, 4], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2, 4, 2], 1] },
    ex1: { name: ["Giảm dần thì đứng yên", "Decreasing stays put"], input: [[3, 2, 1], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => r(1, 9)), r(1, 3)];
  },
  code: [
    "cur = nums",
    "for _ in range(k):",
    "    nxt = cur[:]",
    "    for i in range(n):",
    "        if i > 0 and cur[i] > cur[i-1]: nxt[i] += 1",
    "        if i < n-1 and cur[i] <= cur[i+1]: nxt[i] -= 1",
    "    cur = nxt",
    "return cur",
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7 && k <= 5, m = (x) => String(x).replace("-", "−"), S = []; let cur = [...A];
    for (let q = 1; q <= k; q++) { const nxt = cur.map((v, i) => v + (i > 0 && v > cur[i - 1] ? 1 : 0) - (i < n - 1 && v <= cur[i + 1] ? 1 : 0)); S.push({ q, cur, nxt }); cur = nxt; } const answer = cur;
    { let L = A.map((v) => v); for (let q = 0; q < k; q++) { const D = Array(n).fill(0); for (let i = 1; i < n; i++) { if (L[i] > L[i - 1]) D[i]++; if (L[i - 1] <= L[i]) D[i - 1]--; } L = L.map((v, i) => v + D[i]); } if (L.join() !== answer.join()) throw new Error("recorded run differs from the pair by pair one"); }
    const bad = [...A]; for (let q = 0; q < k; q++) for (let i = 0; i < n; i++) { const v = bad[i]; if (i > 0 && v > bad[i - 1]) bad[i]++; if (i < n - 1 && v <= bad[i + 1]) bad[i]--; }
    const off = bad.join() !== answer.join(), show = (L) => "[" + L.slice(0, 8).map(m).join(", ") + (L.length > 8 ? ", …" : "") + "]";
    push(0, [`Lặp ${k} lượt hai luật nhỏ`, `Repeat two small rules ${k} time${es(k)}`], ["Trong mỗi lượt, số nào <b>lớn hơn số bên trái</b> thì +1. Số nào <b>không lớn hơn số bên phải</b> thì −1. Mọi số đổi <b>cùng lúc</b>.", "In each round a number <b>greater than its left neighbour</b> gets +1. One <b>not greater than its right neighbour</b> gets −1. All change <b>at the same time</b>."], { cur: A });
    push(0, [`Sau ${k} lượt: ${show(answer)}`, `After ${k} round${es(k)}: ${show(answer)}`], ["Hàng trên là lúc đầu, hàng dưới là kết quả.", "The top row is the start, the bottom row the result."], { cur: A, nxt: answer, f: n });
    push(1, off ? [`Sửa ngay trên mảng thì ra ${show(bad)}, sai`, `Changing in place gives ${show(bad)}, wrong`] : ["Đừng sửa ngay trên mảng đang đọc", "Do not change the array you are reading"], ["Khi đó số ở i so với số bên trái <b>đã bị đổi</b> trong lượt này, không còn là giá trị cũ." + (off ? " Ô đỏ là chỗ sai." : " Ví dụ này may mắn vẫn đúng."), "Then the number at i is compared with a left neighbour that has <b>already changed</b> in this round." + (off ? " Red squares are wrong." : " This example happens to survive it.")], { cur: A, nxt: bad, f: n, cmp: 1 });
    push(1, ["Đọc mảng cũ, ghi sang mảng mới", "Read the old array, write to a new one"], ["Trong cả lượt, <b>chỉ đọc hàng cũ</b> và chỉ ghi vào hàng mới. Hết lượt, hàng mới trở thành hàng cũ.", "During the round <b>read only the old row</b> and write only to the new one. At the end the new row becomes the old one."], { cur: A, lines: [2] });
    S.forEach((s) => { if (!sm) return push(2, [`Lượt ${s.q}`, `Round ${s.q}`], ["Tính cả hàng mới từ hàng cũ.", "Work out the whole new row from the old one."], { cur: s.cur, nxt: s.nxt, f: n, q: s.q, lines: [1, 2, 3, 4, 5, 6] }); s.cur.forEach((v, i) => { const a = i > 0 && v > s.cur[i - 1], b = i < n - 1 && v <= s.cur[i + 1], calc = []; if (i > 0) calc.push({ c: a ? "g2" : "g0", t: [`trái: ${m(v)} ${a ? ">" : "≤"} ${m(s.cur[i - 1])} → <strong>${a ? "+1" : "0"}</strong>`.replace(/ ([>]) /, " &gt; "), `left: ${m(v)} ${a ? ">" : "≤"} ${m(s.cur[i - 1])} → <strong>${a ? "+1" : "0"}</strong>`.replace(/ ([>]) /, " &gt; ")] }); if (i < n - 1) calc.push({ c: b ? "red" : "g0", t: [`phải: ${m(v)} ${b ? "≤" : "&gt;"} ${m(s.cur[i + 1])} → <strong>${b ? "−1" : "0"}</strong>`, `right: ${m(v)} ${b ? "≤" : "&gt;"} ${m(s.cur[i + 1])} → <strong>${b ? "−1" : "0"}</strong>`] });
    push(2, [`Lượt ${s.q}: ${m(v)} ${s.nxt[i] === v ? "giữ nguyên" : "thành " + m(s.nxt[i])}`, `Round ${s.q}: ${m(v)} ${s.nxt[i] === v ? "stays" : "becomes " + m(s.nxt[i])}`], [(a && b ? "Vừa +1 vừa −1 nên <b>bù trừ hết</b>." : a ? "Lớn hơn bên trái: <b>+1</b>." : b ? "Không lớn hơn bên phải: <b>−1</b>." : "Không luật nào áp dụng.") + (i === n - 1 && s.q < k ? " Hết lượt, hàng mới thay hàng cũ." : ""), (a && b ? "Both +1 and −1, so they <b>cancel out</b>." : a ? "Greater than its left: <b>+1</b>." : b ? "Not greater than its right: <b>−1</b>." : "Neither rule applies.") + (i === n - 1 && s.q < k ? " The round is over, so the new row replaces the old one." : "")], { cur: s.cur, nxt: s.nxt, f: i + 1, i, q: s.q, lines: i === n - 1 ? [4, 5, 6] : [4, 5], calc }); }); });
    end([`Mảng cuối: <b>${show(answer)}</b>.`, `The final array: <b>${show(answer)}</b>.`], ["Mỗi lượt đọc cả mảng một lần: <b>O(n · k)</b>, nhiều nhất 10.000 phép.", "Each round reads the array once: <b>O(n · k)</b>, at most 10,000 updates."], ["Đề nói <b>“đồng thời”</b>? Đọc bản cũ, ghi bản mới, rồi đổi chỗ. Giống bài 289, Game of Life.", "The statement says <b>“simultaneously”</b>? Read the old copy, write a new one, then swap. Same as 289, Game of Life."], { cur: A, nxt: answer, f: n, lines: [7] });
    return { answer, steps, n, k, sm, m0: answer.map(m) };
  },

  draw(st, g, { n, k, sm, m0, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    const mm = (x) => String(x).replace("-", "−"), o = { x: (W + 68) / 2, w: W - 78, max: 54, h: 40 }; y += 4;
    note("q", st.q ? [`lượt ${st.q} / ${k}`, `round ${st.q} of ${k}`] : [" ", " "], { size: 14.5, bold: true });
    const R = cells("a", st.cur.map(mm), (v, i) => (i === st.i ? "g1#" : st.i !== undefined && Math.abs(i - st.i) === 1 ? "g1" : "g0"), { ...o, idx: false }); g.text("la", 4, R.y, g.t(st.q ? ["hàng cũ", "old row"] : ["lúc đầu", "start"]), { size: 13.5, a: "start" });
    y += 34; if (st.f === undefined && !st.lines) y += 68; else { const N = cells("b", st.cur.map((_, i) => (i < (st.f || 0) ? mm(st.nxt[i]) : "")), (v, i) => (!v ? "line" : st.cmp && v !== m0[i] ? "red#" : st.done ? "g2#" : i === st.i ? "g2#" : "g2"), o); g.text("lb", 4, N.y, g.t(st.q ? ["hàng mới", "new row"] : st.cmp ? ["sửa ngay", "in place"] : st.f ? ["kết quả", "result"] : ["hàng mới", "new row"]), { size: 13.5, a: "start" });
    if (st.q) for (let i = 0; i < st.f; i++) { const d = st.nxt[i] - st.cur[i]; g.line("e" + i, R.X(i), R.y + 23, R.X(i), N.y - 23, { arrow: true, c: d > 0 ? "g2" : d < 0 ? "red" : "soft" }); if (d) g.text("d" + i, R.X(i) + 15, (R.y + N.y) / 2, d > 0 ? "+1" : "−1", { size: 13.5, bold: true, c: d > 0 ? "g2" : "red" }); } } }
    if (st.done) ans("[" + (sm ? m0.join(", ") : m0.slice(0, 6).join(", ") + ", …") + "]");
    g.text("floor", 0, y, "");
  },
};
