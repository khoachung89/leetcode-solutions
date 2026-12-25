const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2241, Design an ATM Machine. The machine always grabs the largest notes first, even when that ruins the plan. Work out the whole plan on paper, and take notes out of the box only if nothing is left to pay. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ATM", "deposit", "withdraw", "withdraw", "withdraw"], [[], [[3, 1, 0, 2, 1]], [760], [750], [260]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["ATM", "deposit", "withdraw", "deposit", "withdraw", "withdraw"], [[], [[0, 0, 1, 2, 1]], [600], [[0, 1, 0, 1, 1]], [600], [550]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const o = ["ATM", "deposit"], a = [[], [arr(5, () => r(0, 3))]]; for (let q = r(2, 5); q--;) { if (r(0, 3)) { o.push("withdraw"); a.push([r(2, 90) * 10]); } else { o.push("deposit"); a.push([arr(5, () => r(0, 2))]); } } return [o, a];
  },
  code: [
    ["kho = số tờ của 20, 50, 100, 200, 500", "box = how many notes of 20, 50, 100, 200, 500"],
    ["deposit:   cộng thêm vào kho", "deposit:   add to the box"],
    ["withdraw(tiền):   với mệnh giá từ lớn tới nhỏ:", "withdraw(amount):   from the largest note down:"],
    ["    lấy = min(số tờ trong kho,   tiền / mệnh giá);     tiền −= lấy × mệnh giá", "    take = min(notes in the box,   amount / note);     amount −= take × note"],
    ["    tiền ≠ 0:   trả về [−1],   kho giữ nguyên", "    amount ≠ 0:   return [−1],   the box is untouched"],
    ["    trừ kho theo kế hoạch,   trả về kế hoạch", "    remove the plan from the box,   return the plan"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = [20, 50, 100, 200, 500], B = [0, 0, 0, 0, 0], answer = [], log = []; let first = true;
    ops.forEach((op, q) => { const put = (vi, en, tx, x) => log.length < 22 && log.push([vi, en, tx, { q, B: [...B], ...x }]); if (!q) { answer.push(null); return; } if (op === "deposit") { args[q][0].forEach((c, i) => { B[i] += c; }); answer.push(null); put("Nạp thêm tiền", "Deposit notes", ["Cộng số tờ của từng mệnh giá vào kho.", "Add the count of every note to the box."], { add: args[q][0], lines: [1] }); return; } const am = args[q][0], T = [0, 0, 0, 0, 0], mk = [false, false, false, false, false]; let z = am; for (let i = 4; i >= 0; i--) { T[i] = Math.min(B[i], Math.floor(z / V[i])); z -= T[i] * V[i]; mk[i] = true; if (first && B[i]) put(`Rút ${num(am)}: xét tờ ${V[i]}`, `Withdraw ${numE(am)}: notes of ${V[i]}`, [`min(${num(B[i])}, ${num(z + T[i] * V[i])} / ${V[i]}) = <b>${num(T[i])}</b> tờ. Còn thiếu <b>${num(z)}</b>.`, `min(${numE(B[i])}, ${numE(z + T[i] * V[i])} / ${V[i]}) = <b>${numE(T[i])}</b>. Still <b>${numE(z)}</b> to pay.`], { T: [...T], mk: [...mk], c: i, z: [num(z), numE(z)], lines: [2, 3] }); } if (z) { answer.push([-1]); put(`Rút ${num(am)}: từ chối`, `Withdraw ${numE(am)}: refused`, [`Theo cách của máy còn thiếu <b>${num(z)}</b>. Bỏ kế hoạch, <b>không tờ nào rời kho</b>.`, `The machine's way leaves <b>${numE(z)}</b> unpaid. Drop the plan, <b>no note leaves the box</b>.`], { T: [...T], mk, bad: true, z: [num(z), numE(z)], lines: [2, 3, 4] }); } else { T.forEach((c, i) => { B[i] -= c; }); answer.push(T); put(`Rút ${num(am)}: được`, `Withdraw ${numE(am)}: paid`, [`Trả đủ, giờ mới trừ kho. Kết quả: <b>[${T.map(num).join(", ")}]</b>.`, `Paid in full, only now the box shrinks. Result: <b>[${T.map(numE).join(", ")}]</b>.`], { T: [...T], mk, ok: true, z: ["0", "0"], lines: [2, 3, 5] }); } first = false; });
    const e0 = { q: 0, B: [0, 0, 0, 0, 0] }, ds = args.findIndex((v, i) => ops[i] === "deposit"), dB = ds > 0 ? args[ds][0] : e0.B;
    push(0, ["Máy rút tiền năm loại tờ", "A cash machine with five notes"], ["Khi rút, máy <b>luôn lấy tờ lớn nhất trước</b>. Không ra đúng số tiền thì từ chối.", "It <b>always takes the largest notes first</b>. If that does not hit the amount, it refuses."], e0);
    push(1, ["Vừa tính vừa lấy tiền ra?", "Take notes out while computing?"], ["Tới cuối mới biết thiếu thì các tờ <b>đã rời kho</b>, phải trả lại. Dễ sai.", "If it fails at the end, notes have <b>already left the box</b> and must go back. Easy to get wrong."], { ...e0, B: dB });
    push(1, ["Tìm cách khác để trả đủ?", "Search for another way to pay?"], ["Không. Đề bắt làm <b>đúng như máy</b>: tờ lớn trước, dù cách khác có thể vừa đủ.", "No. We must act <b>exactly like the machine</b>: large first, even if another way would fit."], { ...e0, B: dB });
    push(2, ["Lập kế hoạch trước, trừ kho sau", "Plan first, take later"], ["Năm mệnh giá, mỗi loại <b>một phép min</b>, không đếm từng tờ.", "Five notes, <b>one min each</b>, never note by note."], { ...e0, lines: [0] });
    log.forEach(([vi, en, tx, f]) => push(2, [vi, en], tx, f));
    end(["Mọi lệnh đã có câu trả lời.", "Every call is answered."], ["Mỗi lệnh chỉ đụng 5 mệnh giá: <b>O(1)</b>.", "Each call touches 5 notes: <b>O(1)</b>."], ["Có thể thất bại giữa chừng? <b>Kiểm tra trước, thay đổi sau</b>.", "May fail halfway? <b>Check first, change later</b>."], { q: 99, B: [...B] });
    return { answer, steps, ops, args, V, nf: args.map((a, i) => (ops[i] === "withdraw" ? [num(a[0]), numE(a[0])] : null)) };
  },

  draw(st, g, { ops, args, V, nf, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const sh = (v) => (v > 9999 ? (v >= 1e9 ? [+(v / 1e9).toFixed(1) + " tỉ", +(v / 1e9).toFixed(1) + "B"] : v >= 1e6 ? [Math.round(v / 1e6) + " tr", Math.round(v / 1e6) + "M"] : [Math.round(v / 1e3) + "k", Math.round(v / 1e3) + "k"]) : String(v)), sw = 58, cw = Math.min(54, (W - sw - 6) / 5), x0 = W / 2 - (sw + cw * 5) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, y0 = y + 14, y1 = y0 + 40, y2 = y1 + 42; g.text("l0", x0 - sw / 2 - 2, y0, ["tờ", "note"], { size: 13, c: "soft" }); g.text("l1", x0 - sw / 2 - 2, y1, ["trong kho", "in box"], { size: 12.5, c: "soft" }); g.text("l2", x0 - sw / 2 - 2, y2, ["kế hoạch", "plan"], { size: 12.5, c: "soft" }); V.forEach((v, i) => { const on = st.mk && st.mk[i], c = st.bad ? "red" : st.ok ? "g2" : "g1"; g.box("n" + i, X(i), y0, cw - 6, 26, { t: String(v), size: 14, bold: true, r: 4, c: "g3", fill: "solid" }); g.box("b" + i, X(i), y1, cw - 6, 32, { t: sh(st.B[i]), size: 15, bold: true, r: 6, c: "g0", fill: st.B[i] ? "tint" : "pane", on: st.add ? st.add[i] > 0 : st.c === i }); g.box("t" + i, X(i), y2, cw - 6, 32, { t: on ? sh(st.T[i]) : "", size: 15, bold: true, r: 6, c: on ? c : "line", fill: on ? (st.T[i] ? "tint" : "pane") : "none", dash: !on, on: st.c === i }); }); y = y2 + 24; if (st.z) chips("z", [[`còn thiếu: ${st.z[0]}`, `left to pay: ${st.z[1]}`]], () => (st.bad ? "red!" : st.ok ? "g2!" : "g1"), { size: 14, h: 27 });
    note("cn", ["các lệnh", "the calls"], { size: 13 }); chips("c", ops.slice(1, 9).map((o, i) => { const q = i + 1, dn = st.q > q || (st.q === q && (st.ok || st.bad)), a = answer[q], w = !dn || o === "deposit" ? "" : a.length === 1 ? " ✗" : " ✓"; return o === "deposit" ? ["nạp", "deposit"] : [`rút ${nf[q][0]}${w}`, `withdraw ${nf[q][1]}${w}`]; }), (_, i) => (i + 1 === st.q ? "g3!" : st.q > i + 1 ? "g3" : "-"), { size: 13, h: 25 });
    g.text("floor", 0, y, "");
  },
};
