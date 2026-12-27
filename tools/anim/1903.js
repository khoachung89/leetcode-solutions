const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1903, Largest Odd Number in String. A number is odd exactly when its last digit is odd, and a longer number is larger, so cut everything after the rightmost odd digit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 4 to 9 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["3542708"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["52"] },
    ex1: { name: ["Không có chữ số lẻ", "No odd digit"], input: ["4206"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [String(r(1, 9)) + arr(r(3, 8), () => (r(0, 2) ? 2 * r(0, 4) : r(0, 9))).join("")];
  },
  code: [
    "for i in range(len(num) - 1, -1, -1):",
    "    if int(num[i]) % 2 == 1:",
    "        return num[:i + 1]",
    "return \"\"",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, odd = (c) => (c.charCodeAt(0) - 48) % 2 === 1; let p = n - 1; while (p >= 0 && !odd(s[p])) p--; const answer = s.slice(0, p + 1);
    if (n <= 60) { let m = ""; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) if (odd(s[j])) { const t = s.slice(i, j + 1).replace(/^0+/, ""); if (t.length > m.length || (t.length === m.length && t > m)) m = t; } if (m !== answer) throw new Error("recorded run differs from trying every substring"); }
    const total = n * (n + 1) / 2, big = n > 20 ? s.slice(0, 20) + "…" : s, ab = answer.length > 20 ? answer.slice(0, 20) + "…" : answer, ends = p < 0 ? [] : Array.from({ length: Math.min(p + 1, 9) }, (_, k) => s.slice(p - k, p + 1)), o = { i: -1, p: -1 }, first = [...s].findIndex(odd);
    push(0, ["Số lẻ lớn nhất nằm trong chuỗi", "The largest odd number inside"], [`Từ <b>${big}</b>, lấy ra một đoạn chữ số <b>liền nhau</b> tạo thành số lẻ lớn nhất. Không có thì trả về chuỗi rỗng.`, `From <b>${big}</b>, take a <b>contiguous</b> run of digits that forms the largest odd number. If there is none, return an empty string.`], o);
    push(0, answer ? [`Đáp án: ${ab}`, `The answer: ${ab}`] : ["Đáp án: chuỗi rỗng", "The answer: an empty string"], answer ? [`Đoạn này kết thúc bằng <b>${s[p]}</b>, một chữ số lẻ.`, `This run ends in <b>${s[p]}</b>, an odd digit.`] : ["Mọi chữ số đều chẵn, nên không đoạn nào là số lẻ.", "Every digit is even, so no run is odd."], { ...o, p, show: 1 });
    push(1, ["Thử mọi đoạn?", "Try every run?"], [`${num(n)} chữ số đã có <b>${num(total)}</b> đoạn. Với 100.000 chữ số là khoảng <b>5 tỉ</b> đoạn, mỗi đoạn lại là một số rất dài.`, `${numE(n)} digits already have <b>${numE(total)}</b> run${es(total)}. With 100,000 digits there are about <b>5 billion</b>, each a very long number.`], o);
    push(1, ["Lẻ hay chẵn: chỉ nhìn chữ số cuối", "Odd or even: only the last digit counts"], p > 0 ? [`Cùng kết thúc ở chữ số ${s[p]} này thì đều lẻ, và đoạn <b>dài nhất</b>, bắt đầu từ đầu chuỗi, là lớn nhất.`, `Runs that end at this ${s[p]} are all odd, and the <b>longest</b>, starting at the very front, is the largest.`] : ["Đoạn nào kết thúc bằng chữ số lẻ thì là số lẻ. Càng <b>dài</b> thì càng lớn, nên bắt đầu từ đầu chuỗi.", "A run that ends in an odd digit is odd. <b>Longer</b> means larger, so start at the very front."], { ...o, end: p > 0 ? p : -1, list: p > 0 ? ends : [] });
    push(2, ["Tìm chữ số lẻ ngoài cùng bên phải", "Find the rightmost odd digit"], ["Kết thúc càng xa bên phải thì đoạn càng dài. Vậy đi <b>từ phải sang trái</b>.", "Ending further right makes a longer run. So walk <b>from right to left</b>."], { ...o, lines: [0] });
    for (let i = n - 1; i >= Math.max(0, p); i--) push(2, odd(s[i]) ? [`${s[i]} là số lẻ: dừng`, `${s[i]} is odd: stop`] : [`${s[i]} là số chẵn: bỏ`, `${s[i]} is even: drop it`], odd(s[i]) ? [`Giữ từ đầu chuỗi tới đây: <b>${ab}</b>. Không cần xem các chữ số bên trái.`, `Keep everything from the front to here: <b>${ab}</b>. The digits on the left need no check.`] : i === 0 ? ["Hết chữ số mà chưa gặp số lẻ nào.", "No digits are left and none was odd."] : ["Đoạn kết thúc ở đây sẽ là số chẵn. Sang trái một bước.", "A run ending here would be even. Take one step left."], { ...o, i, cut: i, hit: odd(s[i]), lines: odd(s[i]) ? [0, 1, 2] : [0, 1] });
    end(answer ? [`<b>${ab}</b>`, `<b>${ab}</b>`] : ["Không có số lẻ nào: trả về <b>chuỗi rỗng</b>.", "There is no odd number: return the <b>empty string</b>."], ["Mỗi chữ số xem nhiều nhất một lần: <b>O(n)</b>. Không phải đổi chuỗi ra số.", "Each digit is seen at most once: <b>O(n)</b>. The string is never turned into a number."], ["Số quá dài thì đừng đổi ra số: hỏi xem <b>chữ số nào quyết định</b>. Lẻ hay chẵn chỉ do chữ số cuối.", "When a number is too long, do not convert it: ask <b>which digit decides</b>. Odd or even depends on the last one only."], { ...o, p, show: 1, lines: answer ? [2] : [3] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    cells("d", [...s], (v, i) => (st.show ? (i <= st.p ? "g2#" : "red~") : st.end >= 0 && st.end !== undefined ? (i === st.end ? "g2#" : i < st.end ? "g0" : "soft") : st.cut !== undefined ? (st.hit ? (i <= st.i ? "g2#" : "red~") : i === st.i ? "g1#" : i > st.i ? "red~" : "g0") : "g0"), { h: 44, max: 48, size: 21 });
    if (st.list && st.list.length) { y += 6; chips("l", st.list, (v, i) => (i === st.list.length - 1 ? "g2#" : "g2")); }
    if (st.done) ans(answer ? answer : ['"" (chuỗi rỗng)', '"" (empty string)']);
    g.text("floor", 0, y, "");
  },
};
