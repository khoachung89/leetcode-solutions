const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1, Two Sum. Each number works out the partner it needs and looks it up in a notebook of numbers already seen. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash map algorithm visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 11, 8, 1, 5, 2], 10] },
    twins: { name: ["Hai số giống nhau", "Two equal numbers"], input: [[3, 3], 6] },
    minus: { name: ["Số âm", "Negative numbers"], input: [[-1, -2, -3, -4, -5], -8] },
  },
  random() {
    // LeetCode promises exactly one pair.
    while (true) {
      const nums = Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 25) - 4), target = Math.floor(Math.random() * 30);
      if (nums.flatMap((a, i) => nums.slice(i + 1).filter((b) => a + b === target)).length === 1) return [nums, target];
    }
  },
  code: [
    "seen = {}  # value -> index",
    "for i, x in enumerate(nums):",
    "    j = seen.get(target - x)",
    "    if j is not None:",
    "        return [j, i]",
    "    seen[x] = i",
  ],

  record([nums, target]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), T = show(target), pairs = n * (n - 1) / 2;
    const minus = (x) => `${T} − ${x < 0 ? `(${show(x)})` : x}`, plus = (a, b) => `${show(a)} + ${b < 0 ? `(${show(b)})` : b}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let pair = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (nums[i] + nums[j] === target) pair = [i, j];
    const [p, q] = pair;

    push(0, [`Hai số nào cộng lại bằng ${T}?`, `Which two numbers add up to ${T}?`], [`Có ${n} số, mỗi số nằm ở một ô có đánh số từ 0. Tìm <b>hai ô khác nhau</b> có tổng bằng ${T}, rồi trả về số thứ tự của hai ô đó.`, `There are ${n} numbers in cells numbered from 0. Find <b>two different cells</b> that add up to ${T} and return their positions.`]);
    push(0, [`Ở đây là ô ${p} và ô ${q}`, `Here it is cells ${p} and ${q}`], [`${plus(nums[p], nums[q])} = <b>${T}</b>. Đề bảo đảm luôn có đúng một cặp như vậy.`, `${plus(nums[p], nums[q])} = <b>${T}</b>. The problem promises exactly one such pair.`], { pair });

    push(1, ["Cách dễ nghĩ: thử mọi cặp", "First idea: try every pair"], [`Lấy ô 0 cộng thử với từng ô còn lại, rồi tới ô 1, ô 2…`, `Add cell 0 to each of the others, then do the same for cell 1, cell 2…`], { arcs: 1 });
    push(1, [`${n} số có ${pairs} cặp`, `${n} numbers make ${pairs} pair${pairs === 1 ? "" : "s"}`], [`Số cặp tăng rất nhanh: 10.000 số có gần 50 triệu cặp. Thời gian là <b>O(n²)</b>.`, `Pairs pile up fast: 10,000 numbers make almost 50 million. That is <b>O(n²)</b> time.`], { arcs: n });
    push(1, ["Ta đã biết mình cần số nào", "We already know what we need"], [`Đang cầm ${show(nums[0])} thì bạn của nó chỉ có thể là ${minus(nums[0])} = <b>${show(target - nums[0])}</b>. Không cần thử từng số, chỉ cần hỏi: <b>số đó đã xuất hiện chưa?</b>`, `Holding ${show(nums[0])}, its partner can only be ${minus(nums[0])} = <b>${show(target - nums[0])}</b>. No need to try them all, just ask: <b>have we seen it?</b>`], { i: 0, need: target - nums[0] });

    const seen = new Map();
    let answer = [];
    const book = () => [...seen].map(([v, i]) => ({ v, i }));
    push(2, ["Mở một cuốn sổ", "Open a notebook"], ["Đi từ trái sang phải. Sổ ghi mỗi số đã gặp cùng <b>vị trí của nó</b>, và tra một số trong sổ gần như tức thì.", "Walk left to right. The notebook keeps each number we met and <b>where it was</b>. Looking a number up is almost instant."], { book: [], lines: [0] });
    for (let i = 0; i < n; i++) {
      const x = nums[i], need = target - x, j = seen.get(need), calc = [{ c: "g1", t: [`cần ${minus(x)} = <strong>${show(need)}</strong>`, `need ${minus(x)} = <strong>${show(need)}</strong>`] }];
      if (j !== undefined) {
        push(2, [`Ô ${i}: ${show(need)} có trong sổ!`, `Cell ${i}: ${show(need)} is in the notebook!`], [`${show(x)} cần ${show(need)}, và sổ ghi ${show(need)} ở <b>ô ${j}</b>. Đủ một cặp, dừng ngay.`, `${show(x)} needs ${show(need)}, and the notebook has ${show(need)} at <b>cell ${j}</b>. That is the pair, so stop.`], { book: book(), i, need, hit: j, calc, lines: [1, 2, 3, 4] });
        answer = [j, i];
        break;
      }
      push(2, [`Ô ${i}: ${show(x)} cần ${show(need)}`, `Cell ${i}: ${show(x)} needs ${show(need)}`], seen.size ? [`Tra sổ: <b>chưa có ${show(need)}</b>.`, `Look it up: <b>no ${show(need)} yet</b>.`] : ["Sổ còn trống nên <b>chưa có gì</b> để ghép.", "The notebook is empty, so there is <b>nothing</b> to pair with."], { book: book(), i, need, calc, lines: [1, 2] });
      seen.set(x, i);
      push(2, [`Ghi ${show(x)} vào sổ`, `Write down ${show(x)}`], [`Ghi “${show(x)} ở ô ${i}”. Nếu bạn của nó tới sau, bạn sẽ <b>tìm thấy nó trong sổ</b>.`, `Note “${show(x)} is at cell ${i}”. If its partner comes later, it will <b>find it here</b>.`], { book: book(), i, added: x, lines: [5] });
    }
    if (answer.join() !== pair.join()) throw new Error("recorded run differs from trying every pair");

    push(3, ["Xong", "Done"], [`Đáp án là <b>[${answer.join(", ")}]</b>, vì ${plus(nums[p], nums[q])} = ${T}.`, `The answer is <b>[${answer.join(", ")}]</b>, because ${plus(nums[p], nums[q])} = ${T}.`], { book: book(), pair });
    push(3, ["Vì sao tra trước, ghi sau?", "Why look first, write after?"], ["Nếu ghi trước, một số có thể <b>tự ghép với chính nó</b>. Ví dụ cần tổng 6 mà chỉ có một số 3.", "If we wrote first, a number could <b>pair with itself</b>: say the target is 6 and there is only one 3."], { book: book(), pair });
    push(3, ["Chi phí", "Cost"], ["Mỗi số được tra một lần và ghi nhiều nhất một lần: thời gian <b>O(n)</b>. Đổi lại, cuốn sổ tốn bộ nhớ <b>O(n)</b>.", "Each number is looked up once and written at most once: <b>O(n)</b> time. In return the notebook takes <b>O(n)</b> memory."], { book: book(), pair });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi cần tìm một cặp, hãy tính xem <b>số còn lại phải là số nào</b>, rồi tra nó trong bảng băm thay vì đi tìm lại từ đầu.", "When you look for a pair, work out <b>what the other one must be</b>, then look it up in a hash map instead of searching again."], { book: book(), pair });
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, pitch = Math.min(92, (W - 4) / n), c = Math.min(62, pitch - 6), y = 104, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    const show = (v) => String(v).replace("-", "−"), size = (v) => Math.min(26, c * .46, c * 1.6 / show(v).length);
    nums.forEach((v, k) => {
      const paired = st.pair?.includes(k) || st.hit !== undefined && (k === st.hit || k === st.i), hot = k === st.i;
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: size(v), c: paired ? "g2" : hot ? "red" : "line", fill: paired ? "tint" : "pane", on: paired || hot, pop: hot, dim: st.pair && !paired && .45 });
      g.text("n" + k, X(k), y + c / 2 + 16, String(k), { size: 14, c: paired ? "g2" : hot ? "red" : "soft", bold: paired || hot });
    });
    if (st.pair) {
      const [a, b] = st.pair;
      g.line("sum", X(a), y - c / 2 - 4, X(b), y - c / 2 - 4, { bend: Math.min(38, 12 + (b - a) * 7), c: "g2", w: 3 });
    }
    for (let a = 0; a < (st.arcs || 0); a++) for (let b = a + 1; b < n; b++) g.line(`a${a}-${b}`, X(a), y - c / 2 - 4, X(b), y - c / 2 - 4, { bend: Math.min(56, 8 + (b - a) * 8), c: a ? "soft" : "red", w: a ? 1 : 2 });

    const mid = y + c / 2 + 52, top = mid + 44, by = top + 36;
    if (st.need !== undefined) {
      const w = 74 + show(st.need).length * 9, x = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, X(st.i)));
      g.box("need", x, mid, w, 32, { t: [`cần ${show(st.need)}`, `need ${show(st.need)}`], size: 16, r: 16, c: st.hit === undefined ? "g1" : "g2", fill: "tint", on: true, bold: true });
      const at = st.book?.findIndex((e) => e.v === st.need);
      if (st.hit !== undefined) g.line("found", x, mid + 18, X(at), by - 24, { arrow: true, c: "g2", w: 3 });
    }
    if (st.book) {
      g.box("book", W / 2, by + 8, Math.min(W - 2, n * pitch + 10), 84, { layer: 0, fill: "none", dash: true, r: 10 });
      if (!st.book.length) g.text("empty", W / 2, by + 8, ["sổ còn trống", "the notebook is empty"], { size: 15 });
      st.book.forEach(({ v, i }, k) => {
        const hit = st.hit === i, fresh = st.added === v;
        g.box("b" + v, X(k), by, c, 38, { t: show(v), size: Math.min(20, size(v)), c: hit ? "g2" : fresh ? "red" : "g0", fill: "tint", on: hit || fresh, pop: hit, from: [X(i), y] });
        g.text("bi" + v, X(k), by + 32, W < 500 ? `${i}` : [`ô ${i}`, `cell ${i}`], { size: 14, c: hit ? "g2" : fresh ? "red" : "soft", bold: hit || fresh, from: [X(i), y] });
      });
    }
    g.text("floor", 0, by + 44, "");
  },
};
