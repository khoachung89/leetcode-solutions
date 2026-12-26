const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3925, Concatenate Array With Reverse. Slot i of the result takes nums[i], and slot n + i takes nums[n - 1 - i], so the second half reads the array backwards. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 1, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Một số", "One number"], input: [[6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(1, 60))];
  },
  code: [
    ["# ô i lấy nums[i]             (nửa đầu)", "# slot i takes nums[i]             (first half)"],
    ["# ô n + i lấy nums[n - 1 - i] (nửa sau)", "# slot n + i takes nums[n - 1 - i] (second half)"],
    "return nums + nums[::-1]",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = A.concat([...A].reverse()), plain = Array(2 * n), sh = (v) => (v.length > 16 ? "[" + v.slice(0, 16).join(", ") + ", …]" : "[" + v.join(", ") + "]");
    A.forEach((v, i) => { plain[i] = v; plain[2 * n - 1 - i] = v; });
    if (String(plain) !== String(answer)) throw new Error("index filling differs");
    const rev = [...A].reverse(), wrong = rev.concat(rev), pal = String(wrong) === String(answer), full = answer.map((_, i) => i);
    push(0, ["Nối mảng với chính nó đọc ngược", "Join the array with itself read backwards"], [`Mảng có ${n} số, kết quả có <b>${2 * n}</b> số.`, `The array has ${n} number${es(n)} and the result has <b>${2 * n}</b>.`], { B: Array(2 * n).fill("") });
    push(0, ["Nửa sau là hình trong gương của nửa đầu", "The second half mirrors the first"], [`Kết quả: <b>${sh(answer)}</b>.`, `The result: <b>${sh(answer)}</b>.`], { B: answer });
    push(1, ["Đảo mảng rồi nối?", "Reverse the array, then join?"], ["Hàm như <b>reverse()</b> của JavaScript đảo <b>ngay trên mảng gốc</b>. Lúc nối, cả hai nửa đều đã bị đảo" + (pal ? " (ở ví dụ này tình cờ không lộ ra)." : "."), "A call such as JavaScript's <b>reverse()</b> flips the <b>original array itself</b>. By the time you join, both halves are reversed" + (pal ? " (by chance it does not show in this example)." : ".")], { B: wrong, bad: !pal, src: rev });
    push(1, ["Ý chính: mỗi ô lấy số từ đâu?", "Key idea: where does each slot get its number?"], ["Ô <b>i</b> lấy số thứ i. Ô <b>n + i</b> lấy số thứ i tính <b>từ cuối</b>. Mảng gốc không bị đụng tới.", "Slot <b>i</b> takes number i. Slot <b>n + i</b> takes number i counted <b>from the end</b>. The original stays untouched."], { B: Array(2 * n).fill("") });
    const B = Array(2 * n).fill(""); if (n <= 12) for (let i = 0; i < 2 * n; i++) { const from = i < n ? i : 2 * n - 1 - i; B[i] = A[from]; push(2, [`Ô ${i} lấy nums[${from}] = ${A[from]}`, `Slot ${i} takes nums[${from}] = ${A[from]}`], i < n ? [i ? "Nửa đầu: cùng chỉ số." : "Nửa đầu: chép y nguyên, cùng chỉ số.", i ? "First half: the same index." : "First half: a plain copy, the same index."] : [`Nửa sau: ${n} − 1 − ${i - n} = <b>${from}</b>, đọc lùi từ cuối.`, `Second half: ${n} − 1 − ${i - n} = <b>${from}</b>, reading back from the end.`], { B: [...B], from, to: i, lines: [i < n ? 0 : 1] }); }
    else push(2, ["Chép xuôi rồi chép ngược", "Copy forwards, then backwards"], [`${n} số mỗi nửa.`, `${n} numbers in each half.`], { B: answer, lines: [0, 1] });
    end([`Trả về <b>${sh(answer)}</b>.`, `Return <b>${sh(answer)}</b>.`], ["Ghi 2n ô, mỗi ô một lần: <b>O(n)</b> thời gian và bộ nhớ.", "Write 2n slots, once each: <b>O(n)</b> time and memory."], ["Hỏi <b>mỗi ô kết quả lấy từ đâu</b>. Và nhớ xem hàm đảo của ngôn ngữ bạn dùng <b>sửa tại chỗ</b> hay tạo bản mới. Bài 1929 cũng nối mảng theo kiểu này.", "Ask <b>where each result slot comes from</b>. And know whether your language's reverse works <b>in place</b> or makes a copy. Problem 1929 joins arrays in the same way."], { B: answer, lines: [2] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    note("l1", ["nums", "nums"], { size: 13.5 });
    const mx = Math.min(50, (W - 14) / (2 * n)), R = cells("a", st.src || A, (v, i) => (st.bad ? "red" : i === st.from ? "g1#" : "g0"), { max: Math.max(mx, 38) });
    y += 30;
    const Q = cells("b", st.B, (v, i) => (v === "" ? "line~" : st.bad ? (i < n ? "red#" : "g2") : i === st.to ? "g1#" : i < n ? "g0" : "g2"), { max: 50 });
    if (st.to !== undefined) g.line("mv", R.X(st.from), R.y + R.h / 2 + 20, Q.X(st.to), Q.y - Q.h / 2 - 3, { c: "g1", w: 2.5, arrow: true });
    note("l2", st.bad ? ["đỏ: nửa đầu cũng bị đảo mất rồi", "red: the first half got reversed too"] : ["xanh dương: nửa đầu; xanh ngọc: nửa sau", "blue: first half; teal: second half"], { size: 13 });
    if (st.done && n <= 12) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
