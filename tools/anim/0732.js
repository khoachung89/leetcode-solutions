const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 732, My Calendar III. Bookings lie as bars on a time line, each leaves a plus one and a minus one, and a sweep over those marks builds a skyline whose top is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random bookings. It reads like a sweep line visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]] },
    touch: { name: ["Lịch nối đuôi nhau", "Back to back"], input: [[0, 10], [10, 20], [20, 30], [5, 25]] },
    same: { name: ["Trùng hệt nhau", "Identical bookings"], input: [[2, 8], [2, 8], [2, 8], [6, 12]] },
  },
  random() {
    const pick = (n) => Math.floor(Math.random() * n);
    return Array.from({ length: 5 }, () => { const a = 2 * pick(9); return [a, a + 2 * (1 + pick(4))]; });
  },
  input([, args]) { return args.slice(1); },
  expected({ output }) { return output.slice(1); },
  code: [
    "def book(self, start, end):",
    ["    self.delta[start] += 1        # thêm một lịch từ đây", "    self.delta[start] += 1        # one more booking from here"],
    ["    self.delta[end] -= 1          # bớt một lịch từ đây", "    self.delta[end] -= 1          # one fewer from here"],
    "    best = running = 0",
    ["    for t in self.times:          # các mốc, luôn xếp tăng dần", "    for t in self.times:          # the marks, always sorted"],
    "        running += self.delta[t]",
    "        best = max(best, running)",
    "    return best",
  ],

  record(B) {
    const n = B.length, steps = [], delta = new Map(), out = [], R = ([a, b]) => `[${a}, ${b})`, sign = (d) => d > 0 ? `+${d}` : d < 0 ? `−${-d}` : "0", bk = (x) => x === 1 ? "booking" : "bookings";
    // Independent answer: the busiest moment is the start of some booking.
    const cover = (t, m) => B.slice(0, m).filter(([a, b]) => a <= t && t < b).length, truth = B.map((_, i) => Math.max(...B.slice(0, i + 1).map(([a]) => cover(a, i + 1)))), k = truth[n - 1], peak = truth.indexOf(k);
    const sweep = (m = delta) => { let run = 0; return [...m.keys()].sort((a, b) => a - b).map((t) => [t, run += m.get(t)]); };
    const total = new Map(); for (const [a, b] of B) { total.set(a, (total.get(a) || 0) + 1); total.set(b, (total.get(b) || 0) - 1); }
    const whole = sweep(total), pi = whole.findIndex((x) => x[1] === k), P = [whole[pi][0], whole[pi + 1][0]];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, m: n, now: -1, delta: null, sky: null, zone: null, t: null, calc: [], ...extra });
    const res = (x) => `[${x.slice(0, 10).join(", ")}${x.length > 10 ? ", …" : ""}]`, chip = () => ({ c: "g0", t: [`kết quả <strong>${res(out)}</strong>`, `results <strong>${res(out)}</strong>`] });

    push(0, ["Mọi lịch đặt đều được nhận", "Every booking is accepted"], [`${n} lịch lần lượt được đặt, mỗi lịch là một khoảng <b>[bắt đầu, kết thúc)</b>. Trùng giờ cũng không sao, ta chỉ cần biết trùng nhiều tới đâu.`, `${n} ${bk(n)} arrive${n === 1 ? "s" : ""} in order, each a stretch <b>[start, end)</b>. Clashes are allowed; we only want to know how bad they get.`]);
    push(0, [`Lúc đông nhất có ${k} lịch cùng lúc`, `At the busiest moment: ${k} at once`], [`Từ ${P[0]} tới ${P[1]} có <b>${k} lịch</b> phủ lên nhau. Sau mỗi lần đặt ta phải trả về con số lớn nhất này: ${res(truth)}.`, `From ${P[0]} to ${P[1]}, <b>${k} ${bk(k)}</b> cover${k === 1 ? "s" : ""} the same time. After each call we return this largest number so far: ${res(truth)}.`], { zone: P });
    const pair = B.flatMap((x, i) => B.slice(0, i).map((y) => [y, x])).find(([x, y]) => x[1] === y[0] || y[1] === x[0]);
    push(0, ["Nối đuôi nhau thì không trùng", "Back to back is not a clash"], pair ? [`${R(pair[0])} và ${R(pair[1])} chỉ gặp nhau ở một mốc. Giờ kết thúc <b>không tính vào lịch</b>, nên hai lịch này không trùng.`, `${R(pair[0])} and ${R(pair[1])} only meet at one mark. The end time <b>is not part of the booking</b>, so these two do not clash.`] : ["Giờ kết thúc <b>không tính vào lịch</b>. Một lịch kết thúc lúc 10 và một lịch bắt đầu lúc 10 thì không trùng nhau.", "The end time <b>is not part of the booking</b>. One that ends at 10 and one that starts at 10 do not clash."], { hot: pair ? [B.indexOf(pair[0]), B.indexOf(pair[1])] : [] });

    const bad = B.map((x, i) => { const hits = B.slice(0, i).map((y, q) => q).filter((q) => B[q][0] < x[1] && x[0] < B[q][1]), real = Math.max(...[x[0], ...B.slice(0, i).map((y) => y[0]).filter((t) => t >= x[0] && t < x[1])].map((t) => cover(t, i + 1))); return { i, hits, real }; }).find((x) => x.hits.length + 1 > x.real);
    push(1, ["Đếm số lịch đụng với lịch mới?", "Count the bookings it touches?"], bad ? [`${R(B[bad.i])} đụng ${bad.hits.length} lịch cũ, nên dễ tưởng là ${bad.hits.length + 1} lịch cùng lúc. Nhưng chúng đụng ở <b>những lúc khác nhau</b>: đông nhất chỉ là ${bad.real}.`, `${R(B[bad.i])} touches ${bad.hits.length} earlier ${bk(bad.hits.length)}, so one might say ${bad.hits.length + 1} at once. But they meet it at <b>different times</b>: the most is only ${bad.real}.`] : ["Ở đây tình cờ đúng. Nhưng [0, 10) đụng cả [0, 3) lẫn [5, 8) mà không lúc nào có 3 lịch: hai lịch kia ở <b>hai lúc khác nhau</b>.", "It happens to work here. But [0, 10) touches both [0, 3) and [5, 8), and there are never 3 at once: those two are at <b>different times</b>."], bad ? { m: bad.i + 1, now: bad.i, hot: bad.hits } : {});
    const big = Math.max(...B.map(([a, b]) => b - a));
    push(1, ["Mỗi thời điểm một bộ đếm?", "A counter for every moment?"], [`Lịch dài nhất ở đây phải tăng ${big} bộ đếm. Nhưng thời gian tới <b>1 tỉ</b>, một lịch có thể dài cả tỉ đơn vị. Quá chậm và quá tốn bộ nhớ.`, `The longest booking here must raise ${big} counter${big === 1 ? "" : "s"}. But time runs to <b>1 billion</b>, and one booking may be that long. Far too slow and too big.`]);

    push(2, ["Chỉ hai mốc làm số lịch thay đổi", "Only two marks change the count"], ["Số lịch đang diễn ra chỉ đổi khi có lịch <b>bắt đầu (+1)</b> hoặc <b>kết thúc (−1)</b>. Giữa hai mốc liền nhau nó đứng yên. Vậy chỉ cần nhớ các mốc.", "The number of running bookings changes only when one <b>starts (+1)</b> or <b>ends (−1)</b>. Between two marks it stands still. So remember just the marks."], { m: 0, delta: [] });
    B.forEach(([a, b], i) => {
      const was = [delta.get(a), delta.get(b)];
      delta.set(a, (delta.get(a) || 0) + 1); delta.set(b, (delta.get(b) || 0) - 1);
      const marks = () => [...delta].sort((x, y) => x[0] - y[0]), base = { m: i + 1, now: i, delta: marks() };
      const note = delta.get(a) === 0 || delta.get(b) === 0 ? (() => { const z = delta.get(a) === 0 ? a : b; return [` Ở mốc ${z}, +1 và −1 <b>triệt tiêu nhau</b> thành 0.`, ` At ${z}, +1 and −1 <b>cancel out</b> to 0.`]; })() : was[0] !== undefined || was[1] !== undefined ? [" Mốc đã có thì cộng dồn vào.", " A mark that exists already just adds up."] : ["", ""];
      push(2, [`book(${a}, ${b}): ghi hai mốc`, `book(${a}, ${b}): write two marks`], [`Ghi <b>+1</b> ở ${a} và <b>−1</b> ở ${b}.${note[0]}`, `Write <b>+1</b> at ${a} and <b>−1</b> at ${b}.${note[1]}`], { ...base, at: [a, b], calc: [chip()], lines: [0, 1, 2] });
      const line = sweep();
      let best = 0;
      if (i === peak) {
        // The most crowded call is swept mark by mark.
        line.forEach(([t, run], q) => {
          const d = delta.get(t), before = run - d, up = run > best; best = Math.max(best, run);
          push(2, [`Quét tới mốc ${t}: ${before} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = ${run}`, `Sweep to ${t}: ${before} ${d < 0 ? "−" : "+"} ${Math.abs(d)} = ${run}`], q === line.length - 1 ? [`Sau mốc cuối cùng không còn lịch nào, luôn về đúng 0. Đông nhất là <b>${best}</b>.`, `After the last mark no booking is left; it always returns to 0. The most was <b>${best}</b>.`] : [`Từ ${t} tới ${line[q + 1][0]} có <b>${run} lịch</b> đang diễn ra.${up ? ` Đây là mức cao nhất tới giờ: ${best}.` : ` Mức cao nhất vẫn là ${best}.`}`, `From ${t} to ${line[q + 1][0]} <b>${run} ${bk(run)}</b> ${run === 1 ? "is" : "are"} running.${up ? ` That is the highest so far: ${best}.` : ` The highest is still ${best}.`}`], { ...base, sky: line.slice(0, q + 1), next: line[q + 1]?.[0], t, calc: [{ c: "red", t: `running = <strong>${run}</strong>` }, { c: "g3", t: `best = <strong>${best}</strong>` }], lines: [3, 4, 5, 6] });
        });
        out.push(best);
      } else {
        best = Math.max(...line.map((x) => x[1])); out.push(best);
        push(2, [`Quét lại các mốc: trả về ${best}`, `Sweep all marks: return ${best}`], [`${i < peak ? "Đi từ trái sang phải, cộng dồn: " : "Quét nhanh một lượt: "}${line.slice(0, 9).map((x) => x[1]).join(", ")}${line.length > 9 ? ", …" : ""}. Lớn nhất là <b>${best}</b>.`, `${i < peak ? "Walk from left to right and add up: " : "One quick sweep: "}${line.slice(0, 9).map((x) => x[1]).join(", ")}${line.length > 9 ? ", …" : ""}. The largest is <b>${best}</b>.`], { ...base, sky: line, top: best, calc: [chip()], lines: [3, 4, 5, 6, 7] });
      }
    });
    if (JSON.stringify(out) !== JSON.stringify(truth)) throw new Error("sweep differs from counting covers at every start");
    const end = { delta: [...delta].sort((x, y) => x[0] - y[0]), sky: sweep(), top: k };
    push(3, ["Xong", "Done"], [`Kết quả sau từng lần đặt: <b>${res(out)}</b>. Nóc của hình bậc thang là đáp án cuối: ${k}.`, `The results call by call: <b>${res(out)}</b>. The top of the staircase is the last answer: ${k}.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi lần gọi quét lại tối đa 2n mốc: <b>O(n)</b> mỗi lần, O(n²) cả bài. Đề chỉ có tối đa 400 lần gọi nên rất thoải mái. Bộ nhớ O(n).", "Each call sweeps at most 2n marks: <b>O(n)</b> per call, O(n²) in all. The problem has at most 400 calls, so that is plenty fast. O(n) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hỏi “lúc nào đông nhất”? Đổi mỗi khoảng thành <b>+1 ở đầu, −1 ở cuối</b>, xếp theo thời gian rồi cộng dồn. Đó là kỹ thuật đường quét.", "Asked for “the busiest moment”? Turn every stretch into <b>+1 at its start, −1 at its end</b>, sort by time and add up. That is the sweep line."], end);

    // Rows for the bars: the first row where the booking does not overlap an earlier one.
    const lanes = [], row = B.map(([a, b]) => { let q = 0; while ((lanes[q] || []).some(([c, d]) => a < d && c < b)) q++; (lanes[q] ||= []).push([a, b]); return q; });
    return { B, k, row, rows: lanes.length, times: [...total.keys()].sort((a, b) => a - b), answer: out, steps };
  },

  draw(st, g, { B, k, row, rows, times }) {
    const { W } = g, side = W >= 640, lo = times[0], hi = times[times.length - 1], pad = side ? 24 : 17, unit = (W - 2 * pad) / (hi - lo), X = (t) => pad + (t - lo) * unit, lh = side ? 27 : 22, top = 26, ay = top + rows * lh + 4, dy = ay + 63, u = side ? Math.min(34, 130 / k) : Math.min(28, 96 / k), sb = dy + 46 + k * u + 6;
    g.text("cb", 2, 10, ["các lịch đã đặt", "bookings so far"], { size: 14, a: "start" });
    if (st.zone) g.box("zone", (X(st.zone[0]) + X(st.zone[1])) / 2, (top + ay) / 2 - 1, (st.zone[1] - st.zone[0]) * unit, ay - top + 2, { c: "red", fill: "tint", dash: true, on: true, r: 2, layer: 0 });
    B.forEach(([a, b], i) => {
      if (i >= st.m) return;
      const now = i === st.now, hot = st.hot?.includes(i);
      g.box("b" + i, (X(a) + X(b)) / 2, top + (row[i] + .5) * lh - 2, (b - a) * unit - 3, lh - 5, { t: (b - a) * unit < 44 ? "" : `${a}-${b}`, size: side ? 15 : 14, r: 4, c: now ? "red" : hot ? "g1" : "g0", fill: "tint", on: now || hot, from: [(X(a) + X(b)) / 2, 4] });
    });
    g.line("axis", 4, ay, W - 4, ay, { c: "soft", w: 1.5 });
    times.forEach((t) => { const on = st.at?.includes(t) || st.t === t; g.line("k" + t, X(t), ay - 4, X(t), ay + 4, { c: on ? "red" : "soft", w: 1.5 }); g.text("n" + t, X(t), ay + 15, String(t), { size: 13, c: on ? "red" : "soft", bold: on }); });
    if (st.delta) {
      g.text("cd", 2, dy - 26, ["thay đổi ở mỗi mốc", "change at each mark"], { size: 14, a: "start" });
      const gap = Math.min(...times.slice(1).map((t, i) => (t - times[i]) * unit)), bw = Math.max(21, Math.min(2 * pad - 5, gap - 3));
      st.delta.forEach(([t, d]) => { const on = st.at?.includes(t) || st.t === t; g.box("d" + t, X(t), dy, bw, 25, { t: d > 0 ? "+" + d : d < 0 ? "−" + -d : "0", size: bw < 26 ? 13 : 15, c: on ? "red" : d > 0 ? "g2" : d < 0 ? "g1" : "line", fill: d ? "tint" : "pane", on }); });
      g.text("cs", 2, dy + 28, ["số lịch cùng lúc (cộng dồn từ trái)", "bookings at once (running sum)"], { size: 14, a: "start" });
      g.line("base", 4, sb, W - 4, sb, { c: "soft", w: 1.5 });
    }
    if (st.sky) {
      st.sky.forEach(([t, r], i) => {
        const to = st.sky[i + 1]?.[0] ?? st.next;
        if (to === undefined) return;
        const w = (to - t) * unit, x = X(t) + w / 2, now = st.t === t, best = st.top === r;
        g.box("s" + t, x, sb - r * u / 2, w, r * u, { c: now || best ? "red" : "g3", fill: r ? "tint" : "none", r: 0, on: now || best, edge: r ? 1 : 0, layer: 1, from: [x, sb] });
        g.text("sn" + t, x, r ? sb - r * u / 2 : sb - 10, String(r), { size: Math.max(13, Math.min(18, u * .75)), c: now || best ? "red" : "g3", bold: true });
      });
      if (st.t !== null) g.line("sweep", X(st.t), dy + 38, X(st.t), sb, { c: "red", w: 2.5, dash: true, layer: 2 });
    }
    g.text("floor", 0, sb - 6, "");
  },
};
