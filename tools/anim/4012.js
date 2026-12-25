const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4012, Count of Unfinished Tasks After Each Shift. The whole process is one number, the work done since the last restart, and prefix sums with a binary search turn that number into how many tasks are finished. Viewers play, pause, step or scrub, switch language, change speed and try random shifts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 4, 1], [4, 3, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 4], [9, 1, 4]] },
    ex1: { name: ["Một ca dài thừa", "One shift is too long"], input: [[2, 3, 4], [20, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 7)), arr(r(1, 6), () => r(1, 14))];
  },
  code: [
    ["tổng[i] = tasks[0] + … + tasks[i]", "prefix[i] = tasks[0] + … + tasks[i]"],
    ["đã_làm = 0", "done = 0"],
    ["với mỗi ca s:", "for each shift s:"],
    ["    nếu đã_làm + s ≥ tổng cuối:   ghi 0;   đã_làm = 0", "    if done + s ≥ last prefix:   record 0;   done = 0"],
    ["    ngược lại:   đã_làm += s", "    otherwise:   done += s"],
    ["        ghi n − (số tổng[i] ≤ đã_làm), tìm nhị phân", "        record n − (how many prefix[i] ≤ done), binary search"],
    ["return các số đã ghi", "return the recorded numbers"],
  ],

  record([A, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = []; A.reduce((s, v, i) => (P[i] = s + v), 0); const T = P[n - 1]; let d = 0; const log = S.map((s, q) => { const was = d, all = d + s >= T, waste = Math.max(0, d + s - T); let c = 0; if (all) d = 0; else { d += s; c = P.filter((p) => p <= d).length; } return { q, s, was, now: all ? T : d, all, waste, c, left: all ? 0 : n - c }; }), answer = log.map((l) => l.left), show = answer.slice(0, 12).join(", "), half = log.find((l) => !l.all && !P.includes(l.now) && l.now > 0), wf = log.find((l) => l.waste);
    push(0, ["Làm việc theo thứ tự, qua từng ca", "Tasks in order, shift after shift"], [`Có ${n} việc, tổng cộng <b>${num(T)}</b> giờ. Ca hết mà việc dở thì ca sau làm tiếp.`, `There ${n === 1 ? "is 1 task" : `are ${n} tasks`}, <b>${numE(T)}</b> hour${es(T)} in all. Work left unfinished continues in the next shift.`], { now: 0 });
    push(0, ["Sau mỗi ca còn mấy việc?", "How many tasks remain after each shift?"], [`Xong hết thì phần giờ thừa của ca bị bỏ, và ca sau <b>làm lại từ đầu</b>. Đáp án: <b>${show}</b>.`, `When all is done, the rest of the shift is dropped and the next one <b>starts over</b>. Answer: <b>${show}</b>.`], { now: 0 });
    push(1, ["Mô phỏng từng việc?", "Simulate task by task?"], ["Mỗi ca có thể lướt qua 100.000 việc, và có 100.000 ca: <b>10 tỉ</b> bước.", "Each shift can run through 100,000 tasks, and there are 100,000 shifts: <b>10 billion</b> steps."], { now: 0 });
    push(1, ["Việc làm dở có tính là xong?", "Does half-done count as done?"], half ? [`Sau ca ${half.q + 1} đã làm ${num(half.now)} giờ, một việc đang dở. Việc dở <b>vẫn tính là chưa xong</b>.`, `After shift ${half.q + 1}, ${numE(half.now)} hour${es(half.now)} of work are done and one task is half finished. It <b>still counts as unfinished</b>.`] : ["Không. Việc còn dở <b>vẫn tính là chưa xong</b>.", "No. A half-done task <b>still counts as unfinished</b>."], { now: half ? half.now : 0 });
    push(2, ["Chỉ cần nhớ một con số", "Remember one number only"], ["Biết <b>đã làm bao nhiêu giờ</b> kể từ lần bắt đầu lại là biết việc nào xong, việc nào dở.", "Knowing <b>how many hours are done</b> since the last restart tells which tasks are finished and which is not."], { now: 0, lines: [1] });
    push(2, ["Ghi sẵn mốc xong của từng việc", "Note when each task ends"], [`Cộng dồn: ${P.slice(0, 9).map(num).join(", ")}. Việc thứ i xong khi số giờ đã làm <b>chạm mốc thứ i</b>.`, `Running sums: ${P.slice(0, 9).map(numE).join(", ")}. Task i is finished once the hours done <b>reach mark i</b>.`], { now: 0, P: true, lines: [0] });
    log.slice(0, 8).forEach((l) => push(2, l.all ? [`Ca ${l.q + 1} dài ${num(l.s)}: xong hết`, `Shift ${l.q + 1} of ${numE(l.s)}: all done`] : [`Ca ${l.q + 1} dài ${num(l.s)}: còn ${l.left}`, `Shift ${l.q + 1} of ${numE(l.s)}: ${l.left} left`], l.all ? [`${num(l.was)} + ${num(l.s)} = ${num(l.was + l.s)}, ${l.waste ? `vượt ${num(T)}: bỏ ${num(l.waste)} giờ thừa` : `vừa đủ ${num(T)}`}. Ghi <b>0</b>, ca sau bắt đầu lại từ 0.`, `${numE(l.was)} + ${numE(l.s)} = ${numE(l.was + l.s)}, ${l.waste ? `past ${numE(T)}: ${numE(l.waste)} hour${es(l.waste)} dropped` : `exactly ${numE(T)}`}. Record <b>0</b>, and the next shift starts from 0.`] : [`${num(l.was)} + ${num(l.s)} = <b>${num(l.now)}</b>. Có ${l.c} mốc không quá ${num(l.now)}, nên còn ${n} − ${l.c} = <b>${l.left}</b> việc.`, `${numE(l.was)} + ${numE(l.s)} = <b>${numE(l.now)}</b>. ${l.c} mark${es(l.c)} ${l.c === 1 ? "is" : "are"} within ${numE(l.now)}, so ${n} − ${l.c} = <b>${l.left}</b> task${es(l.left)} left.`], { now: l.now, was: l.was, c: l.all ? n : l.c, q: l.q, P: true, res: l.q + 1, lines: l.all ? [2, 3] : [2, 4, 5] }));
    end([`Đáp án: <b>${show}</b>.`, `The answer: <b>${show}</b>.`], ["Mỗi ca một lần <b>tìm nhị phân</b>: khoảng 17 bước với 100.000 việc.", "One <b>binary search</b> per shift: about 17 steps for 100,000 tasks."], ["Trước khi mô phỏng, hãy hỏi: <b>cần nhớ ít nhất những gì</b> để đi tiếp?", "Before simulating, ask: <b>what is the least we must remember</b> to go on?"], { now: 0, P: true, res: S.length, lines: [6] });
    return { answer, steps, A, S, P, n, T };
  },

  draw(st, g, { A, S, P, n, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const x0 = 10, ww = W - 20, X = (v) => x0 + v / T * ww, top = y + 18, h = 38; g.text("tn", W / 2, y + 7, ["các việc, dài theo số giờ", "tasks, as long as their hours"], { size: 14 });
    A.forEach((v, i) => { const a = P[i] - v, w = v / T * ww, fin = P[i] <= st.now, half = !fin && a < st.now; g.box("t" + i, X(a) + w / 2, top + h / 2, Math.max(6, w - 3), h, { t: w > 14 ? v : undefined, size: Math.min(18, w * .7), bold: true, r: 5, c: fin ? "g2" : half ? "g1" : "line", ink: "ink", fill: fin || half ? "tint" : "pane" }); });
    const b = top + h + 14; g.box("rail", W / 2, b, ww, 9, { c: "line", fill: "pane", r: 4 }); if (st.now) { if (st.was) g.box("old", X(st.was / 2), b, X(st.was) - x0, 9, { c: "g0", fill: "tint", r: 4 }); const s = st.was || 0; g.box("bar", X((s + st.now) / 2), b, Math.max(4, X(st.now) - X(s)), 9, { c: "g0", fill: "solid", r: 4 }); }
    if (st.P) { P.forEach((p, i) => { g.line("m" + i, X(p) - 1, b - 9, X(p) - 1, b + 9, { c: "soft", w: 2, layer: 2 }); if (i === n - 1 || p / T * ww < ww - 16) g.text("p" + i, Math.min(W - 10, X(p) - 1), b + 20, p, { size: 13, bold: true, c: p <= st.now && st.q !== undefined ? "g2" : "soft" }); }); }
    y = b + (st.P ? 34 : 16); if (st.now) note("dn", [`đã làm ${st.now} giờ`, `${st.now} hour${st.now === 1 ? "" : "s"} done`], { c: "g0", bold: true });
    table("s", [S, S.map((_, i) => (st.res && i < st.res ? answer[i] : ""))], (v, i, j) => (j === st.q ? (i ? "g2!" : "g0!") : i && v !== "" ? "g2" : ""), { side: [["ca", "shift"], ["còn", "left"]], sw: 40, max: 48, h: 34 });
    if (st.done) ans([`đáp án ${answer.slice(0, 9).join(", ")}`, `answer ${answer.slice(0, 9).join(", ")}`]);
    g.text("floor", 0, y, "");
  },
};
