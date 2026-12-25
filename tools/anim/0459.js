const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 459, Repeated Substring Pattern. The KMP prefix table gives the longest border, and what the border leaves uncovered is the repeating block. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a KMP prefix function visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcabcabc"] },
    near: { name: ["Suýt đúng", "Almost"], input: ["abcabcab"] },
    fall: { name: ["Phải lùi lại", "With a fallback"], input: ["abaababaab"] },
  },
  random() {
    const f = (m) => Array.from({ length: m }, () => "ab"[Math.floor(Math.random() * 2)]).join("");
    return [Math.random() < .5 ? f(1 + Math.floor(Math.random() * 3)).repeat(2 + Math.floor(Math.random() * 2)) : f(2 + Math.floor(Math.random() * 7))];
  },
  code: [
    "n, pi = len(s), [0] * len(s)",
    "for i in range(1, n):",
    "    k = pi[i - 1]",
    "    while k > 0 and s[i] != s[k]:",
    "        k = pi[k - 1]",
    "    if s[i] == s[k]: k += 1",
    "    pi[i] = k",
    "border = pi[-1]",
    "return border > 0 and n % (n - border) == 0",
  ],

  record([s]) {
    const n = s.length, pi = [0], steps = [];
    let block = 0;
    for (let d = 1; d < n && !block; d++) if (n % d === 0 && s.slice(0, d).repeat(n / d) === s) block = d;
    const plain = block > 0, push = (part, title, text, extra = {}) => steps.push({ part, title, text, pi: [...pi], ...extra }), one = s.slice(0, block);

    push(0, ["Chuỗi có phải một đoạn lặp lại?", "Is the string one block repeated?"], ["Đoạn đó phải lặp lại <b>từ hai lần trở lên</b> và phủ kín cả chuỗi.", "The block must repeat <b>at least twice</b> and cover the whole string."]);
    push(0, plain ? ["Ở đây là có", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], plain ? [`<b>${one}</b> lặp lại ${n / block} lần.`, `<b>${one}</b>, ${n / block} times.`] : ["Không có đoạn nào ghép vừa khít.", "No block fits exactly."], { block: block || undefined });
    push(1, ["Thử mọi độ dài?", "Try every length?"], ["Với mỗi ước của n, so lại cả chuỗi: chạy được, nhưng chậm hơn. Có cách <b>chỉ đọc một lượt</b>.", "For each divisor of n, compare the whole string: it works, but is slower. There is a way with <b>a single read</b>."]);
    push(1, ["Phần đầu trùng với phần cuối", "A beginning that is also an ending"], ["Nếu chuỗi là các khối lặp lại, <b>bỏ khối đầu</b> hay <b>bỏ khối cuối</b> thì còn lại y như nhau. Phần trùng đó gọi là <b>viền</b>.", "If the string is repeated blocks, dropping <b>the first</b> or <b>the last</b> leaves the same text. That shared part is called the <b>border</b>."], plain ? { border: n - block } : {});

    push(2, ["pi[0] = 0", "pi[0] = 0"], ["pi[i] là độ dài viền dài nhất của <b>phần chuỗi tới vị trí i</b>. Một chữ thì chưa có viền.", "pi[i] is the longest border of <b>the text up to position i</b>. One letter has none."], { table: true, lines: [0] });
    for (let i = 1; i < n; i++) {
      let k = pi[i - 1];
      const first = k, tried = [];
      while (k > 0 && s[i] !== s[k]) { tried.push(k); k = pi[k - 1]; }
      const hit = s[i] === s[k], at = k;
      if (hit) k++;
      pi.push(k);
      const back = tried.length ? [`Vị trí ${first} là “${s[first]}”, không khớp nên <b>lùi về ${at}</b>. `, `Position ${first} holds “${s[first]}”, no match, so <b>fall back to ${at}</b>. `] : ["", ""];
      push(2, [`Vị trí ${i}: pi = ${k}`, `Position ${i}: pi = ${k}`], hit ? [`${back[0]}“${s[i]}” khớp với vị trí ${at}: viền dài <b>${k}</b>.`, `${back[1]}“${s[i]}” matches position ${at}: the border is <b>${k}</b> long.`] : [`${back[0]}“${s[i]}” khác chữ đầu “${s[0]}”: <b>không có viền</b>.`, `${back[1]}“${s[i]}” differs from the first letter “${s[0]}”: <b>no border</b>.`], { table: true, i, at, hit, lines: [1, 2, ...(tried.length ? [3, 4] : []), 5, 6] });
    }
    const border = pi[n - 1], d = n - border, answer = border > 0 && n % d === 0;
    if (answer !== plain) throw new Error("recorded run differs from trying every block");
    push(2, border ? [`Viền ${border}, còn lại ${d}`, `Border ${border}, leaving ${d}`] : ["Cả chuỗi không có viền", "The whole string has no border"], !border ? ["Vậy không có gì lặp lại.", "So nothing repeats."] : answer ? [`Khối dài ${n} − ${border} = <b>${d}</b>, và ${n} chia hết cho ${d}: <b>${n / d} khối vừa khít</b>.`, `The block is ${n} − ${border} = <b>${d}</b> long, and ${d} divides ${n}: <b>${n / d} blocks fit exactly</b>.`] : [`Khối dài ${n} − ${border} = <b>${d}</b>, nhưng ${n} <b>không chia hết</b> cho ${d}: khối cuối bị cụt.`, `The block would be ${n} − ${border} = <b>${d}</b> long, but ${d} <b>does not divide</b> ${n}: the last one is cut short.`], { table: true, border: border || undefined, block: border ? d : undefined, bad: !answer, lines: [7, 8] });

    const end = { table: true, block: answer ? d : undefined };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Tổng số lần lùi không vượt quá số lần tiến: thời gian <b>O(n)</b>. Bảng pi: bộ nhớ <b>O(n)</b>.", "Fallbacks never outnumber advances: <b>O(n)</b> time. The pi table: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>n − viền dài nhất</b> là chu kỳ ngắn nhất của chuỗi. Mẹo một dòng: tìm s trong (s + s) sau khi bỏ chữ đầu và chữ cuối.", "<b>n − longest border</b> is the shortest period. A one-line trick: look for s in (s + s) without its first and last letters."], end);
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, pitch = Math.min(58, (W - 10) / Math.max(n, 4)), c = Math.min(46, pitch - 3), y = 76, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, tones = ["g0", "g1"];
    [...s].forEach((ch, k) => {
      const inBlock = st.block !== undefined, now = st.i === k, mate = st.at === k && st.i !== undefined, tone = now || mate ? st.hit ? "g2" : "red" : inBlock ? st.bad && k >= Math.floor(n / st.block) * st.block ? "red" : tones[Math.floor(k / st.block) % 2] : "line";
      g.box("c" + k, X(k), y, c, c, { t: ch, size: c * .5, c: tone, fill: inBlock || now || mate ? "tint" : "pane", on: now || mate, dim: st.i < k && .5 });
    });
    if (st.i !== undefined && st.at !== st.i) g.line("cmp", X(st.i), y - c / 2 - 5, X(st.at), y - c / 2 - 5, { bend: -Math.min(40, 12 + (st.i - st.at) * 6), arrow: true, c: st.hit ? "g2" : "red" });
    // The border drawn twice: once from the left end, once from the right end.
    if (st.border) [[0, st.border - 1, y - c / 2 - 12, "top"], [n - st.border, n - 1, y - c / 2 - 24, "bot"]].forEach(([a, b, yy, key]) => g.line("bo" + key, X(a) - c / 2, yy, X(b) + c / 2, yy, { c: "g3", w: 5 }));
    if (st.table) st.pi.forEach((v, k) => g.box("p" + k, X(k), y + c / 2 + 36, c, Math.min(34, c), { t: String(v), size: Math.min(17, c * .5), c: v ? "g3" : "line", fill: v ? "tint" : "pane", on: st.i === k }));
    if (st.table) g.text("pl", W / 2, y + c / 2 + 70, ["pi: độ dài viền", "pi: border lengths"], { size: 15, c: "g3" });
    g.text("floor", 0, y + c / 2 + 82, "");
  },
};
