const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 263, Ugly Number. All factors 2, 3 and 5 are divided out, and only an ugly number shrinks to 1. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a prime factor visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [60] },
    no: { name: ["Còn sót số 7", "A 7 is left"], input: [84] },
    minus: { name: ["Số âm", "A negative"], input: [-6] },
  },
  random() {
    let n = 1;
    for (let k = 2 + Math.floor(Math.random() * 5); k--;) n *= [2, 2, 3, 3, 5][Math.floor(Math.random() * 5)];
    return [Math.random() < .4 ? n * [7, 11, 13][Math.floor(Math.random() * 3)] : n];
  },
  code: [
    "if n <= 0:",
    "    return False",
    "for p in (2, 3, 5):",
    "    while n % p == 0:",
    "        n //= p",
    "return n == 1",
  ],

  record([n]) {
    const show = (v) => String(v).replace("-", "−"), steps = [], used = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, used: [...used], ...extra });
    // Reference answer: full trial division, then look for a prime above 5.
    const primes = [];
    if (n > 0) { let m = n; for (let p = 2; p * p <= m; p++) while (m % p === 0) { primes.push(p); m /= p; } if (m > 1) primes.push(m); }
    const plain = n > 0 && primes.every((p) => p <= 5), odd = primes.find((p) => p > 5);

    push(0, [`${show(n)} có phải số xấu xí?`, `Is ${show(n)} an ugly number?`], ["Số xấu xí là số dương chỉ tạo từ các thừa số <b>2, 3 và 5</b>.", "An ugly number is positive and built only from the factors <b>2, 3 and 5</b>."], { v: n });
    push(0, plain ? ["Ở đây là đúng", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? [primes.length ? `${n} = <b>${primes.join(" × ")}</b>.` : "Số 1 không có thừa số nào, nên được tính là xấu xí.", primes.length ? `${n} = <b>${primes.join(" × ")}</b>.` : "1 has no factors at all, so it counts as ugly."] : n > 0 ? [`Trong nó có thừa số <b>${odd}</b>.`, `It contains the factor <b>${odd}</b>.`] : ["Số xấu xí phải <b>lớn hơn 0</b>.", "Ugly numbers have to be <b>above 0</b>."], { v: n });
    push(1, ["Tìm mọi thừa số nguyên tố?", "Find every prime factor?"], ["Thừa số lạ có thể rất lớn, tìm nó thì chậm. Nhưng ta <b>không cần biết nó là số mấy</b>.", "A foreign factor may be huge and slow to find. But we <b>do not need to know which it is</b>."], { v: n });
    push(1, ["Gỡ hết 2, 3, 5 rồi xem còn gì", "Strip 2, 3, 5 and see what is left"], ["Còn đúng <b>1</b> thì không có gì lạ. Còn số khác thì chắc chắn có thừa số lạ.", "If exactly <b>1</b> is left, nothing foreign was inside. Anything else is a foreign factor."], { v: n });

    let m = n, answer;
    if (n <= 0) {
      answer = false;
      push(2, [`${show(n)} không lớn hơn 0`, `${show(n)} is not above 0`], ["Loại ngay. Nếu không, với số 0 vòng lặp sẽ <b>chạy mãi mãi</b>.", "Rejected at once. Otherwise 0 would keep the loop running <b>forever</b>."], { v: n, bad: true, lines: [0, 1] });
    } else {
      for (const p of [2, 3, 5]) {
        while (m % p === 0) {
          const was = m;
          m /= p;
          used.push(p);
          push(2, [`${was} chia hết cho ${p}`, `${was} divides by ${p}`], [`${was} ÷ ${p} = <b>${m}</b>. Thử lại với ${p}.`, `${was} ÷ ${p} = <b>${m}</b>. Try ${p} again.`], { v: m, p, fresh: true, lines: was === n ? [0, 2, 3, 4] : [3, 4] });
        }
        push(2, [`${m} không chia hết cho ${p}`, `${m} does not divide by ${p}`], p < 5 ? [`Xong với ${p}. Chuyển sang <b>${p + (p === 2 ? 1 : 2)}</b>.`, `Done with ${p}. Move on to <b>${p + (p === 2 ? 1 : 2)}</b>.`] : ["Đã gỡ hết cả ba.", "All three are stripped."], { v: m, p, over: true, lines: [2, 3] });
      }
      answer = m === 1;
      push(2, answer ? ["Còn lại đúng 1", "Exactly 1 is left"] : [`Còn lại ${m}`, `${m} is left`], answer ? ["Không có thừa số lạ nào.", "There was no foreign factor."] : [`Khác 1, nên bên trong có <b>thừa số lạ</b>.`, "It is not 1, so there was <b>a foreign factor</b> inside."], { v: m, good: answer, bad: !answer, lines: [5] });
    }
    if (answer !== plain) throw new Error("recorded run differs from full trial division");

    const end = { v: m, good: answer, bad: !answer };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [n > 0 ? 5 : 1] });
    push(3, ["Chi phí", "Cost"], ["Mỗi phép chia làm n nhỏ đi ít nhất một nửa: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>.", "Every division at least halves n: <b>O(log n)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn biết một số chỉ gồm vài thừa số cho trước? <b>Chia hết chúng ra</b> rồi so với 1.", "Is a number made of a few given factors only? <b>Divide them all out</b> and compare with 1."], end);
    return { n, primes, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, t = String(st.v).replace("-", "−"), y = 56, w = Math.min(230, W * .6), x = W / 2;
    g.box("v", x, y, w, 76, { t, size: Math.min(34, (w - 12) / t.length * 1.7), c: st.good ? "g2" : st.bad ? "red" : "g0", fill: "tint", on: st.fresh || st.good || st.bad });
    [2, 3, 5].forEach((p, k) => { const on = st.p === p; g.box("p" + p, W / 2 + (k - 1) * 74, 138, 56, 46, { t: "÷" + p, size: 21, c: on ? st.over ? "red" : ["g2", "g1", "g3"][k] : "line", fill: on ? "tint" : "pane", on, dim: st.p > p && .45 }); });
    const cols = W < 500 ? 8 : 16, c = Math.min(42, (W - 6) / cols - 4), top = 212;
    g.text("lu", W / 2, top - 34, st.used.length ? ["đã gỡ ra", "stripped so far"] : "", { size: 15 });
    st.used.forEach((p, k) => {
      const row = Math.floor(k / cols), inRow = Math.min(cols, st.used.length - row * cols);
      g.box("u" + k, W / 2 + (k % cols - (inRow - 1) / 2) * (c + 4), top + row * (c + 6), c, c, { t: String(p), size: c * .5, c: p === 2 ? "g2" : p === 3 ? "g1" : "g3", fill: "tint", on: st.fresh && k === st.used.length - 1, from: [x, y] });
    });
    g.text("floor", 0, top + (n > 100000 ? 3 : 1) * (c + 6), "");
  },
};
