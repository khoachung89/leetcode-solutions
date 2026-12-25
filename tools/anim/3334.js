const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3334, Find the Maximum Factor Score of Array. Everything except one element is the part before it joined to the part after it. Prepare the greatest common divisor and least common multiple of every front part and every back part, and each removal takes one step. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 12, 4, 9, 24]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 8, 16]] },
    ex1: { name: ["Giữ nguyên là tốt nhất", "Keeping all is best"], input: [[2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => [2, 3, 4, 6, 8, 9, 12, 18][r(0, 7)])];
  },
  code: [
    ["từ trái sang:   ước và bội của phần đứng trước mỗi i", "left to right:   divisor and multiple of the part before each i"],
    ["từ phải sang:   ước và bội của phần đứng sau mỗi i", "right to left:   divisor and multiple of the part after each i"],
    ["tốt nhất = ước chung lớn nhất × bội chung nhỏ nhất của cả mảng", "best = gcd × lcm of the whole array"],
    ["với mỗi i,   thử bỏ số thứ i:", "for each i,   try removing it:"],
    ["    ước = ƯCLN(trước, sau),     bội = BCNN(trước, sau)", "    divisor = gcd(before, after),     multiple = lcm(before, after)"],
    ["    tốt nhất = max(tốt nhất,   ước × bội)", "    best = max(best,   divisor × multiple)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, G = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }, L = (a, b) => a / G(a, b) * b, pg = [0], pl = [1], sg = Array(n + 1).fill(0), sl = Array(n + 1).fill(1); A.forEach((v, i) => { pg.push(G(pg[i], v)); pl.push(L(pl[i], v)); }); for (let i = n - 1; i >= 0; i--) { sg[i] = G(sg[i + 1], A[i]); sl[i] = L(sl[i + 1], A[i]); } let answer = pg[n] * pl[n], bi = -1; const sm = n <= 7 && pl[n] < 100000, T = []; A.forEach((v, i) => { const a = G(pg[i], sg[i + 1]), b = L(pl[i], sl[i + 1]), w = a * b > answer; if (w) { answer = a * b; bi = i; } if (sm) T.push({ i, a, b, s: a * b, w, bs: answer }); });
    const R = [A.map((_, i) => pg[i]), A.map((_, i) => pl[i]), A.map((_, i) => sg[i + 1]), A.map((_, i) => sl[i + 1])];
    push(0, ["Điểm = ước chung lớn nhất × bội chung nhỏ nhất", "Score = greatest divisor × least multiple"], ["Được bỏ đi <b>nhiều nhất một số</b>. Tìm điểm lớn nhất của phần còn lại.", "You may remove <b>at most one number</b>. Find the largest score of what is left."], {});
    push(0, [`Điểm lớn nhất: ${num(answer)}`, `The largest score: ${numE(answer)}`], bi < 0 ? ["Không bỏ số nào.", "Remove nothing."] : [`Bỏ số <b>${num(A[bi])}</b> đi.`, `Remove the <b>${numE(A[bi])}</b>.`], { rm: bi });
    push(1, ["Bỏ từng số rồi tính lại từ đầu?", "Remove each and recompute it all?"], ["Mỗi lần tính lại cả mảng: <b>O(n²)</b>. Ở đây vẫn kịp, nhưng có cách gọn hơn.", "Going over the array each time is <b>O(n²)</b>. Fine here, but there is a neater way."], {});
    push(2, ["Bỏ i = phần trước ghép phần sau", "Without i = front part + back part"], ["ƯCLN và BCNN đều <b>ghép được</b> từ hai phần. Vậy tính sẵn mọi phần trước và mọi phần sau.", "Both gcd and lcm <b>can be joined</b> from two parts. So prepare every front and back part."], { rm: 0, bra: true, i0: Math.floor(n / 2) });
    if (sm) { push(2, ["Đi từ trái: phần đứng trước", "From the left: the front parts"], ["Phần rỗng có ước 0 và bội 1 để ghép vào không đổi gì.", "An empty part uses divisor 0 and multiple 1, so joining it changes nothing."], { rows: 2, lines: [0] }); push(2, ["Đi từ phải: phần đứng sau", "From the right: the back parts"], ["Làm y hệt theo chiều ngược lại.", "The very same thing in the other direction."], { rows: 4, lines: [1] }); }
    push(2, [`Không bỏ số nào: ${num(pg[n] * pl[n])}`, `Remove nothing: ${numE(pg[n] * pl[n])}`], [`Ước ${num(pg[n])}, bội ${num(pl[n])}, điểm ${num(pg[n])} × ${num(pl[n])}.`, `Divisor ${numE(pg[n])}, multiple ${numE(pl[n])}, score ${numE(pg[n])} × ${numE(pl[n])}.`], { rows: sm ? 4 : 0, bs: pg[n] * pl[n], lines: [2] });
    T.forEach((t) => push(2, [`Bỏ ${num(A[t.i])}: điểm ${num(t.s)}`, `Remove ${numE(A[t.i])}: score ${numE(t.s)}`], [`Ước của ${num(pg[t.i])} và ${num(sg[t.i + 1])} là <b>${num(t.a)}</b>, bội của ${num(pl[t.i])} và ${num(sl[t.i + 1])} là <b>${num(t.b)}</b>. ${t.w ? "Tốt nhất tới giờ." : "Không hơn."}`, `gcd of ${numE(pg[t.i])} and ${numE(sg[t.i + 1])} is <b>${numE(t.a)}</b>; lcm of ${numE(pl[t.i])} and ${numE(sl[t.i + 1])} is <b>${numE(t.b)}</b>. ${t.w ? "Best so far." : "No better."}`], { rows: 4, rm: t.i, cur: t.i, w: t.w, bs: t.bs, lines: [3, 4, 5] })); if (!sm) push(2, ["Thử bỏ từng số", "Try removing each number"], ["Mỗi lần chỉ ghép hai phần đã tính sẵn.", "Each time just join two prepared parts."], { lines: [0, 1, 3, 4, 5] });
    end([`Điểm lớn nhất: <b>${num(answer)}</b>.`, `The largest score: <b>${numE(answer)}</b>.`], ["Hai lượt chuẩn bị, một lượt thử: <b>O(n log V)</b>.", "Two passes to prepare, one to try: <b>O(n log V)</b>."], ["Cần “mọi thứ trừ một phần tử”? Dùng <b>phần trước và phần sau</b>.", "Need “all but one”? Use <b>prefixes and suffixes</b>."], { rm: bi, lines: [6] });
    return { answer, steps, A, R, sm };
  },

  draw(st, g, { A, R, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, i0 = st.bra ? st.i0 : st.cur, look0 = (i) => (st.bra || st.cur != null ? (i < i0 ? "g0!" : i > i0 ? "g3!" : "red~") : st.rm != null && st.rm >= 0 ? (i === st.rm ? "red~" : "g2!") : st.rm === -1 ? "g2!" : ""); const sw = 74;
    table("a", [A], (_, i, j) => look0(j), { side: [""], sw, max: 50, h: 36, size: 17 }); if (st.bra) note("bn", ["xanh: phần trước; tím: phần sau", "blue: front part; purple: back part"], { size: 13 });
    if (st.rows) { y += 2; const lb = [["ước trước", "gcd before"], ["bội trước", "lcm before"], ["ước sau", "gcd after"], ["bội sau", "lcm after"]]; table("t", R, (_, i, j) => (i >= st.rows ? "-" : j === st.cur ? (i < 2 ? "g0!" : "g3!") : i < 2 ? "g0" : "g3"), { side: lb.map((e) => g.t(e)), sw, max: 50, h: 28, size: 14 }); }
    if (st.bs != null) chips("z", [[`tốt nhất: ${st.bs}`, `best: ${st.bs}`]], () => (st.w ? "g2#" : "g2")); }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
