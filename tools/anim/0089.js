const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 89, Gray Code. Codes stand side by side as columns of bits. For every new bit the list is mirrored and the copy gets a 1 on top, so neighbours always differ in one bit; then the short formula i XOR (i shifted right) is shown. Viewers play, pause, step or scrub, switch language, change speed and try other sizes.",
  samples: {
    main: { name: ["n = 3", "n = 3"], input: [3] },
    four: { name: ["n = 4", "n = 4"], input: [4] },
    two: { name: ["n = 2", "n = 2"], input: [2] },
  },
  random() { return [1 + Math.floor(Math.random() * 4)]; },
  code: [
    ["# cách gương: mỗi bit một lần soi", "# the mirror way: one reflection per bit"],
    "codes = [0]",
    "for b in range(n):",
    "    mirror = [c + (1 << b) for c in reversed(codes)]",
    "    codes += mirror",
    "",
    ["# cùng dãy đó, viết bằng một công thức", "# the same list from one formula"],
    "return [i ^ (i >> 1) for i in range(1 << n)]",
  ],

  record([n]) {
    const N = 1 << n, steps = [], bin = (v, w = n) => v.toString(2).padStart(w, "0"), flips = (a, b) => { let x = a ^ b, c = 0; for (; x; x &= x - 1) c++; return c; }, big = (x, k) => x.toLocaleString(k ? "en" : "vi"), pl = (x, w) => `${big(x, 1)} ${w}${x === 1 ? "" : "s"}`;
    const gray = Array.from({ length: N }, (_, i) => i ^ (i >> 1)), list = (a) => a.length > 16 ? `${a.slice(0, 8).join(", ")}, …` : a.join(", ");
    // cols: the numbers drawn as columns; bits: how many bit rows they have.
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, bits: n, ...extra });
    const count = Array.from({ length: N }, (_, i) => i);
    push(0, [`Mọi số có ${n} bit, mỗi số một lần`, `Every ${n}-bit number, once each`], [`Xếp ${big(N, 0)} số từ 0 tới ${big(N - 1, 0)} thành một dãy bắt đầu bằng 0. Mỗi cột là một số viết bằng ${n} bit.`, `Put the ${pl(N, "number")} from 0 to ${big(N - 1, 1)} in a row that starts with 0. Each column is one number written in ${pl(n, "bit")}.`], { cols: count });
    push(0, ["Hai số liền nhau khác đúng một bit", "Neighbours differ in exactly one bit"], [`Ví dụ: <b>${list(gray)}</b>. Ô viền cam dày là bit vừa đổi. Số cuối và số 0 đầu dãy cũng chỉ được khác <b>một bit</b>.`, `For example: <b>${list(gray)}</b>. A thick orange cell is the bit that just changed. The last number and the first 0 may also differ in only <b>one bit</b>.`], { cols: gray, diff: true, ring: true });
    const worst = count.slice(1).reduce((q, i) => flips(i, i - 1) > flips(q, q - 1) ? i : q, 1), wf = flips(worst, worst - 1);
    push(1, ["Cứ đếm 0, 1, 2, 3...?", "Just count 0, 1, 2, 3...?"], n === 1 ? ["Với n = 1 thì được: 0, 1. Nhưng từ n = 2, đếm từ 1 sang 2 là 01 sang 10: <b>hai bit</b> đổi cùng lúc.", "For n = 1 it works: 0, 1. But from n = 2 on, counting from 1 to 2 means 01 to 10: <b>two bits</b> change at once."] : [`Từ ${worst - 1} sang ${worst} là ${bin(worst - 1)} sang ${bin(worst)}: <b>${wf} bit</b> đổi cùng lúc. Mỗi lần nhớ sang hàng trên là đổi thêm bit.`, `From ${worst - 1} to ${worst} means ${bin(worst - 1)} to ${bin(worst)}: <b>${wf} bits</b> change at once. Every carry flips more bits.`], { cols: count, diff: true });
    // Greedy walk: always the smallest unused number one bit away.
    let greedy = null;
    if (n >= 3 && n <= 6) { greedy = [0]; const used = new Set(greedy); for (;;) { const at = greedy[greedy.length - 1], next = Array.from({ length: n }, (_, b) => at ^ (1 << b)).filter((v) => !used.has(v)).sort((a, b) => a - b)[0]; if (next === undefined) break; used.add(next); greedy.push(next); } }
    const back = greedy && flips(greedy[greedy.length - 1], 0), all = greedy && greedy.length === N;
    push(1, ["Đi dần, mỗi lần đổi một bit?", "Wander, one bit at a time?"], greedy && (!all || back > 1) ? all ? [`Luôn chọn số nhỏ nhất chưa dùng thì đi hết được, nhưng kết thúc ở ${bin(greedy[N - 1])}, <b>khác số 0 tới ${back} bit</b>. Phải quay lui và thử lại.`, `Always taking the smallest unused number does visit all, but it ends at ${bin(greedy[N - 1])}, <b>${back} bits away from 0</b>. We would have to go back and retry.`]
      : [`Luôn chọn số nhỏ nhất chưa dùng thì <b>kẹt ở ${bin(greedy[greedy.length - 1])}</b> khi mới đi được ${greedy.length}/${N} số. Phải quay lui và thử lại.`, `Always taking the smallest unused number <b>gets stuck at ${bin(greedy[greedy.length - 1])}</b> after ${greedy.length} of ${N} numbers. We would have to go back and retry.`]
      : ["Với n nhỏ thì đi kiểu gì cũng xong. Nhưng khi n lớn hơn, chọn bừa có thể <b>kẹt giữa chừng</b> hoặc không về lại được số 0.", "For a small n any choice works. With a larger n, careless choices can <b>get stuck</b> or fail to come back to 0."], greedy && (!all || back > 1) ? { cols: greedy, diff: true, ring: all, badRing: true } : { cols: gray, diff: true });

    push(2, ["Soi gương dãy đã có", "Mirror the list we have"], ["Lấy dãy đúng của ít bit hơn, chép thêm một bản <b>ngược lại</b>, rồi bật thêm một bit mới cho cả bản chép. Tính chất khác một bit <b>vẫn được giữ</b>.", "Take a correct list for fewer bits, append a copy of it <b>in reverse</b>, and switch on one new bit in the whole copy. The one-bit property <b>survives</b>."], { cols: [0], bits: 1, zero: true, lines: [0, 1] });
    let codes = [0];
    for (let b = 0; b < n; b++) {
      const half = codes.length, rev = [...codes].reverse(), few = b < 4;
      if (few) push(2, [`Bit ${b}: chép ngược ${half} số`, `Bit ${b}: copy ${pl(half, "number")} in reverse`], half === 1 ? ["Dãy chỉ có số 0, nên bản chép cũng là 0. Hai cột <b>giống hệt nhau</b>, cần một bit mới để phân biệt.", "The list is just 0, so the copy is 0 as well. The two columns are <b>identical</b>; a new bit must tell them apart."]
        : ["Hai cột sát gương <b>giống hệt nhau</b>. Trong bản chép, các cột liền nhau vẫn khác một bit, vì chỉ đọc ngược lại.", "The two columns at the mirror are <b>identical</b>. Inside the copy neighbours still differ in one bit, as it is only read backwards."], { cols: [...codes, ...rev], bits: b, fold: half, mirror: true, lines: [2, 3] });
      codes = [...codes, ...rev.map((c) => c + (1 << b))];
      if (few) push(2, [`Thêm hàng bit ${b}`, `Add the row for bit ${b}`], [`Nửa trái thêm <b>0</b>, nửa phải thêm <b>1</b>, tức là cộng ${1 << b}. Ở chỗ gương, giờ chỉ khác đúng <b>bit mới</b>. Có ${codes.length} số.`, `The left half gets <b>0</b>, the right half gets <b>1</b>, that is plus ${1 << b}. At the mirror only <b>the new bit</b> differs now. We have ${codes.length} numbers.`], { cols: codes, bits: b + 1, fold: half, diff: true, top: b, lines: [3, 4] });
    }
    if (n > 4) push(2, ["Tua nhanh", "Fast forward"], [`Soi gương thêm ${n - 4} lần như vậy, ta được ${big(N, 0)} số.`, `${pl(n - 4, "more mirror")} like this give ${big(N, 1)} numbers.`], { cols: codes, lines: [2, 3, 4] });
    push(2, ["Cuối dãy cũng nối về đầu", "The end links back to the start"], [`Số cuối là bản chép của số 0 đầu dãy, cộng bit mới: ${bin(codes[N - 1])}. Nó khác 0 <b>đúng một bit</b>.`, `The last number is the copy of the first 0 plus the new bit: ${bin(codes[N - 1])}. It differs from 0 in <b>exactly one bit</b>.`], { cols: codes, diff: true, ring: true, lines: [4] });
    const i = n >= 3 ? 3 : 1, two = n >= 2;
    push(2, ["Một công thức cho cùng dãy đó", "One formula for the same list"], [`Số ở vị trí i là <b>i XOR (i >> 1)</b>: mỗi bit so với bit bên trái nó, khác nhau thì ra 1. Vị trí ${i}: ${bin(i)} XOR ${bin(i >> 1)} = ${bin(gray[i])}, tức là ${gray[i]}.`, `The number at position i is <b>i XOR (i >> 1)</b>: compare each bit with the one on its left, and different gives 1. Position ${i}: ${bin(i)} XOR ${bin(i >> 1)} = ${bin(gray[i])}, which is ${gray[i]}.`], { cols: codes, at: i, xor: true, lines: [6, 7] });
    if (two) push(2, ["Vì sao chỉ còn một bit đổi?", "Why does one bit change?"], [`Đếm từ ${i} sang ${i + 1} đổi ${flips(i, i + 1)} bit liền nhau ở cuối. XOR với bản dịch phải làm chúng <b>triệt tiêu, chỉ còn một</b>: ${bin(gray[i])} sang ${bin(gray[i + 1])}.`, `Counting from ${i} to ${i + 1} flips ${flips(i, i + 1)} bits in a row at the end. XOR with the shifted copy <b>cancels all but one</b>: ${bin(gray[i])} to ${bin(gray[i + 1])}.`], { cols: codes, at: i + 1, was: i, xor: true, lines: [6, 7] });
    if (codes.join() !== gray.join() || new Set(codes).size !== N || codes.some((c, k) => flips(c, codes[(k + 1) % N]) !== 1)) throw new Error("not a Gray code");
    const end = { cols: codes, diff: true, ring: true };
    push(3, ["Xong", "Done"], [`Trả về <b>[${list(gray)}]</b>. Có nhiều dãy đúng khác; đề chấp nhận dãy nào cũng được.`, `Return <b>[${list(gray)}]</b>. ${n > 1 ? "Other valid lists exist; any of them is accepted." : "For one bit this is the only answer."}`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], [`Mỗi số chỉ cần một phép tính: thời gian <b>O(2ⁿ)</b>, đúng bằng độ dài đáp án. Ngoài đáp án chỉ tốn <b>O(1)</b> bộ nhớ.`, `One small computation per number: <b>O(2ⁿ)</b> time, the length of the answer itself. Besides the answer, <b>O(1)</b> memory.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn dãy mà hai số liền nhau khác một bit: <b>soi gương rồi thêm một bit</b>, hoặc dùng ngay <b>i ^ (i >> 1)</b>.", "For a list whose neighbours differ in one bit: <b>mirror it and add a bit</b>, or directly use <b>i ^ (i >> 1)</b>."], end);
    return { n, answer: gray, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, side = W >= 640, N = 1 << n, m = st.cols.length, lab = W / N > 34 ? 46 : 0, pitch = Math.min(side ? 62 : 46, (W - lab * 2) / Math.max(N, 4)), w = pitch - 3, h = Math.min(32, Math.max(23, pitch - 3)), rh = h + 3, base = 34 + (n - 1) * rh + h / 2, X = (k) => W / 2 + (k - (m - 1) / 2) * pitch, Y = (b) => base - b * rh, fs = pitch < 26 ? 14 : 17;
    st.cols.forEach((v, k) => {
      const p = k ? st.cols[k - 1] : null, copy = st.fold !== undefined && k >= st.fold, src = copy ? 2 * st.fold - 1 - k : k, hot = st.at === k || st.was === k;
      for (let b = 0; b < st.bits; b++) {
        const one = v >> b & 1, turned = st.diff && p !== null && (v ^ p) >> b & 1, many = turned && (() => { let x = v ^ p, c = 0; for (; x; x &= x - 1) c++; return c > 1; })(), fresh = st.top === b;
        g.box(`c${k}_${b}`, X(k), Y(b), w, h, { t: one, size: fs, r: 3, c: many ? "red" : turned ? "g1" : fresh ? "g3" : one ? "g0" : "line", fill: one ? "tint" : "pane", on: turned || hot, bold: turned, dim: st.xor && !hot && .45, from: st.mirror && copy ? [X(src), Y(b)] : undefined });
      }
      if (!st.bits) g.box(`e${k}`, X(k), Y(0), w, h, { t: "", dash: true, r: 3, from: copy ? [X(src), Y(0)] : undefined });
      g.text("v" + k, X(k), base + h / 2 + 13, v, { size: fs - 1, c: hot ? "red" : "ink", bold: hot, dim: st.xor && !hot && .45 });
    });
    if (lab) for (let b = 0; b < Math.max(1, st.bits); b++) g.text("lb" + b, X(0) - pitch / 2 - 8, Y(b), `bit ${b}`, { a: "end", size: 14, c: st.top === b ? "g3" : "soft", bold: st.top === b });
    if (st.fold !== undefined) {
      const x = (X(st.fold - 1) + X(st.fold)) / 2, up = Y(Math.max(0, st.bits - 1)) - h / 2 - 4;
      g.line("glass", x, up, x, base + h / 2 + 24, { c: "red", w: 3, dash: true, layer: 2 });
      g.text("gt", x, up - 12, ["gương", "mirror"], { size: 14, c: "red", bold: true });
    }
    const y1 = base + h / 2 + 30;
    if (st.ring && m > 1) {
      const bad = st.badRing, y = y1;
      g.line("r1", X(m - 1), y, X(0), y, { bend: Math.min(16, m * 3), c: bad ? "red" : "g2", w: 3, arrow: true });
      g.text("rt", W / 2, y + Math.min(16, m * 3) + 16, bad ? ["về 0: đổi nhiều hơn một bit", "back to 0: more than one bit"] : ["về 0: cũng chỉ đổi một bit", "back to 0: also just one bit"], { size: 15, bold: true, c: bad ? "red" : "g2" });
    }
    if (st.diff && !st.ring && st.top === undefined) g.text("dk", W / 2, y1 + 12, st.part === 1 && n > 1 ? ["viền đỏ: nhiều bit đổi cùng lúc", "red edge: several bits change at once"] : ["viền cam dày: bit vừa đổi", "thick orange edge: the bit that changed"], { size: 15 });
    if (st.top !== undefined) g.text("dk", W / 2, y1 + 12, ["viền cam dày: khác đúng một bit với cột trước", "thick orange edge: the one bit that changed"], { size: 15 });
    if (st.mirror) g.text("dk", W / 2, y1 + 12, ["bản chép đọc từ phải sang trái", "the copy reads from right to left"], { size: 15 });
    // XOR worked out bit by bit, for one position or for two neighbours.
    const yx = base + h / 2 + 46;
    if (st.xor) {
      const both = st.was !== undefined, s = Math.min(27, both && !side ? 104 / n : 27), sides = both ? [st.was, st.at] : [st.at], wide = n * s, L = side ? 66 : both ? 44 : 62, gap = side ? 60 : 12, total = sides.length * (L + wide) + (sides.length - 1) * gap;
      sides.forEach((i, q) => {
        const left = (W - total) / 2 + q * (L + wide + gap) + L;
        [[`i = ${i}`, i], ["i >> 1", i >> 1], ["XOR", i ^ (i >> 1)]].forEach(([words, v], r) => {
          const y = yx + r * 29 + (r === 2 ? 7 : 0);
          g.text(`xl${q}${r}`, left - 6, y, words, { a: "end", size: side ? 16 : 14, bold: r === 2, c: r === 2 ? "g2" : "ink" });
          for (let b = 0; b < n; b++) {
            const one = v >> b & 1, turned = both && r !== 1 && ((r === 2 ? sides[0] ^ (sides[0] >> 1) ^ sides[1] ^ (sides[1] >> 1) : sides[0] ^ sides[1]) >> b & 1);
            g.box(`x${q}${r}${b}`, left + (n - b - .5) * s, y, s - 3, 26, { t: one, size: 15, r: 3, c: turned ? "g1" : r === 2 ? "g2" : one ? "g0" : "line", fill: one ? "tint" : "pane", on: turned, bold: turned });
          }
        });
        g.line("xs" + q, left - L + 16, yx + 2 * 29 - 11, left + wide, yx + 2 * 29 - 11, { c: "soft", w: 2 });
      });
      if (both) g.text("xk", W / 2, yx + 92, ["viền cam dày: bit khác nhau giữa hai vị trí", "thick orange edge: bits that differ"], { size: 14 });
    }
    g.text("floor", 0, yx + 92, "");
  },
};
