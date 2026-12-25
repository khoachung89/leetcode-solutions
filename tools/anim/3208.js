const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3208, Alternating Groups II. Walk around the circle and keep the length of the alternating run that ends here. Whenever the run is at least k long, the last k tiles form a group. Viewers play, pause, step or scrub, switch language, change speed and try random small circles of two colors.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 0, 1, 1, 0, 1, 0], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 0, 1, 0], 3] },
    ex1: { name: ["Mọi viên cùng màu", "All tiles alike"], input: [[0, 0, 0, 0], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(0, 1)), r(3, Math.min(n, 4))];
  },
  code: [
    ["đếm = 0,     dài = 1", "count = 0,     run = 1"],
    ["với i từ 1 tới n + k − 2          (chỉ số i mod n, đi vòng):", "for i from 1 to n + k − 2          (use i mod n to go around):"],
    ["    khác màu viên trước:   dài += 1", "    other color than the previous one:   run += 1"],
    ["    cùng màu:   dài = 1", "    same color:   run = 1"],
    ["    i ≥ k − 1   và   dài ≥ k:   đếm += 1", "    i ≥ k − 1   and   run ≥ k:   count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9, T = [], E = []; let answer = 0, run = 1; for (let i = 1; i < n + k - 1; i++) { const df = A[i % n] !== A[(i - 1) % n]; run = df ? run + 1 : 1; const ok = i >= k - 1 && run >= k; if (ok) { answer++; if (sm) E.push(i - k + 1); } if (sm) T.push({ i, run, df, ok, cnt: answer, E: [...E] }); }
    push(0, [`Vòng tròn: tìm ${num(k)} viên liền nhau xen kẽ`, `On a circle: ${numE(k)} tiles in a row, alternating`], ["Hai viên kề nhau trong nhóm phải <b>khác màu</b>. Đếm số chỗ bắt đầu.", "Neighbors in the group must have <b>different colors</b>. Count the starting places."], {});
    push(0, [`Có ${num(answer)} nhóm`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} group${es(answer)}`], [answer ? "Các viên viền đậm là chỗ bắt đầu của một nhóm." : "Không có chỗ bắt đầu nào được.", answer ? "Thick edges mark where a group starts." : "No starting place works."], { S: E });
    push(1, ["Kiểm tra lại k viên mỗi lần?", "Check k tiles again each time?"], ["Tốn <b>O(n · k)</b>, tới 10 tỉ phép so sánh.", "That is <b>O(n · k)</b>, up to 10 billion comparisons."], {});
    push(2, ["Nhớ độ dài đoạn xen kẽ", "Remember how long the run is"], [`Đoạn xen kẽ <b>kết thúc ở đây</b> dài bao nhiêu? Từ ${num(k)} trở lên là có một nhóm.`, `How long is the run <b>ending here</b>? With ${numE(k)} or more there is a group.`], { i: 0, run: 1, cnt: 0, lines: [0] });
    T.forEach((t) => push(2, t.df ? [`Khác màu: đoạn dài ${num(t.run)}`, `Other color: the run is ${numE(t.run)}`] : ["Cùng màu: đoạn về lại 1", "Same color: the run is back to 1"], t.ok ? [`Đủ ${num(k)} viên: thêm một nhóm, bắt đầu ở <b>${t.i - k + 1}</b>.`, `${numE(k)} tiles are there: one more group, starting at <b>${t.i - k + 1}</b>.`] : t.run >= k ? ["Đủ dài.", "Long enough."] : [`Chưa đủ ${num(k)} viên.${t.i >= n ? " Đang <b>đi vòng qua</b> đầu vòng tròn." : ""}`, `Not ${numE(k)} tiles yet.${t.i >= n ? " We are <b>going around</b> past the start." : ""}`], { ...t, lines: t.ok ? [t.df ? 2 : 3, 4] : [t.df ? 2 : 3] })); if (!sm) push(2, ["Đi một vòng rồi thêm k − 1 bước", "One lap plus k − 1 steps"], ["Như vậy mỗi chỗ bắt đầu được xét đúng một lần.", "That way each start is counted exactly once."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> nhóm xen kẽ.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> alternating group${es(answer)}.`], ["Đi một vòng cộng k − 1 bước: <b>O(n + k)</b>.", "One lap plus k − 1 steps: <b>O(n + k)</b>."], ["Trên vòng tròn, đừng nhân đôi mảng. Hãy dùng <b>i mod n</b> và đi quá một chút.", "On a circle, do not copy the array. Use <b>i mod n</b> and walk a little further."], { S: E, lines: [5] });
    return { answer, steps, A, k, n, sm };
  },

  draw(st, g, { A, k, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(vòng quá lớn để vẽ)", "(circle too large to draw)"]); else { const R = 74, r = Math.min(21, Math.PI * R / n - 4), cx = W / 2, cy = y + R + r + 4, S = new Set(st.S || []), at = (i, q = R) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }; if (st.run != null) for (let j = st.i - Math.min(st.run, n) + 1; j < st.i; j++) { const [a, b] = at(j), [c, d] = at(j + 1); g.line("e" + ((j % n) + n) % n, a, b, c, d, { c: st.ok && j >= st.i - k + 1 ? "g2" : "g3", w: 7 }); } for (let i = 0; i < n; i++) { const [a, b] = at(i), inn = st.run != null && ((((st.i - i) % n) + n) % n) < st.run, grp = st.ok && ((((st.i - i) % n) + n) % n) < k; g.box("c" + i, a, b, 2 * r, 2 * r, { t: A[i], size: 16, bold: true, r, ...look((A[i] ? "g1" : "g0") + (S.has(i) || grp || (st.i != null && st.i % n === i) ? "!" : "") + (st.run != null && !inn ? "-" : "")) }); const [u, v] = at(i, R - r - 11); g.text("i" + i, u, v, i, { size: 11, c: "soft" }); } y = cy + R + r + 8; if (st.cnt != null) chips("z", [[`đoạn dài: ${st.run}`, `run: ${st.run}`], [`số nhóm: ${st.cnt}`, `groups: ${st.cnt}`]], (_, i) => (i ? (st.ok ? "g2!" : "g2") : "g3")); }
    if (st.done) ans([`${answer} nhóm`, `${answer} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
