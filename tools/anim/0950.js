const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 950, Reveal Cards In Increasing Order. The routine never looks at the cards. So play it once with empty places: the place that opens first must hold the smallest card, the next one the second smallest. Viewers play, pause, step or scrub, switch language, change speed and try random small decks of different cards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 3, 12, 5, 20, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[17, 13, 11, 2, 3, 5, 7]] },
    ex1: { name: ["Hai lá bài", "Two cards"], input: [[1, 1000]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), s = new Set(); while (s.size < n) s.add(r(1, 60)); return [[...s]];
  },
  code: [
    ["hàng đợi = các chỗ 0, 1, …, n − 1", "queue = places 0, 1, …, n − 1"],
    ["với mỗi lá bài từ nhỏ tới lớn:", "for each card from the smallest up:"],
    ["    lấy chỗ đầu hàng ra,     đặt lá bài vào chỗ đó", "    take the front place,     put the card there"],
    ["    còn chỗ:     chuyển chỗ đầu hàng xuống cuối", "    places left:     move the front place to the back"],
  ],

  record([D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, C = [...D].sort((a, b) => a - b), q = D.map((_, i) => i), answer = Array(n).fill(0), S = [], rs = Array(n).fill(null); C.forEach((c, k) => { const p = q.shift(); answer[p] = c; rs[p] = c; let mv = -1; if (q.length) { mv = q.shift(); q.push(mv); } S.push({ k, c, p, mv, q: [...q], r: n <= 12 ? [...rs] : [] }); }); const sm = n <= 9, id = D.map((_, i) => i), rv = (L) => { const z = [...L], o = []; while (z.length) { o.push(z.shift()); if (z.length) z.push(z.shift()); } return o; }, w = rv(C), wk = w.findIndex((v, i) => v !== C[i]);
    push(0, ["Xếp bộ bài để lật ra tăng dần", "Stack the deck so it reveals in order"], ["Quy trình: <b>lật lá trên cùng</b>, rồi <b>chuyển lá kế tiếp xuống đáy</b>, lặp lại tới hết. Xếp bài thế nào để các lá lật ra từ nhỏ tới lớn?", "The routine: <b>reveal the top card</b>, then <b>move the next one to the bottom</b>, and repeat. How to stack the deck so cards come out from small to large?"], { q: id, r: id.map(() => null) });
    push(0, sm ? [`Xếp: ${answer.map(num).join(", ")}`, `Stack: ${answer.map(numE).join(", ")}`] : [`Xếp lại ${num(n)} lá`, `Restack ${numE(n)} cards`], ["Từ trên xuống dưới (ở đây vẽ từ trái sang phải).", "From top to bottom (drawn here from left to right)."], { q: [], r: sm ? answer : [], ok: 1 });
    push(1, ["Cứ xếp từ nhỏ tới lớn?", "Just sort the deck?"], wk < 0 ? ["Với bộ bài nhỏ thế này thì đúng, nhưng từ ba lá trở lên là sai: các lá bị chuyển xuống đáy sẽ ra muộn.", "It works for a deck this small, but fails from three cards on: cards moved to the bottom come out late."] : [sm ? `Lật ra ${w.map(num).join(", ")}: <b>sai</b>. Các lá bị chuyển xuống đáy sẽ ra muộn.` : "<b>Sai</b>: các lá bị chuyển xuống đáy sẽ ra muộn.", sm ? `It reveals ${w.map(numE).join(", ")}: <b>wrong</b>. Cards moved to the bottom come out late.` : "<b>Wrong</b>: cards moved to the bottom come out late."], { q: id, r: sm ? C : [], bad: wk >= 0 ? 1 : 0 });
    push(2, ["Chơi thử với các chỗ trống", "Play it with empty places"], ["Quy trình <b>không nhìn vào lá bài</b>. Chỗ nào lật đầu tiên, chỗ nào thứ hai… chỉ tùy số lá. Vậy cứ chạy nó trên <b>số chỗ</b>, và chỗ lật thứ k nhận lá nhỏ thứ k.", "The routine <b>never looks at the cards</b>. Which place opens first, second… depends only on the count. Run it on <b>place numbers</b>; the k-th to open gets the k-th smallest card."], { q: id, r: id.map(() => null), k: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Chỗ ${t.p} lật ra: đặt lá ${num(t.c)}`, `Place ${t.p} opens: put card ${numE(t.c)}`], t.mv < 0 ? ["Hết chỗ trong hàng.", "No places are left in the queue."] : t.q.length === 1 ? [`Chỉ còn chỗ ${t.mv}.`, `Only place ${t.mv} is left.`] : [`Rồi chỗ ${t.mv} chuyển xuống cuối hàng.`, `Then place ${t.mv} moves to the back.`], { q: t.q, r: t.r, k: t.k + 1, u: t.p, mv: t.mv, lines: t.mv < 0 ? [1, 2] : [1, 2, 3] })); else push(2, ["Lần lượt từng lá bài", "Card by card"], [`${num(n)} lá.`, `${numE(n)} cards.`], { q: [], r: [], lines: [1, 2, 3] });
    end([sm ? `<b>[${answer.map(num).join(", ")}]</b>` : `Đã xếp xong <b>${num(n)}</b> lá.`, sm ? `<b>[${answer.map(numE).join(", ")}]</b>` : `All <b>${numE(n)}</b> cards are stacked.`], ["Sắp xếp <b>O(n log n)</b>, chạy quy trình O(n).", "Sorting <b>O(n log n)</b>, playing the routine O(n)."], ["Khi quy trình không phụ thuộc dữ liệu, <b>chạy nó trên vị trí</b> để biết ai vào chỗ nào.", "When a routine ignores the data, <b>run it on positions</b> to learn who goes where."], { q: [], r: sm ? answer : [], ok: 1 });
    return { answer, steps, C: sm ? C : [], n, sm, answer };
  },

  draw(st, g, { C, n, sm }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(bộ bài quá dày để vẽ)", "(deck too thick to draw)"]); else { cells("r", st.r.map((v) => (v == null ? "" : v)), (v, i) => (v === "" ? "line" : st.ok ? "g2" : st.bad ? "red" : st.k == null ? "soft" : st.u === i ? "g2!" : "g2"), { max: 46, h: 38 }); if (st.k != null) { const u = Math.min(40, (W - 100) / n), x0 = 88, cy = y + 24; g.text("ql", x0 - 10, cy, ["hàng đợi", "queue"], { size: 13, c: "soft", a: "end" }); st.q.forEach((p, j) => g.box("q" + p, x0 + (j + 0.5) * u, cy, Math.min(30, u - 3), Math.min(30, u - 3), { t: String(p), size: 14, bold: true, r: 15, c: p === st.mv ? "g1" : "g0", fill: "tint", on: p === st.mv })); if (!st.q.length) g.text("qe", x0, cy, ["(rỗng)", "(empty)"], { size: 13, c: "soft", a: "start" }); const c2 = cy + 42; g.text("cl", x0 - 10, c2, ["lá bài", "cards"], { size: 13, c: "soft", a: "end" }); C.forEach((v, j) => { const s = String(v); g.box("c" + j, x0 + (j + 0.5) * u, c2, u - 4, 28, { t: s, size: Math.max(11, Math.min(14, ((u - 6) / s.length) * 1.7)), bold: true, r: 6, c: j < st.k ? "line" : "g3", ink: j < st.k ? "soft" : undefined, fill: j < st.k ? "pane" : "tint", on: j === st.k - 1 }); }); y = c2 + 26; } }
    if (st.done) ans([`xong ${n} lá`, `${n} card${n === 1 ? "" : "s"} stacked`]);
    g.text("floor", 0, y, "");
  },
};
