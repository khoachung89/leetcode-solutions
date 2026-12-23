const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 330, Patching Array. A bar shows every sum that can already be made, and each number used or added lays a shifted copy of that bar behind it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greedy coverage visualizer on a number line.",
  limit: 400,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 10], 20] },
    one: { name: ["Thiếu một số", "One missing"], input: [[1, 3], 6] },
    far: { name: ["Bắt đầu quá xa", "Starts too far"], input: [[4, 6, 23], 24] },
  },
  random() {
    const n = 8 + Math.floor(Math.random() * 17);
    return [Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => 1 + Math.floor(Math.random() * n)).sort((a, b) => a - b), n];
  },
  code: [
    ["miss = 1            # số nhỏ nhất chưa tạo được", "miss = 1            # smallest sum we cannot make"],
    "i = patches = 0",
    "while miss <= n:",
    "    if i < len(nums) and nums[i] <= miss:",
    "        miss += nums[i]",
    "        i += 1",
    "    else:",
    ["        miss += miss    # thêm chính số miss", "        miss += miss    # add miss itself"],
    "        patches += 1",
    "return patches",
  ],

  record([nums, n]) {
    const steps = [], len = nums.length, small = n <= 2000;
    // Every sum up to n that a list of numbers can make (only for a small n).
    const sums = (list) => { const can = Array(n + 1).fill(false); can[0] = true; for (const x of list) for (let v = n; v >= x; v--) if (can[v - x]) can[v] = true; return can; };
    let items = nums.map((v, i) => ({ id: "n" + i, v })), miss = 1, i = 0, patches = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, items: items.map((x) => ({ ...x })), miss, ...extra });
    const list = (xs) => xs.length > 8 ? xs.slice(0, 7).join(", ") + ", …" : xs.join(", "), shown = `[${list(nums)}]`;

    const can = small ? sums(nums) : null, lack = can ? can.map((x, v) => x ? 0 : v).filter(Boolean) : null;
    push(0, [`Tạo mọi số từ 1 đến ${n}`, `Make every number from 1 to ${n}`], [`Mảng ${shown} đã xếp tăng dần. Mỗi số từ 1 đến ${n} phải là <b>tổng của vài số</b> trong mảng, mỗi số dùng nhiều nhất một lần.`, `The array ${shown} is sorted. Every number from 1 to ${n} must be a <b>sum of some elements</b>, each used at most once.`], { can });
    push(0, ["Thêm càng ít số càng tốt", "Add as few numbers as possible"], !lack ? [`Nếu có số chưa tạo được thì ta được <b>thêm</b> vài số vào mảng. Cần thêm ít nhất bao nhiêu số?`, `If some number cannot be made, we may <b>add</b> numbers to the array. What is the fewest we must add?`]
      : lack.length ? [`Bây giờ còn thiếu: <b>${list(lack)}</b>${lack.length > 8 ? "" : "."} Ta được thêm số vào mảng. Cần thêm <b>ít nhất</b> bao nhiêu số?`, `Right now these are missing: <b>${list(lack)}</b>${lack.length > 8 ? "" : "."} We may add numbers to the array. What is the <b>fewest</b> we must add?`]
        : ["Mảng này đã tạo được hết. Nói chung, nếu còn thiếu thì ta được thêm số. Hỏi cần thêm <b>ít nhất</b> bao nhiêu số.", "This array already makes them all. In general we may add numbers when some are missing. The question is the <b>fewest</b> we must add."], { can, lack: true });
    push(1, ["Thiếu số nào thêm số đó?", "Add every missing number?"], lack && lack.length ? [`Cách này phải thêm tới <b>${lack.length}</b> số. Quá phí: mỗi số mới còn <b>cộng được với các số cũ</b> để tạo ra nhiều tổng khác.`, `That adds as many as <b>${lack.length}</b> number${lack.length === 1 ? "" : "s"}. In general it is wasteful: each new number also <b>combines with the old ones</b> into many other sums.`]
      : ["Cách này có thể rất phí: mỗi số mới còn <b>cộng được với các số cũ</b> để tạo ra nhiều tổng khác.", "This can be very wasteful: each new number also <b>combines with the old ones</b> into many other sums."], { can, lack: true });
    push(1, ["Thử mọi tổng thì quá nhiều", "Trying every sum is too much"], ["Mảng có k số thì có 2ᵏ cách chọn, và n có thể lên tới hơn <b>2 tỉ</b>. Không thể liệt kê từng tổng. Cần một cách nhớ gọn hơn.", "With k numbers there are 2ᵏ choices, and n can exceed <b>2 billion</b>. We cannot list the sums one by one. We need a shorter way to remember them."], { can });

    push(2, ["Chỉ nhớ một con số: miss", "Remember one number: miss"], ["<b>miss</b> là số nhỏ nhất chưa tạo được. Nghĩa là mọi số từ 0 đến miss − 1 đều tạo được, thành <b>một dải liền</b>. Ban đầu chỉ có tổng 0, miss = 1.", "<b>miss</b> is the smallest number we cannot make. So everything from 0 to miss − 1 can be made: <b>one solid bar</b>. At first there is only the sum 0, and miss = 1."], { run: true, lines: [0, 1] });
    while (miss <= n) {
      const old = miss;
      if (i < len && nums[i] <= miss) {
        const x = nums[i];
        items.find((q) => q.id === "n" + i).on = true;
        miss += x; i++;
        push(2, [`Dùng số ${x} có sẵn`, `Use the ${x} we have`], [`${x} ≤ miss = ${old}. Cộng ${x} vào mọi tổng cũ được ${old === 1 ? `thêm tổng ${x}` : `dải từ ${x} đến ${miss - 1}`}, <b>nối liền</b> dải cũ. miss tăng thành <b>${miss}</b>.`, `${x} ≤ miss = ${old}. Adding ${x} to every old sum gives ${old === 1 ? `the sum ${x}` : `the bar ${x} to ${miss - 1}`}, which <b>joins</b> the old one. miss becomes <b>${miss}</b>.`], { run: true, old, add: x, now: "n" + (i - 1), lines: [2, 3, 4, 5] });
      } else {
        const x = nums[i];
        push(2, [`Hở ở số ${miss}`, `A gap at ${miss}`], x !== undefined
          ? [`Số tiếp theo là ${x}, lớn hơn miss. Dùng ngay ${x} thì chỉ được từ ${x} trở lên, số <b>${miss}</b> vẫn không tạo được. Phải thêm một số.`, `The next number is ${x}, larger than miss. Using ${x} now gives only ${x} and up, so <b>${miss}</b> still cannot be made. We must add a number.`]
          : [`Mảng đã hết số mà <b>${miss}</b> vẫn chưa tạo được. Phải thêm một số.`, `The array is used up and <b>${miss}</b> still cannot be made. We must add a number.`], { run: true, old, add: x, gap: true, now: x === undefined ? null : "n" + i, lines: [2, 3, 6] });
        const id = "p" + patches.length;
        items.push({ id, v: miss, on: true, patch: true });
        items.sort((a, b) => a.v - b.v || !!b.patch - !!a.patch);
        patches.push(miss); miss *= 2;
        push(2, [`Thêm đúng số ${old}`, `Add exactly ${old}`], [`Muốn tạo ${old} thì số thêm phải ≤ ${old}. Chọn <b>${old}</b> là lớn nhất nên kéo xa nhất: dải dài <b>gấp đôi</b>, tới ${miss - 1}. miss = <b>${miss}</b>.`, `To make ${old}, the new number must be ≤ ${old}. The largest choice, <b>${old}</b>, reaches farthest: the bar <b>doubles</b> and ends at ${miss - 1}. miss = <b>${miss}</b>.`], { run: true, old, add: old, now: id, lines: [6, 7, 8] });
      }
    }
    const rest = len - i;
    push(2, [`miss = ${miss} đã vượt ${n}`, `miss = ${miss} is past ${n}`], [`Mọi số từ 1 đến ${n} đều tạo được, dừng lại.${rest ? ` ${rest} số cuối của mảng không cần xét nữa.` : ""}`, `Everything from 1 to ${n} can be made, so we stop.${rest ? ` The last ${rest === 1 ? "number of the array is" : rest + " numbers of the array are"} not even needed.` : ""}`], { run: true, lines: [2, 9] });
    if (small && sums([...nums, ...patches]).includes(false)) throw new Error("some sum is still missing");
    const answer = patches.length, look = { run: true, final: true };
    push(3, answer ? [`Thêm ${answer} số`, `Add ${answer} number${answer === 1 ? "" : "s"}`] : ["Không cần thêm số nào", "Nothing to add"], answer ? [`Các số thêm: <b>${list(patches)}</b>. ${lack ? `Trước đó thiếu ${lack.length} số, vậy mà chỉ cần thêm ${answer}.` : `Chỉ ${answer} số là phủ hết tới ${n}.`}`, `The added number${answer === 1 ? "" : "s"}: <b>${list(patches)}</b>. ${lack ? `${lack.length} ${lack.length === 1 ? "sum was" : "sums were"} missing, and adding ${answer} was enough.` : `That is enough to cover everything up to ${n}.`}`] : ["Mảng ban đầu đã tạo được mọi số cần thiết. Đáp án là <b>0</b>.", "The original array already makes everything we need. The answer is <b>0</b>."], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi số trong mảng được xét một lần, mỗi lần thêm lại làm dải dài gấp đôi: <b>O(độ dài mảng + log n)</b>. Bộ nhớ <b>O(1)</b>. Với n hơn 2 tỉ cũng không thêm quá 31 số.", "Each element is looked at once, and every added number doubles the bar: <b>O(array length + log n)</b>. Memory is <b>O(1)</b>. Even with n above 2 billion, at most 31 numbers are added."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng nhớ mọi tổng, chỉ nhớ <b>chỗ hở đầu tiên</b>. Khi buộc phải vá, hãy chọn miếng vá <b>vừa đủ khít mà dài nhất</b>.", "Do not remember every sum, only <b>the first gap</b>. When a patch is forced, pick the <b>longest one that still leaves no gap</b>."], look);
    return { nums, n, answer, steps };
  },

  draw(st, g, { n, steps }) {
    const { W } = g, phone = W < 500, most = steps[steps.length - 1].items.length;
    // The array, with added numbers slotted in.
    const lab = phone ? 48 : 70, ip = Math.min(phone ? 44 : 60, (W - lab - 4) / most), c = Math.min(phone ? 38 : 46, ip - 4), ix = (W - lab - ip * st.items.length) / 2 + lab, IX = (k) => ix + (k + .5) * ip, y0 = c / 2 + 26;
    g.text("la", ix - 10, y0, ["mảng", "array"], { a: "end", size: phone ? 14 : 16 });
    st.items.forEach((x, k) => {
      const now = st.now === x.id, col = x.patch ? "red" : x.on ? "g2" : "line";
      g.box("i" + x.id, IX(k), y0, c, c, { t: x.v, size: Math.min(c * .46, c * 1.5 / String(x.v).length), c: now && !x.patch ? st.gap ? "red" : "g2" : col, fill: x.on ? "tint" : "pane", dash: x.patch, on: now || x.patch, pop: now, dim: st.final && !x.on && .5 });
      if (x.patch) g.text("t" + x.id, IX(k), y0 - c / 2 - 14, ip > 40 ? ["thêm", "added"] : "+", { size: ip > 40 ? 13 : 17, c: "red", bold: true });
    });
    // Numbers left over always stand at the end of the row.
    const spare = st.items.findIndex((x) => !x.on);
    if (st.final && spare >= 0) g.text("spare", Math.min(W - 36, (IX(spare) + IX(st.items.length - 1)) / 2), y0 + c / 2 + 14, ["không cần", "not needed"], { size: 13 });

    // The number line from 0 to n.
    const pitch = Math.min(phone ? 30 : 48, (W - 8) / (n + 1)), x0 = (W - pitch * (n + 1)) / 2, X = (v) => x0 + (v + .5) * pitch, bh = phone ? 24 : 30, b1 = y0 + c / 2 + (phone ? 54 : 62), b2 = b1 + bh + 34, y1 = b2 + bh / 2 + (phone ? 54 : 60), ch = phone ? 30 : 38;
    const bar = (key, a, b, y, col, words, o = {}) => {
      const from = Math.min(a, n + 1), to = Math.min(b, n);
      if (from > to) return void g.text(key + "t", W / 2, y - bh / 2 - 12, words, { size: 14, c: col, bold: true });
      const xa = X(from) - pitch / 2 + 1, xb = X(to) + pitch / 2 - 1, wide = g.t(words).length * 7.6;
      g.box(key, (xa + xb) / 2, y, xb - xa, bh, { c: col, fill: o.dash ? "tint" : "solid", dash: o.dash, r: 5, from: o.from });
      g.text(key + "t", Math.max(wide / 2 + 2, Math.min(W - wide / 2 - 2, (xa + xb) / 2)), y - bh / 2 - 12, words, { size: 14, c: col, bold: true });
    };
    if (st.run && st.old) {
      bar("b1", 0, st.old - 1, b1, "g0", st.old === 1 ? ["đã có: 0", "so far: 0"] : [`đã có: 0 … ${st.old - 1}`, `so far: 0 … ${st.old - 1}`]);
      if (st.add) bar("b2", st.add, st.add + st.old - 1, b2, st.gap ? "soft" : "g1", st.old === 1 ? [`cộng ${st.add}: ${st.add}`, `plus ${st.add}: ${st.add}`] : [`cộng ${st.add}: ${st.add} … ${st.add + st.old - 1}`, `plus ${st.add}: ${st.add} … ${st.add + st.old - 1}`], { dash: st.gap, from: [X(Math.min(n, (st.old - 1) / 2)), b1] });
    }
    // Which sums can be made: a solid stretch during the run, any pattern before it.
    const at = st.gap ? st.old : st.miss, every = pitch >= 20 ? 1 : pitch >= 11 ? 2 : 5;
    for (let v = 0; v <= n; v++) {
      const ok = st.run ? v < at : st.can?.[v], hole = st.run ? v === at : st.lack && !ok, fresh = st.run && ok && st.old && !st.gap && v >= st.old;
      g.box("v" + v, X(v), y1, pitch - 1.5, ch, { c: hole ? "red" : fresh ? "g1" : ok ? st.run ? "g0" : "g2" : "line", fill: ok || hole ? "tint" : "pane", on: st.run && hole, r: 3 });
      if (v % every === 0 || v === n && n % every > every / 2) g.text("n" + v, X(v), y1 + ch / 2 + 12, v, { size: pitch >= 24 ? 14 : 13, c: hole ? "red" : ok ? "ink" : "soft", bold: hole });
    }
    if (st.run) {
      if (at <= n) g.tag("miss", X(at), y1 - ch / 2 - 2, y1 - ch / 2 - 22, `miss = ${at}`);
      else g.text("full", W / 2, y1 - ch / 2 - 16, [`tạo được hết 1 … ${n}`, `all of 1 … ${n} can be made`], { size: 14, c: "g2", bold: true });
    } else if (st.can) g.text("legend", W / 2, y1 - ch / 2 - 16, st.lack ? ["Ô đỏ: chưa tạo được", "Red: cannot be made yet"] : ["Ô tô màu: tạo được từ mảng", "Shaded: can be made from the array"], { size: 14 });
    g.text("floor", 0, y1 + ch / 2 + 14, "");
  },
};
