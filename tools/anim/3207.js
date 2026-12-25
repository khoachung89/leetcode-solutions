const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3207, Maximum Points After Enemy Battles. A fight always gives one point, so only the weakest enemy is worth fighting. Win once against it, absorb everyone else for free energy, then fight it until the energy runs out. Viewers play, pause, step or scrub, switch language, change speed and try random a few enemies and a starting energy.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 3, 5], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 2], 2] },
    ex1: { name: ["Không thắng nổi trận nào", "Cannot win a single fight"], input: [[5, 6], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 5), () => r(2, 8)); return [a, Math.min(...a) + r(-1, 6)];
  },
  code: [
    ["yếu nhất = min(năng lượng các kẻ địch)", "low = min(enemy energies)"],
    ["sức < yếu nhất:   trả về 0          (không đánh nổi trận đầu)", "energy < low:   return 0          (cannot win the first fight)"],
    ["đánh kẻ yếu nhất một lần để có 1 điểm", "fight the weakest once to get 1 point"],
    ["hấp thụ mọi kẻ còn lại:   sức += tổng − yếu nhất", "absorb all the others:   energy += total − low"],
    ["đánh kẻ yếu nhất tới khi hết sức", "fight the weakest until the energy runs out"],
    ["trả về (sức ban đầu + tổng − yếu nhất) / yếu nhất,     bỏ phần lẻ", "return (starting energy + total − low) / low,     rounded down"],
  ],

  record([A, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, low = Math.min(...A), S = A.reduce((a, b) => a + b, 0), lo = A.indexOf(low), sm = n <= 7 && E + S <= 60, answer = E < low ? 0 : Math.floor((E + S - low) / low), full = E + S - low;
    push(0, ["Đánh để lấy điểm, hấp thụ để lấy sức", "Fight for points, absorb for energy"], ["<b>Đánh</b>: mất sức bằng kẻ địch, được 1 điểm, nó vẫn còn. <b>Hấp thụ</b>: cần có sẵn 1 điểm, được sức của nó, nó biến mất.", "<b>Fight</b>: lose its energy, get 1 point, it stays. <b>Absorb</b>: needs 1 point, gain its energy, it is gone."], { e: E, p: 0, ab: [] });
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)} point${es(answer)}`], answer ? [`Mọi điểm đều lấy từ kẻ yếu nhất, năng lượng <b>${num(low)}</b>.`, `Every point comes from the weakest enemy, energy <b>${numE(low)}</b>.`] : ["Không đủ sức đánh ai cả.", "There is not enough energy to fight anyone."], {});
    push(1, ["Thử mọi thứ tự đánh và hấp thụ?", "Try every order of actions?"], ["Riêng chọn ai bị hấp thụ đã có <b>2ⁿ</b> cách.", "Choosing whom to absorb alone has <b>2ⁿ</b> ways."], {});
    push(2, [`Chỉ đánh kẻ yếu nhất: ${num(low)}`, `Fight only the weakest: ${numE(low)}`], ["Đánh ai cũng được <b>1 điểm</b>, và kẻ địch không mất đi. Vậy luôn đánh kẻ rẻ nhất.", "Any fight gives <b>1 point</b> and the enemy stays. So always fight the cheapest."], { e: E, p: 0, ab: [], hit: lo, lines: [0] });
    if (E < low) push(2, [`Sức ${num(E)} < ${num(low)}: không đánh nổi`, `Energy ${numE(E)} < ${numE(low)}: no fight`], ["Không có điểm thì cũng <b>không được hấp thụ</b> ai.", "Without a point we <b>cannot absorb</b> anyone either."], { e: E, p: 0, ab: [], hit: lo, bad: true, lines: [1] });
    else { let e = E - low; const ab = []; push(2, ["Đánh trận đầu: 1 điểm", "The first fight: 1 point"], [`Sức còn ${num(E)} − ${num(low)} = <b>${num(e)}</b>. Giờ đã <b>được hấp thụ</b>.`, `Energy ${numE(E)} − ${numE(low)} = <b>${numE(e)}</b>. Now we <b>may absorb</b>.`], { e, p: 1, ab: [], hit: lo, lines: [2] }); if (sm) A.forEach((v, i) => { if (i === lo) return; ab.push(i); e += v; push(2, [`Hấp thụ kẻ địch ${v}`, `Absorb the enemy ${v}`], [`Không tốn gì, sức lên <b>${num(e)}</b>.`, `It costs nothing; energy is now <b>${numE(e)}</b>.`], { e, p: 1, ab: [...ab], cur: i, lines: [3] }); }); else push(2, ["Hấp thụ mọi kẻ còn lại", "Absorb all the others"], ["Chỉ có lợi, không tốn điểm.", "Only gains, no points spent."], { lines: [3] }); if (!sm) e = full - low; push(2, [`Đánh thêm ${num(answer - 1)} trận`, `${numE(answer - 1)} more fight${es(answer - 1)}`], [`${num(e)} chia ${num(low)} được <b>${num(answer - 1)}</b>, dư ${num(e % low)}.`, `${numE(e)} divided by ${numE(low)} is <b>${numE(answer - 1)}</b>, remainder ${numE(e % low)}.`], { e, p: answer, ab: [...ab], hit: lo, sp: true, lines: [4] }); }
    end([`Nhiều nhất <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> point${es(answer)}.`], ["Tìm số nhỏ nhất và tổng: <b>O(n)</b>.", "Find the minimum and the total: <b>O(n)</b>."], ["Tìm hành động <b>không bao giờ có lợi</b>. Bỏ nó đi, bài chỉ còn một công thức.", "Find the action that is <b>never worth it</b>. Drop it and only a formula is left."], { hit: E < low ? null : lo, ab: E < low ? [] : A.map((_, i) => i).filter((i) => i !== lo), lines: [5] });
    return { answer, steps, A, E, n, low, lo, sm, full };
  },

  draw(st, g, { A, E, n, low, lo, sm, full, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const ab = st.ab || [], X = cells("a", A, (_, i) => (i === st.cur ? "g3!" : ab.includes(i) ? "g3-" : i === st.hit ? (st.bad ? "red!" : "g1!") : st.hit != null && i === lo ? "g1" : ""), { idx: false, max: 52, h: 40, size: 18 }); if (st.e != null) { const u = Math.min(20, (W - 20) / Math.max(full, 1)), e = st.e; y += 6; note("n", [`sức hiện có: ${e}`, `energy now: ${e}`], { size: 14, bold: true }); const x0 = W / 2 - (full * u) / 2; g.box("bg", W / 2, y + 14, full * u, 28, { t: "", r: 5, ...look("-") }); if (st.sp) { const q = Math.floor(e / low); for (let i = 0; i < q; i++) g.box("q" + i, x0 + (i + 0.5) * low * u, y + 14, low * u - 3, 28, { t: low * u > 24 ? "+1" : "", size: 13, bold: true, r: 5, ...look("g2!") }); if (e % low) g.box("rm", x0 + (q * low + (e % low) / 2) * u, y + 14, (e % low) * u - 3, 28, { t: "", r: 5, ...look("soft") }); } else if (e > 0) g.box("e", x0 + (e * u) / 2, y + 14, e * u, 28, { t: "", r: 5, ...look("g0") }); y += 36; chips("p", [[`điểm: ${st.p}`, `points: ${st.p}`]], () => "g2"); } }
    if (st.done) ans([`${answer} điểm`, `${answer} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
