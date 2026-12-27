const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1844, Replace All Digits with Characters. Every digit has its own letter just to the left, and letters are never replaced, so each digit is one independent shift along the alphabet. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 3 to 9 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["c2a4x1m0e"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["a1c1e1"] },
    ex1: { name: ["Không có chữ số nào", "No digit at all"], input: ["z"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 9); let s = ""; for (let i = 0; i < n; i++) { if (i % 2) s += r(0, Math.min(9, 122 - s.charCodeAt(i - 1))); else s += String.fromCharCode(r(97, 122)); } return [s];
  },
  code: [
    "chars = list(s)",
    "for i in range(1, len(chars), 2):",
    "    chars[i] = chr(ord(chars[i - 1]) + int(chars[i]))",
    "return \"\".join(chars)",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, ABC = "abcdefghijklmnopqrstuvwxyz", m = n >> 1, C = [...s], S = [];
    for (let i = 1; i < n; i += 2) { C[i] = ABC[ABC.indexOf(s[i - 1]) + +s[i]]; S.push({ i, L: s[i - 1], d: +s[i], to: C[i], R: C.map((v, j) => (j % 2 && j > i ? "?" : v)) }); }
    const answer = C.join(""), plain = s.replace(/([a-z])(\d)/g, (_, a, d) => a + String.fromCharCode(a.charCodeAt(0) + Number(d)));
    if (answer !== plain) throw new Error("recorded run differs from the direct rewrite");
    const blank = [...s].map((v, j) => (j % 2 ? "?" : v)), all = [...answer];
    push(0, ["Đổi mỗi chữ số thành một chữ cái", "Turn every digit into a letter"], ["Chữ cái và chữ số nằm <b>xen kẽ</b>. Mỗi chữ số cho biết phải đi tới mấy bước trong bảng chữ cái, tính từ chữ cái <b>ngay bên trái</b> nó.", "Letters and digits <b>alternate</b>. A digit says how many steps to move forward in the alphabet from the letter <b>just to its left</b>."]);
    push(0, m ? [`Kết quả: ${answer}`, `The result: ${answer}`] : ["Không có gì để đổi", "Nothing to change"], m ? [`Ví dụ chữ số đầu tiên: từ <b>${S[0].L}</b> đi tới ${S[0].d} bước là <b>${S[0].to}</b>.`, `Take the first digit: ${S[0].d} step${es(S[0].d)} forward from <b>${S[0].L}</b> gives <b>${S[0].to}</b>.`] : [`Chuỗi chỉ có một chữ cái, giữ nguyên: <b>${answer}</b>.`, `The string is a single letter, so it stays <b>${answer}</b>.`], { R: all, show: 1 });
    push(1, ["Dựng lại cả chuỗi sau mỗi lần đổi?", "Rebuild the string after every change?"], !m ? ["Ở đây không có gì để đổi. Nhưng chuỗi dài 100 có 50 chữ số, mỗi lần đổi chép lại cả chuỗi là 50 × 100 = <b>5.000</b> ký tự.", "Nothing changes here. But a string of length 100 has 50 digits, and copying all of it for each one is 50 × 100 = <b>5,000</b> characters."] : [`Chuỗi trong Python không sửa được tại chỗ, nên mỗi lần đổi là chép lại cả chuỗi: ở đây ${m} × ${n} = <b>${m * n}</b> ký tự. Chuỗi dài 100 thì phải chép 50 × 100 = <b>5.000</b>.`, `A Python string cannot be edited in place, so each change copies all of it: ${m} × ${n} = <b>${m * n}</b> characters here. With length 100 that is 50 × 100 = <b>5,000</b>.`]);
    push(1, ["Mỗi chữ số là một việc riêng", "Each digit is a separate job"], ["Bên trái chữ số luôn là một chữ cái <b>gốc</b>, không bao giờ bị thay. Vậy các chữ số không ảnh hưởng nhau: chép ra <b>mảng</b> một lần rồi sửa từng ô.", "Left of a digit there is always an <b>original</b> letter that never changes. So the digits do not affect each other: copy into an <b>array</b> once and edit the slots."], { pair: 1 });
    push(2, ["Chép ra mảng ký tự", "Copy into an array"], [m ? `Có ${m} ô đang chờ, ghi là dấu hỏi.` : "Không có ô nào phải đổi.", m ? `${m} slot${es(m)} still waiting, shown as question marks.` : "No slot needs changing."], { R: blank, lines: [0] });
    S.forEach((q) => push(2, [`${q.L} đi tới ${q.d} bước: ${q.to}`, `${q.d} step${es(q.d)} from ${q.L}: ${q.to}`], q.d ? [`Ô ${q.i} là chữ số ${q.d}, bên trái là <b>${q.L}</b>. Đếm trên bảng chữ cái, ta tới <b>${q.to}</b>.`, `Slot ${q.i} holds the digit ${q.d}, and <b>${q.L}</b> is on its left. Counting along the alphabet we reach <b>${q.to}</b>.`] : [`Ô ${q.i} là chữ số 0: không đi bước nào, chép lại chính chữ <b>${q.L}</b>.`, `Slot ${q.i} holds the digit 0: no step at all, so it repeats the letter <b>${q.L}</b>.`], { i: q.i, L: q.L, d: q.d, R: q.R, lines: [1, 2] }));
    end([`Ghép mảng lại: <b>${answer}</b>.`, `Join the array: <b>${answer}</b>.`], ["Mỗi chữ số một phép cộng: <b>O(n)</b> thời gian. Mảng ký tự tốn O(n) chỗ.", "One addition per digit: <b>O(n)</b> time. The array of characters takes O(n) space."], ["Dịch chữ cái chính là <b>cộng vào mã ký tự</b>. Cần sửa chuỗi nhiều lần thì chép ra mảng, sửa xong mới ghép lại.", "Shifting a letter is just <b>adding to its character code</b>. When a string needs many edits, copy it to an array and join at the end."], { R: all, lines: [3] });
    return { answer, steps, A: [...s] };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("c1", ["chuỗi ban đầu", "original string"], { size: 13 });
    const R1 = cells("a", A, (v, i) => (i === st.i ? "g1#" : i === st.i - 1 ? "g1" : st.pair && i % 2 ? "g3" : st.pair && i + 1 < A.length ? "g0!" : i % 2 ? "g3" : "g0"));
    if (st.pair) for (let i = 1; i < A.length; i += 2) g.box("p" + i, (R1.X(i - 1) + R1.X(i)) / 2, R1.y, 2 * R1.c - 1, R1.h + 8, { t: "", r: 9, c: "g1", fill: "none", dash: true, layer: 0 });
    if (st.R) { note("c2", ["mảng ký tự", "array of characters"], { size: 13 }); cells("b", st.R, (v, i) => (v === "?" ? "line~" : i === st.i ? "g2#" : i % 2 ? "g2" : "g0"), { idx: false }); }
    if (st.L) { y += 4; note("c3", ["đi trong bảng chữ cái, số bước ở dưới", "moving along the alphabet, steps below"], { size: 13 }); const a0 = st.L.charCodeAt(0); cells("m", Array.from({ length: st.d + 1 }, (_, j) => String.fromCharCode(a0 + j)), (v, j) => (j === st.d ? "g2#" : j === 0 ? "g1" : "line"), { max: 44, h: 32 }); }
    if (st.done || st.show) ans(answer);
    g.text("floor", 0, y, "");
  },
};
