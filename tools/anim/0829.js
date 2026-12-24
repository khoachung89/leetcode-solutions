const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 829, Consecutive Numbers Sum. The number is a pile of blocks: for each count k a staircase is taken away and the rest must fill k equal columns. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like stacking blocks into stairs to find every run of consecutive numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [15] },
    nine: { name: ["n = 9", "n = 9"], input: [9] },
    power: { name: ["n = 16, chỉ một cách", "n = 16, one way only"], input: [16] },
  },
  random: () => [3 + Math.floor(Math.random() * 19)],
  code: [
    "count, k = 0, 1",
    ["# bậc thang phải nhỏ hơn n thì mới còn chỗ cho a >= 1", "# the stairs must be below n to leave room for a >= 1"],
    "while k * (k - 1) // 2 < n:",
    "    stairs = k * (k - 1) // 2     # 0 + 1 + ... + (k - 1)",
    ["    rest = n - stairs             # phải bằng k * a", "    rest = n - stairs             # must equal k * a"],
    "    if rest % k == 0:",
    ["        count += 1                # a = rest / k, một cách mới", "        count += 1                # a = rest / k, a new way"],
    "    k += 1",
    "return count",
  ],

  record([n]) {
    const steps = [], tri = (k) => k * (k - 1) / 2, ok = (k) => tri(k) < n && (n - tri(k)) % k === 0, first = (k) => (n - tri(k)) / k, S = (c, w) => `${c} ${w}${c === 1 ? "" : "s"}`;
    const run = (a, k) => k <= 8 ? Array.from({ length: k }, (_, i) => a + i).join(" + ") : `${a} + ${a + 1} + ... + ${a + k - 1}`, sum = (k) => k === 1 ? `${n}` : `${run(first(k), k)}`;
    const ways = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ways: ways.slice(0, 12), ...extra });
    let last = 0;
    while (tri(last + 1) < n) last++;
    let long = 1;
    for (let k = 2; k <= Math.min(last, 8); k++) if (ok(k)) long = k;

    push(0, [`Viết ${n} thành tổng các số liên tiếp`, `Write ${n} as consecutive numbers`], long > 1 ? [`Ví dụ <b>${sum(long)} = ${n}</b>. Mỗi cột là một số, mỗi khối là một đơn vị. Cột sau cao hơn cột trước đúng một khối.`, `For example <b>${sum(long)} = ${n}</b>. Each column is a number, each block is one unit. Every column is exactly one block taller than the one before.`] : [`Các số phải nguyên dương và <b>liền nhau</b>, như 4 + 5 + 6. Mỗi khối dưới đây là một đơn vị của ${n}.`, `The numbers must be positive and <b>consecutive</b>, like 4 + 5 + 6. Each block below is one unit of ${n}.`], { k: long, plain: true });
    push(0, ["Có bao nhiêu cách viết?", "How many ways are there?"], [`Chỉ một số, tức là chính ${n}, <b>cũng tính là một cách</b>. Hãy đếm tất cả các cách.`, `A single number, ${n} itself, <b>also counts as a way</b>. Count all the ways.`], { k: 1, plain: true });

    const starts = [];
    for (let a = 1; a <= Math.min(5, n); a++) { const list = []; let s = 0; for (let x = a; s < n && list.length < 40; x++) { list.push(x); s += x; } starts.push({ list, s }); }
    push(1, ["Thử từng số bắt đầu?", "Try every starting number?"], [`Từ mỗi số đầu, cộng dần tới khi chạm hoặc vượt ${n}. Có ${n} số đầu để thử. Với n = 1 tỉ thì là <b>1 tỉ</b> lần thử, quá lâu.`, `From each start, keep adding until we hit or pass ${n}. There ${n === 1 ? "is" : "are"} ${S(n, "start")} to try. For n = 1 billion that is <b>1 billion</b> tries, far too slow.`], { starts });
    let miss = 0, trick = 0;
    for (let k = 2; k <= Math.min(last, 8); k++) { if (!miss && ok(k) && n % k) miss = k; if (!trick && !ok(k) && n % k === 0) trick = k; }
    push(1, ["Chỉ xét k là ước của n?", "Only try k that divides n?"], miss ? [`Nghe hợp lý, nhưng ${n} không chia hết cho ${miss} mà vẫn có <b>${sum(miss)}</b>. Các số không bằng nhau, nên không chia đều kiểu ấy được.`, `It sounds right, but ${n} is not divisible by ${miss} and still <b>${sum(miss)}</b> works. The numbers are not equal, so they are not equal shares.`] : trick ? [`${n} chia hết cho ${trick}, nhưng <b>không có</b> ${trick} số liên tiếp nào có tổng ${n}. Các số không bằng nhau, nên phải tính cả phần chênh.`, `${n} is divisible by ${trick}, yet <b>no</b> ${trick} consecutive numbers add up to ${n}. The numbers are not equal, so the differences matter.`] : ["Không đúng: 15 không chia hết cho 2 mà vẫn có 7 + 8. Các số không bằng nhau, nên phải tính cả phần chênh.", "That is wrong: 15 is not divisible by 2, yet 7 + 8 works. The numbers are not equal, so the differences matter."], miss ? { k: miss, plain: true } : { k: trick || 1, plain: !trick });

    const demo = long > 1 ? long : 2, room = tri(demo) < n;
    push(2, ["Cố định số lượng k", "Fix how many numbers: k"], [`Có k số, số đầu là a: chúng là a, a + 1, a + 2... Tổng = <b>k × a</b> cộng phần chênh <b>0 + 1 + ... + (k − 1)</b>, giống như một cầu thang đặt trên một hình chữ nhật.`, `With k numbers from a, they are a, a + 1, a + 2... The sum is <b>k × a</b> plus the differences <b>0 + 1 + ... + (k − 1)</b>, like a staircase on top of a rectangle.`], { k: room ? demo : 1, lines: [] });
    push(2, ["Bỏ cầu thang, phần còn lại chia đều", "Remove the stairs, share the rest"], [`Cầu thang (cam) luôn tốn k(k − 1)/2 khối. Phần còn lại phải xếp thành k cột <b>bằng nhau</b>. Chia hết thì được đúng một cách, không thì không có cách nào.`, `The stairs (orange) always take k(k − 1)/2 blocks. The rest must fill k <b>equal</b> columns. If it divides evenly there is exactly one way, otherwise none.`], { k: room ? demo : 1, lines: [0] });

    const chip = () => [{ t: [`Số cách: <strong>${ways.length}</strong>`, `Ways: <strong>${ways.length}</strong>`], c: "red" }];
    let more = 0;
    for (let k = 1; k <= last; k++) {
      const st = tri(k), rest = n - st, left = rest % k;
      if (!left) ways.push({ k, t: sum(k) });
      if (k > 9) { more++; continue; }
      if (!left) push(2, [`k = ${k}: được ${k === 1 ? `chính số ${n}` : sum(k)}`, `k = ${k}: ${k === 1 ? `${n} itself` : sum(k)} works`], k === 1 ? [`Một cột thì không có cầu thang. Cả ${n} khối vào một cột: cách đầu tiên.`, `One column has no stairs. All ${S(n, "block")} go${n === 1 ? "es" : ""} into it: the first way.`] : [`Cầu thang tốn ${st}, còn ${rest}. ${rest} ÷ ${k} = <b>${rest / k}</b>, chia hết. Vậy số đầu là a = ${rest / k}.`, `The stairs take ${st}, leaving ${rest}. ${rest} ÷ ${k} = <b>${rest / k}</b> exactly. So the first number is a = ${rest / k}.`], { k, hit: true, calc: chip(), lines: [2, 3, 4, 5, 6, 7] });
      else push(2, [`k = ${k}: không chia đều được`, `k = ${k}: the rest does not divide`], [`Cầu thang tốn ${st}, còn ${rest}. ${rest} chia ${k} <b>dư ${left}</b>: ${left} khối đỏ không vào cột nào được. Không có cách nào với ${k} số.`, `The stairs take ${st}, leaving ${rest}. ${rest} ÷ ${k} leaves <b>${left} over</b>: the red block${left === 1 ? " fits" : "s fit"} in no column. No way with ${k} numbers.`], { k, calc: chip(), lines: [2, 3, 4, 5, 7] });
    }
    if (more) push(2, [`Làm tiếp tới k = ${last}`, `Carry on to k = ${last}`], [`Các k còn lại làm y hệt, ta đi nhanh. Tổng cộng có <b>${ways.length}</b> cách.`, `The other values of k work the same way, so we skip ahead. There ${ways.length === 1 ? "is" : "are"} <b>${ways.length}</b> in all.`], { k: 1, calc: chip(), lines: [2, 3, 4, 5, 6, 7] });
    else push(2, [`k = ${last + 1}: hết chỗ, dừng`, `k = ${last + 1}: no room left, stop`], [`Riêng cầu thang ${last + 1} cột đã cần ${tri(last + 1)} khối${tri(last + 1) > n ? `, nhiều hơn ${n}` : ", vừa hết sạch"}. Không còn khối nào cho a ≥ 1, và k lớn hơn chỉ tốn thêm.`, `The stairs for ${last + 1} columns alone need ${S(tri(last + 1), "block")}${tri(last + 1) > n ? `, more than ${n}` : ", using all of them"}. Nothing is left for a ≥ 1, and a larger k only needs more.`], { k: last + 1, calc: chip(), lines: [1, 2] });
    const c = ways.length, end = { k: ways.filter((w) => w.k <= 9).pop().k, end: true, hit: true };
    push(3, [`Kết quả: ${c} cách`, `Result: ${S(c, "way")}`], [c === 1 ? `Chỉ có chính số ${n}. Mọi k khác đều để lại khối thừa hoặc hết chỗ.` : `Có <b>${c}</b> cách viết ${n}. Mỗi độ dài k cho nhiều nhất một cách, vì số đầu a đã bị ép sẵn.`, c === 1 ? `Only ${n} itself. Every other k leaves blocks over or runs out of room.` : `There are <b>${c}</b> ways to write ${n}. Each length k gives at most one, because the first number a is forced.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], [`Cầu thang lớn rất nhanh nên k chỉ tới khoảng √(2n): thời gian <b>O(√n)</b>, bộ nhớ <b>O(1)</b>. Ở đây ${last} vòng, với n = 1 tỉ cũng chỉ <b>44 721</b> vòng.`, `The stairs grow fast, so k only reaches about √(2n): <b>O(√n)</b> time and <b>O(1)</b> memory. Here that is ${S(last, "round")}, and for n = 1 billion just <b>44,721</b>.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có hai ẩn, hãy <b>duyệt ẩn có ít giá trị</b> (số lượng k) rồi tính ra ẩn kia (số đầu a) bằng công thức, thay vì dò cả hai.", "With two unknowns, <b>loop over the one with few values</b> (the count k) and compute the other (the first number a) by formula, instead of searching both."], end);
    return { answer: c, steps, n, most: Math.min(c, 5), kmax: Math.min(last + 1, 10) };
  },

  draw(st, g, { n, most, kmax }) {
    const { W } = g, side = W > 640, area = side ? 300 : 225, bh = Math.min(26, area / n), H = side ? Math.min(area, bh * n) : bh * n, bottom = 8 + H, mid = side && st.part > 1 ? Math.max(210, W / 2 - 150) : W / 2, nums = bottom + 15, leg = bottom + 40, listY = side ? 22 : leg + 28;
    if (st.starts) {
      // One row per starting number: add until the sum reaches n.
      const most = Math.max(...st.starts.map((r) => r.list.length)), c = Math.min(side ? 44 : 34, (W - 120) / Math.max(3, most)), x0 = (W - most * c - 110) / 2;
      st.starts.forEach(({ list, s }, r) => {
        const y = 28 + r * (side ? 48 : 44), hit = s === n;
        list.slice(0, 12).forEach((v, i) => g.box(`s${r},${i}`, x0 + (i + .5) * c, y, c - 4, 32, { t: String(v), size: 16, c: hit ? "g0" : i === list.length - 1 ? "red" : "line", on: hit, fill: hit ? "tint" : "pane" }));
        g.text("ss" + r, x0 + most * c + 10, y, hit ? [`= ${s}, đúng`, `= ${s}, a hit`] : [`= ${s}, vượt`, `= ${s}, too big`], { size: 15, c: hit ? "g0" : "red", bold: hit, a: "start" });
      });
      if (n > 5) g.text("sm", W / 2, 28 + 5 * (side ? 48 : 44) - 4, [`... và cứ thế tới số đầu ${n}`, `... and so on up to start ${n}`], { size: 15 });
    } else {
      const k = st.k, stairs = k * (k - 1) / 2, over = stairs >= n, base = over ? 0 : Math.floor((n - stairs) / k), left = over ? 0 : (n - stairs) % k, bw = Math.min(side ? 54 : 42, (side ? 380 : W - 4) / (kmax + 1.4)), x0 = mid - (k * bw) / 2 - (left ? bw * .7 : 0), X = (c) => x0 + (c + .5) * bw, Y = (r) => bottom - (r + .5) * bh;
      let b = 0;
      const put = (x, y, c, fill) => { if (b < n) g.box("b" + b, x, y, bw - 4, bh - 2, { c, fill, r: 3, edge: 1.5 }); else g.box("x" + b, x, y, bw - 4, bh - 2, { c: "red", fill: "none", dash: true, r: 3, edge: 1.5 }); b++; };
      // Stairs first, so the same blocks glide between steps; they sit on the equal columns.
      for (let c = k - 1; c > 0; c--) for (let r = 0; r < c; r++) put(X(c), Y(base + r), st.plain ? "g0" : "g1", st.plain ? "tint" : "solid");
      for (let r = 0; r < base; r++) for (let c = 0; c < k; c++) put(X(c), Y(r), "g0", "tint");
      for (let r = 0; r < left; r++) put(X(k) + bw * .4, Y(r), "red", "solid");
      g.line("ground", x0 - 4, bottom + 1, x0 + k * bw + 4, bottom + 1, { c: "ink", w: 2 });
      for (let c = 0; c < k; c++) g.text("n" + c, X(c), nums, over ? String(c) : left ? "?" : String(base + c), { size: 17, c: st.hit || st.plain ? "ink" : "soft", bold: true });
      if (left) g.text("lf", X(k) + bw * .4, nums, [`thừa ${left}`, `${left} over`], { size: 14, c: "red", bold: true });
      if (!st.plain) {
        const need = over && stairs > n ? stairs - n : 0, words = [[["cầu thang: ", "stairs: "], stairs, "g1"], over ? [["thiếu: ", "missing: "], need, "red"] : [["cột đều: ", "equal: "], `${k} × ${base}`, "g0"]].filter((w) => w[1] || w[2] !== "red"), gap = side ? 150 : 114;
        words.forEach(([w, v, c], i) => g.text("lg" + i, mid + (i - (words.length - 1) / 2) * gap, leg, w.map((x) => x + v), { size: 15, c, bold: true }));
      }
    }
    // The ways found so far.
    const lx = side ? mid + 220 : W / 2;
    if (st.part > 1 && (st.ways.length || side)) {
      if (side) g.text("wh", lx, listY - 4, [`Các cách viết ${n}`, `Ways to write ${n}`], { size: 15, a: "start" });
      st.ways.slice(0, 5).forEach((w, i) => { const now = st.hit && !st.end && w.k === st.k; g.text("w" + w.k, lx, listY + (side ? 28 : 0) + i * (side ? 32 : 22), `${n} = ${w.t}`, { size: side ? 19 : 16, c: now ? "red" : "ink", bold: now || st.end, a: side ? "start" : "middle" }); });
    }
    g.text("floor", 0, side ? leg + 4 : listY + (most - 1) * 22, "");
  },
};
