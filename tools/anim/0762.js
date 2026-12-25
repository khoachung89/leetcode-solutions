const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 762, Prime Number of Set Bits in Binary Representation. Count the ones, then look the count up among a few primes. Viewers play, pause, step or scrub, switch language, change speed and try random ranges. It reads like a bit counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 10] },
    six: { name: ["Từ 10 tới 15", "From 10 to 15"], input: [10, 15] },
    none: { name: ["Chỉ có số 1", "Only the number 1"], input: [1, 1] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = 1 + f([20, 200, 2000][f(3)]); return [a, a + 3 + f(6)]; },
  code: [
    "PRIMES = {2, 3, 5, 7, 11, 13, 17, 19}",
    "count = 0",
    "for x in range(left, right + 1):",
    "    if bin(x).count(\"1\") in PRIMES:",
    "        count += 1",
    "return count",
  ],

  record([left, right]) {
    const total = right - left + 1, shown = Math.min(total, 9), nums = Array.from({ length: shown }, (_, i) => left + i), steps = [], state = {}, PRIMES = [2, 3, 5, 7, 11, 13, 17, 19];
    const ones = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; }, vi = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), en = (v) => v.toLocaleString("en-US");
    // Reference answer: count in the written form, and test for a prime by division.
    const prime = (k) => { if (k < 2) return false; for (let d = 2; d < k; d++) if (k % d === 0) return false; return true; };
    let plain = 0;
    for (let x = left; x <= right; x++) if (prime(x.toString(2).replace(/0/g, "").length)) plain++;
    let count = 0;
    const calc = () => [{ c: "g2", t: [`đếm được <strong>${vi(count)}</strong>`, `count <strong>${en(count)}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, state: { ...state }, ...extra });

    push(0, ["Số bit 1 có phải số nguyên tố?", "Is the number of 1 bits prime?"], [`Xét mỗi số từ ${vi(left)} tới ${vi(right)}: viết nhị phân, đếm chữ số 1. Có bao nhiêu số mà <b>số lượng bit 1 là số nguyên tố</b>?`, `Take each number from ${en(left)} to ${en(right)}, write it in binary, count the 1s. For how many is <b>that count a prime</b>?`]);
    push(0, [`Ở đây là ${vi(plain)}`, `Here the answer is ${en(plain)}`], total > shown ? [`Chỉ vẽ ${shown} số đầu trong ${vi(total)} số.`, `Only the first ${shown} of ${en(total)} numbers are drawn.`] : ["Lưu ý: 1 <b>không phải</b> số nguyên tố.", "Note: 1 is <b>not</b> a prime."], { state: Object.fromEntries(nums.map((x, i) => [i, prime(ones(x))])) });
    push(1, ["Kiểm tra nguyên tố mỗi lần?", "Test for a prime every time?"], ["Không cần. Các số đều dưới 2²⁰, nên <b>nhiều nhất 20 bit 1</b>.", "No need. All numbers are below 2²⁰, so there are <b>at most 20 ones</b>."]);
    push(1, ["Chỉ có 8 số nguyên tố để nhớ", "Only 8 primes to remember"], [`<b>${PRIMES.join(", ")}</b>. Đếm bit rồi tra trong nhóm này là xong.`, `<b>${PRIMES.join(", ")}</b>. Count the bits and look in this group.`], { primes: true });

    push(2, ["Bộ đếm bằng 0", "The counter is 0"], ["Xét từng số.", "Take the numbers one by one."], { primes: true, calc: calc(), lines: [0, 1] });
    nums.forEach((x, i) => { const k = ones(x), ok = PRIMES.includes(k); if (ok) count++; state[i] = ok; push(2, [`${vi(x)} có ${k} bit 1`, `${en(x)} has ${k} one${k === 1 ? "" : "s"}`], ok ? [`${k} là số nguyên tố: <b>đếm thêm 1</b>.`, `${k} is a prime: <b>count it</b>.`] : [`${k} không phải số nguyên tố.`, `${k} is not a prime.`], { i, k, ok, primes: true, calc: calc(), lines: ok ? [2, 3, 4] : [2, 3] }); });
    if (total > shown) { for (let x = left + shown; x <= right; x++) if (PRIMES.includes(ones(x))) count++; push(2, [`Còn ${vi(total - shown)} số nữa`, `${en(total - shown)} more numbers`], ["Làm y như vậy.", "The very same work."], { primes: true, calc: calc(), lines: [2, 3, 4] }); }
    if (count !== plain) throw new Error("recorded run differs from the written form");

    push(3, ["Xong", "Done"], [`Trả về <b>${vi(count)}</b>.`, `Return <b>${en(count)}</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số chỉ vài phép tính: thời gian <b>O(right − left)</b>, bộ nhớ <b>O(1)</b>.", "A few operations per number: <b>O(right − left)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Nhìn <b>giới hạn đề bài</b> trước: số bit tối đa là 20 nên bảng tra nhỏ xíu là đủ. Có thể nén bảng vào <b>một số nguyên</b> để tra bằng phép dịch bit.", "Read <b>the limits</b> first: at most 20 bits, so a tiny table is enough. It even fits in <b>one integer</b>, read by shifting."]);
    return { nums, PRIMES, bits: nums[shown - 1].toString(2).length, answer: count, steps };
  },

  draw(st, g, { nums, PRIMES, bits }) {
    const { W } = g, m = nums.length, len = String(nums[m - 1]).length, lab = Math.max(44, len * 11 + 12), cntW = 44, p = Math.min(38, (W - lab - cntW - 16) / bits), h = Math.min(36, p, 330 / m), full = lab + bits * p + cntW, x0 = W / 2 - full / 2, Y = (i) => 24 + i * (h + 6);
    nums.forEach((x, i) => {
      const now = st.i === i, seen = st.state[i] !== undefined, ok = st.state[i], b = x.toString(2).padStart(bits, "0"), dim = st.i !== undefined && !now;
      g.text("x" + i, x0 + lab / 2 - 4, Y(i), String(x), { size: Math.min(19, h * .62), bold: true, c: seen ? ok ? "g2" : "soft" : "ink", dim: dim && .6 });
      [...b].forEach((d, k) => g.box(`b${i}_${k}`, x0 + lab + (k + .5) * p, Y(i), p - 4, h, { t: d, size: Math.min(p, h) * .52, c: d === "1" ? "g1" : "line", fill: d === "1" ? "tint" : "pane", on: now && d === "1", dim: dim && .5 }));
      if (seen) g.text("c" + i, x0 + lab + bits * p + cntW / 2 + 2, Y(i), ok ? "✓" : "✗", { size: 20, bold: true, c: ok ? "g2" : "red", dim: dim && .6 });
    });
    const y2 = Y(m - 1) + h / 2 + 46, q = Math.min(46, (W - 12) / 8);
    if (st.primes) { g.text("pl", W / 2, y2 - 26, ["số nguyên tố", "primes"], { size: 14, c: "g3" }); PRIMES.forEach((v, k) => g.box("p" + v, W / 2 + (k - 3.5) * q, y2 + 4, q - 6, 34, { t: String(v), size: Math.min(18, q * .44), c: st.ok && st.k === v ? "g2" : "g3", fill: st.ok && st.k === v ? "tint" : "pane", on: st.ok && st.k === v })); }
    g.text("floor", 0, y2 + 30, "");
  },
};
