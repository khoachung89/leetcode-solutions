const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4123, Minimum Cost to Delete Array. Only the two ends of a deleted piece pay, so the task becomes choosing an even set of payers, drawn as nested arcs. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -4, 1, -5, 2, -6, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, -7, 3, -5]] },
    even: { name: ["Số âm chẵn", "Even negatives"], input: [[5, -3, 6, 2, -4, 1]] },
  },
  random() {
    return [Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 17) - 9)];
  },
  code: [
    ["total = nums[0] + nums[-1]          # hai đầu luôn trả", "total = nums[0] + nums[-1]          # the ends always pay"],
    "for x in nums[1:-1]:",
    "    if x < 0:",
    "        neg_sum += x; neg_count += 1",
    ["        max_neg = max(max_neg, x)       # gần 0 nhất", "        max_neg = max(max_neg, x)       # closest to zero"],
    "    else:",
    "        min_non_neg = min(min_non_neg, x)",
    "if neg_count % 2 == 0: return total + neg_sum",
    ["return total + min(neg_sum - max_neg,       # bớt một số", "return total + min(neg_sum - max_neg,       # drop one"],
    ["                   neg_sum + min_non_neg)   # thêm một số", "                   neg_sum + min_non_neg)   # add one"],
  ],

  record([nums]) {
    const n = nums.length, steps = [], inner = nums.map((_, i) => i).slice(1, -1), neg = inner.filter((i) => nums[i] < 0), pos = inner.filter((i) => nums[i] >= 0);
    const add = (list) => list.reduce((s, i) => s + nums[i], 0), ends = nums[0] + nums[n - 1], near = neg.reduce((b, i) => b < 0 || nums[i] > nums[b] ? i : b, -1), least = pos.reduce((b, i) => b < 0 || nums[i] < nums[b] ? i : b, -1);
    const drop = near < 0 ? 0 : add(neg) - nums[near], plus = least < 0 ? Infinity : add(neg) + nums[least], odd = neg.length % 2 === 1, useDrop = drop <= plus;
    const pay = [0, ...(odd ? (useDrop ? neg.filter((i) => i !== near) : [...neg, least]) : neg), n - 1].sort((a, b) => a - b), answer = add(pay), pairs = pay.slice(0, pay.length / 2).map((i, k) => [i, pay[pay.length - 1 - k]]);
    if (n <= 9) {
      const memo = { 0: 0 }, best = (mask) => { if (mask in memo) return memo[mask]; let b = Infinity; for (let i = 0; i < n; i++) if (mask >> i & 1) for (let j = i + 1, gone = 1 << i; j < n; j++) if (mask >> j & 1) { gone |= 1 << j; b = Math.min(b, nums[i] + nums[j] + best(mask & ~gone)); } return memo[mask] = b; };
      if (best((1 << n) - 1) !== answer) throw new Error("payers differ from trying every order");
    }
    const say = (x) => x < 0 ? `(${x})` : `${x}`, sum = (list) => list.length > 6 ? `${add(list)}` : list.map((i, k) => k ? `+ ${say(nums[i])}` : `${nums[i]}`).join(" "), all = nums.map((_, i) => i), big = n > 40;
    const push = (part, title, text, extra = {}) => { if (!big || part !== 2 || steps.length < 40) steps.push({ part, title, text, left: all, pay: [], arcs: [], ...extra }); };

    push(0, ["Xóa một đoạn, chỉ hai đầu trả tiền", "Delete a piece, only its ends pay"], [`Mỗi lần xóa một đoạn liền nhau, ít nhất 2 số. Giá là <b>số đầu cộng số cuối</b>, mấy số ở giữa đi theo miễn phí. Xóa hết một lần: ${nums[0]} + ${say(nums[n - 1])} = <b>${ends}</b>.`, `Each move deletes a stretch of at least 2 numbers. The price is <b>its first plus its last</b>, and the ones between go for free. All in one move: ${nums[0]} + ${say(nums[n - 1])} = <b>${ends}</b>.`], { pay: [0, n - 1], arcs: [[0, n - 1]], shade: [0, n - 1] });
    push(0, ["Xóa sạch với giá nhỏ nhất", "Clear everything for the least"], [`Xóa xong, phần còn lại dồn khít lại rồi xóa tiếp. Số âm trả tiền thì ta <b>được lợi</b>. Giá nhỏ nhất ở đây là <b>${answer}</b>.`, `After a move the rest closes up, and we go on. When a negative number pays, we <b>gain</b>. The least total here is <b>${answer}</b>.`]);
    push(1, ["Xóa một lần cho xong?", "Just one move?"], ends > answer ? [`Một lần tốn ${ends}, trong khi có thể đạt <b>${answer}</b>. Những số âm ở giữa đã đi miễn phí, <b>uổng mất</b>.`, `One move costs ${ends}, while <b>${answer}</b> is possible. The negative numbers in the middle went for free, <b>a waste</b>.`] : [`Ở đây một lần là rẻ nhất rồi: <b>${ends}</b>. Nhưng nếu giữa mảng có nhiều số âm thì đi miễn phí là uổng.`, `Here one move is already the cheapest: <b>${ends}</b>. But with more negatives in the middle, letting them go for free is a waste.`], { pay: [0, n - 1], arcs: [[0, n - 1]], waste: ends > answer });
    push(1, ["Thử mọi thứ tự xóa?", "Try every order of moves?"], ["Quy hoạch động trên từng đoạn mất O(n³). Với 100.000 số là <b>một triệu tỉ</b> bước. Phải nhìn khác đi.", "Dynamic programming over ranges takes O(n³). For 100,000 numbers that is <b>a million billion</b> steps. We need another view."]);
    push(2, ["Ý chính: ai phải trả tiền?", "Key idea: who has to pay?"], ["Đừng hỏi thứ tự xóa, hỏi <b>số nào trả tiền</b>. Hai đầu mảng không nằm giữa ai cả nên <b>luôn phải trả</b>.", "Forget the order and ask <b>which numbers pay</b>. The two ends of the array are never between others, so they <b>always pay</b>."], { pay: [0, n - 1], lines: [0] });
    const demo = inner.length >= 2 ? [0, inner[0], inner[inner.length - 1], n - 1] : [0, n - 1];
    push(2, ["Chọn số người trả chẵn là được", "Any even group of payers works"], inner.length >= 2 ? ["Mỗi lần xóa có đúng hai người trả, nên tổng số người trả là <b>chẵn</b>. Ngược lại, nhóm chẵn nào cũng làm được: ghép <b>lồng nhau từ ngoài vào</b>, rồi xóa từ cặp trong cùng.", "Every move has exactly two payers, so their number is <b>even</b>. And any even group works: pair them up <b>nested, from the outside in</b>, then delete the innermost pair first."] : ["Mỗi lần xóa có đúng hai người trả, nên tổng số người trả luôn <b>chẵn</b>. Ở giữa có quá ít số để thêm một cặp.", "Every move has exactly two payers, so their number is always <b>even</b>. There are too few numbers in the middle for another pair."], { pay: demo, arcs: demo.length > 2 ? [[0, n - 1], [demo[1], demo[2]]] : [[0, n - 1]] });
    let s = 0, c = 0;
    const take = [0, n - 1], chips = (extra = []) => [{ c: "g0", t: [`Hai đầu: <strong>${ends}</strong>`, `Ends: <strong>${ends}</strong>`] }, { c: "g2", t: [`Tổng số âm: <strong>${s}</strong>`, `Negatives: <strong>${s}</strong>`] }, { c: c % 2 ? "red" : "g2", t: [`Số lượng: <strong>${c}</strong>`, `How many: <strong>${c}</strong>`] }, ...extra];
    let mx = -1, mn = -1;
    for (const i of inner) {
      const x = nums[i];
      if (x < 0) { s += x; c++; take.push(i); const up = mx < 0 || x > nums[mx]; if (up) mx = i; push(2, [`${x} âm: cho trả tiền`, `${x} is negative: it pays`], [`Để ${x} trả thì tổng giảm ${-x}. ${up && c > 1 ? `Nó cũng là số âm <b>gần 0 nhất</b> tới giờ, nhớ lại.` : up ? "Nhớ nó là số âm gần 0 nhất tới giờ." : ""}`, `When ${x} pays, the total drops by ${-x}. ${up && c > 1 ? "It is also the negative <b>closest to zero</b> so far, so note it." : up ? "Note it as the negative closest to zero so far." : ""}`], { pay: [...take], at: i, mx, mn, calc: chips(), lines: [1, 2, 3, 4] }); }
      else { const up = mn < 0 || x < nums[mn]; if (up) mn = i; push(2, [`${x} không âm: cho đi miễn phí`, `${x} is not negative: it goes free`], [`${up ? `Nhưng nhớ lại: đây là số không âm <b>nhỏ nhất</b> tới giờ, có thể cần nếu thiếu người trả.` : `Đã có ${nums[mn]} không lớn hơn nó, nên khỏi nhớ.`}`, `${up ? "But note it: this is the <b>smallest</b> such number so far, in case one more payer is needed." : `We already have ${nums[mn]}, which is no larger, so there is nothing to note.`}`], { pay: [...take], at: i, mx, mn, calc: chips(), lines: [1, 5, 6] }); }
    }
    if (!odd) push(2, [`${c} số âm: vừa chẵn`, `${c} negative${c === 1 ? "" : "s"}: already even`], c ? ["Mọi số âm đều được trả tiền, không cần sửa gì.", "Every negative number gets to pay. Nothing needs fixing."] : ["Không có số âm nào ở giữa, nên chỉ hai đầu trả tiền.", "There is no negative number in the middle, so only the ends pay."], { pay, arcs: pairs, calc: chips(), lines: [7] });
    else push(2, [`${c} số âm: bị lẻ, phải sửa`, `${c} negative${c === 1 ? "" : "s"}: odd, so fix it`], least < 0 ? [`Không có số không âm nào để thêm, nên phải <b>bớt ${nums[near]}</b>, số âm gần 0 nhất: ${add(neg)} − ${say(nums[near])} = <b>${drop}</b>.`, `There is no other number to add, so <b>drop ${nums[near]}</b>, the negative closest to zero: ${add(neg)} − ${say(nums[near])} = <b>${drop}</b>.`] : [`Bớt số âm gần 0 nhất: ${add(neg)} − ${say(nums[near])} = <b>${drop}</b>. Hoặc thêm số không âm nhỏ nhất: ${add(neg)} + ${nums[least]} = <b>${plus}</b>. ${drop === plus ? "Hai cách bằng nhau, ta bớt" : `Chọn cách nhỏ hơn: ${useDrop ? "bớt" : "thêm"}`} <b>${useDrop ? nums[near] : nums[least]}</b>.`, `Drop the negative closest to zero: ${add(neg)} − ${say(nums[near])} = <b>${drop}</b>. Or add the smallest other number: ${add(neg)} + ${nums[least]} = <b>${plus}</b>. ${drop === plus ? "They are equal, so we drop" : `Take the smaller one: ${useDrop ? "drop" : "add"}`} <b>${useDrop ? nums[near] : nums[least]}</b>.`], { pay, arcs: pairs, fix: useDrop ? near : least, calc: chips(), lines: [8, 9] });
    let left = all, spent = 0;
    if (!big) [...pairs].reverse().forEach(([i, j], k) => {
      const cost = nums[i] + nums[j], cut = left.filter((x) => x >= i && x <= j);
      push(3, k ? [`Rồi tới cặp ${nums[i]} và ${nums[j]}`, `Then the pair ${nums[i]} and ${nums[j]}`] : [`Xóa cặp trong cùng: ${nums[i]} và ${nums[j]}`, `Delete the innermost pair: ${nums[i]} and ${nums[j]}`], [`Đoạn này ${cut.length === 2 ? "chỉ còn hai số" : `có ${cut.length} số, ${cut.length - 2} số ở giữa miễn phí`}. Trả ${nums[i]} + ${say(nums[j])} = <b>${cost}</b>, cộng dồn ${spent + cost}.`, `This stretch has ${cut.length === 2 ? "just two numbers" : `${cut.length} numbers, ${cut.length - 2} of them free`}. Pay ${nums[i]} + ${say(nums[j])} = <b>${cost}</b>, so far ${spent + cost}.`], { left, pay: pay.filter((x) => left.includes(x)), arcs: [[i, j]], shade: [i, j], calc: [{ c: "g2", t: [`Đã trả: <strong>${spent + cost}</strong>`, `Paid: <strong>${spent + cost}</strong>`] }], lines: [7, 8, 9] });
      spent += cost; left = left.filter((x) => x < i || x > j);
    });
    const end = { pay, arcs: pairs };
    push(3, [`Giá nhỏ nhất: ${answer}`, `Least total: ${answer}`], [`Người trả tiền: ${sum(pay)}${pay.length > 6 ? "" : ` = <b>${answer}</b>`}.`, `The payers: ${sum(pay)}${pay.length > 6 ? "" : ` = <b>${answer}</b>`}.`], end);
    push(3, ["Chi phí", "Cost"], ["Đi qua mảng một lần, chỉ nhớ vài con số: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass over the array, remembering a few numbers: <b>O(n)</b> time and <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thứ tự thao tác rối quá, hãy hỏi <b>phần tử nào góp vào giá</b>. Tìm được điều kiện cho nhóm đó (ở đây: chẵn và có hai đầu) thì bài toán thành chọn số.", "When the order of moves gets messy, ask <b>which items add to the price</b>. Once you know which groups are possible (here: even, with both ends), it is only a matter of choosing."], end);
    return { nums, n, answer, steps };
  },

  draw(st, g, { nums, n }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 78 : 52, (W - 6) / n), m = st.left.length, x0 = W / 2 - m * c / 2, X = (i) => x0 + (st.left.indexOf(i) + .5) * c, top = side ? 96 : 78, y = top + c / 2 + 6;
    if (st.shade) g.box("shade", (X(st.shade[0]) + X(st.shade[1])) / 2, y, X(st.shade[1]) - X(st.shade[0]) + c + 2, c + 8, { layer: 0, c: "red", fill: "tint", edge: 1.5, dash: true, r: 9 });
    st.left.forEach((i) => {
      const v = nums[i], pays = st.pay.includes(i), now = st.at === i, wasted = st.waste && v < 0 && !pays, fix = st.fix === i;
      g.box("n" + i, X(i), y, c - 6, c - 6, { t: v, size: c * .4, c: now || wasted || fix ? "red" : pays ? (v < 0 ? "g2" : "g0") : "line", fill: pays ? "tint" : "pane", on: now || pays || wasted || fix, dash: wasted || fix && !pays, dim: st.pay.length > 0 && !pays && !now && !wasted && !fix && .55 });
      const tag = st.mx === i ? ["gần 0", "near 0"] : st.mn === i ? ["nhỏ nhất", "smallest"] : pays ? ["trả", "pays"] : wasted ? ["uổng", "wasted"] : fix ? ["bớt", "dropped"] : "";
      if (tag) g.text("t" + i, X(i), y + c / 2 + 12, fix && pays ? ["thêm", "added"] : tag, { size: Math.min(14, c * .28), c: fix || wasted ? "red" : st.mx === i || st.mn === i ? "g1" : v < 0 ? "g2" : "g0", bold: true });
    });
    st.arcs.forEach(([i, j]) => { if (st.left.includes(i) && st.left.includes(j)) { const w = X(j) - X(i); g.line(`arc${i}-${j}`, X(i), y - c / 2, X(j), y - c / 2, { c: nums[i] + nums[j] < 0 ? "g2" : "g0", w: 2.5, bend: Math.min(top - 16, 14 + w * .16) }); } });
    g.text("legend", W / 2, y + c / 2 + 38, st.arcs.length ? ["mỗi vòng cung: hai số trả tiền cho một lần xóa", "each arc: the two payers of one move"] : "", { size: side ? 14 : 13 });
    g.text("floor", 0, y + c / 2 + 40, "");
  },
};
