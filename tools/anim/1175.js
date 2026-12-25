const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1175, Prime Arrangements. A sieve counts the primes; primes shuffle among prime places and the rest among theirs. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a sieve of Eratosthenes and permutation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    ten: { name: ["n = 10", "n = 10"], input: [10] },
    three: { name: ["n = 3", "n = 3"], input: [3] },
  },
  random() { return [2 + Math.floor(Math.random() * 19)]; },
  code: [
    "is_prime = sieve of 1..n",
    "p = number of primes",
    "ans = 1",
    "for k in range(2, p + 1):",
    "    ans = ans * k % MOD",
    "for k in range(2, n - p + 1):",
    "    ans = ans * k % MOD",
    "return ans",
  ],

  record([n]) {
    const M = 1000000007n, steps = [], out = new Set([1]);
    // Reference answer: test each number by division, then multiply big integers.
    const isP = (v) => { if (v < 2) return false; for (let d = 2; d * d <= v; d++) if (v % d === 0) return false; return true; };
    const fact = (k) => { let r = 1n; for (let i = 2n; i <= BigInt(k); i++) r *= i; return r; };
    const P = Array.from({ length: n }, (_, i) => i + 1).filter(isP).length, plain = Number(fact(P) * fact(n - P) % M), Q = n - P;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: [...out], ...extra }), big = (v) => [v.toLocaleString("vi-VN"), v.toLocaleString("en-US")], [av, ae] = big(plain);

    push(0, ["Số nguyên tố đứng ở vị trí nguyên tố", "Primes stand in prime places"], [`Xếp các số 1 đến ${n}. Số nguyên tố phải nằm ở <b>vị trí nguyên tố</b> (đếm từ 1). Có bao nhiêu cách?`, `Arrange 1 to ${n}. Every prime must sit in <b>a prime place</b> (counting from 1). How many ways?`], { out: [] });
    push(0, [`Ở đây là ${av} cách`, `Here there ${plain === 1 ? "is" : "are"} ${ae}`], ["Kết quả lấy dư cho 1.000.000.007.", "The answer is taken modulo 1,000,000,007."], { out: [], kinds: true });
    push(1, ["Thử mọi cách xếp?", "Try every arrangement?"], [`${n}! cách. Với n = 100 thì <b>không bao giờ xong</b>.`, `That is ${n}!. For n = 100 it would <b>never finish</b>.`], { out: [] });
    push(1, ["Hai nhóm không đụng nhau", "Two groups that never mix"], ["Số nguyên tố chỉ đổi chỗ <b>với nhau</b>, các số còn lại cũng vậy. p số thì có <b>p!</b> cách, nên đáp số là <b>p! × (n − p)!</b>", "Primes only swap <b>with each other</b>, and so do the rest. p items have <b>p!</b> orders, so the answer is <b>p! × (n − p)!</b>"], { out: [], kinds: true });

    push(2, ["Sàng: số 1 không phải nguyên tố", "Sieve: 1 is not prime"], ["Các số khác tạm coi là nguyên tố.", "Treat the others as prime for now."], { lines: [0] });
    for (let i = 2; i * i <= n; i++) if (!out.has(i)) { const hit = []; for (let j = i * i; j <= n; j += i) if (!out.has(j)) { out.add(j); hit.push(j); } push(2, [`Gạch các bội của ${i}`, `Cross out multiples of ${i}`], hit.length ? [`Từ ${i * i} trở đi: ${hit.slice(0, 8).join(", ")}${hit.length > 8 ? ", …" : ""}.`, `From ${i * i} on: ${hit.slice(0, 8).join(", ")}${hit.length > 8 ? ", …" : ""}.`] : ["Các bội đã bị gạch cả rồi.", "All were crossed out already."], { by: i, hit, lines: [0] }); }
    if (n - out.size !== P) throw new Error("sieve differs from division");
    push(2, [`Có ${P} số nguyên tố`, `There ${P === 1 ? "is 1 prime" : `are ${P} primes`}`], [`Còn lại ${Q} số không phải nguyên tố.`, `The other ${Q} ${Q === 1 ? "is" : "are"} not prime.`], { kinds: true, lines: [1] });
    let ans = 1n;
    const mul = (k, name, lines) => { let r = 1n; for (let i = 2n; i <= BigInt(k); i++) { ans = ans * i % M; r = r * i % M; } const [v, e] = big(Number(r)); push(2, [`Nhóm ${name[0]}: ${k}! = ${v}`, `${name[1]}: ${k}! = ${e}`], k > 1 ? [k > 6 ? `Nhân từ 2 đến ${k}, luôn lấy dư.` : `${Array.from({ length: k }, (_, i) => k - i).join(" × ")} cách xếp.`, k > 6 ? `Multiply 2 up to ${k}, reducing as we go.` : `${Array.from({ length: k }, (_, i) => k - i).join(" × ")} orders.`] : ["Chỉ có một cách.", "There is only one way."], { kinds: true, grp: name[2], lines }); };
    mul(P, ["nguyên tố", "The primes", "p"], [2, 3, 4]); mul(Q, ["còn lại", "The others", "q"], [5, 6]);
    const answer = Number(ans);
    push(2, [`Nhân lại: ${av}`, `Together: ${ae}`], ["Mỗi cách của nhóm này đi với <b>mọi cách</b> của nhóm kia.", "Each order of one group goes with <b>every order</b> of the other."], { kinds: true, lines: [6] });
    if (answer !== plain) throw new Error("recorded run differs from the big factorials");

    push(3, ["Xong", "Done"], [`Trả về <b>${av}</b>.`, `Return <b>${ae}</b>.`], { kinds: true, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Sàng tốn <b>O(n log log n)</b>, nhân tốn O(n). Bộ nhớ <b>O(n)</b>.", "The sieve takes <b>O(n log log n)</b>, the products O(n). Memory is <b>O(n)</b>."], { kinds: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Các nhóm <b>độc lập</b> thì <b>nhân</b> số cách. Lấy dư sau <b>mỗi phép nhân</b> để không tràn số. Sàng ở bài 204.", "<b>Independent</b> groups <b>multiply</b>. Reduce after <b>every product</b> to avoid overflow. The sieve is problem 204."], { kinds: true });
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, cols = Math.min(n, 10), p = Math.min(58, (W - 12) / Math.max(cols, 5)), s = p - Math.min(8, p * .16), prime = (v) => { if (v < 2) return false; for (let d = 2; d * d <= v; d++) if (v % d === 0) return false; return true; }, rows = Math.ceil(n / 10);
    for (let v = 1; v <= n; v++) { const k = v - 1, x = W / 2 + (k % 10 - (cols - 1) / 2) * p, y = 12 + s / 2 + Math.floor(k / 10) * p, out = st.out.includes(v), hit = st.hit?.includes(v), c = st.kinds ? prime(v) ? "g2" : "g1" : hit ? "red" : v === st.by ? "g3" : out ? "line" : "g0", on = hit || v === st.by || (st.grp && (st.grp === "p") === prime(v)); g.box("v" + v, x, y, s, s, { t: String(v), size: Math.min(24, s * .48), c, fill: st.kinds || hit || v === st.by ? "tint" : "pane", on, dash: hit, dim: st.kinds ? !!st.grp && !on && .4 : out && !hit && .5 }); }
    const y2 = 12 + rows * p + 18;
    if (st.kinds) { g.text("kp", W / 2 - 74, y2, ["nguyên tố", "prime"], { size: 16, c: "g2" }); g.text("kq", W / 2 + 74, y2, ["còn lại", "the rest"], { size: 16, c: "g1" }); }
    g.text("floor", 0, y2 + 16, "");
  },
};
