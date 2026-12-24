const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 780, Reaching Points. The two coordinates are drawn as rods: going forward glues one rod onto the other, going backward cuts the longer rod by the shorter one, many cuts at a time with a modulo. Viewers play, pause, step or scrub, switch language, change speed and try random points.",
  samples: {
    main: { name: ["Tới được", "Reachable"], input: [3, 2, 23, 16] },
    no: { name: ["Không tới được", "Not reachable"], input: [3, 4, 17, 6] },
    big: { name: ["Số rất lớn", "Huge numbers"], input: [35, 13, 455955547, 420098884] },
  },
  random() {
    const pick = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let x = pick(1, 6), y = pick(1, 6);
    const s = [x, y];
    for (let k = pick(3, 6); k; k--) if (Math.random() < .5) x += y; else y += x;
    return Math.random() < .3 ? [...s, x + pick(0, 2), y + pick(1, 2)] : [...s, x, y];
  },
  code: [
    "while tx >= sx and ty >= sy:",
    "    if tx == sx and ty == sy: return True",
    "    if tx > ty:",
    ["        if ty > sy: tx %= ty              # cắt nhiều lần một lượt", "        if ty > sy: tx %= ty              # many cuts at once"],
    ["        else: return (tx - sx) % ty == 0  # ty đã bằng sy", "        else: return (tx - sx) % ty == 0  # ty is already sy"],
    "    elif ty > tx:",
    "        if tx > sx: ty %= tx",
    "        else: return (ty - sy) % tx == 0",
    ["    else: return False                    # hai số bằng nhau", "    else: return False                    # both are equal"],
    ["return False                              # đã tụt dưới xuất phát", "return False                              # fell below the start"],
  ],

  record([sx, sy, tx0, ty0]) {
    const steps = [], f = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, n > 9999 ? "\u00a0" : ""), P = (x, y) => `(${f(x)},\u00a0${f(y)})`, S = P(sx, sy), T = P(tx0, ty0);
    const chain = [[tx0, ty0]];
    // A rod is a list of pieces [length, colour, how many copies, state].
    const push = (part, title, text, extra = {}) => { const st = { part, title, text, x: tx0, y: ty0, chain: [...chain], ...extra }; st.xs ??= [[st.x, "g0"]]; st.ys ??= [[st.y, "g1"]]; st.max ??= Math.max(st.x, st.y, sx, sy); steps.push(st); };

    /* 1. the problem */
    push(0, ["Đi từ điểm này tới điểm kia", "From one point to another"], [`Vẽ điểm (x, y) thành hai thanh. Bắt đầu từ <b>${S}</b>, vạch xanh trên hình, có biến thành <b>${T}</b> được không?`, `Draw a point (x, y) as two rods. Starting from <b>${S}</b>, the green marks, can we turn it into <b>${T}</b>?`]);
    const top = Math.max(sx + sy, 1);
    push(0, ["Cách 1: x thành x + y", "Move 1: x becomes x + y"], [`Gắn thêm một đoạn dài bằng thanh y vào thanh x: ${S} thành ${P(sx + sy, sy)}.`, `Glue a piece as long as rod y onto rod x: ${S} becomes ${P(sx + sy, sy)}.`], { x: sx + sy, y: sy, xs: [[sx, "g0"], [sy, "g1", 1, "add"]], max: top, chain: [] });
    push(0, ["Cách 2: y thành x + y", "Move 2: y becomes x + y"], [`Hoặc gắn một đoạn dài bằng x vào thanh y: ${S} thành ${P(sx, sx + sy)}. Lặp bao nhiêu lần cũng được. Trả về <b>true</b> nếu tới được đích.`, `Or glue a piece as long as x onto rod y: ${S} becomes ${P(sx, sx + sy)}. Repeat as often as you like. Return <b>true</b> if the target can be reached.`], { x: sx, y: sx + sy, ys: [[sy, "g1"], [sx, "g0", 1, "add"]], max: top, chain: [] });

    /* 2. the trap */
    let seen = 0;
    const stack = [[sx, sy]];
    while (stack.length && seen <= 10000) { const [x, y] = stack.pop(); if (x > tx0 || y > ty0) continue; seen++; stack.push([x + y, y], [x, x + y]); }
    const levels = [[[sx, sy]]];
    for (let k = 0; k < 3; k++) levels.push(levels[k].flatMap(([x, y]) => [[x + y, y], [x, x + y]]));
    const tree = { tree: levels.map((row) => row.map(([x, y]) => ({ t: P(x, y), out: x > tx0 || y > ty0, hit: x === tx0 && y === ty0 }))) };
    push(1, ["Thử đi tới từ điểm xuất phát?", "Try going forward?"], ["Mỗi điểm rẽ thành hai: cộng y vào x, hoặc cộng x vào y. Không có gì cho biết nhánh nào dẫn tới đích.", "Every point splits in two: add y to x, or add x to y. Nothing tells us which branch leads to the target."], tree);
    push(1, ["Cây này phình quá nhanh", "The tree grows too fast"], [`Mỗi tầng gấp đôi: sau 30 bước là hơn <b>một tỉ</b> điểm. ${seen > 10000 ? "Với đích này, hơn <b>10 000</b> điểm chưa vượt đích, đếm chưa hết." : seen ? `Đích nhỏ như ở đây đã có <b>${seen}</b> điểm chưa vượt đích.` : "Ở đây điểm xuất phát đã vượt đích ngay."}`,
      `Each level doubles: after 30 moves there are over <b>a billion</b> points. ${seen > 10000 ? "For this target, more than <b>10 000</b> points are not past it yet, and we stopped counting." : seen ? `Even this small target leaves <b>${seen}</b> point${seen > 1 ? "s" : ""} not past it.` : "Here the start is already past the target."}`], { ...tree, count: true });

    /* 3. the solution */
    let x = tx0, y = ty0, answer = null;
    // The longer rod, seen as what is left plus the copies of the shorter one.
    const cut = (left, state) => x > y ? { xs: [[x % y, "g0", 1, left], [y, "g1", Math.floor(x / y), state]] } : { ys: [[y % x, "g1", 1, left], [x, "g0", Math.floor(y / x), state]] };
    const longer = x > y ? "x" : "y", shorter = x > y ? "y" : "x", big = Math.max(x, y), small = Math.min(x, y);
    const same = x === y || (x === sx && y === sy);
    push(2, ["Đi lùi thì chỉ có một đường", "Going back, there is only one way"], same ? ["Đi lùi từ đích: thanh <b>dài hơn</b> phải vừa được gắn thêm đoạn bằng thanh ngắn. Vậy điểm liền trước là duy nhất, khỏi phải đoán.", "Go back from the target: the <b>longer</b> rod must be the one that was just extended by the shorter. So the previous point is unique, no guessing."]
      : [`Các thanh luôn dài hơn 0. Mà ${longer} dài hơn ${shorter}, nên bước cuối <b>chắc chắn</b> đã gắn ${shorter} vào ${longer}. Bỏ đoạn ấy đi là ra điểm liền trước, khỏi phải đoán.`, `Rods are always longer than 0. Since ${longer} is longer than ${shorter}, the last move <b>must</b> have glued ${shorter} onto ${longer}. Take that piece off to get the previous point, no guessing.`], same ? {} : x > y ? { xs: [[x - y, "g0"], [y, "g1", 1, "cut"]] } : { ys: [[y - x, "g1"], [x, "g0", 1, "cut"]] });
    const times = Math.floor(big / small);
    push(2, ["Cắt nhiều lần là một phép chia lấy dư", "Many cuts are one modulo"], [`Lùi từng bước vẫn chậm: từ (10⁹, 1) về (1, 1) phải trừ 999 999 999 lần. Cắt đến khi không cắt được nữa chính là lấy <b>số dư</b>, như thuật toán Euclid.`, `Stepping back one by one is still slow: from (10⁹, 1) to (1, 1) takes 999 999 999 subtractions. Cutting until no more fits is just the <b>remainder</b>, as in Euclid's algorithm.`], x === y ? {} : { ...cut(undefined, "cut"), lines: [3, 6], times });

    let round = 0;
    while (x >= sx && y >= sy) {
      if (x === sx && y === sy) { push(2, ["Trùng điểm xuất phát!", "Back at the start!"], [`Hai thanh khớp đúng hai vạch: đang ở <b>${S}</b>. Đi xuôi lại các bước này là tới đích.`, `Both rods match their marks: we are at <b>${S}</b>. Play these moves forward and we reach the target.`], { x, y, lines: [0, 1], win: true }); answer = true; break; }
      if (x === y) { push(2, ["Hai thanh bằng nhau", "The rods are equal"], [`${P(x, y)} không phải điểm xuất phát, và cũng <b>không có điểm nào đứng trước</b>: trừ đi thì một thanh dài 0. Không tới được.`, `${P(x, y)} is not the start, and it has <b>no previous point</b>: subtracting would leave a rod of length 0. Not reachable.`], { x, y, lines: [0, 1, 8], fail: true }); answer = false; break; }
      const onX = x > y, L = onX ? "x" : "y", M = onX ? "y" : "x", b = onX ? x : y, a = onX ? y : x, stop = onX ? sy : sx, from = onX ? sx : sy, line = onX ? [0, 1, 2] : [0, 1, 5];
      if (a === stop) {
        const gap = b - from, k = Math.floor(gap / a), rest = gap % a, ok = rest === 0, cols = onX ? ["g0", "g1"] : ["g1", "g0"];
        push(2, [`${M} đã về đúng ${f(a)}`, `${M} is already ${f(a)}`], [`Thanh ${M} không được ngắn thêm nữa, nên chỉ còn cắt ${L}, mỗi lần ${f(a)}. Cần cắt từ ${f(b)} xuống <b>đúng ${f(from)}</b>.`, `Rod ${M} must not get any shorter, so only ${L} can still be cut, ${f(a)} at a time. It has to go from ${f(b)} to <b>exactly ${f(from)}</b>.`], { x, y, lines: [...line, onX ? 4 : 7] });
        const segs = [[from, cols[0]], ...(k ? [[a, cols[1], k, "cut"]] : []), ...(rest ? [[rest, "red", 1, "rest"]] : [])];
        push(2, ok ? ["Chia hết: tới được", "It divides evenly: reachable"] : ["Không chia hết: không tới được", "It does not divide: not reachable"], ok ? [`Phần thừa ${f(b)} − ${f(from)} = ${f(gap)} chia được đúng <b>${f(k)} đoạn</b> dài ${f(a)}. Cắt hết là về ${S}.`, `The extra ${f(b)} − ${f(from)} = ${f(gap)} splits into exactly <b>${f(k)} piece${k > 1 ? "s" : ""}</b> of ${f(a)}. Cut ${k > 1 ? "them" : "it"} off and we are at ${S}.`]
          : [`Phần thừa ${f(b)} − ${f(from)} = ${f(gap)} chia cho ${f(a)} còn dư <b>${f(rest)}</b>. Cắt kiểu gì cũng trượt qua vạch ${f(from)}.`, `The extra ${f(b)} − ${f(from)} = ${f(gap)} leaves <b>${f(rest)}</b> when divided by ${f(a)}. The cuts always miss the mark at ${f(from)}.`],
          { x, y, [onX ? "xs" : "ys"]: segs, lines: [onX ? 4 : 7], win: ok, fail: !ok, calc: [{ c: ok ? "g2" : "red", t: `(${f(b)} − ${f(from)}) % ${f(a)} = <strong>${f(rest)}</strong>` }] });
        answer = ok;
        break;
      }
      const k = Math.floor(b / a), rest = b % a, was = { x, y, max: Math.max(x, y, sx, sy) }, lines = [...line, onX ? 3 : 6];
      const quick = round > 2;
      if (!quick) push(2, [`${L} dài hơn, cắt bằng ${M}`, `${L} is longer, cut it by ${M}`], [`Trong ${f(b)} có <b>${f(k)} đoạn</b> dài ${f(a)}.${!round ? ` Thanh ${M} còn dài hơn vạch xuất phát nên phải ngắn thêm, mà muốn vậy ${L} phải ngắn hơn ${M} đã. Cứ cắt hết.` : " Cắt hết một lượt."}`, `${f(b)} holds <b>${f(k)} piece${k > 1 ? "s" : ""}</b> of ${f(a)}.${!round ? ` Rod ${M} is still past its start mark, so it must shrink too, and for that ${L} first has to become shorter than ${M}. Cut everything.` : ` Cut ${k > 1 ? "them all at once" : "it off"}.`}`], { ...was, ...cut(undefined, "cut"), lines });
      const after = cut(undefined, "gone");
      if (onX) x = rest; else y = rest;
      chain.push([x, y]);
      push(2, [`${L} còn ${f(rest)}`, `${L} is now ${f(rest)}`], rest && quick ? [`Vẫn thế: ${L} dài hơn, cắt <b>${f(k)} đoạn</b> dài ${f(a)}${k > 1 ? " một lượt" : ""}. Giờ đứng ở ${P(x, y)}.`, `Same again: ${L} is longer, so cut <b>${f(k)} piece${k > 1 ? "s" : ""}</b> of ${f(a)}${k > 1 ? " at once" : ""}. Now we stand at ${P(x, y)}.`] : rest ? [`${f(b)} % ${f(a)} = <b>${f(rest)}</b>. Đã lùi ${f(k)} bước, giờ đứng ở ${P(x, y)}.`, `${f(b)} % ${f(a)} = <b>${f(rest)}</b>. That was ${f(k)} step${k > 1 ? "s" : ""} back, and now we stand at ${P(x, y)}.`] : [`${f(b)} chia hết cho ${f(a)} nên không còn gì. Thanh dài 0 thì không thể là một điểm hợp lệ.`, `${f(b)} is a multiple of ${f(a)}, so nothing is left. A rod of length 0 cannot be a valid point.`], { ...was, x, y, ...after, lines, calc: [{ c: onX ? "g0" : "g1", t: `${f(b)} % ${f(a)} = <strong>${f(rest)}</strong>` }] });
      round++;
    }
    if (answer === null) {
      answer = false;
      const low = x < sx ? "x" : "y", now = x < sx ? x : y, need = x < sx ? sx : sy;
      push(2, ["Đã ngắn hơn điểm xuất phát", "Shorter than the start"], [`${low} = ${f(now)}, nhỏ hơn vạch xuất phát ${f(need)}. Đi lùi chỉ làm các thanh ngắn thêm, nên <b>không bao giờ</b> về được ${S}.`, `${low} = ${f(now)}, below its start mark ${f(need)}. Going back only shortens the rods, so we can <b>never</b> get to ${S}.`], { x, y, lines: [0, 9], fail: true });
    }

    /* 4. the result */
    const end = { x: tx0, y: ty0 };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer && S === T ? ["Đích chính là điểm xuất phát, không cần bước nào.", "The target is the start itself, so no move is needed."] : answer ? [`Có đường đi từ ${S} tới ${T}, và đó là đường duy nhất.`, `There is a way from ${S} to ${T}, and it is the only one.`] : [`Đường lùi từ ${T} là duy nhất, và nó không đi qua ${S}. Nên đáp án là <b>false</b>.`, `The way back from ${T} is unique, and it does not pass through ${S}. So the answer is <b>false</b>.`], end);
    push(3, ["Chi phí", "Cost"], ["Lấy số dư thì số lớn giảm hơn một nửa mỗi lần, nên chỉ mất <b>O(log max(tx, ty))</b> vòng, y như Euclid. Bộ nhớ O(1).", "Each remainder more than halves the larger number, so it takes only <b>O(log max(tx, ty))</b> rounds, just like Euclid. O(1) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đi xuôi rẽ nhiều nhánh thì thử <b>đi ngược từ đích</b>. Trừ lặp đi lặp lại cùng một số thì thay bằng <b>phép chia lấy dư</b>.", "When going forward branches, try <b>going back from the target</b>. When you subtract the same number again and again, use a <b>modulo</b>."], end);
    return { sx, sy, f, answer, steps };
  },

  draw(st, g, { sx, sy, f }) {
    const { W } = g, side = W >= 640;
    if (st.tree) {
      const rows = st.tree.slice(0, side ? 4 : 3), gapY = side ? 68 : 82, bw = Math.min(side ? 118 : 84, W / rows[rows.length - 1].length - 8), at = (k, i) => [W * (i + .5) / 2 ** k, 26 + k * gapY];
      rows.forEach((row, k) => row.forEach((p, i) => {
        const [x, y] = at(k, i);
        if (k) { const [px, py] = at(k - 1, i >> 1); g.line(`l${k}-${i}`, px, py + 17, x, y - 18, { arrow: true, c: i % 2 ? "g1" : "g0", dim: p.out }); }
        if (k === 1) g.text("m" + i, W / 2 + (i ? 1 : -1) * (W / 8 + (side ? 110 : 58)), 26 + gapY / 2 - (side ? 12 : 4), i ? "y = x + y" : "x = x + y", { size: 14, c: i ? "g1" : "g0", bold: true });
        g.box(`p${k}-${i}`, x, y, bw, 32, { t: p.t, size: 14, c: p.hit ? "g2" : p.out ? "soft" : k ? "line" : "g2", on: p.hit || !k, fill: "pane", dash: p.out, dim: p.out && .55 });
      }));
      let y = 26 + (rows.length - 1) * gapY + 34;
      if (rows.some((r) => r.some((p) => p.out))) g.text("out", W / 2, y, ["nét đứt: đã vượt quá đích", "dashed: already past the target"], { size: 14 });
      y += 30;
      if (st.count) [1, 2, 4, 8, 16, 32].forEach((n, k) => { const u = Math.min(W, 560) / 34, x = W / 2 - Math.min(W, 560) / 2 + 40; g.text("cl" + k, x - 10, y + k * 16, k, { size: 13, a: "end" }); g.box("cb" + k, x + n * u * .84 / 2, y + k * 16, n * u * .84, 11, { c: "red", fill: "solid", edge: 0, r: 2 }); });
      if (st.count) g.text("cc", W / 2, y + 106, ["số điểm ở mỗi tầng: 1, 2, 4, 8, 16, 32…", "points on each level: 1, 2, 4, 8, 16, 32…"], { size: 14, c: "red", bold: true });
      g.text("floor", 0, y + 110, "");
      return;
    }

    const x0 = side ? 40 : 24, len = W - x0 - (side ? 40 : 8), H = side ? 48 : 40, U = (v) => len * v / st.max, tag = st.win ? "g2" : st.fail ? "red" : "soft";
    const rod = (name, v, segs, start, yy) => {
      const c = name === "x" ? "g0" : "g1";
      g.text(name + "n", x0 - 14, yy, name, { size: 20, c, bold: true });
      g.text(name + "v", x0, yy - H / 2 - 13, `${name} = ${f(v)}`, { size: 16, c, bold: true, a: "start" });
      g.box(name + "bed", x0 + len / 2, yy, len, H, { fill: "none", dash: true, layer: 0, r: 4 });
      let at = 0;
      segs.forEach(([size, col, many = 1, state], q) => {
        if (!size) return;
        const loose = state === "cut" || state === "gone" || state === "add" || state === "rest", split = many <= Math.floor(U(size * many) / 6) && many <= 40, n = split ? many : 1, one = split ? size : size * many;
        for (let i = 0; i < n; i++) {
          const w = Math.max(2, U(one)), words = split ? f(size) : `${f(many)} × ${f(size)}`, px = x0 + U(at) + w / 2;
          g.box(`${name}${q}-${i}`, px, yy, Math.max(2, w - (w > 8 ? 2 : 0)), H - 4, { t: words.length * 9 + 6 < w ? words : "", size: 16, c: col, fill: state === "gone" ? "none" : loose ? "tint" : "solid", dash: loose, edge: 2, r: 4, dim: state === "gone" && .5 });
          at += one;
        }
        if (state) {
          const w = U(size * many), mid = x0 + U(at) - w / 2, words = { cut: many > 1 ? [`${f(many)} đoạn cắt được`, `${f(many)} pieces to cut`] : ["đoạn cắt được", "a piece to cut"], gone: ["đã cắt bỏ", "cut off"], add: ["đoạn gắn thêm", "glued on"], rest: [`dư ${f(size)}`, `${f(size)} left over`] }[state], half = Math.max(...words.map((s) => s.length)) * 4 + 2;
          // On the right half, above the rod, clear of the name of the rod.
          const tx = Math.max(x0 + 24 + (f(v).length + 4) * 10 + half, Math.min(W - half - 2, mid));
          if (state !== "cut" || !segs.some((s) => s[3] === "rest")) g.text(name + "s" + q, tx, yy - H / 2 - 13, words, { size: 14, c: state === "gone" ? "soft" : state === "rest" ? "red" : col, bold: state !== "gone" });
        }
      });
      // Where this rod stood at the start.
      const mx = x0 + U(start), text = `${name === "x" ? "sx" : "sy"} = ${f(start)}`, half = text.length * 4 + 4;
      g.line(name + "mark", mx, yy + H / 2 - 9, mx, yy + H / 2 + 8, { c: "g2", w: 4, layer: 2 });
      g.text(name + "ml", Math.max(half, Math.min(W - half, mx)), yy + H / 2 + 19, text, { size: 14, c: "g2", bold: true });
    };
    const y1 = side ? 62 : 54, y2 = y1 + H + (side ? 76 : 74);
    rod("x", st.x, st.xs, sx, y1);
    rod("y", st.y, st.ys, sy, y2);
    const low = y2 + H / 2 + 50;
    if (st.chain.length > 1) {
      // The points passed on the way back, newest last.
      const words = st.chain.map(([a, b]) => `(${f(a)}, ${f(b)})`), wide = words.map((s) => s.length * 8 + 14);
      let first = words.length, total = 0;
      while (first && total + wide[first - 1] + 26 < W - 40 && words.length - first < (side ? 6 : 4)) total += wide[--first] + 26;
      let x = (W - total + 26) / 2 + (first ? 12 : 0);
      g.text("ct", W / 2, low, ["các điểm khi đi lùi", "points on the way back"], { size: 14 });
      if (first) g.text("dots", x - 16, low + 28, "…", { size: 16 });
      for (let k = first; k < words.length; k++) {
        const last = k === words.length - 1;
        g.box("way" + k, x + wide[k] / 2, low + 28, wide[k], 30, { t: words[k], size: 14, c: last ? "red" : "line", on: last });
        if (!last) g.line("wa" + k, x + wide[k] + 3, low + 28, x + wide[k] + 23, low + 28, { arrow: true });
        x += wide[k] + 26;
      }
    }
    if (st.win || st.fail) g.text("verdict", W / 2, low + 64, st.win ? ["về đúng điểm xuất phát", "exactly the starting point"] : ["không về được điểm xuất phát", "cannot get back to the start"], { size: 16, c: tag, bold: true });
    g.text("floor", 0, low + 66, "");
  },
};
