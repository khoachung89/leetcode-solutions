const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4072, Maximum Alternating Subarray Sum With One Deletion. Signs alternate plus and minus along a subarray, and one element may be deleted to flip everything after it. Four running values, by sign and by whether the deletion was used, find the best sum in one pass. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -2, 5, 7, -4, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, -5, 1]] },
    ex1: { name: ["Nên xóa một số", "Worth deleting"], input: [[8, 1, 9, 1, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(-8, 9))];
  },
  code: [
    ["A+ = A− = B+ = B− = −∞        # A: chưa xóa, B: đã xóa", "A+ = A− = B+ = B− = −∞        # A: nothing deleted, B: one deleted"],
    ["với mỗi số x:", "for each number x:"],
    ["    A+ = max(x, A− trước + x)", "    A+ = max(x, previous A− + x)"],
    ["    A− = A+ trước − x", "    A− = previous A+ − x"],
    ["    B+ = max(B− trước, A− cách hai bước) + x", "    B+ = max(previous B−, A− two steps back) + x"],
    ["    B− = max(B+ trước, A+ cách hai bước) − x", "    B− = max(previous B+, A+ two steps back) − x"],
    ["return số lớn nhất từng thấy", "return the largest value seen"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = N.length, NG = -Infinity, T = [], f = (x) => (x === NG ? "−∞" : String(x).replace("-", "−")), par = (x) => (x < 0 ? `(${f(x)})` : f(x)); let answer = NG, at = null;
    N.forEach((x, i) => { const p = T[i - 1] || [NG, NG, NG, NG], q = T[i - 2] || [NG, NG, NG, NG], from = [p[1] > 0 ? [i - 1, 1] : null, p[0] === NG ? null : [i - 1, 0], p[3] >= q[1] ? [i - 1, 3] : [i - 2, 1], p[2] >= q[0] ? [i - 1, 2] : [i - 2, 0]], v = [Math.max(x, p[1] + x), p[0] - x, Math.max(p[3], q[1]) + x, Math.max(p[2], q[0]) - x]; v.from = from; T.push(v); v.forEach((z, s) => { if (z > answer) { answer = z; at = [i, s]; } }); v.best = answer; });
    const sg = {}; let cut = -1; for (let q = at; q && q[0] >= 0 && T[q[0]][q[1]] !== NG;) { const [i, s] = q; sg[i] = s % 2 ? "−" : "+"; const fr = T[i].from[s]; if (fr && fr[0] === i - 2) cut = i - 1; q = fr; }
    const ks = Object.keys(sg).map(Number).sort((a, b) => a - b), expr = ks.length < 14 ? ks.map((i, j) => (j ? ` ${sg[i]} ` : "") + par(N[i])).join("") : "…"; if (ks.reduce((a, i) => a + (sg[i] === "+" ? N[i] : -N[i]), 0) !== answer) throw new Error("the traced choice does not give the answer");
    let plain = NG; T.forEach((v) => { plain = Math.max(plain, v[0], v[1]); });
    push(0, ["Cộng, trừ, cộng, trừ…", "Plus, minus, plus, minus…"], ["Chọn một đoạn liền nhau. Số đầu tiên của đoạn được <b>cộng</b>, số sau <b>trừ</b>, rồi lại cộng…", "Pick a subarray. Its first number is <b>added</b>, the next <b>subtracted</b>, then added again…"], {});
    push(0, ["Được xóa một số trước đó", "One number may be deleted first"], [`Tổng lớn nhất: ${expr} = <b>${num(answer)}</b>${cut >= 0 ? ` (đã xóa ${f(N[cut])})` : " (không cần xóa)"}.`, `The largest sum: ${expr} = <b>${numE(answer)}</b>${cut >= 0 ? ` (after deleting ${f(N[cut])})` : " (no deletion needed)"}.`], { sg, cut });
    push(1, ["Bỏ qua quyền xóa?", "Ignore the deletion?"], plain < answer ? [`Không xóa thì chỉ được <b>${num(plain)}</b>. Xóa một số ở giữa làm mọi số phía sau <b>đổi dấu</b>.`, `Without it we get only <b>${numE(plain)}</b>. Deleting a number inside <b>flips the sign</b> of everything after it.`] : ["Ở đây không cần xóa. Nhưng xóa một số ở giữa làm mọi số phía sau <b>đổi dấu</b>, nhiều khi rất lời.", "No deletion is needed here. But deleting inside <b>flips the sign</b> of everything after it, which often pays."], { sg, cut });
    push(1, ["Thử xóa từng số?", "Try deleting each number?"], ["100.000 cách xóa, mỗi cách lại đi hết dãy: <b>10 tỉ</b> bước.", "100,000 deletions, each with a full pass: <b>10 billion</b> steps."], {});
    push(2, ["Bốn con số cho mỗi vị trí", "Four numbers per position"], ["Đoạn kết thúc ở đây: số cuối mang dấu <b>+</b> hay <b>−</b>, và <b>đã xóa chưa</b>. Hai câu hỏi, bốn trường hợp.", "For a piece ending here: does its last number carry <b>+</b> or <b>−</b>, and <b>was something deleted</b>? Two questions, four cases."], { i: -1, lines: [0] });
    T.slice(0, 11).forEach((v, i) => { const p = T[i - 1] || [NG, NG], x = N[i]; push(2, [`Số ${f(x)}: tốt nhất ${f(v.best)}`, `Number ${f(x)}: best ${f(v.best)}`], [`${i ? `A+ = ${v[0] === x && p[1] <= 0 ? `bắt đầu lại, ${f(x)}` : `${f(p[1])} + ${par(x)} = ${f(v[0])}`}. A− = ${f(p[0])} − ${par(x)} = ${f(v[1])}.${i > 1 ? ` Hàng B: nối tiếp, hoặc <b>xóa ${f(N[i - 1])}</b> và nối với cách hai bước.` : ""}` : "Số đầu tiên chỉ có thể mở một đoạn mới, mang dấu +."}`, `${i ? `A+ = ${v[0] === x && p[1] <= 0 ? `start afresh, ${f(x)}` : `${f(p[1])} + ${par(x)} = ${f(v[0])}`}. A− = ${f(p[0])} − ${par(x)} = ${f(v[1])}.${i > 1 ? ` Rows B: continue, or <b>delete ${f(N[i - 1])}</b> and join two steps back.` : ""}` : "The first number can only open a new piece, with sign +."}`], { i, lines: i > 1 ? [1, 2, 3, 4, 5] : [1, 2, 3] }); });
    end([`${expr} = <b>${num(answer)}</b>.`, `${expr} = <b>${numE(answer)}</b>.`], ["Bốn phép tính cho mỗi số: <b>O(n)</b>, chỉ nhớ hai bước gần nhất.", "Four calculations per number: <b>O(n)</b>, remembering two steps back."], ["Có một “quyền đặc biệt” dùng một lần? <b>Nhân đôi trạng thái</b>: chưa dùng và đã dùng.", "A one-time special power? <b>Double the states</b>: not used yet, and used."], { i: n, sg, cut, lines: [6] });
    return { answer, steps, N, T, n };
  },

  draw(st, g, { N, T, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (x) => (x === -Infinity ? "" : String(x).replace("-", "−"));
    cells("a", N.map(f), (v, i) => (st.sg ? (st.sg[i] === "+" ? "g2" : st.sg[i] ? "g1" : i === st.cut ? "red~" : "-") : i === st.i ? "g0!" : ""), { idx: false });
    if (st.sg) { y -= 6; cells("s", N.map((_, i) => st.sg[i] || (i === st.cut ? ["xóa", "cut"] : "")), (v, i) => (st.sg[i] === "+" ? "g2" : st.sg[i] ? "g1" : i === st.cut ? "red" : "-"), { idx: false, h: 26, size: 17 }); }
    if (st.i !== undefined) { note("tn", ["tổng tốt nhất của đoạn kết thúc ở đây", "best sum of a piece ending here"]); table("t", [0, 1, 2, 3].map((s) => T.map((v, i) => (i <= st.i ? f(v[s]) : ""))), (v, s, i) => (v === "" ? "-" : T[i][s] === answer && st.done ? "g2#" : i === st.i ? (s % 2 ? "g1!" : "g2!") : ""), { side: ["A+", "A−", "B+", "B−"], sw: 28, max: 54 }); note("ln", ["A: chưa xóa, B: đã xóa một số", "A: nothing deleted, B: one deleted"]); }
    if (st.done) ans([`đáp án ${f(answer)}`, `answer ${f(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
