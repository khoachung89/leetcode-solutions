const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3461, Check If Digits Are Equal in String After Operations I. Each round replaces the string by the last digits of the sums of neighbouring pairs, so it shrinks by one; repeat until two digits remain and compare them. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["35179"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["3902"] },
    ex1: { name: ["Hai số cuối khác nhau", "The last two differ"], input: ["34789"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const s = arr(r(4, 6), () => r(0, 9)).join(""); let a = [...s].map(Number); while (a.length > 2) a = a.slice(1).map((x, i) => (x + a[i]) % 10); if (a[0] === a[1] || Math.random() < .3) return [s]; }
  },
  code: [
    "digits = [int(c) for c in s]",
    "while len(digits) > 2:",
    "    digits = [(digits[i] + digits[i + 1]) % 10",
    "              for i in range(len(digits) - 1)]",
    "return digits[0] == digits[1]",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const first = [...s].map(Number), n = first.length, rows = [first], raw = [first]; while (rows.at(-1).length > 2) { const a = rows.at(-1), b = raw.at(-1); rows.push(a.slice(1).map((x, i) => (a[i] + x) % 10)); raw.push(b.slice(1).map((x, i) => b[i] + x)); }
    const [p, q] = rows.at(-1), answer = p === q, C = [1]; for (let i = 1; i <= n - 2; i++) C.push(0); for (let m = 1; m <= n - 2; m++) for (let i = m; i > 0; i--) C[i] = (C[i] + C[i - 1]) % 10; const tot = (o) => C.reduce((t, c, i) => t + c * first[i + o], 0) % 10; if ((tot(0) === tot(1)) !== answer) throw new Error("recorded run differs from the binomial formula");
    const [u, v] = raw.at(-1), fine = n <= 6, all = rows.map((x) => x.length), top = rows.map((_, i) => (i ? 0 : n)), z = { show: top }, fin = { show: all }, differs = (u === v) !== answer;
    push(0, ["Cộng từng cặp cạnh nhau, giữ hàng đơn vị", "Add neighbouring pairs, keep the last digit"], ["Mỗi lượt, cứ hai chữ số kề nhau cho ra <b>chữ số hàng đơn vị</b> của tổng. Lặp tới khi còn hai chữ số. Chúng có <b>bằng nhau</b> không?", "In each round every two neighbours give the <b>last digit</b> of their sum. Repeat until two digits remain. Are they <b>equal</b>?"], z);
    push(0, answer ? [`Còn ${p} và ${q}: true`, `${p} and ${q} remain: true`] : [`Còn ${p} và ${q}: false`, `${p} and ${q} remain: false`], [`Mỗi hàng ngắn hơn hàng trên một chữ số. Hai chữ số cuối cùng ${answer ? "<b>bằng nhau</b>" : "<b>khác nhau</b>"}.`, `Each row is one digit shorter than the row above. The last two digits are <b>${answer ? "equal" : "different"}</b>.`], fin);
    push(1, [`Cứ cộng, không bỏ hàng chục?`, "Just add and keep the tens?"], differs ? [`Cuối cùng còn <b>${num(u)}</b> và <b>${num(v)}</b>, ${u === v ? "bằng" : "khác"} nhau, trong khi đáp án đúng là ${answer}. Phải giữ <b>chỉ hàng đơn vị</b>.`, `We end with <b>${numE(u)}</b> and <b>${numE(v)}</b>, which are ${u === v ? "equal" : "different"}, while the right answer is ${answer}. Keep <b>only the last digit</b>.`] : [`Cuối cùng còn ${num(u)} và ${num(v)}. Ở đây kết luận không đổi, nhưng số <b>cứ lớn gấp đôi</b> sau mỗi lượt và có lúc ra sai.`, `We end with ${numE(u)} and ${numE(v)}. The verdict is the same here, but the numbers <b>roughly double</b> every round and it can go wrong.`], { show: all, raw: 1 });
    push(1, ["Làm đúng như đề, từng lượt một", "Follow the rule, round by round"], ["Chuỗi có tối đa 100 chữ số, mỗi lượt ngắn đi một. Cả thảy chưa tới <b>5.000</b> phép cộng, nên cứ mô phỏng.", "There are at most 100 digits and each round removes one. That is under <b>5,000</b> additions, so just simulate."], z);
    push(2, [`Bắt đầu với ${n} chữ số`, `Start with ${n} digits`], [`Cần <b>${n - 2}</b> lượt để còn hai chữ số.`, `It takes <b>${n - 2}</b> round${es(n - 2)} to get down to two digits.`], { ...z, lines: [0] });
    for (let k = 1; k < rows.length; k++) { const a = rows[k - 1]; if (fine) rows[k].forEach((x, i) => { const t = a[i] + a[i + 1]; push(2, [`${a[i]} + ${a[i + 1]} = ${t}${t > 9 ? `, giữ ${x}` : ""}`, `${a[i]} + ${a[i + 1]} = ${t}${t > 9 ? `, keep ${x}` : ""}`], i === rows[k].length - 1 ? [`Xong lượt ${k}: còn ${rows[k].length} chữ số.`, `Round ${k} is done: ${rows[k].length} digits remain.`] : [`Lượt ${k}, cặp thứ ${i + 1}.`, `Round ${k}, pair ${i + 1}.`], { show: all.map((l, j) => (j < k ? l : j === k ? i + 1 : 0)), now: [k, i], lines: [2, 3] }); }); else push(2, [`Lượt ${k}: còn ${rows[k].length} chữ số`, `Round ${k}: ${rows[k].length} digits remain`], ["Mỗi cặp kề nhau cho một chữ số.", "Each neighbouring pair gives one digit."], { show: all.map((l, j) => (j <= k ? l : 0)), lines: [2, 3] }); }
    push(2, answer ? [`${p} = ${q}: bằng nhau`, `${p} = ${q}: equal`] : [`${p} ≠ ${q}: khác nhau`, `${p} ≠ ${q}: different`], ["Chỉ còn hai chữ số nên dừng lại và so sánh.", "Only two digits remain, so stop and compare."], { ...fin, end: 1, lines: [4] });
    end(answer ? [`<b>true</b>: hai chữ số cuối đều là ${p}.`, `<b>true</b>: the last two digits are both ${p}.`] : [`<b>false</b>: ${p} khác ${q}.`, `<b>false</b>: ${p} is not ${q}.`], ["Các hàng dài n − 1, n − 2, …, 2: tổng cộng <b>O(n²)</b>.", "The rows have n − 1, n − 2, …, 2 digits: <b>O(n²)</b> in all."], ["Cộng dồn từng cặp như vậy chính là <b>tam giác Pascal</b>. Khi chuỗi rất dài (bài 3463), tính thẳng bằng hệ số tổ hợp.", "Adding neighbours like this is <b>Pascal's triangle</b>. For very long strings (problem 3463), use binomial coefficients directly."], { ...fin, end: 1 });
    return { answer, steps, n, rows, raw };
  },

  draw(st, g, { n, rows, raw, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const T = st.raw ? raw : rows, c = Math.min(54, (W - 14) / n), h = 34, gap = 50, X = (k, i) => W / 2 + (i - (T[k].length - 1) / 2) * c, Y = (k) => 22 + k * gap;
    T.forEach((row, k) => row.forEach((v, i) => { const last = k === T.length - 1, on = i < st.show[k], hot = st.now && st.now[0] === k && st.now[1] === i, par = st.now && st.now[0] === k + 1 && (i === st.now[1] || i === st.now[1] + 1);
      if (on && k) for (const d of [0, 1]) g.line(`e${k}_${i}_${d}`, X(k - 1, i + d), Y(k - 1) + h / 2, X(k, i), Y(k) - h / 2, { c: hot ? "g1" : "line", w: hot ? 3 : 1.6 });
      const o = !on ? "line~" : st.raw ? (last ? "red" : v > 9 ? "g4" : "g0") : last && st.end ? (answer ? "g2#" : "red") : hot ? "g1#" : par ? "g1" : k === 0 ? "g0" : "g3";
      g.box(`d${k}_${i}`, X(k, i), Y(k), c - 8, h, { t: on ? v : "", size: Math.min(18, (c - 12) / String(v).length * 1.7), bold: true, r: 7, ...look(o) }); }));
    y = Y(T.length - 1) + h / 2 + 10;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
