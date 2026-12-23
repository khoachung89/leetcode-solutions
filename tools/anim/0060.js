const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 60, Permutation Sequence. The sorted list of permutations is drawn as a bar cut into equal blocks, and the picture zooms into the block that holds position k until one permutation is left. Viewers play, pause, step or scrub, switch language, change speed and try other inputs. It reads like a factorial number system visualizer.",
  samples: {
    main: { name: ["Ví dụ chính: n = 4, k = 9", "Main example: n = 4, k = 9"], input: [4, 9] },
    big: { name: ["n = 9, k = 200000", "n = 9, k = 200000"], input: [9, 200000] },
    small: { name: ["n = 3, k = 3", "n = 3, k = 3"], input: [3, 3] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 6);
    let f = 1;
    for (let i = 2; i <= n; i++) f *= i;
    return [n, 1 + Math.floor(Math.random() * f)];
  },
  code: [
    'digits = ["1", "2", ..., str(n)]',
    ["fact = [0!, 1!, ..., (n-1)!]", "fact = [0!, 1!, ..., (n-1)!]"],
    ["k -= 1  # đếm từ 0", "k -= 1  # count from 0"],
    "result = []",
    "for pos in range(n - 1, -1, -1):",
    ["    # mỗi khối có pos! hoán vị", "    # each block holds pos! permutations"],
    "    index, k = divmod(k, fact[pos])",
    "    result.append(digits.pop(index))",
    'return "".join(result)',
  ],

  record([n, k]) {
    const steps = [], fact = [1];
    for (let i = 1; i <= n; i++) fact[i] = fact[i - 1] * i;
    const vi = (x) => x.toLocaleString("vi"), en = (x) => x.toLocaleString("en"), total = fact[n];
    // Sorted permutations by plain stepping: a few for the picture, all of them to verify a small run.
    const next = (a) => {
      const b = [...a];
      let i = b.length - 2, j = b.length - 1;
      while (i >= 0 && b[i] > b[i + 1]) i--;
      if (i < 0) return null;
      while (b[j] < b[i]) j--;
      [b[i], b[j]] = [b[j], b[i]];
      return [...b.slice(0, i + 1), ...b.slice(i + 1).reverse()];
    };
    const list = [], keep = total <= 24 ? 24 : 12;
    let walk = Array.from({ length: n }, (_, i) => i + 1);
    for (let i = 0; walk && i < Math.max(keep, total <= 5040 ? k : 0); i++) { list.push(walk.join("")); walk = next(walk); }

    // The real run.
    const levels = [], digits = Array.from({ length: n }, (_, i) => String(i + 1));
    let rank = k - 1, answer = "";
    for (let pos = n - 1; pos >= 0; pos--) {
      const size = fact[pos], index = Math.floor(rank / size), left = rank % size;
      levels.push({ digits: [...digits], size, index, rank, left });
      answer += digits.splice(index, 1)[0];
      rank = left;
    }
    if (total <= 5040 && list[k - 1] !== answer) throw new Error("recorded run differs from stepping through the list");

    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const many = n > 1, block = fact[n - 1], one = (x) => x === 1 ? "" : "s";
    push(0, ["Xếp mọi hoán vị theo thứ tự", "All orders, sorted"], [`Các chữ số 1 tới ${n} có n! = <b>${vi(total)}</b> cách sắp thứ tự. Xếp chúng từ nhỏ tới lớn như trong từ điển.`, `The digits 1 to ${n} have n! = <b>${en(total)}</b> order${one(total)}. Sort them from small to large, as in a dictionary.`], { list: true });
    push(0, [`Hoán vị thứ ${vi(k)} là gì?`, `Which one is number ${en(k)}?`], [`Đếm từ 1, hoán vị ở vị trí k = ${vi(k)} là <b>${answer}</b>. Ta cần tìm nó mà không phải viết cả danh sách.`, `Counting from 1, the one at position k = ${en(k)} is <b>${answer}</b>. We want it without writing the whole list.`], { list: true, target: true });

    push(1, ["Cách dễ nghĩ: đi từng cái một", "The obvious way: one after another"], [`Bắt đầu từ ${list[0]}, lần lượt sinh hoán vị kế tiếp. Phải đi qua <b>${vi(k)}</b> hoán vị. Với n = 9 có thể tới 362.880.`, `Start at ${list[0]} and keep making the next permutation. That visits <b>${en(k)}</b> of them. With n = 9 it can be 362,880.`], { list: true, target: true, walked: true });
    push(1, ["Danh sách chia thành khối đều nhau", "The list falls into equal blocks"], !many ? ["Với n = 1 chỉ có một khối, một hoán vị. Với n lớn hơn, mỗi chữ số đầu cho một khối <b>dài bằng nhau</b>.", "With n = 1 there is one block of one. For larger n, each first digit gives a block of the <b>same length</b>."]
      : k > block ? [`${vi(block)} hoán vị đầu tiên đều bắt đầu bằng 1. Vị trí ${vi(k)} nằm ngoài khối đó, nên đi qua từng cái là <b>phí công</b>: nhảy cả khối là được.`, `The first ${en(block)} all start with 1. Position ${en(k)} lies beyond that block, so walking through it is <b>wasted work</b>: jump over it whole.`]
      : [`${vi(block)} hoán vị đầu tiên đều bắt đầu bằng 1, và vị trí ${vi(k)} nằm trong đó. Vậy <b>chữ số đầu là 1</b>, khỏi cần nhìn các khối khác.`, `The first ${en(block)} all start with 1, and position ${en(k)} is among them. So <b>the first digit is 1</b>, with no look at the other blocks.`], { list: true, target: true, blocks: true });

    push(2, ["Đếm lại từ 0", "Count from 0"], [`Đổi vị trí ${vi(k)} thành <b>hạng ${vi(k - 1)}</b>: có ${vi(k - 1)} hoán vị đứng trước nó. Nhờ vậy phép chia cho ra đúng chỉ số của khối.`, `Turn position ${en(k)} into <b>rank ${en(k - 1)}</b>: ${en(k - 1)} permutation${k === 2 ? " comes" : "s come"} before it. Then a division gives the block index directly.`], { level: 0, ask: true, lines: [0, 1, 2, 3] });
    levels.forEach((v, L) => {
      const d = v.digits[v.index], m = v.digits.length;
      if (m === 1) { push(2, [`Chỉ còn chữ số ${d}`, `Only ${d} is left`], ["Khối cuối cùng chỉ chứa một hoán vị. Chữ số còn lại vào chỗ cuối.", "The last block holds a single permutation. The remaining digit takes the last place."], { level: L, done: true, lines: [4, 6, 7] }); return; }
      push(2, [`${vi(v.rank)} : ${vi(v.size)} được ${v.index}, dư ${vi(v.left)}`, `${en(v.rank)} ÷ ${en(v.size)} = ${v.index}, remainder ${en(v.left)}`], [`Còn ${m} chữ số nên có ${m} khối, mỗi khối ${m - 1}! = ${vi(v.size)}. ${v.index ? `Nhảy qua <b>${v.index} khối</b>, vào khối có chỉ số ${v.index}.` : "Hạng nằm ngay trong <b>khối đầu</b>, chỉ số 0."}`, `${m} digits left, so ${m} blocks of ${m - 1}! = ${en(v.size)}. ${v.index ? `Jump over <b>${v.index} block${one(v.index)}</b> into the one with index ${v.index}.` : "The rank lies in the <b>first block</b>, index 0."}`], { level: L, lines: [4, 5, 6] });
      push(2, [`Chọn ${d}, phóng to khối này`, `Take ${d}, zoom into its block`], [`Mọi hoán vị trong khối đều có <b>${d}</b> ở vị trí này. Bỏ ${d} khỏi danh sách, hạng mới trong khối là số dư: <b>${vi(v.left)}</b>.`, `Every permutation in the block has <b>${d}</b> in this place. Remove ${d} from the digits. The new rank inside is the remainder: <b>${en(v.left)}</b>.`], { level: L, done: true, lines: [6, 7] });
    });
    const sum = (f) => levels.map((v) => `${v.index}×${f(v.size)}`);
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], many && n <= 5 ? [`Các chỉ số ghép lại đúng bằng hạng: ${vi(k - 1)} = ${sum(vi).join(" + ")}. Đây là cách viết số theo <b>hệ giai thừa</b>.`, `The indexes rebuild the rank: ${en(k - 1)} = ${sum(en).join(" + ")}. This writes a number in the <b>factorial system</b>.`] : [`Các chỉ số đã chọn: <b>${levels.map((v) => v.index).join(", ")}</b>. Đó chính là hạng ${vi(k - 1)} viết theo <b>hệ giai thừa</b>.`, `The indexes chosen were <b>${levels.map((v) => v.index).join(", ")}</b>. That is rank ${en(k - 1)} written in the <b>factorial system</b>.`], { level: n - 1, done: true, lines: [8] });
    push(3, ["Chi phí", "Cost"], [`Chỉ <b>${n}</b> phép chia thay vì đi qua ${vi(k)} hoán vị. Xóa phần tử khỏi danh sách làm thời gian là <b>O(n²)</b>, rất nhỏ vì n ≤ 9. Bộ nhớ O(n).`, `Only <b>${n}</b> division${one(n)} instead of visiting ${en(k)} permutation${one(k)}. Removing from a list makes it <b>O(n²)</b>, tiny since n ≤ 9. O(n) memory.`], { level: n - 1, done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tìm phần tử thứ k trong một danh sách có thứ tự, đừng liệt kê. Hãy <b>đếm cả khối</b> rồi nhảy tới đúng khối.", "To find the k-th item of an ordered list, do not list it. <b>Count whole blocks</b> and jump to the right one."], { level: n - 1, done: true });
    return { n, k, list: list.slice(0, keep), levels, total, answer, steps };
  },

  draw(st, g, { n, k, list, levels, total, answer }) {
    const { W } = g, vi = (x) => [x.toLocaleString("vi"), x.toLocaleString("en")], side = W >= 640;
    const vis = Math.min(n, side ? 5 : 4), lh = side ? 80 : 76, top = 58;
    g.text("floor", 0, top + vis * lh - 12, "");
    if (st.list) {
      // Permutations in reading order. Small n: one row per block of equal first digit.
      const whole = total <= 24, size = side ? 20 : n > 6 ? 15 : 17, w = n * size * .62 + (n > 6 ? 14 : 18), per = whole ? Math.max(1, total / n) : Math.max(2, Math.floor((side ? Math.min(W, 640) : W - 4) / (w + 6)));
      const cells = list.map((p, i) => ({ p, at: i + 1 }));
      if (!whole) { cells.push({ gap: true }); if (k > list.length) cells.push({ p: answer, at: k }, ...(k < total ? [{ gap: true }] : [])); }
      const pw = Math.min(w + 10, (W - 4) / per), x0 = (W - per * pw) / 2 + (whole && side ? -40 : 0), row = side ? 48 : 46, rows = Math.ceil(cells.length / per);
      const blockSize = total / n;
      cells.forEach((c, i) => {
        const x = x0 + (i % per + .5) * pw, y = 30 + Math.floor(i / per) * row;
        if (c.gap) { g.text("g" + i, x, y, "…", { size: 20 }); return; }
        const hit = st.target && c.at === k, first = Number(c.p[0]) - 1, walked = st.walked && c.at < k, color = hit ? "red" : st.blocks ? "g" + first % 5 : walked ? "g1" : "line";
        g.box("p" + c.at, x, y, pw - 6, 27, { t: c.p, size: size - 1, c: color, fill: hit || st.blocks || walked ? "tint" : "none", on: hit, bold: hit });
        g.text("n" + c.at, x, y + 23, vi(c.at), { size: 13, c: hit ? "red" : "soft", bold: hit });
      });
      if (st.blocks && whole && n > 1 && side) for (let b = 0; b < n; b++) g.text("bl" + b, x0 + per * pw + 14, 30 + b * row, [`bắt đầu bằng ${b + 1}`, `starts with ${b + 1}`], { a: "start", size: 15, c: "g" + b % 5, bold: true });
      const words = st.blocks ? whole ? [`Mỗi hàng là một khối ${blockSize} hoán vị`, `Each row is a block of ${blockSize}`] : [`${vi(blockSize)[0]} hoán vị đầu bắt đầu bằng 1`, `The first ${vi(blockSize)[1]} start with 1`] : st.walked ? [`Phải đi qua ${vi(k)[0]} hoán vị`, `${vi(k)[1]} permutations to visit`] : null;
      if (words && k + total > 2) g.text("lw", W / 2, 30 + rows * row, words, { size: 16, c: st.blocks ? "ink" : "g1", bold: true });
      return;
    }
    // The answer being built.
    const slot = Math.min(34, (W - 66) / n), sx = (i) => W / 2 + (i - (n - 1) / 2) * slot + (side ? 0 : 22), got = st.done ? st.level + 1 : st.level;
    g.text("an", sx(0) - 26, 20, ["kết quả", "result"], { a: "end", size: 14, c: "g2", bold: true });
    for (let i = 0; i < n; i++) g.box("as" + i, sx(i), 20, slot - 5, 32, { c: "line", dash: true, fill: "none", layer: 0 });

    const bw = Math.min(W - 6, 860), bx = (W - bw) / 2, shownTo = Math.min(n - 1, st.level + (st.done ? 1 : 0)), from = Math.max(0, Math.min(shownTo - vis + 1, n - vis)), y = (L) => top + 36 + (L - from) * lh, h = 28;
    for (let L = from; L <= shownTo; L++) {
      const v = levels[L], m = v.digits.length, w = bw / m, cur = L === st.level, known = L < st.level || st.done && cur, decided = known || cur && !st.ask, X = (i) => bx + (i + .5) * w;
      g.text("ls" + L, bx, y(L) - 32, side ? [`${m} khối, mỗi khối ${m - 1}! = ${vi(v.size)[0]}`, `${m} block${m > 1 ? "s" : ""} of ${m - 1}! = ${vi(v.size)[1]}`] : [`${m} khối ${vi(v.size)[0]}`, `${m} block${m > 1 ? "s" : ""} of ${vi(v.size)[1]}`], { a: "start", size: 14 });
      const eq = (q) => `${vi(v.rank)[q]} = ${v.index} × ${vi(v.size)[q]} + ${vi(v.left)[q]}`;
      g.text("le" + L, bx + bw, y(L) - 32, decided && m > 1 ? side || v.size < 1000 ? [`hạng ${eq(0)}`, `rank ${eq(1)}`] : [eq(0), eq(1)] : [`hạng ${vi(v.rank)[0]}`, `rank ${vi(v.rank)[1]}`], { a: "end", size: 14, c: "red", bold: true });
      v.digits.forEach((d, i) => {
        const hit = decided && i === v.index, skip = decided && i < v.index;
        g.box(`b${L}-${d}`, X(i), y(L), w - 3, h, { t: d, size: 17, r: 4, c: hit ? known ? "g2" : "red" : "line", fill: hit ? "tint" : "pane", on: hit, dim: decided && !hit && (skip ? .5 : .75) });
        if (skip && cur && !st.done && w > 60) g.text(`sk${i}`, X(i) + (w > 90 ? 34 : 24), y(L), `+${v.size}`, { size: 13 });
      });
      // Where the rank points inside this bar.
      const tick = bx + (v.rank + .5) / (v.size * m) * bw;
      g.line("tk" + L, tick, y(L) - h / 2 - 7, tick, y(L) - h / 2 + 1, { c: "red", w: 4, layer: 2 });
      if (L < shownTo) {
        g.line("za" + L, bx + v.index * w + 2, y(L) + h / 2, bx + 4, y(L + 1) - h / 2 - 28, { c: "g2", w: 2, dash: true, layer: 0 });
        g.line("zb" + L, bx + (v.index + 1) * w - 2, y(L) + h / 2, bx + bw - 4, y(L + 1) - h / 2 - 28, { c: "g2", w: 2, dash: true, layer: 0 });
      }
    }
    for (let i = 0; i < got; i++) {
      const v = levels[i], seen = i >= from;
      g.box("an" + i, sx(i), 20, slot - 5, 32, { t: answer[i], size: 20, c: "g2", fill: "solid", on: i === got - 1, pop: i === got - 1, ...(seen ? { from: [bx + (v.index + .5) * bw / v.digits.length, y(i)] } : {}) });
    }
  },
};
