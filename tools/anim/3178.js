const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3178, Find the Child Who Has the Ball After K Seconds. The ball goes to the end and back in 2(n − 1) seconds and then repeats. Take k modulo that period and read off the child, folding back when it is on the return trip. Viewers play, pause, step or scrub, switch language, change speed and try random rows of 3 to 6 children and up to 40 seconds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 14] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 5] },
    ex1: { name: ["Về đúng chỗ cũ", "Back at the start"], input: [6, 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(3, 6), r(1, 40)];
  },
  code: [
    "period = 2 * (n - 1)",
    "r = k % period",
    "return r if r < n else period - r",
  ],

  record([n, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = n - 1, P = 2 * m, r = k % P, q = (k - r) / P, answer = r < n ? r : P - r, S = (x) => [`${x} giây`, `${x} second${es(x)}`]; let p = 0, d = 1; for (let i = 0; i < k; i++) { p += d; if (p === 0 || p === m) d = -d; } if (p !== answer) throw new Error("differs from passing it on");
    const wr = k % n;
    push(0, [`${n} bé chuyền bóng trong ${S(k)[0]}`, `${n} children pass a ball for ${S(k)[1]}`], ["Bé 0 cầm bóng. Mỗi giây chuyền sang <b>bé kế bên</b>, tới đầu hàng thì <b>đổi hướng</b>.", "Child 0 holds the ball. Each second it goes to the <b>next child</b>, and it <b>turns round</b> at either end."], { b: 0, f: 0 });
    push(0, [`Bé ${answer} cầm bóng`, `Child ${answer} has the ball`], [`Sau ${S(k)[0]}, bóng nằm ở <b>bé ${answer}</b>.`, `After ${S(k)[1]} the ball is with <b>child ${answer}</b>.`], { b: answer, f: 0, win: 1 });
    push(1, [`Lấy ${k} chia ${n} lấy dư?`, `Just take ${k} mod ${n}?`], wr === answer ? [`Ra ${wr}, lần này đúng nhờ may mắn. Bóng <b>không nhảy</b> từ bé ${m} về bé 0, nó phải <b>đi ngược lại</b>.`, `That gives ${wr}, right only by luck. The ball <b>never jumps</b> from child ${m} to child 0; it has to <b>walk back</b>.`] : [`Ra ${wr}, <b>sai</b>. Bóng không nhảy từ bé ${m} về bé 0, nó phải <b>đi ngược lại</b>.`, `That gives ${wr}, which is <b>wrong</b>. The ball does not jump from child ${m} to child 0; it has to <b>walk back</b>.`], { b: wr, f: 0, bad: wr !== answer });
    push(1, ["Đi hết hàng rồi về là lặp lại", "There and back, then it repeats"], [`Mô phỏng ${S(k)[0]} cũng được, nhưng bóng đi <b>theo chu kỳ</b> nên chỉ cần biết nó đang ở đâu trong một vòng.`, `Simulating ${S(k)[1]} works, but the ball moves in a <b>cycle</b>, so only its place within one round matters.`], { b: 0, f: 0 });
    push(2, [`Đi tới cuối hàng: ${S(m)[0]}`, `To the far end: ${S(m)[1]}`], [`Trong lượt đi, giây thứ mấy thì bóng ở <b>đúng bé đó</b>.`, `On the way out, the second <b>equals the child</b>.`], { b: m, f: n, go: [0, m], lines: [0] });
    push(2, [`Về lại bé 0: ${m} giây nữa`, `Back to child 0: ${m} more`], [`Một vòng dài 2 × ${m} = <b>${P}</b> giây, sau đó mọi thứ lặp lại.`, `One round takes 2 × ${m} = <b>${P}</b> seconds, then everything repeats.`], { b: 0, f: P, go: [m, 0], lines: [0] });
    push(2, [`${k} chia ${P} dư ${r}`, `${k} mod ${P} is ${r}`], [q ? `Bỏ đi ${q} vòng trọn vẹn, bóng lại ở bé 0. Còn <b>${S(r)[0]}</b>.` : `Chưa hết một vòng nên giữ nguyên <b>${S(r)[0]}</b>.`, q ? `Drop ${q} full round${es(q)}, with the ball back at child 0. That leaves <b>${S(r)[1]}</b>.` : `Less than one round, so all <b>${S(r)[1]}</b> stay.`], { b: 0, f: P, lines: [1] });
    if (r < n) push(2, [r ? `Còn trong lượt đi: bé ${r}` : "Không còn giây nào: bé 0", r ? `Still on the way out: child ${r}` : "No seconds left: child 0"], [`${r} không quá ${m}, nên đáp án chính là <b>${r}</b>.`, `${r} is no more than ${m}, so the answer is <b>${r}</b> itself.`], { b: r, f: P, r, go: r ? [0, r] : null, lines: [2] });
    else { push(2, [`${m} giây đầu: tới bé ${m}`, `The first ${m}: reach child ${m}`], [`${r} lớn hơn ${m}, nên bóng <b>đã quay đầu</b>. Còn ${S(r - m)[0]}.`, `${r} is more than ${m}, so the ball <b>has turned round</b>, with ${S(r - m)[1]} left.`], { b: m, f: P, r: m, go: [0, m], lines: [2] });
      push(2, [`${r - m} giây sau: lùi về bé ${answer}`, `The last ${r - m}: back to child ${answer}`], [`Còn ${P} − ${r} = <b>${answer}</b> giây nữa mới về bé 0, vậy bóng ở bé ${answer}.`, `It is ${P} − ${r} = <b>${answer}</b> second${es(answer)} away from child 0, so it is with child ${answer}.`], { b: answer, f: P, r, go: [m, answer], lines: [2] }); }
    end([`Sau ${S(k)[0]}: <b>bé ${answer}</b>.`, `After ${S(k)[1]}: <b>child ${answer}</b>.`], ["Vài phép tính: <b>O(1)</b>, k lớn cỡ nào cũng vậy.", "A few operations: <b>O(1)</b>, however large k is."], ["Chuyển động qua lại có chu kỳ <b>2(n − 1)</b>, không phải n. Tìm chu kỳ rồi lấy số dư.", "Bouncing back and forth has period <b>2(n − 1)</b>, not n. Find the period, then take the remainder."], { b: answer, f: P, r, win: 1 });
    return { answer, steps, n, k, P, m };
  },

  draw(st, g, { n, k, P, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const p = Math.min(62, (W - 12) / n), R = Math.min(42, p - 6), X = (i) => W / 2 + (i - m / 2) * p, by = 58, cy = by + 20 + R / 2, big = n > 8, c = st.bad ? "red" : st.win || st.done ? "g2" : "g1";
    for (let i = 0; i < n; i++) g.box("c" + i, X(i), cy, R, R, { t: i, size: Math.min(20, R * .5), bold: true, r: R / 2, ...look(i === st.b ? c + "!" : "g0") });
    g.box("ball", X(st.b), by, 22, 22, { t: "", r: 11, c, fill: "solid", layer: 2 });
    if (st.go) { const [a, b] = st.go, s = Math.sign(b - a), d = Math.abs(b - a) * p; g.line("go", X(a) + (s * 6), by - 14, X(b) - s * 2, by - 14, { c: "g1", w: 3, arrow: true, bend: s * Math.min(28, d * .3) }); }
    y = cy + R / 2 + 18;
    if (!big && st.f) { const L = Array.from({ length: P }, (_, i) => i), ch = L.map((i) => (i < n ? i : P - i)), hot = (j) => st.r === j; note("nt", ["bóng ở đâu trong một vòng", "where the ball is within one round"], { size: 13.5 }); table("t", [L.map((i) => (i < st.f ? i : null)), ch.map((v, i) => (i < st.f ? v : null))], (v, i, j) => (hot(j) ? c + "#" : i ? (j < n ? "g0" : "g3") : "line"), { side: [["giây", "second"], ["bé", "child"]], sw: 50, max: 44, h: 34 }); if (st.f > n) note("lg", ["xanh dương: lượt đi · tím: lượt về", "blue: way out · purple: way back"], { size: 13 }); }
    if (st.done) ans([`bé ${answer}`, `child ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
