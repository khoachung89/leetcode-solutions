const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2549, Count Distinct Numbers on Board. Every x on the board writes x − 1, because x leaves remainder 1 when divided by x − 1. So every number from n down to 2 appears. Viewers play, pause, step or scrub, switch language, change speed and try random values of n from 1 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5] },
    ex1: { name: ["Chỉ có số 1", "Only the number 1"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 12)];
  },
  code: [
    "if n == 1:",
    "    return 1",
    "return n - 1",
  ],

  record([n]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const days = [[n]], on = new Set([n]);
    for (;;) { const add = new Set(); for (const x of on) for (let i = 1; i <= n; i++) if (x % i === 1 && !on.has(i)) add.add(i); if (!add.size) break; for (const v of add) on.add(v); days.push([...add].sort((a, b) => a - b)); }
    const answer = n === 1 ? 1 : n - 1;
    if (on.size !== answer) throw new Error("recorded run differs from the day by day simulation");
    const all = [...on], D = days.length - 1, d1 = days[1] || [], from = (b) => Array.from({ length: n - b + 1 }, (_, i) => b + i);
    push(0, [`Bảng chỉ có số ${n}`, `The board holds only ${n}`], ["Mỗi ngày, với mỗi số x trên bảng, viết thêm mọi số i từ 1 tới n mà <b>x chia i dư 1</b>.", "Each day, for every x on the board, write every i from 1 to n for which <b>x divided by i leaves 1</b>."], { on: [n] });
    push(0, [`Rất lâu sau: ${answer} số khác nhau`, `Much later: ${answer} distinct number${es(answer)}`], [n === 1 ? "Không viết thêm được số nào." : n === 2 ? "Bảng vẫn chỉ có số 2." : `Mọi số từ 2 tới ${n} đều có mặt, chỉ thiếu số 1.`, n === 1 ? "Nothing can ever be added." : n === 2 ? "The board still holds only 2." : `Every number from 2 to ${n} is there. Only 1 is missing.`], { on: all, good: true });
    if (D > 0) {
    push(1, [`Ngày 1: ${n} chỉ viết thêm ${d1.join(", ")}`, `Day 1: ${n} only writes ${d1.join(", ")}`], [`Dừng ở đây thì đếm được ${1 + d1.length} số. ` + (D > 1 ? "Nhưng <b>số mới lại viết tiếp</b> vào ngày sau." : "Mô phỏng tiếp thì không có gì mới."), `Stopping here would count ${1 + d1.length} numbers. ` + (D > 1 ? "But the <b>new numbers write too</b> on the next day." : "Simulating on adds nothing new.")], { on: [n, ...d1], fresh: d1, arcs: d1.map((i) => [n, i]) });
    push(1, [`Mô phỏng: phải chạy ${D} ngày`, `Simulating takes ${D} day${es(D)}`], [`Mỗi ngày thử mọi cặp x và i cho tới khi hết số mới. Có số nào <b>chắc chắn</b> được viết không?`, `Each day tries every pair of x and i until nothing is new. Is there a number that is <b>always</b> written?`], { on: all, days: true });
    } else push(1, ["Mô phỏng từng ngày?", "Simulate day by day?"], [`Với n = ${n} thì chẳng có gì xảy ra, nhưng n lớn phải thử rất nhiều cặp x và i.`, `With n = ${n} nothing ever happens, but a large n means trying very many pairs of x and i.`], { on: [n], days: true });
    push(2, ["x chia cho x − 1 luôn dư 1", "x divided by x − 1 always leaves 1"], ["Vì x = 1 · (x − 1) + 1. Chỉ cần <b>x − 1 ≥ 2</b>. Vậy mỗi số luôn kéo theo số đứng ngay trước nó.", "Because x = 1 · (x − 1) + 1. It only needs <b>x − 1 ≥ 2</b>. So every number brings in the one just below it."], { on: [n] });
    for (let x = n; x > 2; x--) push(2, [`Có ${x} thì có ${x - 1}`, `${x} brings in ${x - 1}`], [`${x} = 1 · ${x - 1} + 1, dư 1.`, `${x} = 1 · ${x - 1} + 1, remainder 1.`], { on: from(x - 1), fresh: [x - 1], arcs: [[x, x - 1]], lines: [2] });
    push(2, n === 1 ? ["n = 1: để riêng", "n = 1: a special case"] : ["Dừng ở 2: số 1 không bao giờ có", "Stop at 2: the 1 never appears"], n === 1 ? ["Số 1 đã có sẵn trên bảng, nên đáp án là 1 chứ không phải n − 1 = 0.", "The 1 is on the board from the start, so the answer is 1, not n − 1 = 0."] : ["Số nào chia cho 1 cũng dư <b>0</b>, không thể dư 1.", "Any number divided by 1 leaves <b>0</b>, never 1."], { on: all, one: n > 1, lines: n === 1 ? [0, 1] : [2] });
    end(n === 1 ? ["Trên bảng chỉ có số 1: <b>1</b>.", "The board holds only the 1: <b>1</b>."] : n === 2 ? ["Chỉ có số 2: n − 1 = <b>1</b>.", "Only the 2: n − 1 = <b>1</b>."] : [`Các số từ 2 tới ${n}: n − 1 = <b>${answer}</b>.`, `The numbers from 2 to ${n}: n − 1 = <b>${answer}</b>.`], ["Chỉ một phép trừ: <b>O(1)</b> thời gian và bộ nhớ.", "One subtraction: <b>O(1)</b> time and memory."], ["Trước khi mô phỏng, hãy tìm điều <b>luôn đúng</b> ở mỗi bước. Ở đây là x luôn sinh ra x − 1.", "Before simulating, look for what is <b>always true</b> at each step. Here, x always produces x − 1."], { on: all, good: true });
    return { answer, steps, n, days };
  },

  draw(st, g, { n, days, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 48;
    const C = cells("a", Array.from({ length: n }, (_, i) => i + 1), (v) => (st.one && v === 1 ? "red~" : (st.fresh || []).includes(v) ? "g1#" : st.on.includes(v) ? (st.good ? "g2#" : "g0#") : "line-"), { idx: false, max: 50 });
    (st.arcs || []).forEach(([a, b]) => { const top = C.y - C.h / 2 - 3; g.line("arc" + a + "_" + b, C.X(a - 1), top, C.X(b - 1), top, { bend: -Math.min(40, 10 + 6 * (a - b)), arrow: true, c: "g1", w: 2.4 }); });
    note("lg", st.one ? ["đỏ: không bao giờ được viết", "red: never written"] : st.good ? ["số có trên bảng", "numbers on the board"] : st.fresh ? ["xanh: đã có, cam: vừa viết thêm", "blue: already there, orange: just written"] : ["xanh: đang có trên bảng", "blue: on the board"], { size: 13 });
    if (st.days) days.slice(0, 8).forEach((d, i) => note("d" + i, i ? [`ngày ${i}: thêm ${d.join(", ")}`, `day ${i}: adds ${d.join(", ")}`] : [`lúc đầu: ${d[0]}`, `start: ${d[0]}`], { size: 14.5, bold: true, c: i ? "g1" : "g0" }));
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
