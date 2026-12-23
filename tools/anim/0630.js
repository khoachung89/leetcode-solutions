const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 630, Course Schedule III. Courses are bars laid end to end on a timeline, and whenever a deadline is missed the longest bar is thrown out by a max-heap. Viewers play, pause, step or scrub, switch language, change speed and try random courses. It reads like a greedy scheduling and heap visualizer.",
  limit: 300,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[6, 9], [2, 10], [3, 4], [5, 13], [4, 12]]] },
    big: { name: ["Ví dụ của đề", "LeetCode example"], input: [[[100, 200], [200, 1300], [1000, 1250], [2000, 3200]]] },
    none: { name: ["Không học được môn nào", "No course fits"], input: [[[3, 2], [5, 4], [4, 3]]] },
  },
  random() {
    const R = (k) => 1 + Math.floor(Math.random() * k);
    return [Array.from({ length: 3 + R(3) }, () => [R(7), 2 + R(16)])];
  },
  code: [
    ["taken = []    # max-heap, lưu số âm", "taken = []    # a max-heap, holding negated values"],
    "time = 0",
    "for duration, last_day in sorted(courses, key=last_day):",
    "    heappush(taken, -duration)",
    "    time += duration",
    "    if time > last_day:",
    ["        # quá hạn: bỏ môn dài nhất", "        # too late: drop the longest course"],
    "        time += heappop(taken)",
    "return len(taken)",
  ],

  record([courses]) {
    const n = courses.length, steps = [], one = (v, a, b) => `${v} ${v === 1 ? a : b}`, days = (v) => one(v, "day", "days"), cs = (v) => one(v, "course", "courses");
    const order = courses.map((_, i) => i).sort((a, b) => courses[a][1] - courses[b][1]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: order, kept: [], out: [], ...extra });
    const D = (i) => courses[i][0], L = (i) => courses[i][1];
    let most = Math.max(...courses.map((c) => c[1]));

    // The regret-free greedy of the trap, and the true best by trying every subset.
    const naive = [];
    let nt = 0;
    for (const i of order) if (nt + D(i) <= L(i)) { naive.push(i); nt += D(i); }

    let time = 0;
    const kept = [], out = [], solve = [];
    const say = (title, text, extra) => { solve.push([title, text, { kept: [...kept], out: [...out], time, heap: true, calc: [{ c: "g0", t: `time <strong>${time}</strong>` }, { c: "g1", t: `len(taken) <strong>${kept.length}</strong>` }], ...extra }]); most = Math.max(most, time); };
    for (const i of order) {
      kept.push(i); time += D(i);
      const now = { cur: i, due: L(i) };
      if (time <= L(i)) {
        say([`Thêm môn ${D(i)} ngày: kịp hạn`, `Add the ${D(i)}-day course: on time`], [`Học xong ở ngày ${time}, hạn là ngày ${L(i)}. Vẫn kịp nên <b>giữ lại</b>.`, `It ends on day ${time} and is due on day ${L(i)}. That is in time, so <b>keep it</b>.`], { ...now, lines: [2, 3, 4, 5] });
        continue;
      }
      let long = kept[0];
      for (const x of kept) if (D(x) > D(long) || D(x) === D(long) && x === i) long = x;
      say([`Thêm môn ${D(i)} ngày: trễ hạn`, `Add the ${D(i)}-day course: too late`], [`Học xong ở ngày ${time} nhưng hạn là ngày ${L(i)}. Phải bỏ bớt <b>một</b> môn. Đỉnh heap là môn dài nhất: ${D(long)} ngày.`, `It would end on day ${time} but is due on day ${L(i)}. <b>One</b> course must go. The top of the heap is the longest: ${days(D(long))}.`], { ...now, long, late: true, lines: [2, 3, 4, 5] });
      kept.splice(kept.indexOf(long), 1); out.push(long); time -= D(long);
      say([`Bỏ môn dài nhất: ${D(long)} ngày`, `Drop the longest: ${days(D(long))}`], long === i ? [`Lần này môn dài nhất chính là môn vừa thêm. Bỏ nó đi, lịch trở lại như cũ: xong ở ngày <b>${time}</b>.`, `This time the longest is the course we just added. Without it the plan is as before: done on day <b>${time}</b>.`] : [`Số môn vẫn như trước, nhưng tổng thời gian còn <b>${time}</b> ngày: ít nhất có thể. Các môn sau được dời sớm lên nên không môn nào trễ.`, `The number of courses is as before, but the total is down to <b>${time}</b> days, the least possible. Later courses only move earlier, so none is late.`], { dropped: long, lines: [5, 6, 7] });
    }
    const answer = kept.length;
    if (n <= 12) {
      let best = 0;
      for (let m = 0; m < 1 << n; m++) { let t = 0, c = 0; for (let q = 0; q < n && t >= 0; q++) if (m >> q & 1) { t += D(order[q]); c++; if (t > L(order[q])) t = -1; } if (t >= 0) best = Math.max(best, c); }
      if (best !== answer) throw new Error("recorded run differs from trying every subset");
    }

    const input = courses.map((_, i) => i);
    push(0, ["Học được nhiều nhất mấy môn?", "How many courses can we finish?"], [`Có ${n} môn. Mỗi thanh là một môn, dài bằng <b>số ngày học</b>. Vạch đứng cùng hàng là <b>hạn</b> phải học xong.`, `There ${n === 1 ? "is 1 course" : `are ${n} courses`}. Each bar is one course, as long as its <b>number of days</b>. The upright mark in its row is the <b>deadline</b>.`], { rows: input, free: true });
    push(0, ["Mỗi lúc chỉ học một môn", "One course at a time"], [`Các thanh phải <b>nối đuôi nhau</b> và mỗi thanh kết thúc không quá vạch hạn của nó.${answer ? ` Đây là một lịch học được ${answer} môn.` : ""}`, `The bars must go <b>one after another</b>, and each must end no later than its own deadline mark.${answer ? ` Here is a plan that finishes ${cs(answer)}.` : ""}`], answer ? { kept: [...kept] } : { rows: input, free: true });
    push(1, ["Có 2ⁿ cách chọn môn", "There are 2ⁿ ways to choose"], [`Với ${n} môn là ${2 ** n} cách chọn. Đề cho tới 10 000 môn, nên <b>thử hết là không thể</b>.`, `${n === 1 ? "One course gives" : `${n} courses give`} ${2 ** n} choices. There can be 10 000 courses, so <b>trying them all is hopeless</b>.`], { rows: input, free: true });
    push(1, ["Kịp thì giữ, không kịp thì thôi?", "Keep it if it fits, else skip?"], naive.length < answer ? [`Đi theo hạn, môn nào kịp thì giữ mãi. Chỉ được <b>${one(naive.length, "môn", "môn")}</b>, trong khi có thể học <b>${answer}</b>. Môn dài giữ từ sớm đã chiếm chỗ.`, `Go by deadline and keep whatever fits, forever. That gives only <b>${cs(naive.length)}</b>, while <b>${answer}</b> can be done. A long course kept early takes up the room.`] : [`Đi theo hạn, môn nào kịp thì giữ mãi: được ${naive.length} môn. Lần này không sao, nhưng nói chung một môn dài giữ từ sớm sẽ <b>chiếm chỗ của nhiều môn ngắn</b>.`, `Go by deadline and keep whatever fits, forever: ${cs(naive.length)}. No harm this time, but in general a long course kept early <b>takes the room of several short ones</b>.`], { kept: naive, out: order.filter((i) => !naive.includes(i)) });
    push(2, ["Xếp theo hạn trước đã", "First, sort by deadline"], ["Nếu một nhóm môn học kịp hết, thì học theo thứ tự <b>hạn sớm trước</b> cũng kịp. Nên chỉ còn phải quyết định <b>giữ môn nào</b>.", "If a group of courses can all be finished, then taking them <b>earliest deadline first</b> works too. So all that is left is <b>which to keep</b>."], { free: true, lines: [2] });
    push(2, ["Được phép đổi ý", "We may change our mind"], ["Cứ thêm từng môn. Nếu trễ, bỏ <b>môn dài nhất</b> trong các môn đang giữ: số môn không giảm, mà thời gian còn lại nhiều nhất. Max-heap tìm nó rất nhanh.", "Add each course anyway. If it is late, drop the <b>longest</b> one kept: the count is no lower than before and the most time is freed. A max-heap finds it fast."], { free: true, heap: true, lines: [0, 1] });
    for (const [a, b, c] of solve) push(2, a, b, c);
    const end = { kept: [...kept], out: [...out], time, heap: true };
    push(3, [`Kết quả: ${answer} môn`, `Result: ${cs(answer)}`], answer ? [`Giữ được <b>${answer}</b> môn, xong ở ngày ${time}. Thanh nào cũng kết thúc trước hoặc đúng hạn của nó.`, `We keep <b>${cs(answer)}</b> and finish on day ${time}. Every bar ends before or on its own deadline.`] : ["Môn nào cũng dài hơn hạn của chính nó, nên không học được môn nào: <b>0</b>.", "Every course is longer than its own deadline allows, so none can be done: <b>0</b>."], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp tốn O(n log n). Mỗi môn vào heap một lần, ra nhiều nhất một lần: tổng <b>O(n log n)</b>, bộ nhớ <b>O(n)</b>.", "Sorting takes O(n log n). Each course enters the heap once and leaves at most once: <b>O(n log n)</b> in all, with <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tham lam nhưng <b>biết hối hận</b>: cứ nhận, khi vướng thì trả lại món tốn kém nhất. Heap giữ sẵn món đó cho ta.", "Be greedy but <b>ready to regret</b>: accept, and when stuck give back the most expensive item. The heap keeps that item at hand."], end);
    return { courses, n, most, answer, steps };
  },

  draw(st, g, { courses, n, most }) {
    const { W } = g, phone = W < 560, col = phone ? 46 : 78, ax = col * 2 + 8, scale = (W - ax - 14) / most, X = (d) => ax + d * scale, rowH = Math.min(38, Math.max(24, 220 / n)), Y = (r) => 40 + (r + .5) * rowH, bottom = Y(n - 1) + rowH / 2 + 4;
    g.text("hd", col / 2, 16, phone ? ["Ngày", "Days"] : ["Số ngày", "Days"], { size: 15, bold: true, c: "ink" });
    g.text("hl", col * 1.5, 16, ["Hạn", "Due"], { size: 15, bold: true, c: "g2" });
    g.line("axis", X(0), bottom, X(most), bottom, { c: "soft" });
    g.line("zero", X(0), Y(0) - rowH / 2, X(0), bottom, { c: "line", w: 1 });
    let at = 0;
    const start = {};
    for (const i of st.rows) if (st.kept.includes(i)) { start[i] = at; at += courses[i][0]; }
    st.rows.forEach((i, r) => {
      const [d, l] = courses[i], y = Y(r), keep = st.kept.includes(i), gone = st.out.includes(i), cur = st.cur === i, long = st.long === i, wait = !st.free && !keep && !gone, dim = gone ? .55 : wait ? .5 : 0;
      g.text("d" + i, col / 2, y, String(d), { size: 17, c: long ? "g1" : cur ? "red" : "ink", bold: cur || long, dim });
      g.text("l" + i, col * 1.5, y, String(l), { size: 17, c: "g2", bold: cur, dim });
      if (gone) g.line("x" + i, col / 2 - 18, y, col * 1.5 + 18, y, { c: "red", layer: 2 });
      const w = d * scale, s = keep ? start[i] : 0;
      g.box("b" + i, X(s) + w / 2, y, w, rowH - 10, { t: w > 24 && (keep || st.free) && Math.abs(X(s) + w / 2 - X(l)) > 9 ? d : "", size: 15, r: 4, c: long ? "g1" : cur ? "red" : keep || st.free ? "g0" : "soft", fill: keep || st.free ? "tint" : "none", on: cur || long, dash: gone || wait, dim });
      g.line("m" + i, X(l), y - rowH / 2 + 2, X(l), y + rowH / 2 - 2, { c: "g2", w: 4, layer: 2, dim: gone || wait });
    });
    if (st.due !== undefined) {
      g.line("due", X(st.due), 26, X(st.due), bottom, { c: "g2", dash: true });
      g.text("duet", Math.min(W - 42, Math.max(ax + 40, X(st.due))), 14, [`hạn ${st.due}`, `due ${st.due}`], { c: "g2", bold: true, size: 15 });
    }
    if (st.time !== undefined) {
      g.line("now", X(st.time), Y(0) - rowH / 2, X(st.time), bottom + 6, { c: st.late ? "red" : "g0", dash: true });
      g.text("nowt", Math.min(W - 48, Math.max(ax + 20, X(st.time))), bottom + 18, `time = ${st.time}`, { c: st.late ? "red" : "g0", bold: true, size: 15 });
    } else g.text("ends", X(most), bottom + 16, [`ngày ${most}`, `day ${most}`], { a: "end", size: 14 });
    // The max-heap of kept durations, longest first.
    const hy = bottom + 62, cw = Math.min(phone ? 48 : 60, (W - 8) / Math.max(n, 1));
    if (st.heap) {
      const ids = [...st.kept].sort((a, b) => courses[b][0] - courses[a][0] || (b === st.long) - (a === st.long)), x0 = phone ? 4 : ax;
      g.text("ht", x0, hy - 18, ["Max-heap, dài nhất đứng đầu", "Max-heap, longest on top"], { a: "start", size: 15, bold: true, c: "ink" });
      if (!ids.length) g.text("he", x0, hy + 14, ["rỗng", "empty"], { a: "start", size: 15 });
      ids.forEach((i, k) => g.box("h" + i, x0 + (k + .5) * cw, hy + 14, cw - 6, 32, { t: courses[i][0], size: 17, r: 16, c: st.long === i ? "g1" : st.cur === i ? "red" : "g0", fill: "tint", on: k === 0, from: [X(start[i]), Y(st.rows.indexOf(i))] }));
    }
    g.text("floor", 0, hy + 32, "");
  },
};
