const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2383, Minimum Hours of Training to Win a Competition. Energy only falls, so it must start above the sum of all opponents. Experience only grows, so walk through the opponents and add just enough whenever it is short. Viewers play, pause, step or scrub, switch language, change speed and try random sets of 2 to 5 opponents with small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 3, [1, 4, 3, 2], [2, 6, 3, 1]] },
    ex1: { name: ["Không cần tập", "No training needed"], input: [9, 4, [1, 2, 3], [3, 5, 2]] },
    ex2: { name: ["Chỉ thiếu kinh nghiệm", "Only experience is short"], input: [10, 1, [1, 1, 1], [1, 1, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [r(1, 14), r(1, 6), arr(n, () => r(1, 5)), arr(n, () => r(1, 9))];
  },
  code: [
    "hours = max(0, sum(energy) + 1 - initialEnergy)",
    "exp = initialExperience",
    "for e in experience:",
    "    if exp <= e:",
    "        hours += e + 1 - exp",
    "        exp = e + 1",
    "    exp += e",
    "return hours",
  ],

  record([E0, X0, E, X]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length, big = n > 8, sum = E.reduce((a, v) => a + v, 0), wins = (e, x) => { for (let i = 0; i < n; i++) { if (e <= E[i] || x <= X[i]) return false; e -= E[i]; x += X[i]; } return true; };
    let he = 0; while (!wins(E0 + he, 1e9)) he++; let hx = 0; while (!wins(1e9, X0 + hx)) hx++; const plain = he + hx;
    const ne = Math.max(0, Math.max(...E) + 1 - E0), nx = Math.max(0, Math.max(...X) + 1 - X0), naive = ne + nx, h = (k) => `${k} hour${es(k)}`;
    push(0, [`Thắng lần lượt ${n} đối thủ`, `Beat ${n} opponent${es(n)} in order`], ["Mỗi trận cần năng lượng <b>và</b> kinh nghiệm đều <b>lớn hơn hẳn</b> đối thủ. Thắng thì mất năng lượng và được thêm kinh nghiệm, đúng bằng số của họ.", "In each match your energy <b>and</b> experience must be <b>strictly larger</b>. After a win you lose their energy and gain their experience."], { i: -1 });
    push(0, plain ? [`Cần tập ít nhất ${plain} giờ`, `At least ${h(plain)} of training`] : ["Không cần tập giờ nào: 0", "No training at all: 0"], [`Mỗi giờ tập trước giải tăng 1 điểm cho một chỉ số. Ở đây: năng lượng <b>+${he}</b>, kinh nghiệm <b>+${hx}</b>.`, `Each hour before the contest adds 1 point to one of the two. Here: energy <b>+${he}</b>, experience <b>+${hx}</b>.`], { i: -1 });
    push(1, ["Chỉ cần hơn đối thủ mạnh nhất?", "Just be stronger than the strongest?"], [`Lớn nhất là năng lượng ${Math.max(...E)} và kinh nghiệm ${Math.max(...X)}: tính ra ${naive} giờ${naive === plain ? ", lần này trùng đáp án, nhưng cách nghĩ sai" : ", <b>sai</b>"}. Năng lượng <b>hao dần</b> qua từng trận, còn kinh nghiệm thì <b>tăng dần</b>.`, `The maxima are energy ${Math.max(...E)} and experience ${Math.max(...X)}: that gives ${h(naive)}${naive === plain ? ", which happens to match, but the reasoning is wrong" : ", which is <b>wrong</b>"}. Energy <b>drains</b> match after match, while experience <b>builds up</b>.`], { i: -1, max: true });
    push(1, ["Hai chỉ số tách riêng", "The two values are independent"], ["Năng lượng chỉ giảm: so một lần với <b>tổng</b>. Kinh nghiệm chỉ tăng: đi từng trận, <b>thiếu bao nhiêu bù bấy nhiêu</b>.", "Energy only falls: compare it once with the <b>total</b>. Experience only grows: go match by match and <b>add exactly what is missing</b>."], { i: -1 });
    let hours = Math.max(0, sum + 1 - E0); push(2, [`Các trận lấy mất ${num(sum)} năng lượng`, `The matches drain ${numE(sum)} energy`], [`${n === 1 ? "Muốn thắng" : "Muốn thắng cả trận cuối"} thì lúc đầu phải có hơn ${num(sum)}, tức là ít nhất <b>${num(sum + 1)}</b>.`, `${n === 1 ? "To win" : "To win the last match too"}, you must start with more than ${numE(sum)}, so at least <b>${numE(sum + 1)}</b>.`], { i: -1, e: 1, tr: 0, hours: 0, lines: [0] });
    push(2, hours ? [`Năng lượng: tập thêm ${hours} giờ`, `Energy: train ${h(hours)}`] : ["Năng lượng đã đủ", "Energy is already enough"], hours ? [`${num(sum + 1)} − ${E0} = <b>${hours}</b>.`, `${numE(sum + 1)} − ${E0} = <b>${hours}</b>.`] : [`Đang có ${E0}, cần ${num(sum + 1)}. Không phải tập.`, `You have ${E0} and need ${numE(sum + 1)}. No training.`], { i: -1, e: 1, tr: hours, hours, lines: [0] });
    let x = X0; const G = Array(n).fill(0); push(2, [`Sang kinh nghiệm: bắt đầu với ${x}`, `Now experience: start with ${x}`], ["Gặp từng đối thủ theo đúng thứ tự.", "Meet the opponents in the given order."], { i: -1, x, add: 0, hours, lines: [1] });
    X.forEach((e, i) => { const o = x, d = Math.max(0, e + 1 - x); hours += d; x += d; G[i] = d; if (!big) { if (d) push(2, [`${o} ≤ ${e}: tập thêm ${d} giờ`, `${o} ≤ ${e}: train ${d} more hour${es(d)}`], [`Phải có ít nhất ${e + 1}, nên bù <b>${d}</b>. Tổng cộng tới giờ: <b>${hours}</b> giờ.`, `At least ${e + 1} is needed, so add <b>${d}</b>. The total so far: <b>${h(hours)}</b>.`], { i, x: o, add: d, hours, lines: [2, 3, 4, 5] }); push(2, d ? [`${x} > ${e}: thắng, kinh nghiệm lên ${x + e}`, `${x} > ${e}: a win, experience grows to ${x + e}`] : [`${x} > ${e}: thắng luôn, lên ${x + e}`, `${x} > ${e}: an easy win, up to ${x + e}`], [`${x} + ${e} = <b>${x + e}</b>.`, `${x} + ${e} = <b>${x + e}</b>.`], { i, x, add: 0, gain: e, hours, w: i, lines: d ? [6] : [2, 3, 6] }); } x += e; });
    if (big) push(2, ["Đi qua từng đối thủ", "Go through the opponents"], ["Thiếu bao nhiêu bù bấy nhiêu.", "Add exactly what is missing."], { i: -1, x, add: 0, hours, lines: [2, 3, 4, 5, 6] });
    const answer = hours; if (answer !== plain) throw new Error("recorded run differs from trying 0, 1, 2, ... hours");
    end(!answer ? ["Đã đủ mạnh sẵn: <b>0</b> giờ.", "Already strong enough: <b>0</b> hours."] : [`Tập ít nhất <b>${answer}</b> giờ: ${he} cho năng lượng, ${hx} cho kinh nghiệm.`, `At least <b>${h(answer)}</b>: ${he} for energy and ${hx} for experience.`], ["Mỗi đối thủ xét một lần: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each opponent is looked at once: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Đại lượng <b>chỉ giảm</b> thì xét ở cuối, bằng tổng. Đại lượng <b>chỉ tăng</b> thì đi lần lượt và bù đúng phần thiếu.", "A value that <b>only falls</b> is checked at the end, with the total. One that <b>only grows</b> is walked through, adding just what is missing."], { i: -1, hours, w: n - 1 });
    return { answer, steps, E0, X0, E, X, sum, n };
  },

  draw(st, g, { E0, X0, E, X, sum, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mE = Math.max(...E), mX = Math.max(...X);
    y += 6; table("t", [E.map(String), X.map(String)], (v, i, j) => { if (st.max) return +v === (i ? mX : mE) ? "red!" : "line"; if (i === 0) return st.e ? "g1" : "g0"; return j === st.i ? (st.add ? "red!" : "g2#") : j <= st.w ? "g2" : "g3"; }, { top: E.map((_, i) => "#" + (i + 1)), side: [["năng lượng", "energy"], ["kinh nghiệm", "experience"]].map((p) => g.t(p)), sw: 86, max: 52, h: 34 });
    y += 8; const x0 = 8, ww = W - 16; let Xc = X0; const path = X.reduce((m, e) => { if (Xc <= e) Xc = e + 1; Xc += e; return Math.max(m, Xc); }, X0);
    const bar = (k, val, segs) => { segs.forEach(([a, b, c, t, f], i) => { if (b <= a) return; const w = (b - a) * val; g.box(k + i, x0 + (a + b) / 2 * val, y + 14, Math.max(2, w - 1), 26, { t: w > String(t).length * 9 + 6 ? String(t) : "", size: 14, bold: true, r: 4, c, fill: f || "tint", ink: f === "solid" ? undefined : "ink" }); }); y += 34; };
    const lab = (k, words, c) => { g.text(k, x0, y + 8, words, { size: 13.5, bold: true, a: "start", c }); y += 18; };
    if (st.e) { const u = ww / Math.max(sum + 1, E0 + st.tr); lab("l1", [`bạn có: ${E0}${st.tr ? ` + ${st.tr}` : ""}`, `you have: ${E0}${st.tr ? ` + ${st.tr}` : ""}`], st.tr || E0 > sum ? "g2" : "red"); bar("y", u, [[0, E0, "g0", E0], [E0, E0 + st.tr, "g2", "+" + st.tr, "solid"]]); let a = 0; lab("l2", [`cần: ${E.join(" + ")} + 1 = ${sum + 1}`, `needed: ${E.join(" + ")} + 1 = ${sum + 1}`], "g1"); bar("z", u, [...E.map((v) => { const s = [a, a + v, "g1", v]; a += v; return s; }), [sum, sum + 1, "red", "1", "solid"]]); }
    else if (st.x !== undefined && !st.done) { const u = ww / Math.max(path, 1), e = st.i >= 0 ? X[st.i] : 0; lab("l1", [`kinh nghiệm của bạn: ${st.x}${st.add ? ` + ${st.add} tập` : st.gain ? ` + ${st.gain} thắng` : ""}`, `your experience: ${st.x}${st.add ? ` + ${st.add} trained` : st.gain ? ` + ${st.gain} won` : ""}`], "g3"); bar("y", u, [[0, st.x, "g3", st.x], [st.x, st.x + (st.add || st.gain || 0), "g2", "+" + (st.add || st.gain), st.add ? "solid" : "tint"]]); if (st.i >= 0) { lab("l2", [`đối thủ #${st.i + 1}: ${e}, cần ít nhất ${e + 1}`, `opponent #${st.i + 1}: ${e}, at least ${e + 1} needed`], "red"); bar("z", u, [[0, e, "red", e], [e, e + 1, "red", "1", "solid"]]); } else y += 52; }
    else if (!st.done) { note("me", [`bạn: năng lượng ${E0}, kinh nghiệm ${X0}`, `you: energy ${E0}, experience ${X0}`], { size: 15, bold: true, c: "ink" }); y += 80; }
    if (st.hours !== undefined && !st.done) note("h", [`số giờ tập: ${st.hours}`, `hours trained: ${st.hours}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans([`${answer} giờ`, `${answer} hour${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
