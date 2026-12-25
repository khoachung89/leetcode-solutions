const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3847, Find the Score Difference in a Game. The only thing to remember is who is active. Flip it for an odd score, flip it again at every sixth game, then add or subtract the score. Viewers play, pause, step or scrub, switch language, change speed and try random scores.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 2, 5, 6, 7, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 2, 1, 2, 1]] },
    ex1: { name: ["Chỉ đổi vì số lẻ", "Only odd scores switch"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 9))];
  },
  code: [
    ["người 1 đang chơi,   hiệu = 0", "player 1 is active,   diff = 0"],
    ["với mỗi ván i,  điểm x:", "for each game i,  score x:"],
    ["    x lẻ:             đổi người", "    x is odd:         switch player"],
    ["    i % 6 = 5:        đổi người     (ván thứ sáu)", "    i % 6 = 5:        switch player     (every sixth game)"],
    ["    hiệu += x nếu người 1 đang chơi,   ngược lại hiệu −= x", "    diff += x if player 1 is active,   otherwise diff −= x"],
    ["return hiệu", "return diff"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = (v) => String(v).replace("-", "−"), W1 = [], log = []; let one = true, d = 0; const s = [0, 0]; A.forEach((x, i) => { const odd = x % 2 === 1, six = i % 6 === 5, was = one; if (odd) one = !one; if (six) one = !one; d += one ? x : -x; s[one ? 0 : 1] += x; W1.push(one ? 0 : 1); if (i < 10) log.push({ i, x, odd, six, was, one, d, s: [...s] }); }); const answer = d;
    push(0, ["Hai người, một người đang chơi", "Two players, one is active"], ["Người đang chơi nhận điểm của ván. Lúc đầu là <b>người 1</b>. Trước mỗi ván có thể phải đổi người.", "The active player takes the game's score. At first it is <b>player 1</b>. Before a game the players may switch."], { k: 0 });
    push(0, ["Khi nào đổi người?", "When do they switch?"], [`Đổi khi điểm <b>lẻ</b>, và đổi thêm lần nữa ở <b>mỗi ván thứ sáu</b>. Tìm điểm người 1 trừ điểm người 2: <b>${m(answer)}</b>.`, `On an <b>odd</b> score, and once more at <b>every sixth game</b>. Find player 1's total minus player 2's: <b>${m(answer)}</b>.`], { k: 0, mk: true });
    push(1, ["Ván thứ sáu là chỉ số mấy?", "Which index is the sixth game?"], ["Đếm từ 0 nên là <b>chỉ số 5</b>, 11, 17, … tức i % 6 = 5, không phải i % 6 = 0.", "Counting from 0 it is <b>index 5</b>, 11, 17, … so i % 6 = 5, not i % 6 = 0."], { k: 0, mk: true });
    push(1, ["Vừa lẻ vừa là ván thứ sáu?", "Odd and also the sixth game?"], ["Đổi hai lần thì <b>như không đổi</b>. Cứ đảo hai lần, không cần xét riêng.", "Two switches <b>cancel out</b>. Just flip twice; no special case."], { k: 0, mk: true });
    push(2, ["Chỉ nhớ hai thứ", "Remember just two things"], ["<b>Ai đang chơi</b> và <b>hiệu điểm</b>.", "<b>Who is active</b> and <b>the difference</b>."], { k: 0, d: 0, act: 0, lines: [0] });
    log.forEach((l) => push(2, [`Ván ${l.i}: ${l.x} điểm cho người ${l.one ? 1 : 2}`, `Game ${l.i}: ${l.x} for player ${l.one ? 1 : 2}`], [`${l.odd && l.six ? "Điểm lẻ và là ván thứ sáu: đổi hai lần, <b>như cũ</b>." : l.odd ? `${l.x} lẻ: <b>đổi người</b>.` : l.six ? "Ván thứ sáu: <b>đổi người</b>." : `${l.x} chẵn: không đổi.`} Hiệu là <b>${m(l.d)}</b>.`, `${l.odd && l.six ? "Odd score and sixth game: two switches, <b>no change</b>." : l.odd ? `${l.x} is odd: <b>switch</b>.` : l.six ? "The sixth game: <b>switch</b>." : `${l.x} is even: no switch.`} The difference is <b>${m(l.d)}</b>.`], { k: l.i + 1, at: l.i, d: l.d, act: l.one ? 0 : 1, lines: [...(l.odd ? [2] : []), ...(l.six ? [3] : []), 4] }));
    end([`${s[0]} − ${s[1]} = <b>${m(answer)}</b>.`, `${s[0]} − ${s[1]} = <b>${m(answer)}</b>.`], ["Một lượt qua các ván, <b>hai biến</b>.", "One pass over the games, <b>two variables</b>."], ["Luật chạy tuần tự? Tìm <b>trạng thái nhỏ nhất cần nhớ</b> rồi mô phỏng.", "Rules applied in sequence? Find <b>the smallest state to remember</b> and simulate."], { k: A.length, d: answer, lines: [5] });
    return { answer, steps, A, W1 };
  },

  draw(st, g, { A, W1, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), P = ["g0", "g1"]; note("an", ["điểm từng ván", "score of each game"], { size: 13 }); cells("a", A, (v, i) => (i === st.at ? "g3!" : st.mk && i % 6 === 5 ? "g3" : st.mk && v % 2 ? "red" : i < st.k ? P[W1[i]] : ""), { max: 46, h: 38 });
    if (st.mk) note("mk", ["đỏ: điểm lẻ; tím: ván thứ sáu", "red: odd score; purple: sixth game"], { size: 13 });
    table("t", [0, 1].map((p) => A.map((v, i) => (i < st.k && W1[i] === p ? v : ""))), (v, i, j) => (v === "" ? "" : P[i] + (j === st.at ? "!" : "")), { side: [["người 1", "player 1"], ["người 2", "player 2"]], sw: 52, max: 42, h: 34 });
    if (st.act != null) chips("w", [["người 1 đang chơi", "player 1 active"], ["người 2 đang chơi", "player 2 active"]], (v, i) => (i === st.act ? P[i] + "!" : "-"), { size: 13.5 });
    if (st.d != null) chips("d", [[`hiệu = ${m(st.d)}`, `diff = ${m(st.d)}`]], () => "g2"); if (st.done) ans([`đáp án ${m(answer)}`, `answer ${m(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
