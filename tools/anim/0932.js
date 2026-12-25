const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 932, Beautiful Array. Put all odd numbers before all even ones: an odd and an even never have a whole average. Each half is the same problem at half the size, so grow the row by doubling. Viewers play, pause, step or scrub, switch language, change speed and try random any n up to 14, sometimes more.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4] },
    ex1: { name: ["Chỉ một số", "A single number"], input: [1] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 5) ? r(1, 14) : r(15, 200)];
  },
  code: [
    ["dãy = [1]", "row = [1]"],
    ["chừng nào dãy còn ngắn hơn n:", "while the row is shorter than n:"],
    ["    lẻ = mọi 2x − 1 của dãy,     bỏ số lớn hơn n", "    odds = every 2x − 1 of the row,     drop those above n"],
    ["    chẵn = mọi 2x của dãy,     bỏ số lớn hơn n", "    evens = every 2x of the row,     drop those above n"],
    ["    dãy = lẻ rồi tới chẵn", "    row = odds,     then evens"],
    ["trả về dãy", "return the row"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = [[1]], H = [1]; while (R.at(-1).length < n) { const p = R.at(-1), a = p.map((x) => 2 * x - 1).filter((x) => x <= n), b = p.map((x) => 2 * x).filter((x) => x <= n); R.push([...a, ...b]); H.push(a.length); } const answer = R.at(-1); if (n <= 200) { const ps = []; answer.forEach((v, i) => { ps[v] = i; }); for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { const s = answer[i] + answer[j]; if (s % 2 === 0 && ps[s / 2] > i && ps[s / 2] < j) throw new Error("average"); } if (answer.length !== n || new Set(answer).size !== n) throw new Error("size"); } const sm = n <= 14, ls = (a) => a.join(", ");
    push(0, [`Xếp 1 tới ${num(n)}, không số nào ở giữa là trung bình`, `Order 1 to ${numE(n)} with no average in between`], ["Với hai số bất kỳ trong dãy, <b>trung bình của chúng không được nằm giữa chúng</b>. Dãy nào thỏa cũng được.", "For any two numbers of the row, <b>their average must not stand between them</b>. Any such row will do."], { k: -1 });
    push(0, sm ? [`Ví dụ: ${ls(answer)}`, `For example: ${ls(answer)}`] : ["Có thể có nhiều đáp án", "There may be many answers"], ["Có nhiều đáp án đúng.", "Many answers are right."], { k: -1, a: 1 });
    push(1, ["Để nguyên 1, 2, 3, …?", "Leave it as 1, 2, 3, …?"], n > 2 ? ["<b>Sai</b>: 2 là trung bình của 1 và 3 mà lại đứng giữa. Còn thử mọi cách xếp thì có n! cách.", "<b>Wrong</b>: 2 is the average of 1 and 3 and stands between them. Trying all orders means n! of them."] : ["Với n nhỏ thế này thì được, nhưng từ n = 3 là sai: 2 là trung bình của 1 và 3.", "Fine for such a small n, but wrong from n = 3 on: 2 is the average of 1 and 3."], { k: -1, w: n > 2 ? 1 : 0 });
    push(2, ["Số lẻ trước, số chẵn sau", "Odd numbers first, even ones after"], ["Lẻ cộng chẵn là số lẻ, nên <b>không có trung bình nguyên</b>: hai nửa không làm phiền nhau. Trong mỗi nửa, nhân đôi (và trừ 1) một dãy đẹp thì nó <b>vẫn đẹp</b>.", "Odd plus even is odd, so there is <b>no whole average</b>: the halves never disturb each other. Doubling a good row (and taking off 1) <b>keeps it good</b>."], { k: 0, lines: [0] });
    if (sm) for (let i = 1; i < R.length; i++) { const p = R[i - 1], dr = 2 * p.length - R[i].length; push(2, [`Từ ${p.length} số thành ${R[i].length} số`, `From ${p.length} number${es(p.length)} to ${R[i].length}`], [`Lẻ: <b>${ls(R[i].slice(0, H[i]))}</b>. Chẵn: <b>${ls(R[i].slice(H[i]))}</b>.${dr ? ` Bỏ ${dr} số lớn hơn ${n}.` : ""}`, `Odd: <b>${ls(R[i].slice(0, H[i]))}</b>. Even: <b>${ls(R[i].slice(H[i]))}</b>.${dr ? ` ${dr} above ${n} dropped.` : ""}`], { k: i, lines: [1, 2, 3, 4] }); } else push(2, ["Gấp đôi tới khi đủ dài", "Double until long enough"], [`${R.length - 1} vòng.`, `${R.length - 1} rounds.`], { k: 0, lines: [1, 2, 3, 4] });
    end([sm ? `<b>[${ls(answer)}]</b>` : `Đã xếp xong <b>${num(n)}</b> số.`, sm ? `<b>[${ls(answer)}]</b>` : `All <b>${numE(n)}</b> numbers are placed.`], ["Mỗi vòng dài gấp đôi, tổng cộng <b>O(n)</b> phép tính.", "Each round doubles, <b>O(n)</b> work in total."], ["Chia sao cho <b>hai phần không ảnh hưởng nhau</b>, rồi mỗi phần là bài cũ thu nhỏ.", "Split so that <b>the parts cannot affect each other</b>; each part is the old problem, smaller."], { k: R.length - 1, a: 1 });
    return { answer, steps, R: sm ? R : [], H, n, sm, answer };
  },

  draw(st, g, { R, H, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(38, (W - 10) / n), row = (key, L, cy, f) => L.forEach((v, i) => g.box(key + i, W / 2 + (i - (L.length - 1) / 2) * u, cy, u - 4, Math.min(30, u), { t: String(v), size: Math.max(11, Math.min(16, (u - 6) * 0.62)), bold: true, r: 6, ...f(v, i) })); if (st.k < 0) { const L = st.a ? answer : answer.map((_, i) => i + 1), cy = y + 40; row("p", L, cy, (v, i) => ({ c: st.w ? (i < 3 ? "red" : "soft") : st.a ? (v % 2 ? "g0" : "g1") : "soft", fill: st.a || (st.w && i < 3) ? "tint" : "pane", on: st.w && i === 1 })); if (st.w) { const X = (i) => W / 2 + (i - (n - 1) / 2) * u; g.line("ar", X(0), cy - 18, X(2), cy - 18, { c: "red", w: 2.6, bend: 18, layer: 0 }); } y = cy + 28; } else { for (let i = 0; i <= st.k; i++) { const cy = y + 18 + i * 44, z = i === st.k; row("r" + i + "_", R[i], cy, (v, j) => ({ c: i === 0 ? "soft" : j < H[i] ? "g0" : "g1", fill: z ? "tint" : "pane", on: z && !st.done && i > 0 })); } y += 18 + st.k * 44 + 24; } if (st.a || st.k > 0) chips("lg", [g.t(["lẻ: 2x − 1", "odd: 2x − 1"]), g.t(["chẵn: 2x", "even: 2x"])], (v, i) => ["g0", "g1"][i], { size: 12.5, h: 24 }); }
    if (st.done) ans([`xếp xong ${n} số`, `${n} number${n === 1 ? "" : "s"} placed`]);
    g.text("floor", 0, y, "");
  },
};
