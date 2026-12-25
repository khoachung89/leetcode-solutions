const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1817, Finding the Users Active Minutes. Give every user a set of minutes, which drops repeats by itself. Then count how many sets have each size. Viewers play, pause, step or scrub, switch language, change speed and try random logs of user and minute.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 5], [7, 2], [4, 9], [4, 5], [2, 9], [7, 2], [2, 6]], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 5], [1, 2], [0, 2], [0, 5], [1, 3]], 5] },
    ex1: { name: ["Một người, một phút lặp lại", "One user, one repeated minute"], input: [[[3, 4], [3, 4], [3, 4]], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = arr(r(1, 8), () => [r(1, 4), r(1, 5)]); return [L, r(5, 7)];
  },
  code: [
    ["phút = bảng: người → tập các phút,     đếm = k số 0", "minutes = map: user → set of minutes,     count = k zeros"],
    ["với mỗi dòng (người, t):", "for each line (user, t):"],
    ["    thêm t vào tập phút[người]          (trùng thì không đổi)", "    add t to the set minutes[user]          (repeats change nothing)"],
    ["với mỗi tập trong bảng:", "for each set in the map:"],
    ["    đếm[cỡ của tập] + 1", "    count[size of the set] + 1"],
    ["trả về đếm", "return count"],
  ],

  record([L, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, M = new Map(); L.forEach(([u, t]) => { if (!M.has(u)) M.set(u, new Set()); M.get(u).add(t); }); const answer = Array(k).fill(0); for (const s of M.values()) answer[s.size - 1]++; const U = [...M.keys()], sm = n <= 9 && U.length <= 5 && k <= 9 && Math.max(...L.map((x) => Math.max(...x))) <= 9999, raw = (u) => L.filter((x) => x[0] === u).length, bad = U.find((u) => raw(u) !== M.get(u).size), snap = (q) => { const R = U.map(() => []); if (sm) L.slice(0, q).forEach(([u, t]) => { const a = R[U.indexOf(u)]; if (!a.includes(t)) a.push(t); }); return R; };
    push(0, ["Đếm số phút hoạt động", "Count active minutes"], [`Mỗi dòng: ai, ở phút nào. Phút hoạt động của một người là số phút <b>khác nhau</b>. Có mấy người đạt đúng 1, 2, …, ${num(k)} phút?`, `Each line says who and at which minute. A user's active minutes are the <b>distinct</b> ones. How many users have exactly 1, 2, …, ${numE(k)}?`], {});
    push(0, ["Số người theo từng mức", "Users at each level"], k <= 10 ? [`Kết quả: [${answer.join(", ")}].`, `The result: [${answer.join(", ")}].`] : [`Có ${num(U.length)} người.`, `There are ${numE(U.length)} users.`], { R: snap(n), C: answer });
    push(1, ["Đếm số dòng của từng người?", "Count the lines of each user?"], bad != null ? [`Người ${bad} có ${raw(bad)} dòng nhưng <b>chỉ ${M.get(bad).size} phút khác nhau</b>. Dòng trùng phút không được tính thêm.`, `User ${bad} has ${raw(bad)} lines but <b>only ${M.get(bad).size} distinct minute${es(M.get(bad).size)}</b>. A repeated minute does not count again.`] : ["Ở đây không có dòng trùng, nhưng nếu một phút xuất hiện hai lần thì sẽ <b>đếm thừa</b>.", "No repeats here, but a minute seen twice would be <b>counted twice</b>."], { bad });
    push(2, ["Mỗi người một tập các phút", "One set of minutes per user"], ["Tập <b>tự bỏ số trùng</b>. Quét nhật ký một lần để gom, rồi đếm cỡ các tập.", "A set <b>drops repeats by itself</b>. Scan the log once to fill them, then count the sizes."], { R: snap(0), lines: [0] });
    if (sm) L.forEach(([u, t], i) => { const old = L.slice(0, i).some((x) => x[0] === u && x[1] === t); push(2, old ? [`Người ${u}, phút ${t}: đã có`, `User ${u}, minute ${t}: seen before`] : [`Người ${u}, phút ${t}: thêm vào`, `User ${u}, minute ${t}: added`], old ? ["Tập <b>không đổi</b>.", "The set <b>does not change</b>."] : [`Tập của người ${u} thêm số ${t}.`, `The set of user ${u} gains ${t}.`], { i, R: snap(i + 1), now: [U.indexOf(u), t], old, lines: [1, 2] }); }); else push(2, ["Gom một lượt", "Gather in one pass"], ["Mỗi dòng một thao tác trên bảng.", "One table operation per line."], { lines: [1, 2] });
    push(2, ["Đếm theo cỡ của tập", "Count by set size"], sm ? [`Cỡ các tập: ${U.map((u) => M.get(u).size).join(", ")}. Mỗi cỡ s thì <b>ô thứ s cộng 1</b>.`, `The sizes: ${U.map((u) => M.get(u).size).join(", ")}. Each size s <b>adds 1 to place s</b>.`] : ["Mỗi cỡ s thì <b>ô thứ s cộng 1</b>.", "Each size s <b>adds 1 to place s</b>."], { R: snap(n), sz: true, C: answer, lines: [3, 4] });
    end([k <= 10 ? `Kết quả: <b>[${answer.join(", ")}]</b>.` : `Đã đếm xong ${num(U.length)} người.`, k <= 10 ? `The result: <b>[${answer.join(", ")}]</b>.` : `All ${numE(U.length)} users are counted.`], ["Mỗi dòng một thao tác: <b>O(n + k)</b>.", "One operation per line: <b>O(n + k)</b>."], ["Đếm thứ <b>khác nhau</b> theo từng nhóm? Bảng từ nhóm tới <b>tập</b>.", "Counting <b>distinct</b> things per group? A map from group to a <b>set</b>."], { R: snap(n), sz: true, C: answer, lines: [5] });
    return { answer, steps, L: sm ? L : [], U: sm ? U : [], sm, k, answer };
  },

  draw(st, g, { L, U, sm, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(nhật ký quá lớn để vẽ)", "(log too large to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "g2"]; table("l", [L.map((x) => x[0]), L.map((x) => x[1])], (v, i, j) => { const c = C[U.indexOf(L[j][0])], rep = st.bad != null && L[j][0] === st.bad && L.slice(0, j).some((x) => x[0] === L[j][0] && x[1] === L[j][1]); return rep ? "red" : st.i === j ? c + "!" : st.i != null && j > st.i ? c + "-" : i ? "" : c; }, { side: [["người", "user"], ["phút", "minute"]], sw: 48, max: 36, h: 28, size: 15 }); y += 4; if (st.R) { const sw = 72, h = 31; U.forEach((u, a) => { const Yr = y + (a + 0.5) * h, c = C[a]; g.text("u" + a, 40, Yr, [`người ${u}`, `user ${u}`], { size: 13, bold: true, c }); st.R[a].forEach((t, q) => { const now = st.now && st.now[0] === a && st.now[1] === t; g.box(`s${a}_${q}`, sw + 18 + q * 34, Yr, 31, 26, { t: String(t), size: 14, bold: true, r: 6, c: now && st.old ? "red" : c, on: now, fill: "tint" }); }); g.line("h" + a, 14, y + (a + 1) * h, W - 14, y + (a + 1) * h, { c: "line", w: 1 }); if (st.sz) g.text("z" + a, W - 40, Yr, [`cỡ ${st.R[a].length}`, `size ${st.R[a].length}`], { size: 14, bold: true, c }); }); y += U.length * h + 8; } if (st.C) cells("c", st.C, (v) => (v ? "g2!" : ""), { base: 1, max: 38, size: 17 }); }
    if (st.done) ans(k <= 10 ? `[${answer.join(", ")}]` : "✓");
    g.text("floor", 0, y, "");
  },
};
