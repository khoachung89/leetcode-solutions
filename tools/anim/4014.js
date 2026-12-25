const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4014, Minimum Total Price After Applying Discounts. Turn \"pay the least\" into \"save the most\": sort prices and vouchers from high to low and pair them in order, because swapping any crossed pair only saves more. Viewers play, pause, step or scrub, switch language, change speed and try random prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 30, 21], [50, 60]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[100, 70], [10, 40, 50]] },
    ex1: { name: ["Giảm hẳn 100%", "A full 100% off"], input: [[7, 3, 9], [100, 100]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 60)), arr(r(1, 6), () => r(1, 100))];
  },
  code: [
    ["sắp prices giảm dần,  sắp discounts giảm dần", "sort prices descending,  sort discounts descending"],
    ["bớt = 0", "saved = 0"],
    ["với i = 0 … min(số món, số phiếu) − 1:", "for i = 0 … min(items, vouchers) − 1:"],
    ["    bớt += prices[i] · discounts[i]", "    saved += prices[i] · discounts[i]"],
    ["return (100 · tổng giá − bớt) / 100", "return (100 · sum(prices) − saved) / 100"],
  ],

  record([A, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [...A].sort((a, b) => b - a), D = [...C].sort((a, b) => b - a), k = Math.min(P.length, D.length), all = A.reduce((s, v) => s + v, 0);
    let s = 0; const log = Array.from({ length: k }, (_, i) => { s += P[i] * D[i]; return { i, p: P[i], d: D[i], c: P[i] * D[i], s }; }), answer = (all * 100 - s) / 100, V = (x) => { const [a, b] = String(x).split("."); return num(a) + (b ? "," + b : ""); }, E = (x) => { const [a, b] = String(x).split("."); return numE(a) + (b ? "." + b : ""); };
    let bad = 0; const up = [...D.slice(0, k)].reverse(); up.forEach((d, i) => (bad += P[i] * d));
    const cross = k > 1 && P[0] !== P[k - 1] && D[0] !== D[k - 1];
    push(0, ["Mỗi món tối đa một phiếu giảm giá", "At most one voucher per item"], [`Có ${A.length} món và ${C.length} phiếu. Phiếu 50% đặt lên món giá 20 thì bớt được 10.`, `There ${A.length === 1 ? "is 1 item" : `are ${A.length} items`} and ${C.length} voucher${es(C.length)}. A 50% voucher on an item priced 20 saves 10.`], {});
    push(0, ["Trả ít tiền nhất có thể", "Pay as little as possible"], [`Giá gốc cộng lại là ${V(all)}. Dùng phiếu khéo nhất thì chỉ trả <b>${V(answer)}</b>.`, `The full prices add up to ${E(all)}. With the best use of vouchers we pay only <b>${E(answer)}</b>.`], {});
    push(1, ["Phiếu to đặt lên món rẻ?", "Big vouchers on cheap items?"], cross ? [`Ghép ngược như vậy chỉ bớt được ${V(bad / 100)}, trong khi có thể bớt <b>${V(s / 100)}</b>.`, `Pairing them that way saves only ${E(bad / 100)}, while <b>${E(s / 100)}</b> is possible.`] : ["Phiếu theo <b>phần trăm</b>, nên đặt lên món rẻ thì bớt được rất ít.", "Vouchers are <b>percentages</b>, so on a cheap item they save very little."], cross ? { sorted: true, wrong: true, n: k } : {});
    push(1, ["Thử mọi cách ghép?", "Try every pairing?"], ["10 món với 10 phiếu đã có <b>3,6 triệu</b> cách, mà đề cho tới 100.000.", "10 items with 10 vouchers already give <b>3.6 million</b> ways, and there can be 100,000."], {});
    push(2, ["Trả ít nhất là bớt nhiều nhất", "Paying least means saving most"], ["Phiếu d% trên món giá p bớt <b>p × d / 100</b>. Phiếu nào cũng bớt được chút ít, nên dùng càng nhiều phiếu càng tốt.", "A d% voucher on price p saves <b>p × d / 100</b>. Every voucher saves something, so use as many as we can."], {});
    push(2, ["Sắp cả hai từ lớn đến bé", "Sort both from high to low"], ["Nếu phiếu to nằm ở món rẻ hơn thì <b>đổi chỗ hai phiếu</b> luôn bớt được nhiều hơn. Nên cứ ghép theo thứ tự.", "If a bigger voucher sits on a cheaper item, <b>swapping the two</b> always saves more. So pair them in order."], { sorted: true, n: 0, lines: [0, 1] });
    log.slice(0, 8).forEach((l) => push(2, [`${num(l.p)} với phiếu ${l.d}%`, `${numE(l.p)} with ${l.d}% off`], [`Bớt ${num(l.p)} × ${l.d} / 100 = <b>${V(l.c / 100)}</b>. Tổng đã bớt ${V(l.s / 100)}.`, `Saves ${numE(l.p)} × ${l.d} / 100 = <b>${E(l.c / 100)}</b>. Saved so far ${E(l.s / 100)}.`], { sorted: true, n: l.i + 1, cur: l.i, sv: [V(l.s / 100), E(l.s / 100)], lines: [2, 3] }));
    if (A.length !== C.length) push(2, A.length > C.length ? ["Hết phiếu", "Out of vouchers"] : ["Hết món", "Out of items"], A.length > C.length ? [`Còn ${A.length - C.length} món rẻ nhất, <b>trả đủ giá</b>.`, `The ${A.length - C.length} cheapest left <b>pay full price</b>.`] : [`Còn ${C.length - A.length} phiếu nhỏ nhất, <b>bỏ không</b>.`, `The ${C.length - A.length} smallest voucher${es(C.length - A.length)} <b>stay${C.length - A.length === 1 ? "s" : ""} unused</b>.`], { sorted: true, n: k, sv: [V(s / 100), E(s / 100)], lines: [2] });
    end([`Phải trả ${V(all)} − ${V(s / 100)} = <b>${V(answer)}</b>.`, `We pay ${E(all)} − ${E(s / 100)} = <b>${E(answer)}</b>.`], ["Hai lần sắp xếp, rồi <b>một lượt</b> cộng.", "Two sorts, then <b>one pass</b> to add up."], ["Muốn tổng các tích lớn nhất: <b>lớn ghép với lớn, bé ghép với bé</b>.", "To make a sum of products as large as possible, pair <b>big with big and small with small</b>."], { sorted: true, n: k, end: [V(answer), E(answer)], lines: [4] });
    return { answer, steps, A, C, P, D, k };
  },

  draw(st, g, { A, C, P, D, k }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const a = st.sorted ? P : A, b = st.sorted ? D : C, m = Math.max(a.length, b.length), pad = (L) => [...L, ...Array(m - L.length).fill("")], on = (i) => i < st.n, cl = (i, L) => (i >= L.length ? "-" : st.wrong ? (on(i) ? "red" : "") : i === st.cur ? "g0!" : on(i) ? "g2" : "");
    note("pn", ["giá các món", "prices"]); const t = cells("p", pad(a), (v, i) => cl(i, a), { idx: false, max: 58 }); y += st.n ? 24 : 0;
    const u = cells("d", pad(st.wrong ? [...D.slice(0, k)].reverse().concat(D.slice(k)) : b).map((v) => (v === "" ? "" : v + "%")), (v, i) => cl(i, b), { idx: false, max: 58 }); note("dn", ["phiếu giảm giá", "vouchers"]);
    for (let i = 0; i < (st.n || 0); i++) g.line("l" + i, t.X(i), t.y + 20, u.X(i), u.y - 20, { c: st.wrong ? "red" : i === st.cur ? "g0" : "g2", w: i === st.cur ? 4 : 2.5 });
    if (st.sv) chips("s", [[`đã bớt ${st.sv[0]}`, `saved ${st.sv[1]}`]], () => "g1"); if (st.done) ans([`đáp án ${st.end[0]}`, `answer ${st.end[1]}`]);
    g.text("floor", 0, y, "");
  },
};
