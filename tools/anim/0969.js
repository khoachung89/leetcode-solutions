const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 969, Pancake Sorting. Whatever lies at the bottom is never touched by smaller flips. So bring the largest pancake to the top, flip it down to the bottom, and forget about it. Viewers play, pause, step or scrub, switch language, change speed and try random small stacks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 1, 4, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 4, 1]] },
    ex1: { name: ["Đã xếp sẵn", "Already sorted"], input: [[1, 2, 3]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7), a = arr(n, () => 0).map((_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    ["với cỡ = n,     n − 1,     …,     2:", "for size = n,     n − 1,     …,     2:"],
    ["    i = vị trí của bánh số cỡ", "i = where pancake number size lies"],
    ["    đã ở đúng chỗ:     bỏ qua", "    already in place:     skip"],
    ["    chưa ở trên cùng:     lật i + 1 bánh đầu để đưa nó lên", "    not on top:     flip the first i + 1 to bring it up"],
    ["    lật cỡ bánh đầu:     nó xuống đúng chỗ", "    flip the first size:     it lands in its place"],
  ],

  record([A0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A0.length, A = [...A0], answer = [], S = [], fl = (k) => { answer.push(k); A.splice(0, k, ...A.slice(0, k).reverse()); }; for (let z = n; z > 1; z--) { const i = A.indexOf(z); if (i === z - 1) { S.push({ t: 0, z, a: [...A], c: answer.length, fx: n - z + 1 }); continue; } if (i > 0) { fl(i + 1); S.push({ t: 1, z, k: i + 1, a: [...A], c: answer.length, fx: n - z }); } fl(z); S.push({ t: 2, z, k: z, a: [...A], c: answer.length, fx: n - z + 1 }); } if (A.some((v, i) => v !== i + 1)) throw new Error("not sorted"); const sm = n <= 9, m = answer.length;
    push(0, ["Xếp chồng bánh bằng cách lật", "Sort the stack by flipping"], ["Mỗi lần chỉ được xúc <b>k bánh trên cùng</b> rồi lật ngược cả khối. Xếp sao cho bánh nhỏ ở trên, bánh lớn ở dưới.", "One move scoops up <b>the top k pancakes</b> and turns the block over. End with small on top, large at the bottom."], { a: A0, fx: 0 });
    push(0, [m ? `Lật ${num(m)} lần${m <= 8 ? ": " + answer.map(num).join(", ") : ""}` : "Không cần lật", m ? `${numE(m)} flip${es(m)}${m <= 8 ? ": " + answer.map(numE).join(", ") : ""}` : "No flips needed"], ["Mỗi số là k, số bánh được lật. Có nhiều đáp án đúng, không cần ít nhất.", "Each number is k, how many are flipped. Many answers are right; it need not be the shortest."], { a: A0, fx: 0 });
    push(1, ["Đổi chỗ hai bánh như khi sắp xếp thường?", "Swap two pancakes as in a usual sort?"], ["Không được: lật k bánh thì <b>cả k bánh đều đổi chỗ</b>. Xếp đúng phần trên trước thì lần lật sau lại làm hỏng.", "Not allowed: a flip <b>moves all k pancakes</b>. Get the top right first and the next flip ruins it."], { a: A0, fx: 0 });
    push(2, ["Xếp từ đáy lên", "Work from the bottom up"], ["Lật phần trên <b>không đụng tới phần dưới</b>. Vậy đưa bánh lớn nhất xuống đáy là xong hẳn với nó: một lần lật để lên đỉnh, một lần để xuống đáy.", "Flipping the top <b>leaves the bottom alone</b>. So once the largest is at the bottom we are done with it: one flip up, one flip down."], { a: A0, fx: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.t === 0 ? [`Bánh ${t.z} đã đúng chỗ`, `Pancake ${t.z} is in place`] : t.t === 1 ? [`Lật ${t.k}: bánh ${t.z} lên đỉnh`, `Flip ${t.k}: pancake ${t.z} to the top`] : [`Lật ${t.k}: bánh ${t.z} xuống đúng chỗ`, `Flip ${t.k}: pancake ${t.z} into place`], t.t === 0 ? ["Không cần lật.", "No flip needed."] : t.t === 1 ? [`Bánh lớn nhất chưa xếp là ${t.z}. Lật từ nó trở lên.`, `The largest not yet placed is ${t.z}. Flip it with everything above.`] : [`Từ giờ không ai động tới bánh ${t.z} nữa.`, `Nobody touches pancake ${t.z} from now on.`], { a: t.a, fx: t.fx, z: t.z, k: t.k || 0, c: t.c, lines: t.t === 0 ? [1, 2] : t.t === 1 ? [1, 3] : [4] })); if (!sm || !S.length) push(2, n === 1 ? ["Chỉ có một bánh", "Just one pancake"] : ["Lặp cho mọi cỡ", "Repeat for every size"], [n === 1 ? "Đã xong." : `${num(n)} bánh, ${num(m)} lần lật.`, n === 1 ? "Already done." : `${numE(n)} pancakes, ${numE(m)} flip${es(m)}.`], { a: A0, fx: 0, lines: [0, 1, 2, 3, 4] });
    end([m ? (m <= 12 ? `<b>[${answer.map(num).join(", ")}]</b>` : `Xong sau <b>${num(m)}</b> lần lật.`) : "Đã xếp sẵn: <b>[]</b>.", m ? (m <= 12 ? `<b>[${answer.map(numE).join(", ")}]</b>` : `Sorted after <b>${numE(m)}</b> flips.`) : "Already sorted: <b>[]</b>."], ["Mỗi bánh tối đa 2 lần lật: không quá <b>2n</b> lần, thời gian <b>O(n²)</b>.", "At most 2 flips each: no more than <b>2n</b> flips, <b>O(n²)</b> time."], ["Tìm chỗ mà thao tác sau <b>không làm hỏng được nữa</b>, rồi hoàn thành từ đó.", "Find the place that later moves <b>can no longer spoil</b>, and finish that first."], { a: A, fx: n });
    return { answer, steps, n, sm, F: m <= 24 && sm ? answer : [], m: num(m), mE: numE(m), one: m === 1, answer };
  },

  draw(st, g, { n, sm, F, m, mE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chồng quá cao để vẽ)", "(stack too tall to draw)"]); else { const h = 25, cx = W / 2, y0 = y + 15, wd = (v) => 50 + (v / n) * Math.min(190, W - 140); st.a.forEach((v, i) => { const fx = i >= n - st.fx; g.box("p" + v, cx, y0 + i * h, wd(v), h - 4, { t: String(v), size: 14, bold: true, r: 10, c: fx ? "g2" : st.z === v ? "g1" : "g0", fill: "tint", on: st.z === v }); }); const yb = y0 + (n - 1) * h + 15; g.line("pl", cx - wd(n) / 2 - 14, yb, cx + wd(n) / 2 + 14, yb, { c: "soft", w: 3 }); if (st.k) { const x1 = cx - wd(n) / 2 - 20; g.line("br", x1, y0 - 9, x1, y0 + (st.k - 1) * h + 9, { c: "g1", w: 3 }); g.text("kt", x1 - 8, y0 + ((st.k - 1) * h) / 2, String(st.k), { size: 15, bold: true, c: "g1", a: "end" }); } y = yb + 14; if (F.length && (st.c != null || st.done)) chips("f", F.map(String), (v, i) => (st.done || i < st.c ? (i === st.c - 1 && st.k ? "g1!" : "g2") : "line"), { size: 13.5, h: 25 }); }
    if (st.done) ans([`${m} lần lật`, `${mE} flip${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
