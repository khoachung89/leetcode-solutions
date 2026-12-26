const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3300, Minimum Element After Replacement With Digit Sum. Replace every number by the sum of its digits, once, and keep the smallest sum. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[79, 999, 121, 64]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[999, 19, 199]] },
    ex1: { name: ["Một số duy nhất", "A single number"], input: [[9999]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 999))];
  },
  code: [
    "best = inf",
    "for x in nums:",
    "    s = 0",
    "    while x:",
    "        s += x % 10",
    "        x //= 10",
    "    best = min(best, s)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ds = (x) => { let s = 0; while (x) { s += x % 10; x = Math.floor(x / 10); } return s; }, D = A.map(ds), root = (x) => 1 + ((x - 1) % 9), sm = Math.min(...A), sr = Math.min(...A.map(root)), low = Math.min(...A.map((x) => [...String(x)].reduce((a, c) => a + +c, 0))), w = A.indexOf(sm), rt = A.findIndex((x) => root(x) === sr), pl = (x) => [...String(x)].join(" + ");
    push(0, ["Thay mỗi số bằng tổng chữ số", "Swap each number for its digit sum"], ["Rồi trả về <b>giá trị nhỏ nhất</b> sau khi thay.", "Then return the <b>smallest value</b> left."], { S: [] });
    push(0, [`Đáp án: ${low}`, `The answer: ${low}`], [`Sau khi thay: ${D.slice(0, 10).join(", ")}${n > 10 ? "…" : ""}. Nhỏ nhất là <b>${low}</b>.`, `After the swap: ${D.slice(0, 10).join(", ")}${n > 10 ? "…" : ""}. The smallest is <b>${low}</b>.`], { S: D, w: D.indexOf(low) });
    push(1, [`Chỉ xét số bé nhất, ${num(sm)}?`, `Only look at the smallest number, ${numE(sm)}?`], ds(sm) === low ? [`Lần này đúng, nhưng <b>không phải lúc nào cũng vậy</b>: 100 lớn hơn 99 mà tổng chữ số chỉ là 1.`, `It works this time, but <b>not always</b>: 100 is above 99, yet its digits add up to just 1.`] : [`Tổng chữ số của nó là ${ds(sm)}, <b>không phải nhỏ nhất</b>. Số lớn hơn vẫn có thể có tổng bé hơn.`, `Its digits add up to ${ds(sm)}, <b>not the smallest</b>. A larger number can still have a smaller sum.`], { S: [], w });
    push(1, ["Chỉ cộng một lần, không cộng tiếp", "Add the digits once, not again"], sr < low ? [`Nếu cộng tới khi còn một chữ số thì ${num(A[rt])} thành ${root(A[rt])}, <b>sai đề</b>. Đề chỉ thay <b>một lần</b>: ${num(A[rt])} thành ${D[rt]}.`, `Adding until one digit is left would turn ${numE(A[rt])} into ${root(A[rt])}, <b>not what is asked</b>. Replace <b>once</b>: ${numE(A[rt])} becomes ${D[rt]}.`] : ["Đề chỉ thay <b>một lần</b>: 999 thành 27, không phải 9.", "Each number is replaced <b>once</b>: 999 becomes 27, not 9."], { S: [] });
    let best = Infinity; const S = []; push(2, ["Chưa có gì: best = ∞", "Nothing yet: best = ∞"], ["Xét từng số, chỉ nhớ tổng nhỏ nhất.", "Go through the numbers, remembering only the smallest sum."], { S: [], best: "∞", lines: [0] });
    A.forEach((x, i) => { const old = best, s = D[i]; push(2, [`${num(x)}: tách từng chữ số`, `${numE(x)}: split off the digits`], x > 9 ? ["<b>Chia 10 lấy dư</b> cho chữ số cuối, rồi chia 10 để bỏ nó đi.", "The <b>remainder by 10</b> is the last digit; dividing by 10 removes it."] : ["Chỉ có một chữ số.", "It has just one digit."], { i, S: [...S], best: old === Infinity ? "∞" : old, lines: [1, 2, 3, 4, 5] }); S.push(s); best = Math.min(best, s); const up = s < old; push(2, x > 9 ? [`${pl(x)} = ${s}`, `${pl(x)} = ${s}`] : [`Tổng là ${s}`, `The sum is ${s}`], up ? [old === Infinity ? `Số đầu tiên: best = <b>${s}</b>.` : `Nhỏ hơn ${old}: best = <b>${s}</b>.`, old === Infinity ? `The first one: best = <b>${s}</b>.` : `Below ${old}: best = <b>${s}</b>.`] : [`Không nhỏ hơn ${old}. Giữ nguyên.`, `Not below ${old}. No change.`], { i, sum: s, up, S: [...S], best, lines: [6] }); });
    const answer = best; if (answer !== low) throw new Error("wrong minimum");
    end([`Nhỏ nhất là <b>${answer}</b>.`, `The smallest is <b>${answer}</b>.`], ["Mỗi số chỉ có vài chữ số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ, không cần mảng mới.", "Each number has only a few digits: <b>O(n)</b> time, <b>O(1)</b> memory, no new array."], ["Cần tách chữ số: <b>dư cho 10</b> rồi <b>chia 10</b>, lặp tới khi hết. Bài 258 mới cộng đi cộng lại.", "To take digits apart: <b>remainder by 10</b>, then <b>divide by 10</b>, until nothing is left. Problem 258 is the one that repeats."], { S: D, w: D.indexOf(answer), lines: [7] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const two = st.S.length || st.i !== undefined, bi = st.i !== undefined || st.done ? st.S.indexOf(Math.min(...st.S)) : st.S.length ? st.w : -1;
    table("a", two ? [A, A.map((_, j) => st.S[j] ?? "")] : [A], (v, i, j) => (i ? (v === "" ? "line" : j === bi ? "g2#" : "soft") : j === st.i ? "g1#" : j === st.w ? (two ? "g2" : "red#") : "g0"), { side: [["số", "number"], ["tổng", "sum"]], sw: 56, max: 66, h: 38 });
    if (st.i !== undefined) { y += 6; const C = [...String(A[st.i])], Q = []; C.forEach((c, i) => { if (i) Q.push("+"); Q.push(c); }); if (st.sum !== undefined) Q.push("=", String(st.sum)); chips("d", Q, (v, i) => (i % 2 ? "" : st.sum !== undefined && i === Q.length - 1 ? (st.up ? "g2#" : "g1#") : "g1"), { size: 19, h: 38, min: 34 }); }
    if (st.best !== undefined) note("b", `best = ${st.best}`, { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
