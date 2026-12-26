const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1560, Most Visited Sector in a Circular Track. Every full lap visits all sectors once, so laps change nothing. Only the stretch from the first to the last sector gives one extra visit. Viewers play, pause, step or scrub, switch language, change speed and try random tracks of 3 to 8 sectors, 1 to 4 legs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, [1, 3, 1, 2]] },
    ex1: { name: ["Vượt qua vạch cuối", "Passing the end"], input: [5, [4, 2]] },
    ex2: { name: ["Chạy tròn nhiều vòng", "Several laps"], input: [3, [3, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 8), R = [r(1, n)], m = r(1, 4); for (let i = 0; i < m; i++) R.push(((R[i] - 1 + r(1, n - 1)) % n) + 1); return [n, R];
  },
  code: [
    "start, finish = rounds[0], rounds[-1]",
    "if start <= finish:",
    "    return list(range(start, finish + 1))",
    "return list(range(1, finish + 1)) + list(range(start, n + 1))",
  ],

  record([n, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = R[0], f = R[R.length - 1], cnt = Array(n + 1).fill(0), toy = n <= 12, answer = []; for (let i = 1; i <= n; i++) if (s <= f ? i >= s && i <= f : i <= f || i >= s) answer.push(i);
    let p = s, len = 0; cnt[s]++; const legs = []; for (let q = 1; q < R.length; q++) { while (p !== R[q]) { p = (p % n) + 1; cnt[p]++; len++; } legs.push([...cnt]); }
    const top = Math.max(...cnt); if (cnt.map((c, i) => (i && c === top ? i : 0)).filter(Boolean).join() !== answer.join()) throw new Error("differs from walking the whole route");
    const laps = Math.floor(len / n), mk = Array(n + 1).fill(0); R.forEach((x) => mk[x]++); const mt = Math.max(...mk), marks = mk.map((c, i) => (i && c === mt ? i : 0)).filter(Boolean), bad = marks.join() !== answer.join(), J = (L, g) => L.slice(0, 8).map(g).join(", ") + (L.length > 8 ? ", …" : "");
    const path = []; for (let q = s; ; q = (q % n) + 1) { path.push(q); if (q === f) break; }
    push(0, ["Khu vực nào được ghé nhiều nhất?", "Which sectors are visited most?"], [`Đường chạy tròn có ${num(n)} khu vực, luôn chạy theo chiều <b>số tăng</b>. Các chặng: ${J(R, num)}.`, `The track has ${numE(n)} sectors and is always run in <b>rising order</b>. The legs: ${J(R, numE)}.`], {});
    push(0, [`Đáp án: ${J(answer, num)}`, `The answer: ${J(answer, numE)}`], [`Mỗi khu vực này được ghé ${num(top)} lần. Số nhỏ bên trong là số lần ghé.`, `Each of these is visited ${numE(top)} time${es(top)}. The numbers inside the ring count the visits.`], { cnt, best: answer });
    push(1, ["Chỉ đếm các điểm mốc?", "Count only the listed stops?"], bad ? [`Danh sách nhắc nhiều nhất tới ${J(marks, num)}. Sai: người chạy còn <b>đi ngang qua</b> các khu vực ở giữa.`, `The list mentions ${J(marks, numE)} most often. Wrong: the runner also <b>passes through</b> the sectors in between.`] : ["Ở đây tình cờ đúng. Nhưng người chạy còn <b>đi ngang qua</b> các khu vực ở giữa hai mốc.", "It happens to work here. But the runner also <b>passes through</b> the sectors between two stops."], bad ? { cnt: mk, best: marks, bad: true } : {});
    push(1, ["Mỗi vòng trọn ghé mọi nơi đúng một lần", "A full lap visits every sector once"], ["Nên bỏ hết các vòng trọn đi, thứ hạng <b>không đổi</b>. Chỉ còn đoạn từ <b>điểm đầu</b> tới <b>điểm cuối</b>.", "So all full laps can be dropped without changing the <b>ranking</b>. What is left is the stretch from the <b>first</b> to the <b>last</b> sector."], {});
    if (toy) { push(2, [`Điểm đầu ${num(s)}, điểm cuối ${num(f)}`, `First sector ${numE(s)}, last sector ${numE(f)}`], [laps ? `Cả đường chạy có ${num(laps)} vòng trọn, bỏ qua được.` : "Chưa chạy hết vòng nào.", laps ? `The whole run holds ${numE(laps)} full lap${es(laps)}, which can be ignored.` : "There is no full lap in this run."], { ends: true, lines: [0] });
      push(2, s <= f ? [`${num(s)} ≤ ${num(f)}: đi thẳng`, `${numE(s)} ≤ ${numE(f)}: no wrap`] : [`${num(s)} > ${num(f)}: phải vòng qua ${num(n)}`, `${numE(s)} > ${numE(f)}: wrap past ${numE(n)}`], s <= f ? ["Đoạn này không đi qua vạch nối.", "The stretch does not cross the seam."] : [`Từ ${num(s)} tới ${num(n)}, rồi từ 1 tới ${num(f)}.`, `From ${numE(s)} to ${numE(n)}, then from 1 to ${numE(f)}.`], { ends: true, lines: s <= f ? [1] : [1, 3] });
      path.forEach((q, i) => push(2, [`Ghé khu vực ${num(q)}`, `Visit sector ${numE(q)}`], [i === path.length - 1 ? "Tới điểm cuối, dừng." : "Nơi này có thêm một lượt.", i === path.length - 1 ? "This is the last sector. Stop." : "It gets one extra visit."], { walk: path.slice(0, i + 1), now: q, ends: true, lines: s <= f ? [2] : [3] }));
      push(2, ["Xếp theo thứ tự tăng dần", "List them in rising order"], [`${J(answer, num)}.`, `${J(answer, numE)}.`], { best: answer, lines: s <= f ? [2] : [3] }); }
    else push(2, ["Lấy đoạn từ đầu tới cuối", "Take the stretch from first to last"], [`${num(answer.length)} khu vực.`, `${numE(answer.length)} sectors.`], { lines: [0, 1, 2, 3] });
    end([`<b>${J(answer, num)}</b>.`, `<b>${J(answer, numE)}</b>.`], ["Chỉ nhìn hai đầu: <b>O(n)</b> để viết đáp án, chạy bao nhiêu vòng cũng vậy.", "Only the two ends matter: <b>O(n)</b> to write the answer, however many laps."], ["Có vòng lặp? Bỏ những phần <b>đóng góp như nhau cho mọi nơi</b>, chỉ xét phần dư.", "Something cycles? Drop what <b>adds the same to everyone</b> and study only the remainder."], { cnt, best: answer });
    return { answer, steps, n, R, s, f, toy };
  },

  draw(st, g, { n, R, s, f, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(đường quá dài, không vẽ)", "(track too long to draw)"]); else {
      const rad = 82, cy = y + rad + 22, z = Math.min(36, 2 * Math.PI * rad / n - 12), P = (i, k) => { const t = -Math.PI / 2 + (i - 1) * 2 * Math.PI / n; return [W / 2 + k * Math.cos(t), cy + k * Math.sin(t)]; };
      for (let i = 1; i <= n; i++) { const [a, b] = P(i, rad), [c, d] = P((i % n) + 1, rad), q = Math.hypot(c - a, d - b), u = (z / 2 + 4) / q; const on = st.walk && st.walk.indexOf(i) >= 0 && st.walk.indexOf(i) < st.walk.length - 1; g.line("e" + i, a + (c - a) * u, b + (d - b) * u, c - (c - a) * u, d - (d - b) * u, { c: on ? "g1" : "soft", w: on ? 2.8 : 1.6, arrow: true }); }
      for (let i = 1; i <= n; i++) { const [a, b] = P(i, rad), best = st.best && st.best.includes(i); g.box("s" + i, a, b, z, z, { t: i, size: 16, bold: true, r: z / 2, ...look(best ? (st.bad ? "red#" : "g2#") : i === st.now ? "g1#" : st.walk && st.walk.includes(i) ? "g1" : st.ends && (i === s || i === f) ? "g3#" : "g0") }); if (st.cnt) { const [c, d] = P(i, rad - z / 2 - 13); g.text("c" + i, c, d, st.cnt[i], { size: 13.5, bold: true, c: best ? (st.bad ? "red" : "g2") : "soft" }); } }
      y = cy + rad + 24; note("k", st.ends ? [`tím: đầu ${s}, cuối ${f}`, `purple: first ${s}, last ${f}`] : [" ", " "], { size: 13 });
    }
    if (st.done) ans(answer.length <= 10 ? "[" + answer.join(", ") + "]" : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
