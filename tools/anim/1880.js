const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1880, Check if Word Equals Summation of Two Words. Read each word as a decimal number from left to right: multiply by ten, then add the next letter's digit. Then compare the sum with the third number. Viewers play, pause, step or scrub, switch language, change speed and try random words of 1 to 4 letters from a to j.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ajb", "cb", "bbc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["acb", "cba", "cdb"] },
    ex1: { name: ["Sai một đơn vị", "Off by one"], input: ["aaa", "a", "aab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const w = (v, k) => String(v).padStart(k, "0").replace(/\d/g, (c) => "abcdefghij"[+c]); const a = r(0, 499), b = r(0, 499), t = a + b + (r(0, 1) ? 0 : r(1, 9)); return [w(a, r(1, 3)), w(b, r(1, 3)), w(t, r(1, 4))];
  },
  code: [
    "def value(word):",
    "    v = 0",
    "    for ch in word:",
    "        v = v * 10 + ord(ch) - ord(\"a\")",
    "    return v",
    "return value(first) + value(second) == value(target)",
  ],

  record([a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Q = [a, b, c], dig = (ch) => ch.charCodeAt(0) - 97, val = Q.map((w) => Number([...w].map(dig).join(""))), sum = (w) => [...w].reduce((s, ch) => s + dig(ch), 0), plain = val[0] + val[1] === val[2], DS = Q.map(sum), naive = DS[0] + DS[1] === DS[2];
    const o = { w: -1, i: -1, v: [null, null, null], dg: 0 }, name = [["từ thứ nhất", "the first word"], ["từ thứ hai", "the second word"], ["từ thứ ba", "the third word"]];
    push(0, ["Mỗi từ là một số", "Every word is a number"], ["Chữ <b>a là 0, b là 1, …, j là 9</b>. Số của từ thứ nhất cộng số của từ thứ hai có bằng số của từ thứ ba không?", "Letter <b>a is 0, b is 1, …, j is 9</b>. Does the first word's number plus the second's equal the third's?"], { ...o, dg: 1 });
    push(0, plain ? ["Có, hai bên bằng nhau", "Yes, both sides are equal"] : ["Không bằng nhau", "They are not equal"], [`${num(val[0])} + ${num(val[1])} = <b>${num(val[0] + val[1])}</b>, từ thứ ba là <b>${num(val[2])}</b>.`, `${numE(val[0])} + ${numE(val[1])} = <b>${numE(val[0] + val[1])}</b>, and the third word is <b>${numE(val[2])}</b>.`], { ...o, dg: 1, v: val });
    push(1, ["Chỉ cộng các chữ số lại?", "Just add up the digits?"], naive === plain ? [`Tổng chữ số là ${DS[0]} + ${DS[1]} và ${DS[2]}: ở đây may mà ra cùng kết luận. Nhưng b ở hàng chục là <b>10</b>, không phải 1.`, `The digit sums are ${DS[0]} + ${DS[1]} and ${DS[2]}: here they happen to agree. But b in the tens place is <b>10</b>, not 1.`] : [`Tổng chữ số là ${DS[0]} + ${DS[1]} = ${DS[0] + DS[1]}, còn từ thứ ba là ${DS[2]}: <b>kết luận sai</b>. Mỗi chữ số còn có <b>hàng</b> của nó.`, `The digit sums are ${DS[0]} + ${DS[1]} = ${DS[0] + DS[1]} against ${DS[2]}: <b>the wrong conclusion</b>. A digit's <b>place</b> matters too.`], { ...o, dg: 1 });
    push(1, ["Thêm một chữ số: nhân 10 rồi cộng", "One more digit: times 10, then add"], ["Đọc 9 rồi đọc 1 thì được 9 × 10 + 1 = <b>91</b>. Cứ thế từ trái sang phải, không cần ghép chuỗi.", "Reading 9 and then 1 gives 9 × 10 + 1 = <b>91</b>. Go on like this from left to right, with no string to build."], { ...o, dg: 1 });
    const V = [null, null, null]; Q.forEach((w, k) => { let v = 0; [...w].forEach((ch, i) => { const was = v; v = v * 10 + dig(ch); V[k] = v; push(2, [`${was ? num(was) : 0} × 10 + ${dig(ch)} = ${num(v)}`, `${was ? numE(was) : 0} × 10 + ${dig(ch)} = ${numE(v)}`], i === 0 ? [`Bắt đầu ${name[k][0]} từ 0. Chữ <b>${ch}</b> là ${dig(ch)}.`, `Start ${name[k][1]} from 0. Letter <b>${ch}</b> is ${dig(ch)}.`] : was === 0 ? [`Chữ <b>${ch}</b> là ${dig(ch)}. Số 0 đứng đầu không ảnh hưởng gì.`, `Letter <b>${ch}</b> is ${dig(ch)}. The leading 0 changes nothing.`] : [`Chữ <b>${ch}</b> là ${dig(ch)}. Các chữ số cũ dời sang trái một hàng.`, `Letter <b>${ch}</b> is ${dig(ch)}. The earlier digits move one place left.`], { w: k, i, v: [...V], dg: 1, lines: i ? [2, 3] : [0, 1, 2, 3] }); }); if (v !== val[k]) throw new Error("wrong value"); });
    const answer = V[0] + V[1] === V[2]; if (answer !== plain) throw new Error("recorded run differs");
    const sg = answer ? "=" : "≠", fin = { ...o, dg: 1, v: V };
    push(2, [`So sánh: ${num(V[0] + V[1])} ${sg} ${num(V[2])}`, `Compare: ${numE(V[0] + V[1])} ${sg} ${numE(V[2])}`], [`Cộng hai số đầu: ${num(V[0])} + ${num(V[1])} = <b>${num(V[0] + V[1])}</b>.`, `Add the first two: ${numE(V[0])} + ${numE(V[1])} = <b>${numE(V[0] + V[1])}</b>.`], { ...fin, cmp: 1, lines: [4, 5] });
    end([`<b>${answer}</b>: ${num(V[0])} + ${num(V[1])} ${sg} ${num(V[2])}.`, `<b>${answer}</b>: ${numE(V[0])} + ${numE(V[1])} ${sg} ${numE(V[2])}.`], ["Mỗi chữ xem một lần: <b>O(tổng số chữ)</b>, không tốn thêm bộ nhớ.", "Each letter is seen once: <b>O(total letters)</b>, with no extra memory."], ["Đổi dãy chữ số ra số: <b>v = v × 10 + chữ số mới</b>. Hệ cơ số khác thì thay 10 bằng cơ số đó.", "To turn digits into a number: <b>v = v × 10 + next digit</b>. For another base, replace 10 with it."], { ...fin, cmp: 1, lines: [5] });
    return { answer, steps, Q };
  },

  draw(st, g, { Q, answer }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = Math.max(3, ...Q.map((w) => w.length)), c = Math.min(44, (W - 120) / m), x0 = W / 2 - (m * c + 100) / 2 + 24, sym = ["", "+", "="];
    Q.forEach((w, k) => { const yy = y + 24 + k * 66; if (k) g.text("sy" + k, x0 - 14, yy, sym[k], { size: 20, bold: true, c: "ink" });
      [...w].forEach((ch, i) => { const x = x0 + (m - w.length + i + 0.5) * c, on = st.w === k && st.i === i; g.box(`c${k}_${i}`, x, yy, c - 5, 34, { t: ch, size: 18, bold: true, c: on ? "g1" : st.w === k && i > st.i ? "line" : "g0", fill: on ? "solid" : "tint", ink: on ? undefined : "ink" }); g.text(`d${k}_${i}`, x, yy + 27, String(ch.charCodeAt(0) - 97), { size: 14, bold: true, c: on ? "g1" : "soft" }); });
      if (st.v[k] !== null) { const s = String(st.v[k]); g.box("v" + k, x0 + m * c + 46, yy, 76, 34, { t: s, size: Math.min(19, 66 / s.length * 1.7), bold: true, c: st.w === k ? "g1" : st.cmp ? (answer ? "g2" : k === 2 ? "red" : "g0") : "g0", fill: st.w === k || st.cmp ? "tint" : "pane", ink: "ink" }); } });
    y += 3 * 66 + 2;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
