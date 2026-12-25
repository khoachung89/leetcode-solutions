const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4146, Maximum Score With Switching and Decay Penalties I. Three states, a fee for switching and a growing fee for staying: the best score is kept for each state and each length of stay, and one table column moves to the next. Viewers play, pause, step or scrub, switch language, change speed and try random scores.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[9, 2, 1], [8, 3, 1], [2, 7, 1], [9, 2, 1]], [[0, 1, 6], [1, 0, 6], [6, 6, 0]], [4, 1, 1]] },
    ex1: { name: ["Ở lại có lợi", "Staying pays"], input: [[[6, 2, 1], [6, 2, 1], [6, 2, 1]], [[0, 9, 9], [9, 0, 9], [9, 9, 0]], [1, 1, 1]] },
    ex2: { name: ["Đổi hai lần", "Switch twice"], input: [[[5, 1, 1], [1, 8, 1], [5, 1, 1]], [[0, 2, 9], [9, 0, 9], [9, 9, 0]], [1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5), c = arr(3, (i) => arr(3, (j) => (i === j ? 0 : r(0, 6)))); return [arr(n, () => arr(3, () => r(-2, 9))), c, arr(3, () => r(0, 4))];
  },
  code: [
    ["tốt[s][1] = điểm bước đầu ở trạng thái s", "best[s][1] = first step's score in state s"],
    ["với mỗi bước sau, mỗi trạng thái s:", "for each later step, each state s:"],
    ["    ở lại: mới[s][k+1] = tốt[s][k] + điểm − decay[s]·k", "    stay: new[s][k+1] = best[s][k] + score − decay[s]·k"],
    ["    đổi sang: mới[s][1] = max(tốt[t][mọi k] − phí[t][s]) + điểm", "    switch in: new[s][1] = max(best[t][any k] − cost[t][s]) + score"],
    ["return số lớn nhất", "return the largest number"],
  ],

  record([E, C, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length, T = [], A = "ABC"; E.forEach((e, i) => { const p = T[i - 1]; T.push([0, 1, 2].map((s) => { if (!i) return [{ v: e[s], b: null }]; let w = null; for (const t of [0, 1, 2]) if (t !== s) p[t].forEach((x, k) => { const v = x.v - C[t][s] + e[s]; if (!w || v > w.v) w = { v, b: [t, k] }; }); return [w, ...p[s].map((x, k) => ({ v: x.v + e[s] - D[s] * (k + 1), b: [s, k] }))]; })); if (i > 8) T[i - 1] = p; });
    let at = null, answer = -Infinity; T[n - 1].forEach((row, s) => row.forEach((x, k) => { if (x.v > answer) { answer = x.v; at = [s, k]; } }));
    const path = []; for (let i = n - 1; i >= 0; i--) { path[i] = at[0]; at = T[i][at[0]][at[1]].b; }
    let run = 0; const got = path.map((s, i) => { run = i && path[i - 1] === s ? run + 1 : 1; return i === 0 ? E[0][s] : E[i][s] - (run > 1 ? D[s] * (run - 1) : C[path[i - 1]][s]); });
    const greedy = E.map((e) => e.indexOf(Math.max(...e))); let gs = 0, gr = 0; greedy.forEach((s, i) => { gr = i && greedy[i - 1] === s ? gr + 1 : 1; gs += E[i][s] - (i ? (gr > 1 ? D[s] * (gr - 1) : C[greedy[i - 1]][s]) : 0); });
    push(0, ["Mỗi bước chọn một trạng thái", "Pick one state per step"], [`Mỗi bước ở một trong ba trạng thái A, B, C và nhận điểm trong bảng.`, `At each step we sit in one of three states A, B, C and collect the score in the table.`]);
    push(0, ["Hai loại phí", "Two kinds of fee"], [`<b>Đổi</b> trạng thái: trả phí đổi. <b>Ở lại</b>: trả phí mòn × số bước đã ở liền trước đó, nên càng ở lâu càng đắt.`, `<b>Switching</b> costs the switch fee. <b>Staying</b> costs the decay × the steps already spent there, so it gets dearer and dearer.`], { fees: true });
    push(0, ["Cao nhất được bao nhiêu?", "What is the best score?"], [`Tốt nhất là <b>${num(answer)}</b>: ${path.map((s, i) => A[s]).join(" → ")}.`, `The best is <b>${numE(answer)}</b>: ${path.map((s, i) => A[s]).join(" → ")}.`], { path, fees: true });
    push(1, ["Bước nào cũng lấy điểm cao nhất?", "Take the highest score each step?"], gs < answer ? [`Đi ${greedy.map((s) => A[s]).join(" → ")} thì sau khi trừ phí chỉ còn <b>${num(gs)}</b>, thua ${num(answer)}.`, `Going ${greedy.map((s) => A[s]).join(" → ")} leaves only <b>${numE(gs)}</b> after fees, below ${numE(answer)}.`] : ["Ở ví dụ này tình cờ đúng, nhưng phí đổi và phí mòn thường làm cách này thua.", "It happens to work here, but the fees usually make it lose."], { path: greedy, pc: "red", fees: true });
    push(1, ["Chỉ nhớ điểm tốt nhất mỗi trạng thái?", "Keep just the best per state?"], ["Chưa đủ: hai cách cùng đứng ở A mà <b>đã ở lại lâu khác nhau</b> thì bước sau trả phí khác nhau.", "Not enough: two ways that both stand in A but <b>stayed for different times</b> pay different fees next."], { fees: true });
    push(2, ["Nhớ thêm: đã ở bao lâu", "Also remember how long we stayed"], ["Tương lai chỉ cần hai điều: <b>đang ở trạng thái nào</b> và <b>đã ở liền mấy bước</b> (k). Mỗi cặp giữ một điểm tốt nhất.", "The future needs only two facts: <b>which state</b> we are in and <b>how many steps in a row</b> (k). Keep one best score per pair."], { i: 0, hide: true });
    push(2, ["Bước 0", "Step 0"], ["Vừa bắt đầu nên k = 1. Điểm là điểm của bước đầu.", "We just began, so k = 1. The score is the first step's score."], { i: 0, lines: [0] });
    for (let i = 1; i < n && i < 9; i++) for (const [m, li] of [["stay", 2], ["sw", 3]]) { const s = path[i], row = T[i][s]; if (m === "stay") { const o = T[i - 1][s], k = 0; push(2, [`Bước ${i}: ở lại`, `Step ${i}: stay`], [`Mỗi điểm cũ dời sang phải một ô (k tăng 1), cộng điểm mới, trừ phí mòn. Ở ${A[s]}, k = 1 → 2: ${o[k].v} + ${E[i][s]} − ${D[s]} × 1 = <b>${row[1].v}</b>.`, `Every old score moves one cell right (k grows by 1), gains the new score and pays decay. In ${A[s]}, k = 1 → 2: ${o[k].v} + ${E[i][s]} − ${D[s]} × 1 = <b>${row[1].v}</b>.`], { i, stay: true, cur: [s, 1], lines: [1, li] }); } else { const [t, k] = row[0].b; push(2, [`Bước ${i}: đổi trạng thái`, `Step ${i}: switch`], [`Vừa đổi thì k = 1. Vào ${A[s]} tốt nhất từ ${A[t]}: ${T[i - 1][t][k].v} − ${C[t][s]} + ${E[i][s]} = <b>${row[0].v}</b>.`, `After a switch k = 1. The best way into ${A[s]} is from ${A[t]}: ${T[i - 1][t][k].v} − ${C[t][s]} + ${E[i][s]} = <b>${row[0].v}</b>.`], { i, cur: [s, 0], lines: [1, li] }); } }
    end([`Số lớn nhất ở bước cuối: ${got.map((v) => (v < 0 ? `(${v})` : v)).join(" + ")} = <b>${num(answer)}</b>.`, `The largest number at the last step: ${got.map((v) => (v < 0 ? `(${v})` : v)).join(" + ")} = <b>${numE(answer)}</b>.`], ["Mỗi bước duyệt mọi độ dài ở lại của ba trạng thái: với 1.000 bước là khoảng <b>1,5 triệu</b> phép tính.", "Each step visits every stay length of three states: about <b>1.5 million</b> operations for 1,000 steps."], ["Khi một điểm số chưa đủ để tính bước sau, hãy <b>thêm vào trạng thái đúng điều còn thiếu</b>, ở đây là số bước đã ở lại.", "When one score is not enough to compute the next step, <b>add exactly the missing fact to the state</b>: here, the length of the stay."], { i: n - 1, path, lines: [4] });
    return { answer, steps, E, C, D, T, n };
  },

  draw(st, g, { E, C, D, T, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const N = ["A", "B", "C"], hue = ["g0", "g1", "g3"];
    note("cap", ["điểm của từng bước", "score of each step"]);
    table("e", [0, 1, 2].map((s) => E.map((e) => e[s])), (v, s, i) => (st.path && st.path[i] === s ? (st.pc || "g2") + "!" : st.i === i ? hue[s] : ""), { top: E.map((_, i) => i), side: N, max: 52, h: 32 });
    if (st.fees) { note("fc", ["phí mòn khi ở lại", "decay fee for staying"]); chips("d", D.map((d, s) => `${N[s]}: ${d}`), (v, s) => hue[s]); note("cc", ["phí đổi trạng thái", "switch fee"]); chips("c", [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]].map(([a, b]) => `${N[a]}→${N[b]}: ${C[a][b]}`), () => "", { size: 14 }); }
    else if (st.i !== undefined) {
      note("tc", [`tốt nhất sau bước ${st.i}, theo số bước đã ở liền (k)`, `best after step ${st.i}, by steps in a row (k)`]);
      table("t", [0, 1, 2].map((s) => Array.from({ length: n }, (_, k) => (st.hide || k > st.i || (st.stay && !k) ? "" : T[st.i][s][k].v))), (v, s, k) => (v === "" ? "-" : st.cur && st.cur[0] === s && st.cur[1] === k ? hue[s] + "!" : st.done && v === answer ? "g2#" : st.stay && k || !st.stay && !k ? hue[s] : ""), { top: Array.from({ length: n }, (_, k) => `k=${k + 1}`), side: N, max: 58 });
      if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    }
    g.text("floor", 0, y, "");
  },
};
