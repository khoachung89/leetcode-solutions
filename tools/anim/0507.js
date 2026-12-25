const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 507, Perfect Number. Divisors come in pairs around the square root, so only small divisors have to be tried. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a divisor pairs visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [28] },
    square: { name: ["Số chính phương", "A square"], input: [16] },
    big: { name: ["Số lớn hơn", "A larger one"], input: [496] },
  },
  random() { return [Math.random() < .15 ? [6, 28, 496][Math.floor(Math.random() * 3)] : 1 + Math.floor(Math.random() * 150)]; },
  code: [
    "if num <= 1: return False",
    "total, d = 1, 2",
    "while d * d <= num:",
    "    if num % d == 0:",
    "        total += d",
    "        if d * d != num: total += num // d",
    "    d += 1",
    "return total == num",
  ],

  record([num]) {
    const vn = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), us = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), two = (f) => [f(vn), f(us)], steps = [], pairs = [], root = Math.floor(Math.sqrt(num));
    // Reference answer: Euclid's formula 2^(p-1) * (2^p - 1) for the known small Mersenne primes.
    const plain = [2, 3, 5, 7, 13, 17].some((p) => 2 ** (p - 1) * (2 ** p - 1) === num);
    let total = num > 1 ? 1 : 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, total, pairs: pairs.map((p) => [...p]), ...extra }), sum = () => [{ c: "g2", t: [`tổng <strong>${vn(total)}</strong>`, `total <strong>${us(total)}</strong>`] }];

    push(0, two((f) => f === vn ? `${f(num)} có phải số hoàn hảo?` : `Is ${f(num)} a perfect number?`), ["Số hoàn hảo <b>bằng tổng các ước của nó</b>, không tính chính nó.", "A perfect number <b>equals the sum of its divisors</b>, not counting itself."]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], num === 1 ? ["Số 1 không có ước nào ngoài chính nó.", "1 has no divisor other than itself."] : plain ? ["Cộng các ước lại ra đúng số ban đầu.", "The divisors add up to the number itself."] : ["Cộng các ước lại ra một số khác.", "The divisors add up to something else."]);
    push(1, two((f) => f === vn ? `Thử mọi số từ 1 tới ${f(num)}?` : `Try every number up to ${f(num)}?`), ["Với num cỡ 100 triệu là <b>100 triệu phép chia</b>.", "For a num around 100 million that is <b>100 million divisions</b>."]);
    push(1, ["Ước số đi theo cặp", "Divisors come in pairs"], ["Nếu d là ước thì num ÷ d cũng là ước. Số nhỏ trong cặp <b>không vượt quá căn bậc hai</b>, nên chỉ cần thử tới đó.", "If d divides num, so does num ÷ d. The smaller of the two is <b>at most the square root</b>, so stop there."]);

    if (num <= 1) push(2, ["Số 1 là trường hợp riêng", "1 is a case of its own"], ["Trả về <b>false</b> ngay.", "Return <b>false</b> at once."], { lines: [0] });
    else {
      pairs.push([1, num]);
      push(2, ["Bắt đầu với ước 1", "Start with the divisor 1"], [`1 luôn là ước. Bạn của nó là ${vn(num)}, <b>chính số đó, nên không cộng</b>.`, `1 always divides. Its partner is ${us(num)}, <b>the number itself, so leave it out</b>.`], { calc: sum(), d: 1, lines: [0, 1] });
      let miss = [];
      const flush = () => {
        if (!miss.length) return;
        const a = miss[0], b = miss[miss.length - 1], range = a === b ? String(a) : `${a}..${b}`;
        push(2, two((f) => a === b ? f === vn ? `${f(a)} không phải ước` : `${f(a)} is no divisor` : f === vn ? `${f(a)}..${f(b)} không phải ước` : `${f(a)}..${f(b)}: no divisors`), [a === b ? `${vn(num)} chia ${a} dư ${num % a}. Bỏ qua.` : `Không số nào chia hết ${vn(num)}. Bỏ qua.`, a === b ? `${us(num)} divided by ${a} leaves ${num % a}. Skip.` : `None of them divides ${us(num)}. Skip.`], { calc: sum(), miss: range, lines: [2, 3, 6] });
        miss = [];
      };
      for (let d = 2; d * d <= num; d++) {
        if (num % d) { miss.push(d); continue; }
        flush();
        const e = num / d, was = total;
        total += d === e ? d : d + e;
        pairs.push([d, e]);
        push(2, two((f) => `${f(num)} = ${f(d)} × ${f(e)}`), d === e ? [`Hai số trùng nhau, chỉ cộng <b>một lần</b>: ${vn(was)} + ${vn(d)} = <b>${vn(total)}</b>.`, `Both are the same, add it <b>once</b>: ${us(was)} + ${us(d)} = <b>${us(total)}</b>.`] : [`Cộng cả hai: ${vn(was)} + ${vn(d)} + ${vn(e)} = <b>${vn(total)}</b>.`, `Add both: ${us(was)} + ${us(d)} + ${us(e)} = <b>${us(total)}</b>.`], { calc: sum(), d, lines: d === e ? [2, 3, 4] : [2, 3, 4, 5] });
      }
      flush();
      push(2, two((f) => f === vn ? `Qua khỏi căn bậc hai, dừng` : `Past the square root, stop`), two((f) => `${f(root + 1)} × ${f(root + 1)} = ${f((root + 1) ** 2)} > ${f(num)}.`).map((t) => t.replace(">", "&gt;")), { calc: sum(), lines: [2] });
    }
    // Numbers with many divisors get their middle pairs folded into one step.
    const walk = steps.filter((s) => s.part === 2);
    if (walk.length > 14) { const from = steps.indexOf(walk[6]), gone = walk.length - 11, last = steps[from + gone - 1]; steps.splice(from, gone, { ...last, title: ["Các cặp tiếp theo", "The next pairs"], text: [`Làm y như vậy với ${gone} bước nữa.`, `The same for ${gone} more steps.`], d: undefined, miss: undefined }); }
    const answer = num > 1 && total === num;
    if (answer !== plain) throw new Error("recorded run differs from Euclid's formula");

    push(3, ["Xong", "Done"], num <= 1 ? ["Trả về <b>false</b>.", "Return <b>false</b>."] : [`${vn(total)} ${answer ? "=" : "≠"} ${vn(num)}. Trả về <b>${answer}</b>.`, `${us(total)} ${answer ? "=" : "≠"} ${us(num)}. Return <b>${answer}</b>.`], { end: true, ok: answer, lines: [num > 1 ? 7 : 0] });
    push(3, ["Chi phí", "Cost"], ["Chỉ thử tới căn bậc hai: thời gian <b>O(√num)</b>, tức 10.000 lần cho 100 triệu. Bộ nhớ <b>O(1)</b>.", "Only up to the square root: <b>O(√num)</b> time, 10,000 tries for 100 million. <b>O(1)</b> memory."], { end: true, ok: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần mọi ước số? Đi tới <b>√n</b> và lấy <b>cả cặp</b>. Coi chừng số chính phương: đừng cộng căn hai lần.", "Need all divisors? Go up to <b>√n</b> and take <b>both of each pair</b>. Watch out for squares: do not add the root twice."], { end: true, ok: answer });
    return { num, vn, us, root, answer, steps };
  },

  draw(st, g, { num, vn, us, root }) {
    const { W } = g, w = Math.min(190, W * .36), show = (v) => [vn(v), us(v)], fs = (v, m, ww) => Math.min(m, (ww - 10) / vn(v).length * 1.7), tone = st.end ? st.ok ? "g2" : "red" : "g0";
    g.box("num", W / 2, 28, Math.min(220, W - 40), 46, { t: show(num), size: fs(num, 25, 200), c: tone, fill: "tint" });
    // Pairs meet towards the square root; long lists keep the last few in view.
    const max = 6, list = st.pairs.slice(-max), skip = st.pairs.length - list.length, y0 = 92, rh = 40;
    if (skip) g.text("skip", W / 2, y0 - 25, [`… ${skip} cặp trước đó`, `… ${skip} earlier pair${skip === 1 ? "" : "s"}`], { size: 14, c: "soft" });
    list.forEach(([d, e], k) => {
      const y = y0 + k * rh, now = st.d === d, xa = W / 2 - w / 2 - 16, xb = W / 2 + w / 2 + 16, self = e === num;
      g.box("a" + d, xa, y, w - 20, rh - 8, { t: show(d), size: fs(d, 19, w - 20), c: "g2", fill: "tint", on: now });
      if (d !== e) g.box("b" + d, xb, y, w - 20, rh - 8, { t: show(e), size: fs(e, 19, w - 20), c: self ? "red" : "g2", fill: self ? "none" : "tint", dash: self, on: now && !self });
      g.text("x" + d, W / 2, y, "×", { size: 18, c: "soft" });
      if (d === e) g.text("same", xb, y, ["(chính nó)", "(itself)"], { size: 15, c: "soft" });
    });
    const y = y0 + Math.min(max, Math.max(4, st.pairs.length)) * rh;
    g.text("foot", W / 2, y0 + max * rh + 4, st.part === 2 && num > 1 ? st.miss ? [`${st.miss}: không chia hết`, `${st.miss}: no divisor`] : [`căn bậc hai ≈ ${vn(root)}`, `square root ≈ ${us(root)}`] : "", { size: 16, c: st.miss ? "red" : "soft" });
    g.text("floor", 0, y0 + max * rh + 18, "");
  },
};
