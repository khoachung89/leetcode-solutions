const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3961, Maximize Sum of Device Ratings. Every device wants to throw away its weakest unit, so choose one device as the bin: it already scores the overall minimum, and everyone else rises to its second smallest unit. Viewers play, pause, step or scrub, switch language, change speed and try random devices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 3, 8], [6, 2, 5], [4, 9, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3], [2, 2]]] },
    ex1: { name: ["Mỗi thiết bị một đơn vị", "One unit each"], input: [[[4], [2], [9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 4); return [arr(r(1, 5), () => arr(n, () => r(1, 15)))];
  },
  code: [
    ["nếu mỗi thiết bị chỉ có 1 đơn vị:   return tổng tất cả", "if each device has only 1 unit:   return the sum of all"],
    ["với mỗi thiết bị:   tìm a = nhỏ nhất,  b = nhỏ thứ hai", "for each device:   find a = smallest,  b = second smallest"],
    ["u = a nhỏ nhất trong tất cả", "u = the smallest a of all"],
    ["thùng = thiết bị có b nhỏ nhất        (nhận mọi đơn vị a)", "bin = the device with the smallest b        (receives every a)"],
    ["return u + tổng(b) − min(b)", "return u + sum(b) − min(b)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, idx = A.map((q) => q.map((_, j) => j).sort((x, y) => q[x] - q[y] || x - y)), a = A.map((q, i) => q[idx[i][0]]), b = A.map((q, i) => (n > 1 ? q[idx[i][1]] : 0)), start = a.reduce((s, v) => s + v, 0), u = Math.min(...a), mb = Math.min(...b), h = b.indexOf(mb), sb = b.reduce((s, v) => s + v, 0), answer = n === 1 ? start : u + sb - mb;
    const after = A.map((q, i) => (n === 1 ? [...q] : i === h ? [...q, ...a.filter((_, t) => t !== h)] : q.filter((_, j) => j !== idx[i][0]))), score = after.map((q) => Math.min(...q)), big = a.indexOf(u);
    if (n > 1 && score.reduce((s, v) => s + v, 0) !== answer) throw new Error("plan does not reach the bound");
    push(0, ["Điểm của thiết bị là đơn vị nhỏ nhất", "A device scores its smallest unit"], [`Ban đầu tổng điểm là ${m < 9 ? a.map(num).join(" + ") + " = " : ""}<b>${num(start)}</b>.`, `At first the scores add up to ${m < 9 ? a.map(numE).join(" + ") + " = " : ""}<b>${numE(start)}</b>.`], { a: true });
    push(0, ["Mỗi thiết bị được chuyển đi một đơn vị", "Each device may send one unit away"], [`Đơn vị đó sang một thiết bị khác. Tổng điểm lớn nhất có thể là <b>${num(answer)}</b>.`, `It moves to another device. The largest possible total is <b>${numE(answer)}</b>.`], { a: true });
    push(1, ["Chuyển đơn vị yếu cho thiết bị mạnh nhất?", "Send weak units to the strongest device?"], ["Đơn vị yếu tới đâu thì <b>kéo điểm nơi đó xuống</b>. Thiết bị mạnh nhất là chỗ mất nhiều nhất.", "A weak unit <b>drags its new home down</b>. The strongest device has the most to lose."], {});
    push(1, ["Thử mọi cách chuyển?", "Try every plan?"], ["100.000 thiết bị, mỗi cái chọn đơn vị nào và chuyển đi đâu: <b>không đếm nổi</b>.", "100,000 devices, each choosing what to send and where: <b>far too many</b>."], {});
    if (n === 1) push(2, ["Chỉ có một đơn vị thì đừng chuyển", "With one unit, never send it"], ["Chuyển đi là thiết bị <b>rỗng, điểm 0</b>. Giữ nguyên tất cả là tốt nhất.", "Sending it leaves the device <b>empty, scoring 0</b>. Keeping everything is best."], { a: true, lines: [0] });
    else { push(2, ["Bỏ được số yếu nhất thì lên số thứ hai", "Drop the weakest, rise to the second"], [`Cam là nhỏ nhất <b>a</b>, xanh là nhỏ thứ hai <b>b</b>. Không thiết bị nào vượt được b của mình.`, "Orange is the smallest <b>a</b>, blue the second smallest <b>b</b>. No device can ever beat its own b."], { a: true, b: true, lines: [1] });
      push(2, [`Số ${num(u)} phải nằm ở đâu đó`, `The ${numE(u)} must live somewhere`], [`Đơn vị nhỏ nhất, <b>${num(u)}</b>, không biến mất được. Thiết bị nào giữ nó chỉ được ${num(u)} điểm.`, `The smallest unit, <b>${numE(u)}</b>, cannot vanish. Whoever holds it scores just ${numE(u)}.`], { a: true, b: true, u: big, lines: [2] });
      push(2, ["Hy sinh một thiết bị làm thùng", "Give up one device as the bin"], [`Nó mất b của mình, nên chọn thiết bị có <b>b nhỏ nhất</b>: thiết bị ${h + 1}, b = ${num(mb)}.`, `It loses its b, so choose the device with <b>the smallest b</b>: device ${h + 1}, b = ${numE(mb)}.`], { a: true, b: true, h: true, lines: [3] });
      const mv = A.map((_, i) => i).filter((i) => i !== h); mv.slice(0, 5).forEach((i, q) => push(2, [`Thiết bị ${i + 1} bỏ số ${num(a[i])} vào thùng`, `Device ${i + 1} throws ${numE(a[i])} in the bin`], [`Điểm của nó từ ${num(a[i])} lên <b>${num(b[i])}</b>.`, `Its score goes from ${numE(a[i])} to <b>${numE(b[i])}</b>.`], { a: true, b: true, h: true, mv: mv.slice(0, q + 1), cur: i, lines: [3] }));
      push(2, ["Cộng điểm cuối cùng", "Add the final scores"], [`Thùng được ${num(u)}, còn lại được b: ${num(u)} + ${num(sb)} − ${num(mb)} = <b>${num(answer)}</b>.`, `The bin scores ${numE(u)}, the others their b: ${numE(u)} + ${numE(sb)} − ${numE(mb)} = <b>${numE(answer)}</b>.`], { h: true, mv, fin: true, b: true, a: true, lines: [4] }); }
    end([`Tổng điểm lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Đọc mỗi đơn vị <b>một lần</b>.", "Read each unit <b>once</b>."], ["Tìm mức <b>không ai vượt được</b>, rồi chỉ ra một cách chạm đúng mức đó.", "Find a bound <b>nobody can beat</b>, then show a plan that reaches it."], { h: n > 1, mv: n > 1 ? A.map((_, i) => i).filter((i) => i !== h) : [], fin: true, a: true, b: n > 1, lines: [n > 1 ? 4 : 0] });
    return { answer, steps, A, m, n, idx, a, b, h, score };
  },

  draw(st, g, { A, m, n, idx, a, b, h, score, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const gone = (i) => st.mv && st.mv.includes(i), bin = st.h ? A.map((_, i) => i).filter((i) => gone(i)).map((i) => a[i]) : [], extra = n > 1 ? m - 1 : 0, two = st.mv && st.mv.length, w = n + (two ? extra : 0);
    const rows = A.map((q, i) => { const r0 = q.map((v, j) => (gone(i) && j === idx[i][0] ? "" : v)); while (r0.length < w) r0.push(i === h && r0.length - n < bin.length ? bin[r0.length - n] : null); return r0; });

    table("t", rows, (v, i, j) => { if (j >= n) return i === h && st.cur !== undefined && j - n === bin.length - 1 && !st.fin ? "g1!" : "g1"; if (v === "") return "~-"; const f = j === idx[i][0], s = n > 1 && j === idx[i][1]; if (st.u === i && f) return "red!"; if (st.cur === i && s) return "g0!"; return st.a && f ? "g1" : st.b && s ? "g0" : ""; }, { side: A.map((_, i) => (st.h && i === h ? [`${i + 1} (thùng)`, `${i + 1} (bin)`] : [`thiết bị ${i + 1}`, `device ${i + 1}`])), sw: 66, max: 50, h: m > 5 ? 32 : 38 });
    if (st.b && n > 1) note("n", ["cam: nhỏ nhất; xanh: nhỏ thứ hai", "orange: smallest; blue: second smallest"], { size: 13 }); else if (st.a) note("n", ["cam: nhỏ nhất, chính là điểm", "orange: the smallest, which is the score"], { size: 13 });
    if (m < 6) { const S = A.map((_, i) => (st.mv && gone(i) ? b[i] : st.fin ? score[i] : st.mv && i === h ? Math.min(a[h], ...bin) : a[i])), z = S.reduce((s, v) => s + v, 0); if (st.a) chips("s", [[`tổng điểm ${S.join(" + ")}${m > 1 ? " = " + z : ""}`, `total ${S.join(" + ")}${m > 1 ? " = " + z : ""}`]], () => (z === answer ? "g2" : ""), { size: 14 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
