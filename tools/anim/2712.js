const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2712, Minimum Cost to Make All Characters Equal. Look at the borders where 0 meets 1, drawn as red lines. Flipping a front or a back part changes just the one border at its edge. So each border is paid for separately, by the shorter side. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["001101110"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["0011"] },
    ex1: { name: ["Đổi qua lại liên tục", "Alternating all the way"], input: ["010101"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 11), () => r(0, 1)).join("")];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với i từ 1 đến n − 1:", "for i from 1 to n − 1:"],
    ["    s[i] khác s[i − 1]:          (có một ranh giới ở đây)", "    s[i] differs from s[i − 1]:          (a border is here)"],
    ["        tổng += min(i,   n − i)          (lật phần đầu hoặc phần cuối)", "        total += min(i,   n − i)          (flip the front or the back)"],
    ["trả về tổng", "return total"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, T = []; let answer = 0, c = [...s], cnt = 0; for (let i = 1; i < n; i++) if (s[i] !== s[i - 1]) { cnt++; const f = i <= n - i, k = Math.min(i, n - i); answer += k; if (sm) { c = c.map((v, q) => ((f ? q < i : q >= i) ? String(1 - v) : v)); T.push({ i, f, k, tot: answer, c: c.join("") }); } }
    push(0, ["Làm mọi bit giống nhau", "Make all bits equal"], ["Được lật <b>một phần đầu</b> hoặc <b>một phần cuối</b>, tốn bằng số bit bị lật.", "You may flip <b>a front part</b> or <b>a back part</b>, paying one per flipped bit."], {});
    push(0, [`Rẻ nhất là ${num(answer)}`, `The cheapest is ${numE(answer)}`], [`Có <b>${num(cnt)}</b> chỗ 0 và 1 đứng cạnh nhau.`, `There ${cnt === 1 ? "is" : "are"} <b>${numE(cnt)}</b> place${es(cnt)} where 0 meets 1.`], { b: true });
    push(1, ["Thử mọi dãy phép lật?", "Try every sequence of flips?"], ["Mỗi lần lật đổi cả một khúc dài, rất <b>rối</b> nếu nhìn từng bit.", "Each flip changes a long part, which is <b>confusing</b> bit by bit."], {});
    push(2, ["Nhìn vào các ranh giới", "Look at the borders"], ["Trong phần bị lật, hai bit khác nhau <b>vẫn khác nhau</b>. Chỉ ranh giới ở mép thay đổi.", "Inside a flipped part, two different bits <b>stay different</b>. Only the border at its edge changes."], { b: true, lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`Ranh giới ${t.i}: tốn min(${t.i}, ${n - t.i}) = ${t.k}`, `Border ${t.i}: min(${t.i}, ${n - t.i}) = ${t.k}`], [`Lật ${t.k} bit ${t.f ? "đầu" : "cuối"}: ranh giới này <b>mất</b>, các ranh giới khác giữ nguyên. Tổng ${t.tot}.`, `Flip the ${t.f ? "first" : "last"} ${t.k}: this border <b>vanishes</b>, the others stay. Total ${t.tot}.`], { b: true, ...t, lines: [2, 3] })); if (!T.length) push(2, sm ? ["Không có ranh giới nào", "No borders at all"] : ["Cộng từng ranh giới", "Add border by border"], sm ? ["Mọi bit đã giống nhau: tốn 0.", "All bits are already equal: cost 0."] : ["Các ranh giới không ảnh hưởng nhau.", "Borders do not affect each other."], { b: true, lines: [1, 2, 3] });
    end([`Rẻ nhất: <b>${num(answer)}</b>.`, `The cheapest: <b>${numE(answer)}</b>.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Thao tác lên cả khúc dài? Xem nó đổi gì ở <b>các chỗ kề nhau</b>.", "An operation on a long part? See what it does to <b>neighbouring pairs</b>."], { b: true, c: sm ? c.join("") : null, lines: [4] });
    return { answer, steps, s, sm, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { y += 12; const c = st.c || s, top = y, fl = (i) => st.i != null && (st.f ? i < st.i : i >= st.i), C = cells("a", [...c], (v, i) => (fl(i) ? "g1!" : v === "1" ? "g0" : ""), { max: 42 }); if (st.b) for (let i = 1; i < n; i++) if (c[i] !== c[i - 1]) { const x = (C.X(i - 1) + C.X(i)) / 2; g.line("r" + i, x, top - 8, x, top + 42, { c: "red", w: 3 }); } if (st.i != null) { const a = st.f ? 0 : st.i, z = st.f ? st.i - 1 : n - 1; g.line("w", C.X(a) - C.c / 2 + 3, y + 2, C.X(z) + C.c / 2 - 3, y + 2, { c: "g1", w: 3.4 }); y += 12; chips("z", [[`lật ${st.k} bit`, `flip ${st.k}`], [`tổng: ${st.tot}`, `total: ${st.tot}`]], (_, i) => (i ? "g2" : "g1"), { size: 13 }); } else if (st.b) note("nn", ["vạch đỏ: ranh giới giữa 0 và 1", "red line: a border between 0 and 1"], { size: 12.5 }); }
    if (st.done) ans([`tốn ${out}`, `cost ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
