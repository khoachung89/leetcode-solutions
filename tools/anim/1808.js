const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1808, Maximize Number of Nice Divisors. The question turns into splitting a sum so that the product is largest, and groups of three win. Viewers play, pause, step or scrub, switch language, change speed and try random sizes. It reads like an integer break visualizer.",
  samples: {
    main: { name: ["Mười thừa số", "Ten factors"], input: [10] },
    lc: { name: ["Tám thừa số", "Eight factors"], input: [8] },
    five: { name: ["Năm thừa số", "Five factors"], input: [5] },
  },
  random() { return [1 + Math.floor(Math.random() * 15)]; },
  code: [
    ["n ≤ 3: return n", "n ≤ 3: return n"],
    ["q, dư = n chia cho 3", "q, r = n divided by 3"],
    ["dư 0: 3^q", "r = 0: 3^q"],
    ["dư 1: 3^(q−1) × 4", "r = 1: 3^(q−1) × 4"],
    ["dư 2: 3^q × 2", "r = 2: 3^q × 2"],
    ["lũy thừa nhanh, lấy dư 10⁹ + 7", "fast power, modulo 10⁹ + 7"],
  ],

  record([n]) {
    const M = 1000000007n, pw = (b, e) => { let r = 1n; b = BigInt(b); for (e = BigInt(e); e; e >>= 1n) { if (e & 1n) r = (r * b) % M; b = (b * b) % M; } return r; }, q = Math.floor(n / 3), r = n % 3, ans = Number(n <= 3 ? BigInt(n) : r === 0 ? pw(3, q) : r === 1 ? (pw(3, q - 1) * 4n) % M : (pw(3, q) * 2n) % M), small = n <= 15, sup = (x) => (x === 1 ? "" : [...String(x)].map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join(""));
    if (n <= 45) { const d = [1]; for (let i = 1; i <= n; i++) { d[i] = 0; for (let j = 1; j <= i; j++) d[i] = Math.max(d[i], j * d[i - j]); } if (d[n] % 1000000007 !== ans) throw new Error("trying every split disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), one = small ? { p: [n] } : {}, pr = (a) => a.reduce((x, y) => x * y, 1), nm = (p) => `${p.map((e, i) => [2, 3, 5, 7, 11, 13][i] + sup(e)).join(" × ")}`, D = small ? { p: Array(n).fill(1) } : {}, PV = !small ? [] : (n <= 3 ? [n] : [...Array(r === 1 ? q - 1 : q).fill(3), ...(r === 1 ? [4] : r === 2 ? [2] : [])]);
    push(0, ["Ước số “đẹp” nhiều nhất", "The most “nice” divisors"], [`Dựng một số có <b>không quá ${small ? n : "n"} thừa số nguyên tố</b>, tính cả lặp lại. Ước số đẹp là ước <b>chia hết cho mọi thừa số nguyên tố</b> của nó. Nhiều nhất có mấy ước đẹp?`, `Build a number with <b>at most ${small ? n : "n"} prime ${small && n === 1 ? "factor" : "factors"}</b>, repeats included. A nice divisor is <b>divisible by every prime</b> in the number. How many can there be?`], D);
    push(1, ["Tìm trong các số?", "Search the numbers?"], ["Có tới <b>một tỉ thừa số</b>. Số như vậy còn không viết ra nổi.", "There may be <b>a billion factors</b>. Such a number cannot even be written down."], D);
    push(2, ["Đổi thành bài chia tổng", "Turn it into splitting a sum"], ["Ví dụ 2² × 3³: ước đẹp lấy số 2 một hoặc hai lần, số 3 từ một tới ba lần, được <b>2 × 3 = 6</b> ước. Vậy: chia n thành các nhóm sao cho <b>tích cỡ các nhóm lớn nhất</b>.", "Take 2² × 3³: a nice divisor uses the 2 once or twice and the 3 one to three times, giving <b>2 × 3 = 6</b>. So: split n into groups with the <b>largest product of sizes</b>."], D);
    if (small) { let p = [n]; push(2, ["Để nguyên một nhóm", "One single group"], [`Cả ${n} thừa số giống nhau: tích là <b>${n}</b>.`, n === 1 ? "A single factor: the product is <b>1</b>." : `All ${n} factors equal: the product is <b>${n}</b>.`], { p, lines: [0] }); while (Math.max(...p) >= 5) { const b = Math.max(...p), i = p.indexOf(b); p = [...p.slice(0, i), 3, b - 3, ...p.slice(i + 1)]; push(2, [`Tách 3 khỏi ${b}`, `Cut 3 off ${b}`], [`Nhóm từ 5 trở lên thì tách luôn lợi hơn: 3 × ${b - 3} = <b>${3 * (b - 3)}</b>, hơn ${b}.`, `Groups of 5 or more always gain from a cut: 3 × ${b - 3} = <b>${3 * (b - 3)}</b>, more than ${b}.`], { p, nu: [i, i + 1], calc: [{ t: [`tích: ${pr(p)}`, `product: ${pr(p)}`], c: "g2" }], lines: [1] }); } if (n >= 4) push(2, ["Vì sao là 3 mà không phải 2?", "Why 3 and not 2?"], ["Ba nhóm 2 cho 2 × 2 × 2 = 8, hai nhóm 3 cho <b>3 × 3 = 9</b>. Còn nhóm 1 thì vô ích, nên dư 1 thì <b>giữ một nhóm 4</b>.", "Three 2s give 2 × 2 × 2 = 8, two 3s give <b>3 × 3 = 9</b>. A group of 1 is wasted, so with remainder 1 <b>keep one group of 4</b>."], { p, lines: [2, 3, 4] }); }
    else push(2, ["Cứ lấy nhóm 3", "Take groups of 3"], ["Nhóm từ 5 trở lên thì tách ra lợi hơn. Ba nhóm 2 thua hai nhóm 3. Vậy dùng <b>toàn nhóm 3</b>, chỉ dư 1 thì giữ một nhóm 4.", "Groups of 5 or more gain from a cut, and three 2s lose to two 3s. So use <b>all 3s</b>, keeping one 4 when the remainder is 1."], { lines: [1, 2, 3, 4] });
    const F = small ? { p: PV, end: true } : {}, sv = String(ans).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), se = String(ans).replace(/\B(?=(\d{3})+$)/g, ","); push(3, [`Kết quả: ${sv}`, `Result: ${se}`], small ? [`Ví dụ số <b>${nm(PV)}</b> có ${sv} ước đẹp.`, `For example <b>${nm(PV)}</b> has ${se} nice ${ans === 1 ? "divisor" : "divisors"}.`] : [`Số dư khi chia cho 10⁹ + 7 là <b>${sv}</b>.`, `The remainder modulo 10⁹ + 7 is <b>${se}</b>.`], { ...F, lines: [n <= 3 ? 0 : 2 + (r === 0 ? 0 : r)] });
    push(3, ["Chi phí", "Cost"], ["Lũy thừa nhanh bình phương liên tục: khoảng <b>30 bước</b> cho n tới một tỉ.", "Fast power keeps squaring: about <b>30 steps</b> for n up to a billion."], { ...F, lines: [5] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Chia một tổng để <b>tích lớn nhất</b>? Dùng nhóm 3 nhiều nhất có thể, đừng để lại nhóm 1.", "Split a sum for the <b>largest product</b>? Use as many 3s as possible, and never leave a 1."], F);
    return { answer: ans, steps, n, small, pr };
  },

  draw(st, g, { n, small, pr }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, ["n lớn: chỉ tính lũy thừa", "large n: only a power is needed"], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const b = Math.min(side ? 32 : 28, (W - 14) / n), per = side ? 15 : 10, C = ["g0", "g1", "g3", "g4", "g2", "red"], single = st.p.length === n && n > 1 && !st.end && st.p.every((x) => x === 1); let rows = [[]], ws = [0]; const gap = single ? 2 : 14, lim = Math.min(W - 6, per * b + 60); st.p.forEach((c, i) => { const w = c * b + gap; if (ws.at(-1) + w > lim && rows.at(-1).length) { rows.push([]); ws.push(0); } rows.at(-1).push(i); ws[ws.length - 1] += w; });
    let q = 0; rows.forEach((R, r) => { let x = W / 2 - (ws[r] - gap) / 2; const y = 40 + r * 78; R.forEach((i) => { const c = st.p[i], w = c * b, nu = st.nu?.includes(i), col = single ? "soft" : st.end ? "g2" : C[i % 6]; if (!single) { g.box("g" + i, x + w / 2, y, w + 6, b + 10, { c: col, fill: nu || st.end ? "tint" : "pane", on: nu, r: 8, layer: 0 }); g.text("s" + i, x + w / 2, y + 34, String(c), { size: 16, bold: true, c: col }); } for (let k = 0; k < c; k++) g.box("o" + q++, x + (k + 0.5) * b, y, b - 9, b - 9, { c: col, fill: single ? "pane" : "solid", r: 12, layer: 1 }); x += w + gap; }); });
    if (!single) g.text("pr", W / 2, 206, st.p.length > 1 ? `${st.p.join(" × ")} = ${pr(st.p)}` : String(st.p[0]), { size: 18, bold: true, c: st.end ? "g2" : "ink" }); g.text("cap", W / 2, 240, single ? ["mỗi chấm là một thừa số nguyên tố", "each dot is one prime factor"] : ["mỗi nhóm là một số nguyên tố lặp lại", "each group is one prime repeated"], { size: 14 }); g.text("floor", 0, 252, "");
  },
};
