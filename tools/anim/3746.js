const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3746, Minimum String Length After Balanced Removals. Every removal takes as many a's as b's, so their difference never changes. And while both letters remain, some a stands next to a b and can go. What is left is exactly the difference. Viewers play, pause, step or scrub, switch language, change speed and try random strings of a and b.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bbabbaab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabbab"] },
    ex1: { name: ["Chỉ có một loại chữ", "One letter only"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => "ab"[r(0, 1)]).join("")];
  },
  code: [
    ["a = số chữ 'a' trong s", "a = number of 'a' in s"],
    ["b = số chữ 'b' trong s", "b = number of 'b' in s"],
    ["return |a − b|", "return |a − b|"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, a = [...s].filter((c) => c === "a").length, b = n - a, answer = Math.abs(a - b), L = []; let alive = [...s].map((_, i) => i); while (n <= 40) { let k = -1; for (let i = 0; i + 1 < alive.length; i++) if (s[alive[i]] !== s[alive[i + 1]]) { k = i; break; } if (k < 0) break; const p = [alive[k], alive[k + 1]]; alive = alive.filter((_, i) => i !== k && i !== k + 1); L.push({ p, alive: [...alive] }); } const all = [...s].map((_, i) => i);
    push(0, ["Xóa đoạn có số a bằng số b", "Remove parts with equal a's and b's"], ["Mỗi lần xóa một <b>đoạn liên tiếp</b> như vậy. Muốn chuỗi còn lại <b>ngắn nhất</b>.", "Each time one such <b>contiguous part</b> goes. Make the rest <b>as short as possible</b>."], { al: all });
    push(0, [`Ngắn nhất: ${answer}`, `The shortest: ${answer}`], [`Có ${a} chữ a và ${b} chữ b.`, `There ${a === 1 ? "is" : "are"} ${a} a and ${b} b.`], { al: alive });
    push(1, ["Thử mọi thứ tự xóa?", "Try every order of removals?"], ["Số thứ tự <b>bùng nổ</b>. Hãy tìm thứ gì không đổi qua mỗi lần xóa.", "The number of orders <b>explodes</b>. Look for something no removal changes."], { al: all });
    push(1, ["Thứ tự xóa có quan trọng?", "Does the order matter?"], ["Không, vì <b>hiệu a − b</b> luôn giữ nguyên dù xóa thế nào.", "No: <b>the difference a − b</b> stays the same whatever we remove."], { al: all });
    push(2, [`Hiệu không đổi: |${a} − ${b}| = ${answer}`, `The difference is fixed: |${a} − ${b}| = ${answer}`], [`Mỗi lần xóa bớt a và b <b>bằng nhau</b>. Nên luôn còn ít nhất <b>${answer}</b> chữ.`, `Each removal takes <b>equally many</b> a's and b's. So at least <b>${answer}</b> letter${es(answer)} always remain${answer === 1 ? "s" : ""}.`], { al: all, ct: true, lines: [0, 1] });
    push(2, ["Có xuống tới đúng số đó không?", "Can we get down to exactly that?"], ["Còn cả hai loại chữ thì <b>chắc chắn có a đứng cạnh b</b>. Cặp đó xóa được.", "While both letters remain, <b>some a stands next to a b</b>. That pair can go."], { al: all, ct: true, lines: [2] });
    let pv = all; L.slice(0, 9).forEach((q) => { push(2, [`Xóa cặp ${s[q.p[0]]}${s[q.p[1]]}`, `Remove the pair ${s[q.p[0]]}${s[q.p[1]]}`], [`Còn <b>${q.alive.length}</b> chữ, hiệu vẫn là ${answer}.`, `<b>${q.alive.length}</b> letter${es(q.alive.length)} left, the difference is still ${answer}.`], { al: q.alive, p: q.p, ct: true, lines: [2] }); });
    push(2, answer ? [`Chỉ còn toàn chữ ${a > b ? "a" : "b"}`, `Only ${a > b ? "a" : "b"}'s are left`] : ["Chuỗi đã rỗng", "The string is empty"], ["Đúng bằng chặn dưới, <b>không thể ngắn hơn</b>.", "It meets the lower bound: <b>nothing shorter exists</b>."], { al: alive, ct: true, lines: [2] });
    end([`Độ dài nhỏ nhất: <b>${answer}</b>.`, `The smallest length: <b>${answer}</b>.`], ["Chỉ cần đếm: <b>một lượt duyệt</b>.", "Just counting: <b>one pass</b>."], ["Nhiều cách biến đổi? Tìm <b>đại lượng không đổi</b> rồi chỉ ra cách đạt được.", "Many possible moves? Find <b>what never changes</b>, then show it can be reached."], { al: alive, ct: true, lines: [2] });
    return { answer, steps, s, n, a, b };
  },

  draw(st, g, { s, n, a, b, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const al = new Set(st.al), p = st.p || []; note("n", ["xanh: a; cam: b; gạch đỏ: vừa xóa", "blue: a; orange: b; red: just removed"], { size: 13 }); cells("c", [...s].map((c, i) => (al.has(i) || p.includes(i) ? c : "")), (v, i) => (p.includes(i) ? "red~" : al.has(i) ? (s[i] === "a" ? "g0" : "g1") : "~"), { max: 42, h: 38, size: 18 });
    if (st.ct) { let na = 0, nb = 0; st.al.forEach((i) => (s[i] === "a" ? na++ : nb++)); const u = Math.min(26, (W - 60) / Math.max(a, b)), x0 = W / 2 - (Math.max(a, b) * u) / 2 + 12; [["a", na, a, "g0"], ["b", nb, b, "g1"]].forEach(([t, k, m, l], r) => { const yy = y + 14 + r * 28; g.text("h" + r, x0 - 26, yy, `${t}: ${k}`, { size: 14, bold: true }); for (let i = 0; i < k; i++) g.box(`u${r}_${i}`, x0 + (i + 0.5) * u + 6, yy, u - 4, 20, { r: 4, ...look(i >= Math.min(na, nb) ? "g2!" : l) }); }); y += 62; note("dn", [`xanh lá: phần chênh lệch = ${answer}`, `green: the difference = ${answer}`], { size: 13 }); }
    if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
