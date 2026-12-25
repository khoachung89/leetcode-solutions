const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3896, Minimum Operations to Transform Array into Alternating Prime. Every place is independent: even places climb to the next prime, odd places only step off a prime. One sieve and a next-prime table answer everything. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 2, 7, 5, 24]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Đã đúng sẵn", "Already right"], input: [[5, 6, 7, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 40))];
  },
  code: [
    ["sàng nguyên tố,  kế[x] = số nguyên tố nhỏ nhất ≥ x", "sieve the primes,  next[x] = smallest prime ≥ x"],
    ["với mỗi vị trí i,  x = nums[i]:", "for each place i,  x = nums[i]:"],
    ["    i chẵn:                        tốn += kế[x] − x", "    i even:                       cost += next[x] − x"],
    ["    i lẻ,  x = 2:                   tốn += 2           (2 → 4)", "    i odd,  x = 2:                 cost += 2           (2 → 4)"],
    ["    i lẻ,  x nguyên tố khác:        tốn += 1           (thành số chẵn)", "    i odd,  x another prime:       cost += 1           (becomes even)"],
    ["return tốn", "return cost"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const isP = (v) => { if (v < 2) return false; for (let d = 2; d * d <= v; d++) if (v % d === 0) return false; return true; }, B = A.map((x, i) => { let v = x; while (isP(v) !== (i % 2 === 0)) v++; return v; }), D = B.map((v, i) => v - A[i]), answer = D.reduce((x, y) => x + y, 0), sum = []; D.reduce((s, v, i) => (sum[i] = s + v), 0);
    const pl = D.filter(Boolean);
    push(0, ["Xen kẽ: nguyên tố, không nguyên tố", "Alternate: prime, not prime"], ["Vị trí chẵn phải là <b>số nguyên tố</b>, vị trí lẻ <b>không được</b> là số nguyên tố.", "Even places must hold <b>primes</b>; odd places must <b>not</b>."], { k: 0 });
    push(0, ["Chỉ được cộng 1", "You may only add 1"], answer ? [`Cần ít nhất <b>${answer}</b> lần cộng.`, `At least <b>${answer}</b> addition${es(answer)} ${answer === 1 ? "is" : "are"} needed.`] : ["Mảng đã đúng sẵn: <b>0</b> lần.", "The array is right already: <b>0</b>."], { k: A.length, res: true });
    push(1, ["Thử chia từng số cho mỗi lần cộng?", "Test division after every +1?"], ["100.000 phần tử, mỗi phần tử có thể phải thử nhiều số liền: <b>lặp lại rất nhiều</b>.", "100,000 items, each may test several numbers in a row: <b>a lot of repeated work</b>."], { k: 0 });
    push(1, ["Vị trí lẻ luôn chỉ tốn 1?", "Do odd places always cost 1?"], ["Trừ số 2: cộng 1 thành <b>3, vẫn là nguyên tố</b>. Phải lên tới 4, tốn 2.", "Except for 2: adding 1 gives <b>3, still a prime</b>. It must reach 4, costing 2."], { k: 0, two: true });
    push(2, ["Sàng một lần, dùng mãi", "Sieve once, use it always"], ["Đi từ lớn xuống nhỏ để biết <b>số nguyên tố kế tiếp</b> của mọi x.", "Walk from high to low to know <b>the next prime</b> for every x."], { k: 0, pr: true, lines: [0] });
    A.slice(0, 9).forEach((x, i) => push(2, D[i] ? [`Vị trí ${i}: ${x} lên ${B[i]}`, `Place ${i}: ${x} up to ${B[i]}`] : [`Vị trí ${i}: ${x} giữ nguyên`, `Place ${i}: ${x} stays`], i % 2 ? (D[i] ? (x === 2 ? ["Vị trí lẻ mà gặp 2: 3 cũng nguyên tố nên lên <b>4</b>, tốn 2.", "An odd place holding 2: 3 is prime too, so go to <b>4</b>, cost 2."] : [`${x} là nguyên tố. Cộng 1 thành <b>số chẵn</b>, tốn 1.`, `${x} is prime. Add 1 to make it <b>even</b>, cost 1.`]) : [`${x} không phải nguyên tố: <b>đúng rồi</b>.`, `${x} is not a prime: <b>fine</b>.`]) : D[i] ? [`Vị trí chẵn cần nguyên tố. Kế tiếp là <b>${B[i]}</b>, tốn ${D[i]}.`, `An even place needs a prime. The next one is <b>${B[i]}</b>, cost ${D[i]}.`] : [`${x} đã là nguyên tố: <b>đúng rồi</b>.`, `${x} is already a prime: <b>fine</b>.`], { k: i + 1, i, sum: sum[i], walk: true, lines: [i % 2 ? (x === 2 ? 3 : 4) : 2] }));
    end([pl.length > 1 && pl.length < 9 ? `${pl.join(" + ")} = <b>${answer}</b>.` : `Tổng cộng <b>${answer}</b> lần.`, pl.length > 1 && pl.length < 9 ? `${pl.join(" + ")} = <b>${answer}</b>.` : `<b>${answer}</b> in total.`], ["Sàng tới 100.200 một lần, rồi mỗi vị trí chỉ <b>tra bảng</b>.", "Sieve up to 100,200 once; then each place is <b>one lookup</b>."], ["Các vị trí không ảnh hưởng nhau thì <b>giải riêng từng vị trí</b> rồi cộng lại.", "When places do not affect each other, <b>solve each alone</b> and add up."], { k: A.length, sum: answer, lines: [5] });
    return { answer, steps, A, B, D, P: Array.from({ length: 48 }, (_, v) => v).filter(isP) };
  },

  draw(st, g, { A, B, D, P, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("an", ["mảng nums (xanh: cần nguyên tố; cam: cần khác)", "nums (blue: needs a prime; orange: must not be)"], { size: 13 }); cells("a", A, (v, i) => (i % 2 ? "g1" : "g0") + (i === st.i ? "!" : ""), { max: 52, h: 38 });
    if (st.k) { note("bn", ["sau khi cộng", "after adding"], { size: 13 }); cells("b", B.map((v, i) => (i < st.k ? v : "")), (v, i) => (v === "" ? "" : D[i] ? "g2" + (i === st.i ? "!" : "") : i % 2 ? "g1" : "g0"), { max: 52, h: 38, idx: false }); note("dn", ["số lần cộng", "additions"], { size: 13 }); chips("d", D.map((v, i) => (i < st.k ? `+${v}` : "·")), (v, i) => (i < st.k && D[i] ? "g2" : ""), { size: 14 }); }
    if (st.two) chips("t", ["2", "3", "4"], (v) => (v === "4" ? "g2" : "red"));
    if (st.pr) { note("pn", ["vài số nguyên tố đầu tiên", "the first few primes"], { size: 13 }); chips("p", P, () => "g3", { size: 14 }); }
    if (st.walk && D[st.i]) { note("wn", ["đường đi", "the climb"], { size: 13 }); chips("w", Array.from({ length: D[st.i] + 1 }, (_, j) => A[st.i] + j), (v) => (v === B[st.i] ? "g2!" : ""), { size: 14 }); }
    if (st.sum != null) chips("s", [[`tốn = ${st.sum}`, `cost = ${st.sum}`]], () => "g3"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
