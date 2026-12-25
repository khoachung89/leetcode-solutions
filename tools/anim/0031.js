const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 31, Next Permutation. Numbers stand as bars: the falling tail on the right is found, the bar before it trades places with a slightly taller one, and the tail is turned around. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 6, 5, 3, 2]] },
    twin: { name: ["Có số trùng", "With duplicates"], input: [[2, 3, 3, 2, 1]] },
    last: { name: ["Thứ tự cuối cùng", "The last arrangement"], input: [[5, 4, 3, 1]] },
  },
  random() {
    const n = 4 + Math.floor(Math.random() * 3), a = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 9)), cut = 1 + Math.floor(Math.random() * (n - 1));
    return [[...a.slice(0, cut), ...a.slice(cut).sort((x, y) => y - x)]];
  },
  code: [
    "i = n - 2",
    "while i >= 0 and nums[i] >= nums[i + 1]:",
    "    i -= 1",
    "if i >= 0:",
    "    j = n - 1",
    "    while nums[j] <= nums[i]:",
    "        j -= 1",
    "    nums[i], nums[j] = nums[j], nums[i]",
    ["# đảo ngược phần đuôi", "# reverse the tail"],
    "lo, hi = i + 1, n - 1",
    "while lo < hi:",
    "    nums[lo], nums[hi] = nums[hi], nums[lo]",
    "    lo += 1; hi -= 1",
  ],

  // How many different arrangements there are, and the 1-based place of `a` among them.
  count(a) {
    const seen = {};
    let c = 1;
    a.forEach((v, k) => { seen[v] = (seen[v] || 0) + 1; c = c * (k + 1) / seen[v]; });
    return Math.round(c);
  },
  rank(a) {
    if (a.length < 2) return 1;
    let r = this.rank(a.slice(1));
    for (const v of new Set(a)) if (v < a[0]) { const rest = [...a]; rest.splice(a.indexOf(v), 1); r += this.count(rest); }
    return r;
  },

  record([input]) {
    const n = input.length, items = input.map((v, id) => ({ v, id })), steps = [], total = this.count(input), place = this.rank(input), low = [...input].sort((a, b) => a - b), high = [...low].reverse();
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, items: items.map((x) => ({ ...x })), ...extra });
    const big = (x, k) => x.toLocaleString(k ? "en" : "vi"), vals = () => items.map((x) => x.v), last = place === total;
    // The answer by definition: the arrangement whose place is one further (wrapping around).
    let truth = low, seek = last ? 1 : place + 1;
    if (!last) { truth = []; const rest = [...low]; while (rest.length) for (const v of new Set(rest)) { const less = [...rest]; less.splice(rest.indexOf(v), 1); const c = this.count(less); if (seek <= c) { truth.push(v); rest.splice(rest.indexOf(v), 1); break; } seek -= c; } }
    const rows = (...list) => ({ rows: list.map(([a, c, words]) => ({ a, place: this.rank(a), c, words })) });
    const mine = [input, "g0", ["đang có", "ours"]], next = [truth, "g2", last ? ["vòng về đầu", "back to first"] : ["cần tìm", "wanted"]];

    push(0, ["Cách xếp ngay sau cách này", "The arrangement right after this one"], [`Xếp lại ${n} số này để được cách xếp <b>đứng ngay sau</b> theo thứ tự từ điển: so từ trái sang, chỗ khác nhau đầu tiên quyết định.`, `Rearrange ${n === 1 ? "this 1 number" : `these ${n} numbers`} into the arrangement that comes <b>right after</b> it in dictionary order: compare from the left, the first difference decides.`], rows(mine));
    push(0, last ? ["Đây là cách xếp cuối cùng", "This is the very last one"] : [`Cách thứ ${big(place, 0)} trong ${big(total, 0)}`, `Number ${big(place, 1)} of ${big(total, 1)}`], last
      ? ["Không còn cách nào lớn hơn. Khi đó đề bài yêu cầu <b>quay về cách đầu tiên</b>, tức là xếp tăng dần.", "Nothing larger exists. The task then says to <b>go back to the first one</b>, which is ascending order."]
      : [`Có ${big(total, 0)} cách xếp khác nhau. Ta đang ở cách thứ ${big(place, 0)} và cần đúng cách thứ <b>${big(place + 1, 0)}</b>.`, `There are ${big(total, 1)} different arrangements. We hold number ${big(place, 1)} and want exactly number <b>${big(place + 1, 1)}</b>.`], rows(mine, next));
    push(0, ["Sửa ngay trong mảng", "Change the array itself"], ["Không tạo mảng mới: chỉ được <b>đổi chỗ</b> các số ngay trong mảng, bộ nhớ thêm O(1).", "No second array: only <b>swaps</b> inside this one are allowed, with O(1) extra memory."], rows(mine, next));

    push(1, ["Cách 1: liệt kê tất cả", "Idea 1: list them all"], [`Liệt kê mọi cách xếp theo thứ tự rồi dò tới cách của mình. Ở đây mới có ${big(total, 0)} cách, nhưng 20 số khác nhau đã có hơn <b>2 tỉ tỉ</b> cách.`, `List every arrangement in order and look for ours. Here that is ${big(total, 1)}, but 20 different numbers already have over <b>2 billion billion</b>.`], rows([low, "soft", ["đầu tiên", "first"]], mine, [high, "soft", ["cuối cùng", "last"]]));
    let p = n - 2;
    while (p >= 0 && input[p] >= input[p + 1]) p--;
    if (p >= 0) {
      const naive = [...input];
      [naive[p], naive[p + 1]] = [naive[p + 1], naive[p]];
      const jump = this.rank(naive) - place - 1;
      push(1, ["Cách 2: đổi hai số cạnh nhau", "Idea 2: swap two neighbours"], jump
        ? [`Đổi ${input[p]} với ${input[p + 1]} thì mảng lớn lên thật, nhưng <b>nhảy qua ${big(jump, 0)} cách</b> ở giữa. Lớn hơn chưa đủ, phải là bước nhỏ nhất.`, `Swapping ${input[p]} and ${input[p + 1]} does make it larger, but it <b>skips ${big(jump, 1)} arrangement${jump === 1 ? "" : "s"}</b> in between. Larger is not enough: the step must be the smallest.`]
        : [`Đổi ${input[p]} với ${input[p + 1]}: lần này trúng, nhưng chỉ vì đuôi quá ngắn hoặc có số trùng. Với 1 3 2, cách này ra 3 1 2 và <b>bỏ sót 2 1 3</b>.`, `Swapping ${input[p]} and ${input[p + 1]} is right this time, but only by luck. On 1 3 2 it gives 3 1 2 and <b>skips 2 1 3</b>.`], { ...(jump ? rows(mine, next, [naive, "red", ["nhảy quá xa", "too far"]]) : rows(mine, next)), pair: [p, p + 1] });
    } else push(1, ["Cách 2: đổi hai số cạnh nhau", "Idea 2: swap two neighbours"], n < 2 ? ["Chỉ có một số thì <b>không có gì để đổi</b>. Với mảng dài hơn, đổi bừa hai số cạnh nhau dễ nhảy qua nhiều cách.", "With one number there is <b>nothing to swap</b>. On longer arrays a careless swap easily skips arrangements."] : ["Các số đang không tăng từ trái sang phải, nên đổi cặp nào cũng <b>không làm mảng lớn lên</b>. Phải nhận ra trường hợp này.", "The numbers never go up from left to right, so no swap <b>makes the array larger</b>. We must recognise this case."], rows(mine, next));

    // The solution: the plan's three lines fill in as we go.
    const plan = [null, null, null];
    const go = (title, text, extra) => push(2, title, text, { plan: [...plan], ...extra });
    go(["Sửa càng xa về bên phải càng tốt", "Change as far right as we can"], ["Số bên trái nặng ký hơn số bên phải. Muốn tăng <b>ít nhất</b>, hãy giữ nguyên phần bên trái dài nhất có thể.", "A number on the left weighs more than all to its right. To grow the <b>least</b>, keep the longest possible left part unchanged."], { now: 0 });
    let i = n - 2;
    go(["Đuôi đi xuống thì hết cách", "A falling tail is used up"], [n > 1 ? "Đoạn không tăng như bậc thang đi xuống <b>đã là cách xếp lớn nhất</b> của chính nó. Từ phải sang, tìm chỗ đầu tiên thấp hơn hàng xóm bên phải." : "Một số đứng một mình luôn là cách xếp lớn nhất của nó.", n > 1 ? "Bars that only go down are <b>already in their largest order</b>. From the right, find the first bar lower than its right neighbour." : "A single number is always in its largest order."], { tail: n - 1, now: 0, lines: [0] });
    while (i >= 0) {
      const a = items[i].v, b = items[i + 1].v, down = a >= b;
      go(down ? [`${a} ≥ ${b}: vẫn đi xuống`, `${a} ≥ ${b}: still falling`] : [`${a} < ${b}: tìm thấy điểm gãy`, `${a} < ${b}: found the pivot`], down
        ? [a === b ? `Bằng nhau cũng không tăng được gì. Đuôi dài thêm một số.` : `Đổi trong đoạn này không làm mảng lớn hơn. Đuôi dài thêm một số.`, a === b ? "Equal numbers give nothing to gain either. The tail grows by one." : "No reordering inside can make it larger. The tail grows by one."]
        : [`<b>${a}</b> là chỗ xa nhất về bên phải còn tăng được. Mọi số bên trái nó giữ nguyên.`, `<b>${a}</b> is the rightmost place that can still go up. Everything to its left stays.`], { i, pair: [i, i + 1], sign: down ? "≥" : "<", tail: down ? i : i + 1, now: 0, lines: down ? [1, 2] : [1] });
      if (!down) break;
      i--;
    }
    if (i < 0) {
      plan[0] = ["không có", "none"]; plan[1] = ["bỏ qua", "skipped"];
      go(["Không có điểm gãy", "There is no pivot"], ["Cả mảng là một đuôi không tăng: đây là cách xếp cuối cùng. <b>Bỏ qua bước đổi chỗ</b>, chỉ còn đảo ngược.", "The whole array is one tail that never rises, so this is the last arrangement. <b>Skip the swap</b>, only the reversal is left."], { tail: 0, now: 2, lines: [3] });
    } else {
      const v = items[i].v;
      plan[0] = [`số ${v}`, `the ${v}`];
      go([`Thay ${v} bằng số nào?`, `What replaces ${v}?`], [`Cần số <b>nhỏ nhất trong đuôi mà vẫn lớn hơn ${v}</b>. Đuôi đi xuống, nên nhìn từ phải sang, số đầu tiên lớn hơn ${v} chính là nó.`, `We need the <b>smallest number in the tail that is still larger than ${v}</b>. The tail falls, so from the right the first one above ${v} is it.`], { i, tail: i + 1, now: 1, level: v, lines: [3, 4] });
      let j = n - 1;
      while (items[j].v <= v) {
        go([`${items[j].v} ≤ ${v}: chưa đủ lớn`, `${items[j].v} ≤ ${v}: not large enough`], [`Đưa ${items[j].v} vào chỗ của ${v} thì mảng không lớn lên. Bước sang trái.`, `Putting ${items[j].v} where ${v} stands would not make the array larger. Step left.`], { i, j, tail: i + 1, now: 1, level: v, lines: [5, 6] });
        j--;
      }
      const w = items[j].v;
      go([`${w} > ${v}: chọn ${w}`, `${w} > ${v}: take ${w}`], [`${w} là số nhỏ nhất trong đuôi lớn hơn ${v}. Tăng từ ${v} lên ${w} là <b>bước tăng nhỏ nhất</b> ở chỗ này.`, `${w} is the smallest number in the tail above ${v}. Going from ${v} to ${w} is the <b>smallest rise</b> possible here.`], { i, j, tail: i + 1, now: 1, level: v, lines: [5] });
      [items[i], items[j]] = [items[j], items[i]];
      plan[1] = [`${v} thành ${w}`, `${v} becomes ${w}`];
      go(["Đổi chỗ", "Swap"], [`${w} đứng vào chỗ của ${v}. ${v} rơi đúng khe của ${w}, nên đuôi <b>vẫn không tăng</b>.`, `${w} takes the place of ${v}. And ${v} fits exactly where ${w} was, so the tail <b>still never rises</b>.`], { i, j, swapped: true, tail: i + 1, now: 1, lines: [7] });
    }
    let lo = i + 1, hi = n - 1;
    if (lo < hi) {
      go(["Đuôi đang lớn nhất, cần nhỏ nhất", "The tail is largest, we want smallest"], [i < 0 ? "Cách xếp đầu tiên là tăng dần. Đuôi đang đi xuống, nên chỉ cần <b>đảo ngược</b>, không phải sắp xếp." : "Phía trước đã tăng rồi, nên đuôi phải <b>nhỏ nhất có thể</b>: xếp tăng dần. Đuôi đang đi xuống, chỉ cần đảo ngược.", i < 0 ? "The first arrangement is ascending. The tail falls, so <b>reversing</b> it is enough, no sorting needed." : "The front has already gone up, so the tail must be <b>as small as possible</b>: ascending. It falls now, so reversing is enough."], { tail: i + 1, now: 2, lines: [9] });
      for (; lo < hi; lo++, hi--) {
        const a = items[lo].v, b = items[hi].v;
        [items[lo], items[hi]] = [items[hi], items[lo]];
        go([`Đổi hai đầu: ${a} và ${b}`, `Swap the two ends: ${a} and ${b}`], [hi - lo > 2 ? "Hai đầu đã đúng chỗ. Tiến vào trong và đổi tiếp." : "Hai con trỏ gặp nhau ở giữa: đuôi giờ đi lên.", hi - lo > 2 ? "The two ends are in place. Move inwards and swap again." : "The two pointers meet in the middle: the tail now goes up."], { lo, hi, pair: [lo, hi], tail: i + 1, up: hi - lo <= 2, now: 2, lines: [10, 11, 12] });
      }
      plan[2] = items.slice(i + 1).map((x) => x.v).join(" ");
    } else {
      plan[2] = ["đuôi có 1 số", "tail of 1 number"];
      go(["Đuôi chỉ có một số", "The tail has one number"], ["Đảo ngược một số thì không đổi gì. Xong luôn.", "Reversing a single number changes nothing. We are done."], { tail: i + 1, now: 2, lines: [9, 10] });
    }
    const answer = vals();
    if (String(answer) !== String(truth)) throw new Error(`${input}: got ${answer}, by place ${truth}`);
    push(3, ["Xong", "Done"], last ? [`Đã quay về cách đầu tiên: <b>${answer.join(" ")}</b>.`, `Back at the first arrangement: <b>${answer.join(" ")}</b>.`] : [`Kết quả <b>${answer.join(" ")}</b> đúng là cách thứ ${big(place + 1, 0)}, ngay sau cách thứ ${big(place, 0)}.`, `The result <b>${answer.join(" ")}</b> is number ${big(place + 1, 1)}, right after number ${big(place, 1)}.`], { ...rows(mine, next), done: true });
    push(3, ["Chi phí", "Cost"], ["Tìm điểm gãy, tìm số thay thế, đảo đuôi: mỗi việc đi qua mảng <b>nhiều nhất một lần</b>. Thời gian O(n), bộ nhớ thêm O(1).", "Find the pivot, find its replacement, reverse the tail: each walks the array <b>at most once</b>. O(n) time, O(1) extra memory."], { plan: [...plan], done: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tăng ít nhất: <b>sửa chỗ xa nhất về bên phải, tăng ít nhất, rồi để phần sau nhỏ nhất</b>.", "To grow the least: <b>change the rightmost place you can, raise it the least, then make the rest smallest</b>."], { plan: [...plan], done: true });
    return { n, answer, steps, ranks: [...new Set(low)] };
  },

  draw(st, g, { n, ranks }) {
    const { W } = g, side = W >= 640, room = side ? W * .54 : W, pitch = Math.min(80, (room - 4) / n), w = Math.min(58, pitch - 8), top = 48, base = top + (side ? 170 : 128), mid = side ? room / 2 : W / 2;
    const X = (k) => mid + (k - (n - 1) / 2) * pitch, tall = (v) => 32 + (base - top - 32) * (ranks.length > 1 ? ranks.indexOf(v) / (ranks.length - 1) : .4);
    st.items.forEach(({ v, id }, k) => {
      const h = tall(v), hot = k === st.i || k === st.j || st.pair?.includes(k), inTail = st.tail !== undefined && k >= st.tail;
      g.box("v" + id, X(k), base - h / 2, w, h, { t: v, size: 20, bold: true, r: 4, c: hot ? "red" : st.done ? "g2" : inTail ? "g1" : "g0", fill: hot || inTail || st.done ? "tint" : "pane", on: hot, edge: 2 });
      g.text("n" + k, X(k), base + 14, k, { size: 14 });
      const name = k === st.i ? "i" : k === st.j ? "j" : k === st.lo ? "lo" : k === st.hi ? "hi" : "";
      if (name) g.tag("p" + name, X(k), base - h - 4, 9, name);
    });
    if (st.sign) g.text("sign", (X(st.pair[0]) + X(st.pair[1])) / 2, base + 14, st.sign, { size: 20, c: "red", bold: true });
    if (st.level !== undefined) g.line("lev", X(st.i) + w / 2, base - tall(st.level), X(n - 1) + w / 2 + 4, base - tall(st.level), { c: "red", dash: true, layer: 2 });
    g.line("floor", X(0) - w / 2 - 2, base + 1, X(n - 1) + w / 2 + 2, base + 1, { c: "soft", w: 2 });
    if (st.tail !== undefined) {
      const a = X(st.tail) - w / 2, b = X(n - 1) + w / 2, y = base + 34;
      g.line("br", a, y, b, y, { c: "g1", w: 3 });
      g.line("b1", a, y, a, y - 6, { c: "g1", w: 3 });
      g.line("b2", b, y, b, y - 6, { c: "g1", w: 3 });
      const words = st.up ? ["đuôi: đã tăng dần", "tail: now rising"] : st.lo !== undefined ? ["đuôi: đang đảo", "tail: turning"] : ["đuôi: không tăng", "tail: never rises"], half = 62;
      g.text("bt", Math.max(half, Math.min(W - half, (a + b) / 2)), y + 15, words, { c: "g1", bold: true, size: 14 });
    }
    // Beside the bars (under them on a phone): places in the ordered list, or the three-line plan.
    const px = side ? room + 24 : 0, pw = W - px, rh = side ? 44 : 32, y0 = side ? 58 : base + 82;
    if (st.rows) {
      g.text("rh", px + 4, y0 - (side ? 8 : 4), ["Danh sách theo thứ tự từ điển", "The list in dictionary order"], { a: "start", c: "ink", bold: true, size: 14 });
      const cell = side ? Math.min(30, (pw - 190) / n) : Math.min(24, (pw - 170) / n);
      st.rows.map((r) => r).sort((a, b) => a.place - b.place).forEach((r, q) => {
        const y = y0 + rh * (q + .5) + 6, key = r.words[1];
        g.box("rb" + key, px + pw / 2, y, pw - 4, rh - 5, { c: r.c === "soft" ? "line" : r.c, on: r.c !== "soft", layer: 0 });
        g.text("rn" + key, px + 12, y, "#" + r.place.toLocaleString("en").replace(/,/g, g.t([".", ","])), { a: "start", size: 15, c: r.c === "soft" ? "soft" : r.c, bold: true });
        r.a.forEach((v, k) => g.text("rv" + key + "_" + k, px + 62 + cell * (k + .5), y, v, { size: 16, c: "ink", bold: true }));
        g.text("rw" + key, px + pw - 12, y, r.words, { a: "end", size: 14, c: r.c });
      });
    } else if (st.plan) {
      g.text("ph", px + 4, y0 - (side ? 8 : 4), ["Ba việc cần làm", "Three things to do"], { a: "start", c: "ink", bold: true, size: 14 });
      [["1. Tìm điểm gãy", "1. Find the pivot"], ["2. Đổi với số vừa đủ lớn", "2. Swap in the next larger"], ["3. Đảo ngược đuôi", "3. Reverse the tail"]].forEach((words, q) => {
        const y = y0 + rh * (q + .5) + 6, got = st.plan[q], now = st.now === q;
        g.box("pb" + q, px + pw / 2, y, pw - 4, rh - 5, { c: now ? "red" : got ? "g2" : "line", on: now, layer: 0 });
        g.text("pt" + q, px + 12, y, words, { a: "start", size: 15, c: now ? "red" : "ink", bold: now });
        if (got) g.text("pr" + q, px + pw - 12, y, got, { a: "end", size: 15, c: "g2", bold: true });
      });
    }
    g.text("end", 0, side ? base + 40 : y0 + rh * 3, "");
  },
};
