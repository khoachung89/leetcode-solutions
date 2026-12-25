const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4062, Transform Array Using Pair Operations. An operation rewrites two cells but keeps their sum, so the total of the array never changes. Equal totals are also enough: the last cell acts as a bank while the others are set one by one. Viewers play, pause, step or scrub, switch language, change speed and try random array pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, -1, 6, 2], [1, 5, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], [0, 2, 4]] },
    ex1: { name: ["Lệch tổng", "Totals differ"], input: [[1, 2, 1], [0, 2, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5), a = arr(n, () => r(-5, 9)), b = arr(n, () => r(-5, 9)); if (r(0, 9) < 7) b[n - 1] += a.reduce((x, y) => x + y, 0) - b.reduce((x, y) => x + y, 0); return [a, b];
  },
  code: [
    ["tổng(source) ≠ tổng(target): return false", "sum(source) ≠ sum(target): return false"],
    ["return true", "return true"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sum = (x) => x.reduce((a, b) => a + b, 0), S = sum(A), T = sum(B), answer = S === T, f = (x) => String(x).replace("-", "−"), par = (x) => (x < 0 ? `(${f(x)})` : f(x)), z = n - 1;
    const d = 3, demo = [...A]; demo[0] = A[0] + d; demo[z] = A[z] - d;
    push(0, ["Chia lại hai ô, giữ nguyên tổng", "Reshare two cells, keep their sum"], [`Mỗi thao tác chọn hai ô, đặt một ô thành số bất kỳ, ô kia nhận <b>phần còn lại</b> để tổng hai ô không đổi.`, `Each operation picks two cells, sets one to any number, and the other gets <b>the rest</b>, so their sum stays the same.`], { v: demo, hot: [0, z] });
    push(0, ["Biến được thành target không?", "Can we reach the target?"], answer ? ["<b>Được</b>.", "<b>Yes</b>."] : ["<b>Không</b>.", "<b>No</b>."], { v: A });
    push(1, ["Tìm dãy thao tác?", "Search for the moves?"], ["Mỗi lần được đặt <b>số nguyên bất kỳ</b>, nên có vô số cách. Không thể dò.", "Any integer may be written each time, so there are <b>infinitely many</b> choices. Searching is hopeless."], { v: A });
    push(2, ["Cái gì không bao giờ đổi?", "What never changes?"], [`Hai ô bị sửa giữ nguyên tổng, các ô khác đứng yên. Vậy <b>tổng cả mảng không đổi</b>: luôn là ${num(S)}.`, `The two cells keep their sum and the rest stand still. So <b>the total never changes</b>: always ${numE(S)}.`], { v: demo, hot: [0, z], sum: true, lines: [0] });
    push(2, ["So hai tổng", "Compare the totals"], answer ? [`source: ${num(S)}, target: ${num(T)}. <b>Bằng nhau</b>. Nhưng như vậy đã đủ chưa?`, `source: ${numE(S)}, target: ${numE(T)}. <b>Equal</b>. But is that enough?`] : [`source: ${num(S)}, target: ${num(T)}. <b>Khác nhau</b>, nên không bao giờ tới được.`, `source: ${numE(S)}, target: ${numE(T)}. <b>Different</b>, so the target can never be reached.`], { v: A, sum: true, bad: !answer, lines: [0] });
    if (answer) { const v = [...A]; push(2, ["Ô cuối làm ngân hàng", "The last cell is the bank"], ["Sửa từng ô khác thành đúng số cần, phần chênh lệch <b>dồn vào ô cuối</b>.", "Set every other cell to its target; the difference <b>goes to the last cell</b>."], { v: [...v], bank: true, lines: [1] }); for (let i = 0; i < z && i < 12; i++) { const o = v[i], q = v[z]; v[z] += o - B[i]; v[i] = B[i]; push(2, [`Ô ${i}: ${f(o)} → ${f(B[i])}`, `Cell ${i}: ${f(o)} → ${f(B[i])}`], [`Ngân hàng: ${f(q)} + ${par(o)} − ${par(B[i])} = <b>${f(v[z])}</b>.`, `Bank: ${f(q)} + ${par(o)} − ${par(B[i])} = <b>${f(v[z])}</b>.`], { v: [...v], bank: true, hot: [i, z], fix: i + 1, lines: [1] }); } if (n < 13) push(2, ["Ngân hàng tự khớp", "The bank fits by itself"], [`Tổng không đổi nên ô cuối buộc phải là <b>${f(B[z])}</b>, đúng target.`, `The total is fixed, so the last cell must be <b>${f(B[z])}</b>, exactly the target.`], { v: [...B], bank: true, fix: n, lines: [1] }); }
    end(answer ? [`Hai tổng cùng là ${num(S)}: <b>true</b>.`, `Both totals are ${numE(S)}: <b>true</b>.`] : [`${num(S)} ≠ ${num(T)}: <b>false</b>.`, `${numE(S)} ≠ ${numE(T)}: <b>false</b>.`], ["Chỉ cộng hai mảng: <b>O(n)</b>.", "Just add up both arrays: <b>O(n)</b>."], ["Gặp thao tác lạ, hãy tìm <b>điều không đổi</b>, rồi thử dựng để xem nó có đủ không.", "Facing a strange operation, look for <b>what stays fixed</b>, then try to build to see whether it is enough."], { v: answer ? B : A, sum: true, bad: !answer, fix: answer ? n : 0, lines: [answer ? 1 : 0] });
    return { answer, steps, B, S, T };
  },

  draw(st, g, { B, S, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (x) => String(x).replace("-", "−"), z = B.length - 1; note("sn", ["mảng đang có", "the array now"]);
    cells("a", st.v.map(f), (v, i) => (i < (st.fix || 0) ? "g2" : st.bank && i === z ? "g3" : "") + (st.hot && st.hot.includes(i) ? (i < (st.fix || 0) || st.bank && i === z ? "!" : "g1!") : ""), { max: 62 }); note("tn", "target"); cells("t", B.map(f), (v, i) => (i < (st.fix || 0) ? "g2" : ""), { max: 62, idx: false });
    if (st.bank) note("bn", ["tím: ô ngân hàng", "purple: the bank"], { c: "g3" });
    if (st.sum) chips("s", [[`tổng source ${f(S)}`, `source total ${f(S)}`], [`tổng target ${f(T)}`, `target total ${f(T)}`]], () => (st.bad ? "red" : "g2"));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
