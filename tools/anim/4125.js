const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4125, Find the Mirror Exception. Put every value in a set, then reverse the digits of each distinct value and ask the set whether that number is present. Viewers play, pause, step or scrub, switch language, change speed and try random arrays with at most one exception.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 30, 21, 3, 45, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[19, 18, 18, 18, 91]] },
    ex1: { name: ["Không có ngoại lệ", "No exception"], input: [[7, 10, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const rv = (x) => +[...String(x)].reverse().join(""); for (;;) { const A = []; for (let i = r(1, 3); i > 0; i--) { const x = r(1, 99); A.push(x, rv(x)); } if (r(0, 2)) A.push(r(10, 99)); if (r(0, 1)) A.push(A[0]); A.sort(() => Math.random() - 0.5); const s = new Set(A); if ([...s].filter((x) => !s.has(rv(x))).length < 2) return [A]; }
  },
  code: [
    "present = set(nums)",
    "for x in present:",
    "    if int(str(x)[::-1]) not in present:",
    "        return x",
    "return -1",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const rev = (x) => { let q = 0; while (x) { q = q * 10 + x % 10; x = Math.floor(x / 10); } return q; }, D = [...new Set(A)], sm = D.length <= 10 && A.length <= 12, answer = D.find((x) => !D.includes(rev(x))) ?? -1;
    { const w = A.filter((x) => !A.some((v) => v === +[...String(x)].reverse().join(""))); if ((w.length ? w[0] : -1) !== answer || new Set(w).size > 1) throw new Error("recorded run differs from the full search"); }
    const z = D.find((x) => x % 10 === 0 && D.includes(rev(x))), zt = (x) => [...String(x)].reverse().join("");
    push(0, ["Số nào đảo lại mà không có trong mảng?", "Whose reverse is missing from the array?"], ["Đảo các chữ số của mỗi số. Nếu số đảo <b>không có trong mảng</b> thì đó là ngoại lệ. Có nhiều nhất một giá trị như vậy.", "Reverse the digits of each number. If the reverse is <b>not in the array</b>, that number is the exception. There is at most one such value."], {});
    push(0, answer < 0 ? ["Không có ngoại lệ: −1", "No exception: −1"] : [`Ngoại lệ là ${answer}`, `The exception is ${answer}`], answer < 0 ? ["Số nào đảo lại cũng có mặt trong mảng.", "Every reversed number is present in the array."] : [`${answer} đảo lại thành <b>${rev(answer)}</b>, mà ${rev(answer)} không có trong mảng.`, `${answer} reversed is <b>${rev(answer)}</b>, and ${rev(answer)} is not in the array.`], { hit: answer });
    push(1, z ? [`So bằng chữ: “${zt(z)}” không khớp với ${rev(z)}`, `As text, “${zt(z)}” does not match ${rev(z)}`] : ["Số 0 ở đầu phải bỏ đi", "Leading zeros must go"], z ? [`Thế là báo nhầm <b>${z}</b> là ngoại lệ. Số 0 ở đầu phải bỏ: ${z} đảo lại là <b>${rev(z)}</b>.`, `That would wrongly report <b>${z}</b>. The leading zero must go: ${z} reversed is <b>${rev(z)}</b>.`] : ["Ví dụ 30 đảo lại là <b>3</b>, không phải “03”. Đổi kết quả về <b>số</b> thì số 0 tự mất.", "For example, 30 reversed is <b>3</b>, not “03”. Turning the result into a <b>number</b> drops the zero."], z ? { x: z, r: zt(z), ok: false } : {});
    push(1, ["“Có trong mảng không?” → dùng tập hợp", "“Is it in the array?” → use a set"], ["Quét cả mảng cho từng số là <b>O(n²)</b>. Bỏ tất cả vào một <b>tập hợp</b> thì mỗi lần hỏi chỉ một bước, số trùng cũng tự gộp.", "Scanning the array for each number is <b>O(n²)</b>. With everything in a <b>set</b> each question takes one step, and repeats merge by themselves."], {});
    push(2, [`Tập hợp có ${D.length} giá trị`, `The set holds ${D.length} value${es(D.length)}`], [D.length < A.length ? "Số lặp lại chỉ giữ một lần." : "Không có số nào lặp lại.", D.length < A.length ? "Repeated numbers are kept once." : "No number is repeated."], { set: 1, lines: [0] });
    for (const x of D) { const ok = D.includes(rev(x)); push(2, ok ? [`${x} → ${rev(x)}: có`, `${x} → ${rev(x)}: present`] : [`${x} → ${rev(x)}: không có`, `${x} → ${rev(x)}: missing`], ok ? [rev(x) === x ? "Đảo lại vẫn là chính nó, nên chắc chắn có." : `${rev(x)} nằm trong tập hợp, ${x} bình thường.`, rev(x) === x ? "It reads the same reversed, so it is certainly present." : `${rev(x)} is in the set, so ${x} is fine.`] : [`${rev(x)} không nằm trong tập hợp. <b>${x} là ngoại lệ</b>, dừng luôn.`, `${rev(x)} is not in the set. <b>${x} is the exception</b>, so stop.`], { set: 1, x, r: String(rev(x)), ok, lines: ok ? [1, 2] : [2, 3] }); if (!ok) break; }
    end(answer < 0 ? ["Không có ngoại lệ: <b>−1</b>.", "No exception: <b>−1</b>."] : [`Ngoại lệ là <b>${answer}</b>.`, `The exception is <b>${answer}</b>.`], ["Mỗi giá trị hỏi tập hợp một lần: <b>O(n)</b>.", "Each value asks the set once: <b>O(n)</b>."], ["Hỏi đi hỏi lại <b>“giá trị này có mặt không?”</b> thì bỏ hết vào tập hợp trước, như bài 217.", "Asking again and again <b>“is this value present?”</b> Put everything in a set first, as in problem 217."], { set: 1, hit: answer, lines: answer < 0 ? [4] : [3] });
    return { answer, steps, A, D, sm };
  },

  draw(st, g, { A, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    y += 4; note("n1", ["mảng", "array"], { size: 13.5 }); chips("a", A, (v) => (v === st.x ? "g1" : v === st.hit ? "g2#" : "g0"), { min: 44, h: 34, size: 17 }); y += 6;
    if (st.set) { note("n2", ["tập hợp", "set"], { size: 13.5 }); chips("s", D, (v) => (st.ok && String(v) === st.r ? "g2#" : v === st.x ? "g1" : v === st.hit ? "g2#" : "g0"), { min: 44, h: 34, size: 17 }); y += 6; }
    if (st.x !== undefined) { const yy = y + 34, h = W / 2; g.text("fl", h, yy - 18, g.t(["đảo", "reverse"]), { size: 13.5 }); g.box("x", h - 74, yy, 64, 42, { t: st.x, size: 21, bold: true, r: 8, c: "g1", fill: "solid" }); g.line("ar", h - 34, yy, h + 34, yy, { arrow: true, c: "g1", w: 2.6 }); g.box("r", h + 74, yy, 64, 42, { t: st.r, size: 21, bold: true, r: 8, c: st.ok ? "g2" : "red", fill: "solid" }); g.text("rl", h + 74, yy + 33, g.t(st.ok ? ["có mặt", "present"] : ["không có", "missing"]), { size: 14, bold: true, c: st.ok ? "g2" : "red" }); y += 80; } else if (!st.done) y += 80; }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
