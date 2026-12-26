const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3842, Toggle Light Bulbs. A bulb is on at the end exactly when it was pressed an odd number of times, so flip a flag per press and read the flags in increasing order. Viewers play, pause, step or scrub, switch language, change speed and try random lists of presses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 7, 1, 3, 5, 3, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 30, 20, 10]] },
    ex1: { name: ["Tắt hết", "All off again"], input: [[1, 2, 3, 2, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = [r(1, 9), r(10, 40), r(41, 70), r(71, 100)]; return [arr(r(5, 9), () => P[r(0, 3)])];
  },
  code: [
    "on = [False] * 101",
    "for b in bulbs:",
    "    on[b] = not on[b]",
    "return [i for i in range(1, 101) if on[i]]",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...new Set(A)].sort((a, b) => a - b), cnt = (v) => A.filter((w) => w === v).length, right = V.filter((v) => cnt(v) % 2), wrong = V.filter((v) => cnt(v) % 2 === 0), S = Array(101).fill(false), K = Array(101).fill(0), snap = () => ({ on: V.filter((v) => S[v]), K: V.map((v) => K[v]) }), few = n <= 14, ls = (a) => `[${a.join(", ")}]`;
    const zero = snap(), fin = { on: right, K: V.map(cnt) };
    push(0, ["Bấm xong thì bóng nào còn sáng?", "After the presses, which bulbs are on?"], ["Có 100 bóng, lúc đầu đều tắt. Mỗi số là một lần <b>bấm công tắc</b> của bóng đó: tắt thành sáng, sáng thành tắt.", "There are 100 bulbs, all off. Each number is one <b>press on the switch</b> of that bulb: off turns on, on turns off."], { i: -1, ...zero });
    push(0, [right.length ? `Còn sáng: ${right.join(", ")}` : "Không bóng nào còn sáng", right.length ? `Still on: ${right.join(", ")}` : "No bulb is on"], ["Trả về theo thứ tự <b>tăng dần</b>. Những bóng không được bấm thì vẫn tắt nên không vẽ.", "They are returned in <b>increasing</b> order. Bulbs never pressed stay off and are not drawn."], { i: -1, ...fin, show: 1 });
    if (wrong.length) push(1, ["Có trong danh sách là sáng?", "In the list means on?"], [`Sai: bóng <b>${wrong[0]}</b> bị bấm <b>${cnt(wrong[0])}</b> lần. Lần bấm thứ hai lại tắt nó đi.`, `Wrong: bulb <b>${wrong[0]}</b> is pressed <b>${cnt(wrong[0])}</b> times. The second press turns it off again.`], { i: -1, ...zero, on: V, bad: wrong });
    else push(1, ["Có trong danh sách là sáng?", "In the list means on?"], ["Ở đây thì đúng, nhưng bóng nào bị bấm <b>hai lần</b> sẽ tắt lại.", "True here, but a bulb pressed <b>twice</b> would be off again."], { i: -1, ...zero });
    push(1, ["Bấm lẻ lần thì sáng, chẵn lần thì tắt", "Odd presses: on. Even presses: off"], ["Hai lần bấm triệt tiêu nhau, nên thứ tự bấm không quan trọng. Mỗi bóng chỉ cần nhớ <b>một trạng thái</b>.", "Two presses cancel out, so their order does not matter. Each bulb needs only <b>one flag</b>."], { i: -1, ...zero });
    push(2, ["Lúc đầu đều tắt", "All off at the start"], ["Đọc danh sách từ trái sang phải.", "Read the list from left to right."], { i: -1, ...zero, m: 1, lines: [0] });
    A.forEach((v, i) => { S[v] = !S[v]; K[v]++; if (few) push(2, S[v] ? [`Bấm bóng ${v}: sáng`, `Press bulb ${v}: on`] : [`Bấm bóng ${v}: tắt`, `Press bulb ${v}: off`], [K[v] === 1 ? "Lần bấm đầu tiên của bóng này." : `Đây là lần bấm thứ <b>${K[v]}</b> của nó.`, K[v] === 1 ? "The first press on this bulb." : `Press number <b>${K[v]}</b> on it.`], { i, ...snap(), m: 1, now: v, lines: [1, 2] }); });
    const answer = []; for (let v = 1; v <= 100; v++) if (S[v]) answer.push(v);
    push(2, ["Đọc các bóng từ 1 tới 100", "Read the bulbs from 1 to 100"], [`Gom các bóng đang sáng: <b>${ls(answer)}</b>. Đi theo số hiệu nên đã tăng dần, khỏi sắp xếp.`, `Collect the ones that are on: <b>${ls(answer)}</b>. Going by number, they are already sorted.`], { i: n, ...snap(), m: 1, show: 1, lines: [3] });
    if (answer.join() !== right.join()) throw new Error("recorded run differs from counting presses");
    end([answer.length ? `Còn sáng: <b>${ls(answer)}</b>.` : "Danh sách rỗng: <b>[]</b>.", answer.length ? `Still on: <b>${ls(answer)}</b>.` : "An empty list: <b>[]</b>."], ["Mỗi lần bấm một phép đảo, rồi đọc 100 bóng: <b>O(n + 100)</b>.", "One flip per press, then 100 bulbs to read: <b>O(n + 100)</b>."], ["Thao tác làm hai lần thì mất tác dụng: chỉ cần biết số lần <b>chẵn hay lẻ</b>.", "When doing something twice undoes it, all that matters is whether the count is <b>odd or even</b>."], { i: n, ...snap(), m: 1, show: 1 });
    return { answer, steps, A, V, n };
  },

  draw(st, g, { A, V, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h1", ["các lần bấm", "the presses"], { size: 13.5 });
    cells("a", A, (v, i) => (i === st.i ? "g1!" : i < st.i ? "soft-" : "g0"), { max: 46, idx: false });
    y += 6;
    note("h2", ["các bóng đèn", "the bulbs"], { size: 13.5 });
    const m = V.length, c = Math.min(62, (W - 14) / m), d = Math.min(44, c - 6), X = (i) => W / 2 + (i - (m - 1) / 2) * c, cy = y + d / 2 + 4;
    V.forEach((v, i) => { const on = st.on.includes(v), bad = (st.bad || []).includes(v); g.box("b" + i, X(i), cy, d, d, { t: v, size: Math.min(17, d * .42), bold: true, r: d / 2, c: bad ? "red" : on ? "g2" : "soft", fill: on ? "solid" : "pane", ink: on ? undefined : "ink", on: v === st.now }); g.text("k" + i, X(i), cy + d / 2 + 13, bad ? ["sai", "wrong"] : on ? ["sáng", "on"] : ["tắt", "off"], { size: 13, bold: on, c: bad ? "red" : on ? "g2" : "soft" }); if (st.m || st.show) g.text("n" + i, X(i), cy + d / 2 + 31, "×" + st.K[i], { size: 13, bold: v === st.now, c: v === st.now ? "g1" : "ink" }); });
    y = cy + d / 2 + 44;
    if (st.m || st.show) note("h3", ["dấu × là số lần đã bấm", "× shows the number of presses"], { size: 13 });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
