const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 949, Largest Time for Given Digits. Picking the largest digit first can ruin the minutes. Four digits have only 24 orders, so write them all down, cross out the impossible ones and keep the latest. Viewers play, pause, step or scrub, switch language, change speed and try random four digits from 0 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 6, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Không ghép được giờ nào", "No time possible"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(4, () => (r(0, 2) ? r(0, 5) : r(0, 9)))];
  },
  code: [
    ["tốt nhất = chưa có", "best = none"],
    ["với mỗi cách xếp 4 chữ số (tối đa 24 cách):", "for each order of the 4 digits (at most 24):"],
    ["    giờ = hai chữ số đầu,     phút = hai chữ số sau", "    hour = first two digits,     minute = last two"],
    ["    giờ < 24 và phút < 60:     tốt nhất = thời điểm muộn hơn", "    hour < 24 and minute < 60:     best = the later one"],
    ["trả về tốt nhất,     hoặc \"\" nếu chưa có", "return best,     or \"\" if none"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = new Set(); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) if (i !== j && j !== k && i !== k) P.add("" + A[i] + A[j] + A[k] + A[6 - i - j - k]); const L = [...P].sort(), ok = (s) => +s.slice(0, 2) < 24 && +s.slice(2) < 60, f = (s) => s.slice(0, 2) + ":" + s.slice(2), G = L.filter(ok), bs = G.at(-1), answer = bs ? f(bs) : "", gr = (() => { const z = [...A].sort((a, b) => b - a), t = (c) => { const i = z.findIndex(c); return i < 0 ? null : z.splice(i, 1)[0]; }; const a = t((d) => d < 3); if (a === null) return null; const b = t((d) => a * 10 + d < 24); if (b === null) return null; return "" + a + b + z[0] + z[1] >= "" && z[0] < 6 ? "" + a + b + z[0] + z[1] : z[1] < 6 ? "" + a + b + z[1] + z[0] : [a, b, z[0], z[1]].join("") + "!"; })(), hs = [...new Set(L.map((s) => s[0]))], n = L.length;
    push(0, ["Giờ muộn nhất ghép từ bốn chữ số", "The latest time from four digits"], [`Dùng đủ ${A.join(", ")}, mỗi chữ số một lần, xếp thành <b>giờ:phút</b> từ 00:00 tới 23:59. Không được thì trả về chuỗi rỗng.`, `Use ${A.join(", ")}, each once, to form <b>hour:minute</b> from 00:00 to 23:59. If impossible, return the empty string.`], { k: 0 });
    push(0, bs ? [`Muộn nhất: ${answer}`, `The latest: ${answer}`] : ["Không có giờ nào hợp lệ", "No valid time"], bs ? ["Đó là đáp án.", "That is the answer."] : ["Đáp án là chuỗi rỗng.", "The answer is the empty string."], { k: 0, a: bs || null });
    push(1, ["Lần lượt chọn chữ số lớn nhất?", "Take the largest digit each time?"], gr && gr.endsWith("!") ? [`Giờ lớn nhất là ${gr.slice(0, 2)}, nhưng còn lại ${gr[2]} và ${gr[3]}: phút <b>không hợp lệ</b>. ${bs ? `Trong khi ${answer} thì được.` : ""}`, `The largest hour is ${gr.slice(0, 2)}, but ${gr[2]} and ${gr[3]} remain: <b>no valid minute</b>. ${bs ? `Yet ${answer} works.` : ""}`] : gr ? [`Lần này được ${f(gr)}, nhưng với 2, 0, 6, 6 thì chọn giờ 20 là hết đường: phút còn lại là 66.`, `Here it gives ${f(gr)}, but with 2, 0, 6, 6 choosing hour 20 is a dead end: the minutes left are 66.`] : ["Ở đây không chọn nổi giờ nào. Với 2, 0, 6, 6 thì chọn giờ 20 là hết đường: phút còn lại là 66.", "Here no hour can be chosen at all. With 2, 0, 6, 6 choosing hour 20 is a dead end: the minutes left are 66."], { k: 0, a: gr ? gr.slice(0, 4) : null, bad: gr && gr.endsWith("!") ? 1 : 0 });
    push(2, [`Chỉ có ${n} cách xếp khác nhau`, `Only ${n} different order${es(n)}`], ["4 × 3 × 2 × 1 = 24, trùng chữ số thì còn ít hơn. Ít vậy thì <b>viết ra hết</b>, khỏi phải đoán.", "4 × 3 × 2 × 1 = 24, fewer with equal digits. So few that we just <b>write them all down</b>, no guessing."], { k: 0, l: 1, lines: [0, 1] });
    hs.forEach((h, i) => { const w = L.filter((s) => s[0] === h), g = w.filter(ok), upto = L.filter((s) => s[0] <= h).length, b = L.slice(0, upto).filter(ok).at(-1); push(2, [`Bắt đầu bằng ${h}: ${g.length} giờ hợp lệ`, `Starting with ${h}: ${g.length} valid`], [+h > 2 ? "Giờ từ 30 trở lên thì không có. Gạch hết." : g.length ? `Muộn nhất trong nhóm: <b>${f(g.at(-1))}</b>.` : "Giờ hoặc phút đều vượt quá.", +h > 2 ? "There is no hour of 30 or more. Cross them all out." : g.length ? `The latest here: <b>${f(g.at(-1))}</b>.` : "The hour or the minute is always too large."], { k: upto, l: 1, h, b: b || null, lines: [2, 3] }); });
    end([bs ? `<b>"${answer}"</b>` : "Không có giờ nào: <b>\"\"</b>.", bs ? `<b>"${answer}"</b>` : "No valid time: <b>\"\"</b>."], ["Luôn chỉ 24 cách: <b>O(1)</b>.", "Always just 24 orders: <b>O(1)</b>."], ["Ít khả năng thì <b>thử hết</b>: vừa đơn giản vừa chắc chắn đúng.", "When there are few options, <b>try them all</b>: simple and surely right."], { k: n, l: 1, b: bs || null });
    return { answer, steps, A, L, answer };
  },

  draw(st, g, { A, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = 50, X = (i) => W / 2 + [-1.75, -0.7, 0.7, 1.75][i] * u, cy = y + 26, z = st.a || (st.done && answer ? answer.replace(":", "") : A.join("")), un = [0, 1, 2, 3], pos = [...z].map((c) => { const j = un.findIndex((q) => String(A[q]) === c); return un.splice(j, 1)[0]; }); pos.forEach((q, i) => g.box("d" + q, X(i), cy, 44, 48, { t: String(A[q]), size: 26, bold: true, r: 8, c: st.bad ? (i > 1 ? "red" : "g1") : st.a || (st.done && answer) ? "g2" : "g0", fill: "tint" })); if (st.a || (st.done && answer)) g.text("cl", W / 2, cy - 2, ":", { size: 28, bold: true }); y = cy + 38; if (st.l) { const ok = (s) => +s.slice(0, 2) < 24 && +s.slice(2) < 60; chips("p", L.map((s) => s.slice(0, 2) + ":" + s.slice(2)), (v, i) => (i >= st.k ? (st.h ? "line" : "") : (ok(L[i]) ? (L[i] === st.b ? "g2!" : "g2") : L[i][0] === st.h ? "red" : "red-")), { size: 13, h: 24 }); }
    if (st.done) ans(answer ? [answer, answer] : ["\"\" (không có)", "\"\" (none)"]);
    g.text("floor", 0, y, "");
  },
};
