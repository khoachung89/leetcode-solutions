const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3922, Minimum Flips to Make Binary String Coherent. Describe the good strings first: all ones, at most a single one, or ones only at the two ends. Then the answer is the cheapest of three simple counts. Viewers play, pause, step or scrub, switch language, change speed and try random bits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1011001"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1010"] },
    ex1: { name: ["Đã ổn sẵn", "Already fine"], input: ["10001"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => "01"[r(0, 1)]).join("")];
  },
  code: [
    ["A = số chữ số 0                         (đổi thành toàn 1)", "A = number of 0s                     (make it all 1s)"],
    ["B = max(số chữ số 1 − 1, 0)              (chừa lại nhiều nhất một số 1)", "B = max(number of 1s − 1, 0)          (leave at most one 1)"],
    ["C = (đầu ≠ 1) + (cuối ≠ 1) + số 1 ở giữa   (1 0…0 1, cần n ≥ 2)", "C = (first ≠ 1) + (last ≠ 1) + 1s inside   (1 0…0 1, needs n ≥ 2)"],
    ["return min(A, B, C)", "return min(A, B, C)"],
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, o = [...S].filter((c) => c === "1").length, z = n - o, f1 = S.indexOf("1"), mid = o - (S[0] === "1") - (S[n - 1] === "1"), TA = "1".repeat(n), TB = [...S].map((c, i) => (i === f1 ? "1" : "0")).join(""), TC = n > 1 ? "1" + "0".repeat(n - 2) + "1" : null, cA = z, cB = Math.max(o - 1, 0), cC = n > 1 ? (S[0] !== "1") + (S[n - 1] !== "1") + mid : Infinity, answer = Math.min(cA, cB, cC), P = [["A", TA, cA], ["B", TB, cB], ...(TC ? [["C", TC, cC]] : [])], w = P.findIndex((p) => p[2] === answer);
    const find = (() => { for (const q of ["110", "011"]) { const at = []; let k = 0; for (let i = 0; i < n && k < 3; i++) if (S[i] === q[k]) { at.push(i); k++; } if (k === 3) return { q, at }; } return null; })();
    push(0, ["Không được có 011 hay 110", "No 011 and no 110"], find ? [`Kể cả khi các chữ số <b>không liền nhau</b>. Ở đây có ${find.q} tại vị trí ${find.at.join(", ")}.`, `Not even when the digits are <b>spread out</b>. Here ${find.q} appears at places ${find.at.join(", ")}.`] : ["Kể cả khi các chữ số <b>không liền nhau</b>. Chuỗi này không có mẫu nào cả.", "Not even when the digits are <b>spread out</b>. This string has neither."], find ? { bad: find.at } : {});
    push(0, ["Lật ít bit nhất", "Flip as few bits as possible"], answer ? [`Cần ít nhất <b>${answer}</b> lần lật, thành ${P[w][1]}.`, `At least <b>${answer}</b> flip${es(answer)}, giving ${P[w][1]}.`] : ["Chuỗi đã ổn sẵn: <b>0</b> lần lật.", "It is fine already: <b>0</b> flips."], { rows: [w] });
    push(1, ["Thử mọi chuỗi đích?", "Try every target string?"], ["100.000 bit có <b>2¹⁰⁰⁰⁰⁰</b> chuỗi đích.", "100,000 bits have <b>2¹⁰⁰⁰⁰⁰</b> targets."], {});
    push(1, ["Gặp mẫu xấu thì sửa ngay?", "Fix each bad pattern as it appears?"], ["Sửa một chỗ có thể <b>tạo ra mẫu xấu khác</b>. Hãy hỏi ngược lại: chuỗi tốt trông thế nào?", "One fix may <b>create another bad pattern</b>. Ask instead: what does a good string look like?"], {});
    push(2, ["Có hai số 1 và một số 0 thì sao?", "Two 1s and a 0: what then?"], ["Số 0 chỉ được có <b>nhiều nhất một số 1</b> bên trái và một số 1 bên phải. Vậy khi có số 0 thì chỉ có tối đa hai số 1.", "A 0 may have <b>at most one 1</b> on its left and one on its right. So once there is a 0, there are at most two 1s."], {});
    push(2, ["Chỉ có ba dạng tốt", "Only three good shapes"], ["<b>Toàn số 1</b>; <b>nhiều nhất một số 1</b>; hoặc <b>số 1 ở đúng hai đầu</b>, ở giữa toàn 0.", "<b>All 1s</b>; <b>at most one 1</b>; or <b>1s exactly at both ends</b> with only 0s between."], { rows: P.map((_, i) => i), plain: true });
    push(2, [`Dạng A, toàn số 1: ${cA}`, `Shape A, all 1s: ${cA}`], [`Lật mọi số 0: có <b>${z}</b> số.`, `Flip every 0: there ${z === 1 ? "is" : "are"} <b>${z}</b>.`], { rows: [0], cost: 1, lines: [0] });
    push(2, [`Dạng B, nhiều nhất một số 1: ${cB}`, `Shape B, at most one 1: ${cB}`], o ? [`Có ${o} số 1, giữ lại một, lật <b>${cB}</b> số.`, `There ${o === 1 ? "is" : "are"} ${o} one${es(o)}; keep one and flip <b>${cB}</b>.`] : ["Không có số 1 nào, <b>không phải lật</b>.", "There are no 1s, so <b>nothing to flip</b>."], { rows: [1], cost: 2, lines: [1] });
    if (TC) push(2, [`Dạng C, số 1 ở hai đầu: ${cC}`, `Shape C, 1s at both ends: ${cC}`], [`Hai đầu cần sửa ${cC - mid}, ở giữa phải xóa ${mid} số 1: tổng <b>${cC}</b>.`, `${cC - mid} to fix at the ends, ${mid} one${es(mid)} to clear inside: <b>${cC}</b> in all.`], { rows: [2], cost: 3, lines: [2] });
    else push(2, ["Dạng C cần ít nhất hai ô", "Shape C needs two cells"], ["Chuỗi chỉ có một ký tự nên <b>không có dạng này</b>.", "The string has a single character, so <b>this shape does not exist</b>."], { cost: 2, lines: [2] });
    end([`Nhỏ nhất là <b>${answer}</b>.`, `The smallest is <b>${answer}</b>.`], ["Đếm số 1 trong <b>một lượt</b>.", "Count the 1s in <b>one pass</b>."], ["Thay vì sửa từng lỗi, hãy <b>mô tả hết các kết quả tốt</b> rồi chọn cái gần nhất.", "Instead of fixing faults one by one, <b>describe all good results</b> and pick the nearest."], { rows: [w], cost: 3, lines: [3] });
    return { answer, steps, S, P, n };
  },

  draw(st, g, { S, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("sn", ["chuỗi s", "the string s"], { size: 13 }); cells("s", [...S], (v, i) => (st.bad && st.bad.includes(i) ? "red!" : v === "1" ? "g0" : ""), { max: 44, h: 36 });
    (st.rows || []).forEach((r) => { const [nm, T] = P[r]; note("n" + nm, [`dạng ${nm}`, `shape ${nm}`], { size: 13, bold: true }); cells("t" + nm, [...T], (v, i) => (!st.plain && v !== S[i] ? "g1!" : v === "1" ? "g2" : ""), { idx: false, max: 44, h: 34 }); });
    if (st.rows && !st.plain) note("ln", ["viền cam: bit phải lật", "orange edge: bits to flip"], { size: 13 });
    if (st.cost) chips("c", P.slice(0, st.cost).map((p) => `${p[0]}: ${p[2]}`), (v, i) => (st.done && P[i][2] === answer ? "g2!" : "g0")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
