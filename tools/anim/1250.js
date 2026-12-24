const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1250, Check If It Is a Good Array. Sums of multiples can only reach multiples of the greatest common divisor, so the array is good when that divisor is 1. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a number theory visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 10, 15]] },
    even: { name: ["Toàn số chẵn", "All even"], input: [[4, 6, 8, 10]] },
    early: { name: ["Dừng sớm", "Stops early"], input: [[12, 5, 7, 23]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), k = [1, 1, 2, 3][R(4)]; return [Array.from({ length: 3 + R(2) }, () => k * (2 + R(k > 1 ? 9 : 24)))]; },
  code: [
    "g = 0",
    "for x in nums:",
    ["    g = gcd(g, x)      # ước chung lớn nhất", "    g = gcd(g, x)      # greatest common divisor"],
    "    if g == 1:",
    ["        return True    # không thể nhỏ hơn 1", "        return True    # cannot go below 1"],
    "return g == 1",
  ],

  record([nums]) {
    const n = nums.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), gcd = (a, b) => (b ? gcd(b, a % b) : a), chain = (a, b) => { const z = []; while (b) { z.push([a, b, a % b]); [a, b] = [b, a % b]; } return z; };
    let g = 0; const gs = []; for (const x of nums) { g = gcd(g, x); gs.push(g); if (g === 1) break; } const answer = g === 1, used = gs.length;
    // coefficients that really add up to g: small ones if they exist, else extended Euclid
    let co = null, cost = 1e9; if (n <= 5) (function go(i, t, c, a) { if (a >= cost) return; if (i === n) { if (t === g) { co = c.slice(); cost = a; } return; } for (let k = -4; k <= 4; k++) { c.push(k); go(i + 1, t + k * nums[i], c, a + Math.abs(k)); c.pop(); } })(0, 0, [], 0);
    if (!co) { co = []; let cur = 0; for (const x of nums) { let [a, b, u0, v0, u1, v1] = [cur, x, 1, 0, 0, 1]; while (b) { const q = Math.floor(a / b); [a, b, u0, v0, u1, v1] = [b, a - q * b, u1, v1, u0 - q * u1, v0 - q * v1]; } co = co.map((c) => c * u0); co.push(v0); cur = a; } }
    const big = nums.reduce((t, x, i) => t + BigInt(x) * BigInt(co[i]), 0n), full = nums.reduce((a, x) => gcd(a, x), 0); if (answer !== (full === 1) || (big !== BigInt(full) && big !== BigInt(g))) throw new Error(`the coefficients give ${big}, not ${full}`);
    const expr = nums.map((x, i) => [co[i], x]).filter(([c]) => c).map(([c, x], k) => `${k ? (c < 0 ? " − " : " + ") : c < 0 ? "−" : ""}${Math.abs(c) === 1 ? "" : `${Math.abs(c)}×`}${x}`).join("");
    let pair = null; nums.forEach((a, i) => nums.forEach((b, j) => { if (i < j && !pair && gcd(a, b) === 1) pair = [a, b]; }));

    push(0, ["Cộng trừ cho ra đúng 1", "Add and subtract to get 1"], ["Chọn vài số trong dãy, nhân mỗi số với <b>một số nguyên bất kỳ</b> (âm cũng được) rồi cộng lại. Có ra được <b>đúng 1</b> không?", "Pick some numbers, multiply each by <b>any integer</b> (negative too) and add. Can you get <b>exactly 1</b>?"], { u: 0 });
    push(0, answer ? ["Dãy này làm được", "This array can"] : ["Dãy này không làm được", "This array cannot"], answer ? [`<b>${expr} = 1</b>`, `<b>${expr} = 1</b>`] : [`Gần nhất chỉ tới <b>${full}</b>: ${expr} = ${full}.`, `The closest is <b>${full}</b>: ${expr} = ${full}.`], { u: 0, co: true });
    push(1, ["Tìm hai số nguyên tố cùng nhau?", "Look for two coprime numbers?"], pair ? [`Ở đây có ${pair[0]} và ${pair[1]}. Nhưng <b>6, 10, 15</b> không có cặp nào như vậy mà vẫn ra 1. Xét từng cặp là <b>chưa đủ</b>.`, `Here ${pair[0]} and ${pair[1]} work. But <b>6, 10, 15</b> has no such pair and still makes 1. Checking pairs is <b>not enough</b>.`] : answer ? ["Dãy này <b>không có cặp nào</b> nguyên tố cùng nhau mà vẫn ra được 1. Phải xét <b>cả dãy</b>.", "<b>No two</b> of these are coprime, yet 1 is reachable. You must look at <b>the whole array</b>."] : ["Không có cặp nào ở đây. Nhưng <b>6, 10, 15</b> cũng không có mà vẫn ra 1, nên cách này <b>chưa đủ</b>.", "There is no such pair here. But <b>6, 10, 15</b> has none either and still makes 1, so this is <b>not enough</b>."], { u: 0 });
    push(2, [`Chỉ dùng ${nums[0]}`, `Using only ${nums[0]}`], [`Chỉ tới được <b>bội của ${nums[0]}</b>: 0, ${nums[0]}, ${2 * nums[0]}, …${nums[0] === 1 ? " Vậy là có 1 rồi." : ""}`, `You can only reach <b>multiples of ${nums[0]}</b>: 0, ${nums[0]}, ${2 * nums[0]}, …${nums[0] === 1 ? " That already includes 1." : ""}`], { u: 1, g: gs[0], grid: true, lines: [0, 1, 2] });
    for (let i = 1; i < Math.min(used, 9); i++) { const p = gs[i - 1], x = nums[i], q = gs[i], ch = chain(Math.max(p, x), Math.min(p, x)); 
      push(2, [`Thêm ${x}: ƯCLN của ${p} và ${x}`, `Add ${x}: gcd of ${p} and ${x}`], [`Lấy số lớn <b>chia lấy dư</b> cho số bé tới khi dư 0. Số chia cuối cùng là <b>${q}</b>.`, `Keep taking the <b>remainder</b> of the larger by the smaller until it is 0. The last divisor is <b>${q}</b>.`], { u: i + 1, g: p, chain: ch, q, lines: [1, 2] });
      push(2, q === p ? [`Vẫn là bội của ${q}`, `Still multiples of ${q}`] : q === 1 ? ["Giờ tới được mọi số", "Now every number"] : [`Giờ tới được bội của ${q}`, `Now multiples of ${q}`], q === p ? [`${x} cũng là bội của ${q}, nên <b>không thêm được gì</b>.`, `${x} is itself a multiple of ${q}, so <b>nothing new</b> is reachable.`] : q === 1 ? ["Tới được <b>mọi số nguyên</b>, trong đó có 1. Dừng luôn.", "<b>Every integer</b> is reachable, including 1. Stop here."] : [`Cộng trừ ${p} và ${x} ra được <b>đúng các bội của ${q}</b>, không hơn không kém.`, `Adding and subtracting ${p} and ${x} gives <b>exactly the multiples of ${q}</b>, no more and no less.`], { u: i + 1, g: q, grid: true, lines: q === 1 ? [3, 4] : [2, 3] }); }
    if (used > 9) push(2, ["Làm tiếp các số còn lại", "Do the remaining numbers"], ["Mỗi số lại tính ƯCLN <b>một lần</b>.", "Each number takes <b>one gcd</b>."], { u: used, g, grid: true, lines: [1, 2, 3] });
    const fin = { u: used, g, grid: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`ƯCLN là <b>1</b> nên ra được 1: ${expr} = 1.`, `The gcd is <b>1</b>, so 1 is reachable: ${expr} = 1.`] : [`ƯCLN là <b>${g}</b>. Mọi tổng đều chia hết cho ${g}, nên <b>không bao giờ ra 1</b>.`, `The gcd is <b>${g}</b>. Every sum is divisible by ${g}, so it is <b>never 1</b>.`], { ...fin, lines: answer ? [4] : [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số tính ƯCLN một lần, rất nhanh: <b>O(n log M)</b> với M là số lớn nhất. Bộ nhớ O(1).", "One fast gcd per number: <b>O(n log M)</b>, where M is the largest value. Memory is O(1)."], fin);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cộng trừ các bội của một nhóm số luôn ra <b>đúng các bội của ƯCLN</b>. Đó là định lý <b>Bézout</b>.", "Sums of multiples of some numbers are <b>exactly the multiples of their gcd</b>. This is <b>Bézout's</b> identity."], fin);
    return { answer, steps, nums, co };
  },

  draw(st, g, { nums, co }) {
    const { W } = g, side = W > 640, cx = W / 2, n = nums.length, w = Math.min(68, (W - 10) / n), X = (i) => cx + (i - (n - 1) / 2) * w, cs = Math.min(side ? 46 : 40, (W - 12) / 10), top = 104;
    g.text("floor", 0, top + 5 * 34 + 14, "");
    nums.forEach((x, i) => { const cur = i === st.u - 1; g.box("n" + i, X(i), 24, w - 8, 40, { t: String(x), size: 18, bold: true, c: cur && !st.co ? "g1" : st.u && i >= st.u ? "soft" : "g0", fill: !st.u || i < st.u ? "tint" : "pane", on: cur, dim: st.u > 0 && i >= st.u }); if (st.co) { g.text("ct" + i, X(i), 60, "×", { size: 16 }); g.box("co" + i, X(i), 88, w - 8, 36, { t: String(co[i]).replace("-", "−"), size: 18, bold: true, c: co[i] ? "g1" : "soft", fill: co[i] ? "tint" : "pane", dim: !co[i] }); } });
    if (st.u) g.text("gl", cx, 68, st.chain ? [`ƯCLN tới giờ: ${st.g}`, `gcd so far: ${st.g}`] : [`ƯCLN = ${st.g}`, `gcd = ${st.g}`], { size: 17, bold: true, c: st.g === 1 ? "g2" : "g3" });
    if (st.chain) st.chain.forEach(([a, b, r], k) => { const last = !r, y = top + 10 + k * Math.min(38, 176 / st.chain.length); g.text("k" + k, cx, y, [`${a} chia ${b} dư ${r}`, `${a} mod ${b} = ${r}`], { size: 17, c: last ? "g2" : "ink", bold: last }); });
    if (st.grid) for (let v = 0; v < 50; v++) { const on = v % st.g === 0, one = v === 1; g.box("v" + v, cx + ((v % 10) - 4.5) * cs, top + 16 + Math.floor(v / 10) * 34, cs - 4, 30, { t: String(v), size: 15, bold: on, c: one ? (on ? "g2" : "red") : on ? "g3" : "soft", fill: on ? "tint" : "pane", on: one, dim: !on && !one, dash: one && !on }); }
  },
};
