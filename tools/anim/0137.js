const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 137, Single Number II. The numbers are written in binary, and under every bit column a small wheel 0, 1, 2 turns with each set bit, so triples vanish; two masks, ones and twos, hold all the wheels. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 9, 5, 12, 9, 5, 9]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[2, 2, 3, 2]] },
    one: { name: ["Chỉ một số", "One number"], input: [[7]] },
  },
  random() {
    const set = new Set();
    while (set.size < 3) set.add(Math.floor(Math.random() * 16));
    const [a, b, c] = [...set], nums = Math.random() < .3 ? [a, b, b, b] : [a, b, b, b, c, c, c];
    for (let i = nums.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [nums[i], nums[j]] = [nums[j], nums[i]]; }
    return [nums];
  },
  code: [
    ["# mỗi cột bit có một bánh xe đếm 0, 1, 2", "# every bit column has a wheel counting 0, 1, 2"],
    ["# ones: các cột đang ở 1", "# ones: the columns now at 1"],
    ["# twos: các cột đang ở 2", "# twos: the columns now at 2"],
    "ones = twos = 0",
    "for x in nums:",
    "    ones = (ones ^ x) & ~twos",
    "    twos = (twos ^ x) & ~ones",
    "return ones",
  ],

  record([nums]) {
    const n = nums.length, steps = [], neg = nums.some((x) => x < 0), B = neg ? 32 : Math.max(1, ...nums.map((x) => x.toString(2).length));
    const bits = (x) => (x >>> 0).toString(2).padStart(B, "0").slice(-B), bit = (x, b) => (x >>> b) & 1, sg = (v) => String(v).replace("-", "−");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const seen = new Map();
    nums.forEach((x) => seen.set(x, (seen.get(x) || 0) + 1));
    const single = [...seen].find(([, c]) => c === 1)[0], others = seen.size - 1, xor = nums.reduce((a, b) => a ^ b, 0);

    push(0, ["Tìm số chỉ có một mình", "Find the number that is alone"], others ? ["Mọi số xuất hiện <b>đúng ba lần</b>, trừ một số chỉ xuất hiện <b>một lần</b>. Hãy tìm số đó.", "Every number appears <b>exactly three times</b>, except one that appears <b>once</b>. Find that one."] : [`Mọi số xuất hiện đúng ba lần, trừ một số chỉ có <b>một lần</b>. Ở đây mảng chỉ có số ${sg(single)}.`, `Every number appears three times, except one that appears <b>once</b>. Here the array holds only ${sg(single)}.`]);
    push(0, ["Yêu cầu: nhanh và gần như không tốn bộ nhớ", "Fast, and with almost no memory"], ["Chỉ được đi qua mảng với thời gian <b>O(n)</b>, và chỉ giữ thêm <b>vài con số</b>. Mỗi hàng dưới đây là một số, viết ở hệ nhị phân.", "Only <b>O(n)</b> time, and only <b>a few extra numbers</b> may be kept. Each row below is one number, written in binary."]);

    push(1, ["Đếm bằng bảng băm?", "Count with a hash map?"], [`Đúng, nhưng phải nhớ mọi giá trị khác nhau, ở đây là ${seen.size}. Mảng dài thì bảng cũng dài: bộ nhớ <b>O(n)</b>.`, `Correct, but it must remember every distinct value, here ${seen.size}. A long array makes a long map: <b>O(n)</b> memory.`]);
    push(1, ["XOR tất cả lại như bài 136?", "XOR everything, as in problem 136?"], [`XOR chỉ xoá được <b>từng cặp</b>. Ba số giống nhau vẫn còn lại một. Kết quả ở đây là ${sg(xor)}, ${xor === single ? "chỉ <b>tình cờ</b> đúng." : `trong khi đáp án là <b>${sg(single)}</b>.`}`, `XOR only cancels <b>pairs</b>. Of three equal numbers one is left. Here it gives ${sg(xor)}, ${xor === single ? "right only <b>by luck</b>." : `while the answer is <b>${sg(single)}</b>.`}`], { row: "xor", xor });

    const count = Array.from({ length: B }, (_, k) => nums.reduce((s, x) => s + bit(x, B - 1 - k), 0));
    push(2, ["Ý chính: đếm số 1 trong từng cột", "Key idea: count the 1s in each column"], ["Số nào có ba bản thì góp vào mỗi cột <b>0 hoặc 3</b> số 1. Chia cho 3, phần dư chỉ còn lại <b>bit của số đơn độc</b>.", "A number with three copies adds <b>0 or 3</b> ones to a column. Divide by 3 and the remainder is just <b>the bit of the lone number</b>."], { row: "count", count });
    let ones = 0, twos = 0;
    const chips = (x) => [...(x === undefined ? [] : [{ c: "red", t: `x <strong>${bits(x)}</strong>` }]), { c: "g2", t: `ones <strong>${bits(ones)}</strong>` }, { c: "g1", t: `twos <strong>${bits(twos)}</strong>` }];
    const state = () => Array.from({ length: B }, (_, k) => bit(ones, B - 1 - k) + 2 * bit(twos, B - 1 - k));
    push(2, ["Chỉ cần nhớ phần dư: bánh xe 0, 1, 2", "Keep only the remainder: a wheel 0, 1, 2"], ["Mỗi cột có một bánh xe. Gặp bit 1 thì quay một nấc: <b>0 → 1 → 2 → 0</b>. Gặp bit 0 thì đứng yên.", "Each column has a wheel. A 1 bit turns it one notch: <b>0 → 1 → 2 → 0</b>. A 0 bit leaves it alone."], { row: "wheel", state: state(), wheels: true });
    push(2, ["Hai số chứa hết mọi bánh xe", "Two numbers hold all the wheels"], ["<b>ones</b> có bit 1 ở cột nào đang chỉ 1, <b>twos</b> có bit 1 ở cột nào đang chỉ 2. Hai phép tính bit quay mọi bánh xe cùng lúc.", "<b>ones</b> has a 1 where the wheel shows 1, <b>twos</b> where it shows 2. Two bit formulas turn all wheels at the same time."], { row: "wheel", state: state(), ones, twos, calc: chips(), lines: [0, 1, 2, 3] });
    nums.forEach((x, i) => {
      const old = state();
      ones = (ones ^ x) & ~twos;
      twos = (twos ^ x) & ~ones;
      const now = state(), moved = old.map((v, k) => bit(x, B - 1 - k) ? v : -1), num = (v) => moved.filter((m) => m === v).length;
      moved.forEach((v, k) => { if (now[k] !== (v < 0 ? old[k] : (v + 1) % 3)) throw new Error("wheel off"); });
      const parts = [0, 1, 2].filter(num).map((v) => [`${num(v)} cột ${v} → ${(v + 1) % 3}`, `${num(v)} column${num(v) === 1 ? "" : "s"} ${v} → ${(v + 1) % 3}`]);
      push(2, [`Số ${i + 1}: x = ${sg(x)}`, `Number ${i + 1}: x = ${sg(x)}`], !parts.length ? ["x không có bit 1 nào, nên <b>mọi bánh xe đứng yên</b>.", "x has no 1 bit, so <b>every wheel stays</b>."]
        : [`Các cột có bit 1 quay một nấc: <b>${parts.map((p) => p[0]).join(", ")}</b>.${num(2) ? " Lần thứ ba thì về 0, như chưa từng gặp." : ""}`, `The columns with a 1 bit turn one notch: <b>${parts.map((p) => p[1]).join(", ")}</b>.${num(2) ? " The third time takes it back to 0, as if never seen." : ""}`],
        { row: "wheel", state: now, turned: moved.map((v) => v >= 0), at: i, ones, twos, calc: chips(x), lines: [4, 5, 6] });
    });
    push(2, ["Đọc các bánh xe", "Read the wheels"], [`Các bộ ba đã quay đủ vòng về 0. Mỗi cột chỉ còn bit của số đơn độc: <b>ones = ${bits(ones)}</b>, tức là <b>${sg(ones)}</b>.`, `Every triple has gone full circle to 0. Each column holds just the lone number's bit: <b>ones = ${bits(ones)}</b>, which is <b>${sg(ones)}</b>.`], { row: "wheel", state: state(), ones, twos, final: true, calc: chips(), lines: [7] });
    if (ones !== single || twos) throw new Error("wrong single number");

    const last = { row: "wheel", state: state(), ones, twos, final: true };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${sg(ones)}</b>, số duy nhất chỉ xuất hiện một lần.`, `The answer is <b>${sg(ones)}</b>, the only number that appears once.`], last);
    push(3, ["Chi phí", "Cost"], ["Mỗi số chỉ tốn vài phép tính bit: thời gian <b>O(n)</b>. Chỉ có ones và twos: bộ nhớ <b>O(1)</b>. Số âm cũng đúng, vì bit dấu cũng là một cột.", "A few bit operations per number: <b>O(n)</b> time. Just ones and twos: <b>O(1)</b> memory. Negative numbers work too: the sign bit is one more column."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi mọi thứ lặp lại k lần trừ một, hãy đếm <b>từng bit theo phần dư cho k</b>. XOR chính là trường hợp k = 2.", "When everything repeats k times except one, count <b>each bit modulo k</b>. XOR is simply the case k = 2."], last);
    return { nums, B, answer: ones, single, steps };
  },

  draw(st, g, { nums, B, single }) {
    const { W } = g, wide = W >= 700, n = nums.length, cw = Math.min(58, (W - 92) / B), rh = Math.min(31, 220 / n), lab = 78, x0 = (wide ? W * .34 : W / 2) - (lab + cw * B) / 2 + lab, X = (k) => x0 + cw * (k + .5), bit = (x, k) => (x >>> (B - 1 - k)) & 1, sg = (v) => String(v).replace("-", "−");
    const Y = (i) => 32 + rh * (i + .5), foot = 32 + rh * n;
    g.text("hx", x0 - 12, 14, ["số", "number"], { a: "end", bold: true });
    for (let k = 0; k < B; k++) g.text("h" + k, X(k), 14, String(2 ** (B - 1 - k)), { size: 14 });
    nums.forEach((x, i) => {
      const now = st.at === i, lone = (st.final || st.part === 0 && x === single) && x === single;
      g.text("v" + i, x0 - 12, Y(i), sg(x), { a: "end", size: 17, bold: now || lone, c: now ? "red" : lone ? "g2" : "ink" });
      for (let k = 0; k < B; k++) { const b = bit(x, k); g.box(`b${i}-${k}`, X(k), Y(i), cw - 6, rh - 5, { t: String(b), size: 16, c: now && b ? "red" : lone ? "g2" : b ? "g0" : "line", fill: b ? "tint" : "pane", on: now && b || lone, dim: st.at !== undefined && i > st.at ? .55 : false }); }
    });
    g.line("sep", x0 - lab + 6, foot + 6, x0 + cw * B, foot + 6, { c: "soft", w: 1 });
    const name = (key, y, t, c) => g.text(key, x0 - 12, y, t, { a: "end", bold: true, c });
    if (st.row === "xor") {
      name("nx", foot + 30, "XOR", "red");
      for (let k = 0; k < B; k++) g.box("x" + k, X(k), foot + 30, cw - 6, 28, { t: String(bit(st.xor, k)), size: 16, c: "red", fill: bit(st.xor, k) ? "tint" : "pane" });
      g.text("xv", X((B - 1) / 2), foot + 62, `= ${sg(st.xor)}`, { c: "red", bold: true, size: 17 });
    }
    if (st.row === "count") {
      name("nc", foot + 30, ["đếm số 1", "count"], "ink");
      name("nr", foot + 64, ["dư cho 3", "mod 3"], "g2");
      st.count.forEach((c, k) => {
        g.text("c" + k, X(k), foot + 30, String(c), { size: 18, bold: true, c: "ink" });
        g.box("r" + k, X(k), foot + 64, cw - 6, 28, { t: String(c % 3), size: 16, c: c % 3 ? "g2" : "line", fill: c % 3 ? "tint" : "pane", on: c % 3 > 0 });
      });
    }
    if (st.row === "wheel") {
      const cy = foot + 40, r = 14;
      name("nw", cy, ["bánh xe", "wheel"], "ink");
      st.state.forEach((s, k) => [0, 1, 2].forEach((v) => {
        const a = -Math.PI / 2 + v * 2 * Math.PI / 3, on = s === v, c = on ? v === 1 ? "g2" : v === 2 ? "g1" : "ink" : "line";
        g.box(`w${k}-${v}`, X(k) + r * Math.cos(a), cy + 3 + r * Math.sin(a), 21, 21, { t: String(v), size: 13, r: 11, c, fill: on ? "solid" : "pane", ink: on ? undefined : "soft", pop: on && st.turned && st.turned[k] });
      }));
      if (st.ones !== undefined) [["ones", "g2", foot + 84], ["twos", "g1", foot + 114]].forEach(([w, c, y]) => {
        name("n" + w, y, w, c);
        for (let k = 0; k < B; k++) { const b = bit(st[w], k); g.box(w + k, X(k), y, cw - 6, 25, { t: String(b), size: 15, c: b ? c : "line", fill: b ? "tint" : "pane", on: !!b }); }
      });
    }
    // On a wide screen the wheel is also drawn large, with what each place means for the two masks.
    if (wide && st.row === "wheel") {
      const cx = W * .78, cy = 150, R = 84, d = 54, P = (v) => { const a = -Math.PI / 2 + v * 2 * Math.PI / 3; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
      g.text("big", cx, 14, ["gặp bit 1 thì quay một nấc", "a 1 bit turns it one notch"], { bold: true, c: "ink" });
      [0, 1, 2].forEach((v) => {
        const [x, y] = P(v), [u, w] = P((v + 1) % 3), l = Math.hypot(u - x, w - y), ux = (u - x) / l, uy = (w - y) / l, c = ["ink", "g2", "g1"][v], p = d / 2 + 5;
        g.box("B" + v, x, y, d, d, { t: String(v), size: 24, r: d / 2, c, fill: "tint", on: true });
        g.line("A" + v, x + ux * p, y + uy * p, u - ux * p, w - uy * p, { arrow: true, bend: 12, c: "soft" });
      });
      if (!st.wheels) [[0, cx + 74, cy - R, "ones 0, twos 0"], [1, P(1)[0], P(1)[1] + 44, "ones 1, twos 0"], [2, P(2)[0], P(2)[1] + 44, "ones 0, twos 1"]].forEach(([v, x, y, t]) => g.text("M" + v, x + (v ? 0 : 14), y, t, { size: 14, c: ["ink", "g2", "g1"][v] }));
    }
    g.text("floor", 0, foot + 122, "");
  },
};
