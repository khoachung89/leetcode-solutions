const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4002, Count Valid Sequences. An even product needs at least one even part, so count every way to split n into k parts with walls between candies and take away the ways where all parts are odd. Viewers play, pause, step or scrub, switch language, change speed and try random n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 3] },
    ex1: { name: ["Không có dãy toàn lẻ", "No all-odd sequence"], input: [6, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 30); return [n, r(1, n)];
  },
  code: [
    ["tất_cả = C(n − 1, k − 1)", "all = C(n − 1, k − 1)"],
    ["nếu n − k chẵn:", "if n − k is even:"],
    ["    toàn_lẻ = C((n − k)/2 + k − 1, k − 1)", "    all_odd = C((n − k)/2 + k − 1, k − 1)"],
    ["ngược lại:   toàn_lẻ = 0", "otherwise:   all_odd = 0"],
    ["return (tất_cả − toàn_lẻ) mod (10⁹ + 7)", "return (all − all_odd) mod (10⁹ + 7)"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007n, pw = (b, e) => { let z = 1n; for (b %= M; e; e >>= 1n) { if (e & 1n) z = z * b % M; b = b * b % M; } return z; }, C = (a, b) => { if (b < 0 || b > a) return 0; b = Math.min(b, a - b); let u = 1n, v = 1n; for (let i = 1; i <= b; i++) { u = u * BigInt(a - b + i) % M; v = v * BigInt(i) % M; } return Number(u * pw(v, M - 2n) % M); };
    const all = C(n - 1, k - 1), ev = (n - k) % 2 === 0, h = (n - k) / 2, odd = ev ? C(h + k - 1, k - 1) : 0, answer = (all - odd + 1000000007) % 1000000007;
    let L = null; if (n <= 12 && all <= 24) { L = []; const go = (s, left) => { if (s.length === k - 1) { L.push([...s, left]); return; } for (let v = 1; left - v >= k - 1 - s.length; v++) go([...s, v], left - v); }; go([], n); }
    const eg = Array(k).fill(1); if (k <= 14) { let x = n - k; for (let i = k - 1; x > 0; i = i ? i - 1 : k - 1) { const v = Math.min(x, i === k - 1 ? Math.ceil((n - k) / 2) || 1 : 1); eg[i] += v; x -= v; } }
    const eo = Array(k).fill(1); if (ev && k <= 14) { eo[0] += 2 * Math.ceil(h / 2); if (k > 1) eo[1] += 2 * Math.floor(h / 2); else eo[0] = n; }
    const few = n <= 14;
    push(0, [`Chia ${num(n)} thành ${num(k)} phần`, `Split ${numE(n)} into ${numE(k)} part${es(k)}`], [`Mỗi phần là số nguyên dương, đổi thứ tự là <b>một dãy khác</b>.${few ? ` Chẳng hạn ${eg.join(" + ")}.` : ""}`, `Each part is a positive integer, and a different order is <b>a different sequence</b>.${few ? ` For example ${eg.join(" + ")}.` : ""}`], { cut: few ? eg : undefined });
    push(0, ["Đếm dãy có tích chẵn", "Count those with an even product"], [`Có <b>${num(answer)}</b> dãy như vậy${all > 1e6 ? " (lấy dư cho 10⁹ + 7)" : ""}.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>${all > 1e6 ? " (modulo 10⁹ + 7)" : ""}.`], { list: true, mark: true });
    push(1, ["Liệt kê hết rồi đếm?", "List them all and count?"], [`Ở đây đã có ${num(all)} dãy. Với n = 500.000 thì số dãy dài <b>hơn trăm nghìn chữ số</b>.`, `Here there ${all === 1 ? "is" : "are already"} ${numE(all)}. For n = 500,000 that number has <b>over a hundred thousand digits</b>.`], { list: true });
    push(1, ["Đặt sẵn một phần chẵn rồi chia tiếp?", "Fix one even part and split the rest?"], ["Dãy có hai phần chẵn sẽ bị <b>đếm hai lần</b>. \"Ít nhất một\" rất khó đếm thẳng.", "A sequence with two even parts would be <b>counted twice</b>. \"At least one\" is hard to count directly."], { list: true });
    push(2, ["Đếm phần ngược lại", "Count the opposite"], ["Tích lẻ chỉ khi <b>mọi phần đều lẻ</b>. Vậy đáp án = tất cả − toàn lẻ.", "The product is odd only when <b>every part is odd</b>. So the answer = all − all-odd."], { list: true, mark: true });
    push(2, ["Tất cả: đặt vách giữa các viên kẹo", "All: put walls between candies"], [`${num(n)} viên kẹo có ${num(n - 1)} khe. Chọn ${num(k - 1)} khe để đặt vách: C(${n - 1}, ${k - 1}) = <b>${num(all)}</b>.`, `${numE(n)} cand${n === 1 ? "y has" : "ies have"} ${numE(n - 1)} gap${es(n - 1)}. Choose ${numE(k - 1)} for the walls: C(${n - 1}, ${k - 1}) = <b>${numE(all)}</b>.`], { cut: few ? eg : undefined, sum: 1, lines: [0] });
    push(2, ev ? ["Toàn lẻ: mỗi phần giữ 1 viên", "All odd: each part keeps one"] : ["Toàn lẻ: không thể", "All odd: impossible"], ev ? [`Mỗi phần lẻ là 1 viên cộng vài <b>đôi</b>. Còn ${n} − ${k} = ${n - k} viên, tức <b>${h}</b> đôi để chia.`, `An odd part is one candy plus some <b>pairs</b>. ${n} − ${k} = ${n - k} remain, that is <b>${h}</b> pair${es(h)} to hand out.`] : [`Mỗi phần giữ 1 viên thì còn ${n - k} viên, là số lẻ, <b>không chia thành đôi được</b>. Toàn lẻ = 0.`, `After one candy each, ${n - k} remain, an odd number that <b>cannot be paired</b>. All-odd = 0.`], { cut: few && ev ? eo : undefined, one: true, sum: ev ? 1 : 2, lines: ev ? [1] : [3] });
    if (ev) push(2, [`Chia ${h} đôi cho ${num(k)} phần`, `Hand ${h} pair${es(h)} to ${numE(k)} part${es(k)}`], [`Lại là kẹo và vách, nhưng phần nào cũng có thể nhận 0 đôi: C(${h + k - 1}, ${k - 1}) = <b>${num(odd)}</b>.`, `Candies and walls again, but a part may get 0 pairs: C(${h + k - 1}, ${k - 1}) = <b>${numE(odd)}</b>.`], { cut: few ? eo : undefined, one: true, sum: 2, lines: [2] });
    push(2, ["Lấy hiệu", "Subtract"], [`${num(all)} − ${num(odd)} = <b>${num(answer)}</b>.`, `${numE(all)} − ${numE(odd)} = <b>${numE(answer)}</b>.`], { list: true, mark: true, sum: 3, lines: [4] });
    end([`Có <b>${num(answer)}</b> dãy tích chẵn.`, `<b>${numE(answer)}</b> sequence${es(answer)} ${answer === 1 ? "has" : "have"} an even product.`], ["Chỉ hai tổ hợp, tính từ <b>bảng giai thừa</b> tới 500.000.", "Just two binomials, read from <b>a factorial table</b> up to 500,000."], ["\"Có ít nhất một\" thường dễ hơn khi đếm <b>\"không có cái nào\"</b> rồi trừ đi.", "\"At least one\" is often easier by counting <b>\"none at all\"</b> and subtracting."], { list: true, mark: true, sum: 3, lines: [4] });
    return { answer, steps, n, k, L, all, odd };
  },

  draw(st, g, { n, k, L, all, odd, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("h", [`n = ${n}`, `k = ${k}`], () => "g0", { size: 15 });
    if (st.cut) { const P = st.cut, c = Math.min(26, (W - 16 - (k - 1) * 9) / n), tot = n * c + (k - 1) * 9; let x = W / 2 - tot / 2; const cy = y + 22; P.forEach((p, q) => { const a = x; for (let i = 0; i < p; i++) { const col = st.one ? (i ? "g" + (1 + (Math.ceil(i / 2) % 2) * 2) : "g0") : p % 2 ? "g0" : "g2"; g.box("c" + q + "_" + i, x + c / 2, cy, c - 3, c - 3, { r: c / 2, c: col, fill: "tint" }); x += c; } g.text("s" + q, (a + x) / 2, cy + 26, p, { size: 15, bold: true, c: "ink" }); if (q < k - 1) { g.line("w" + q, x + 4, cy - 17, x + 4, cy + 17, { c: "red", w: 3 }); x += 9; } }); y = cy + 40; note("cn", st.one ? ["xanh: 1 viên bắt buộc, còn lại đi theo đôi", "blue: the one kept, the rest go in pairs"] : ["vách đỏ chia kẹo thành các phần", "red walls split the candies"], { size: 13 }); }
    if (st.list && L) { chips("l", L.map((s) => s.join(" ")), (v, i) => (st.mark ? (L[i].every((x) => x % 2) ? "red" : "g2") : ""), { size: 13.5, h: 26 }); if (st.mark) note("ln", ["đỏ: toàn lẻ, xanh: có số chẵn", "red: all odd, green: has an even part"], { size: 13 }); }
    if (st.sum) chips("m", [[`tất cả ${all}`, `all ${all}`], ...(st.sum > 1 ? [[`toàn lẻ ${odd}`, `all odd ${odd}`]] : []), ...(st.sum > 2 ? [[`còn ${answer}`, `left ${answer}`]] : [])], (v, i) => ["g0", "red", "g2!"][i]);
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
