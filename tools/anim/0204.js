const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 204, Count Primes. The sieve of Eratosthenes on a number grid: each prime crosses out its multiples, starting at its own square because smaller multiples were crossed out by smaller primes, and it stops once the square reaches n. Viewers play, pause, step or scrub, switch language, change speed and try random limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [50] },
    self: { name: ["n là số nguyên tố", "n itself is prime"], input: [29] },
    none: { name: ["Không có số nào", "Nothing to count"], input: [2] },
  },
  random() { return [3 + Math.floor(Math.random() * 78)]; },
  code: [
    "if n < 3: return 0",
    "is_prime = bytearray([1]) * n",
    "is_prime[0] = is_prime[1] = 0",
    "i = 2",
    "while i * i < n:",
    "    if is_prime[i]:",
    "        is_prime[i*i::i] = bytes(len(range(i*i, n, i)))",
    "    i += 1",
    "return sum(is_prime)",
  ],

  record([n]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const vi = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), en = (v) => vi(v).replace(/\./g, ","), small = n <= 100;
    const out = n > 0 ? new Uint32Array(n) : [], rounds = [];                  // out[x] = the prime that crossed x out first
    let strikes = 0;
    for (let i = 2; i * i < n; i++) if (!out[i]) {
      const hit = [];
      for (let x = i * i; x < n; x += i) { strikes++; if (!out[x]) { out[x] = i; if (small) hit.push(x); } }
      rounds.push({ i, hit });
    }
    let answer = 0;
    for (let x = 2; x < n; x++) if (!out[x]) answer++;
    // Reference answer and the cost of the naive way: try every divisor of every number.
    let plain = 0, tries = 0;
    if (n <= 3000) {
      for (let x = 2; x < n; x++) { let d = 2; while (d < x && (tries++, x % d)) d++; if (d === x) plain++; }
      if (answer !== plain) throw new Error("recorded run differs from trial division");
    }
    const first = small ? Array.from({ length: Math.max(0, n - 2) }, (_, k) => k + 2).filter((x) => !out[x]) : [], list = (a, k = 6) => a.slice(0, k).join(", ") + (a.length > k ? "…" : ""), stop = (t) => (t.endsWith("…") ? t : t + ".");

    push(0, [`Có mấy số nguyên tố nhỏ hơn ${vi(n)}?`, `How many primes are below ${en(n)}?`], [`Số nguyên tố lớn hơn 1 và chỉ chia hết cho 1 và chính nó. <b>Không tính ${vi(n)}</b>.`, `A prime is above 1 and divisible only by 1 and itself. <b>${en(n)} is not included</b>.`]);
    push(0, [`Có ${vi(answer)} số`, answer === 1 ? "There is 1" : `There are ${en(answer)}`], answer ? [small ? `Đó là <b>${list(first, 30)}</b>.` : "Các số còn lại đều có ước khác.", small ? `They are <b>${list(first, 30)}</b>.` : "All the others have another divisor."] : ["Số nguyên tố nhỏ nhất là 2, nên <b>chưa có số nào</b>.", "The smallest prime is 2, so <b>there is none yet</b>."], { all: true });
    push(1, ["Thử chia từng số?", "Test each number by dividing?"], n <= 3000 ? [`Lấy mỗi số chia thử cho 2, 3, 4…: <b>${vi(tries)}</b> phép chia với n = ${vi(n)}. n lên tới 5.000.000 thì quá chậm.`, `Divide each number by 2, 3, 4…: <b>${en(tries)}</b> division${tries === 1 ? "" : "s"} for n = ${en(n)}. With n up to 5,000,000 that is far too slow.`] : ["Mỗi số lại chia thử từ đầu, <b>không số nào giúp số nào</b>.", "Each number is tested from scratch, <b>none of them helps another</b>."]);
    push(1, ["Làm ngược lại: gạch bội số", "The other way round: cross out multiples"], ["Đã biết 2 là số nguyên tố thì 4, 6, 8… <b>chắc chắn không phải</b>. Gạch luôn, không cần chia.", "Once 2 is known to be prime, 4, 6, 8… <b>certainly are not</b>. Cross them out, no dividing."]);
    if (n < 3) push(2, ["Dừng ngay", "Stop at once"], ["n nhỏ hơn 3 thì không có số nguyên tố nào.", "With n below 3 there is no prime."], { lines: [0] });
    else {
      push(2, ["Lúc đầu coi như số nào cũng được", "At first every number may be prime"], ["Chỉ bỏ sẵn <b>0 và 1</b>.", "Only <b>0 and 1</b> are ruled out."], { upto: 2, lines: [1, 2, 3] });
      if (small) {
        let from = 2;
        for (const { i, hit } of rounds) {
          const skipped = Array.from({ length: i - from }, (_, k) => k + from);
          push(2, [`${i} chưa bị gạch: nguyên tố`, `${i} is not crossed out: prime`], skipped.length ? [`${list(skipped)} đã bị gạch nên bỏ qua. Bội của ${i} bắt đầu từ <b>${i} × ${i} = ${i * i}</b>.`, `${list(skipped)} is crossed out already, so skip it. Multiples of ${i} start at <b>${i} × ${i} = ${i * i}</b>.`] : [`Bội của ${i} bắt đầu từ <b>${i} × ${i} = ${i * i}</b>${i > 2 ? `; bội nhỏ hơn đã có số nguyên tố nhỏ hơn gạch` : ""}.`, `Multiples of ${i} start at <b>${i} × ${i} = ${i * i}</b>${i > 2 ? "; the smaller ones were crossed out by smaller primes" : ""}.`], { upto: i, now: i, start: i * i, lines: [4, 5] });
          push(2, [`Gạch các bội của ${i}`, `Cross out the multiples of ${i}`], [`Mới gạch thêm <b>${hit.length}</b> số: ${stop(list(hit))}`, `<b>${hit.length}</b> newly crossed out: ${stop(list(hit))}`], { upto: i + 1, now: i, fresh: i, lines: [6, 7] });
          from = i + 1;
        }
        let e = 2; while (e * e < n) e++;
        push(2, [`${e} × ${e} = ${e * e} ≥ ${n}: dừng`, `${e} × ${e} = ${e * e} ≥ ${n}: stop`], [`Số nào dưới ${n} mà không nguyên tố thì có ước nhỏ hơn ${e}, nên <b>đã bị gạch rồi</b>.`, `Any number below ${n} that is not prime has a divisor below ${e}, so it <b>is crossed out already</b>.`], { upto: n, left: true, lines: [4] });
      } else push(2, [`Gạch bội của ${vi(rounds.length)} số nguyên tố`, `Cross out the multiples of ${en(rounds.length)} primes`], [`Chỉ cần tới ${vi(rounds[rounds.length - 1].i)}, tổng cộng <b>${vi(strikes)}</b> lần gạch.`, `Up to ${en(rounds[rounds.length - 1].i)} is enough, <b>${en(strikes)}</b> strokes in all.`], { lines: [4, 5, 6, 7] });
    }
    push(3, ["Đáp án", "Answer"], [`Còn lại <b>${vi(answer)}</b> số chưa bị gạch.`, `<b>${en(answer)}</b> number${answer === 1 ? " is" : "s are"} left.`], { all: true, done: true, lines: n < 3 ? [0] : [8] });
    push(3, ["Chi phí", "Cost"], [`${n <= 3000 ? `Ở đây là <b>${vi(strikes)}</b> lần gạch thay vì ${vi(tries)} phép chia. ` : ""}Tổng quát <b>O(n log log n)</b>, gần như n.`, `${n <= 3000 ? `Here <b>${en(strikes)}</b> stroke${strikes === 1 ? "" : "s"} instead of ${en(tries)} division${tries === 1 ? "" : "s"}. ` : ""}In general <b>O(n log log n)</b>, almost n.`], { all: true, done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần biết <b>mọi</b> số nguyên tố tới n? Dùng <b>sàng</b>: gạch bội từ p × p, dừng khi p × p vượt n.", "Need <b>all</b> primes up to n? Use a <b>sieve</b>: cross out from p × p, stop when p × p passes n."], { all: true, done: true });
    return { n, small, out: small ? Array.from(out) : [], answer, steps };
  },

  draw(st, g, { n, small, out, answer }) {
    const { W } = g, p = Math.min(44, (W - 8) / 10), s = p - 3, rows = small ? Math.max(1, Math.ceil(n / 10)) : 1;
    if (!small) g.text("big", W / 2, 30, [`0, 1, 2, …, ${String(n - 1).replace(/\B(?=(\d{3})+$)/g, ".")}`, `0, 1, 2, …, ${String(n - 1).replace(/\B(?=(\d{3})+$)/g, ",")}`], { size: 17, bold: true });
    else if (!n) g.text("big", W / 2, 30, ["(không có số nào)", "(no numbers)"], { size: 15, c: "soft" });
    for (let x = 0; x < (small ? n : 0); x++) {
      const X = W / 2 + (x % 10 - 4.5) * p, Y = 10 + s / 2 + Math.floor(x / 10) * p, o = { t: String(x), size: Math.min(17, s * .5), bold: true, r: 6 };
      const gone = x < 2 ? st.upto || st.all : out[x] && (st.all || out[x] < st.upto);   // upto: primes below it have done their crossing out
      if (st.fresh && out[x] === st.fresh) Object.assign(o, { c: "red", fill: "tint" });
      else if (gone) Object.assign(o, { c: "soft", fill: "none", bold: false, ink: "soft" });
      else if (x === st.now) Object.assign(o, { c: "g1", fill: "solid" });
      else if (st.all || st.left || x < st.now) Object.assign(o, { c: "g2", fill: st.all ? "solid" : "tint" });
      else Object.assign(o, { c: "g0", fill: "tint" }, x === st.start && { c: "red", fill: "pane", on: true });
      g.box("x" + x, X, Y, s, s, o);
      if (x > 1 && gone && !st.all) g.line("z" + x, X - s * .36, Y + s * .4, X + s * .36, Y + s * .4, { c: out[x] === st.fresh ? "red" : "soft", w: 2, layer: 2 });
    }
    const y = 10 + rows * p + 26;
    if (st.done) g.box("ans", W / 2, y, 84, 34, { t: [String(answer).replace(/\B(?=(\d{3})+$)/g, "."), String(answer).replace(/\B(?=(\d{3})+$)/g, ",")], size: 18, bold: true, c: "g2", fill: "solid", pop: true });
    g.text("floor", 0, y + 24, "");
  },
};
