const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 35, Search Insert Position. Binary search halves the range until only the border between smaller and larger numbers is left. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 5, 6, 8, 11, 14], 7] },
    found: { name: ["Có sẵn trong mảng", "Already there"], input: [[2, 4, 7, 9, 12, 15], 4] },
    end: { name: ["Lớn hơn tất cả", "Larger than all"], input: [[1, 3, 5, 6], 7] },
  },
  random() {
    let v = Math.floor(Math.random() * 6) - 4;
    const nums = Array.from({ length: 5 + Math.floor(Math.random() * 4) }, () => v += 1 + Math.floor(Math.random() * 4));
    return [nums, nums[0] - 1 + Math.floor(Math.random() * (v - nums[0] + 3))];
  },
  code: [
    "lo, hi = 0, len(nums)",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if nums[mid] < target:",
    "        lo = mid + 1",
    "    else:",
    "        hi = mid",
    "return lo",
  ],

  record([nums, target]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), T = show(target);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let plain = 0;
    while (plain < n && nums[plain] < target) plain++;
    const found = nums[plain] === target;

    push(0, [`${T} nằm ở đâu, hoặc chèn vào đâu?`, `Where is ${T}, or where would it go?`], [`Mảng có ${n} số <b>đã sắp xếp</b>, không số nào trùng. Nếu có ${T}, trả về vị trí của nó. Nếu không, trả về chỗ cần chèn để mảng vẫn đúng thứ tự.`, `The array holds ${n} <b>sorted</b> number${n === 1 ? "" : "s"}, all different. If ${T} is there, return its position. If not, return where to insert it so the order still holds.`]);
    push(0, [`Ở đây là vị trí ${plain}`, `Here it is position ${plain}`], found ? [`${T} đã có sẵn ở ô <b>${plain}</b>.`, `${T} is already in cell <b>${plain}</b>.`] : plain === n ? [`Mọi số đều nhỏ hơn ${T}, nên nó đứng <b>cuối cùng</b>.`, `Every number is smaller than ${T}, so it goes <b>last</b>.`] : [`${T} phải đứng ngay trước ${show(nums[plain])}, tức là chiếm ô <b>${plain}</b>.`, `${T} must stand right before ${show(nums[plain])}, taking cell <b>${plain}</b>.`], { answer: plain });

    push(1, ["Dò từng ô từ trái sang?", "Check cell by cell?"], [`Ở đây phải xem ${Math.min(n, plain + 1)} ô, xấu nhất là cả n ô: <b>O(n)</b>. Đề yêu cầu <b>O(log n)</b>, và ta chưa hề dùng việc mảng đã sắp xếp.`, `That looks at ${Math.min(n, plain + 1)} cell${Math.min(n, plain + 1) === 1 ? "" : "s"} here, and all n at worst: <b>O(n)</b>. The problem wants <b>O(log n)</b>, and we have not used the sorted order.`], { scan: Math.min(n, plain + 1) });
    push(1, ["Thật ra ta tìm một ranh giới", "We are really looking for a border"], [`Bên trái là các số <b>nhỏ hơn ${T}</b>, bên phải là các số <b>từ ${T} trở lên</b>. Đáp án là ô đầu tiên của bên phải, dù ${T} có trong mảng hay không.`, `On the left are numbers <b>smaller than ${T}</b>, on the right numbers <b>${T} or more</b>. The answer is the first cell of the right side, whether ${T} is there or not.`], { small: plain, large: plain, border: plain });

    let lo = 0, hi = n, looks = 0;
    const now = () => ({ lo, hi, small: lo, large: hi });
    push(2, ["Ranh giới có thể ở bất kỳ đâu", "The border could be anywhere"], [`<b>lo</b> và <b>hi</b> kẹp lấy ranh giới. hi bắt đầu ở ô ${n}, <b>sau ô cuối</b>, vì ${T} có thể lớn hơn tất cả.`, `<b>lo</b> and <b>hi</b> enclose the border. hi starts at ${n}, <b>past the last cell</b>, because ${T} may be larger than everything.`], { ...now(), lines: [0] });
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2), v = nums[mid], less = v < target;
      looks++;
      push(2, [`Nhìn ô giữa: ô ${mid}`, `Look in the middle: cell ${mid}`], less ? [`${show(v)} <b>nhỏ hơn</b> ${T}. Vậy nó và mọi số bên trái đều nhỏ hơn.`, `${show(v)} is <b>smaller</b> than ${T}. So it and everything to its left are smaller.`] : v === target ? [`${show(v)} <b>bằng</b> ${T}, thuộc bên phải ranh giới.`, `${show(v)} <b>equals</b> ${T}, so it belongs to the right side.`] : [`${show(v)} <b>lớn hơn</b> ${T}. Vậy nó và mọi số bên phải đều lớn hơn.`, `${show(v)} is <b>larger</b> than ${T}. So it and everything to its right are larger.`], { ...now(), mid, less, calc: [{ c: "g3", t: `mid = (${lo} + ${hi}) // 2 = <strong>${mid}</strong>` }], lines: [1, 2, 3] });
      const before = hi - lo;
      if (less) lo = mid + 1; else hi = mid;
      const left = hi - lo;
      push(2, less ? [`lo nhảy tới ${lo}`, `lo jumps to ${lo}`] : [`hi lùi về ${hi}`, `hi drops to ${hi}`], left ? [`Từ ${before} ô chưa rõ, chỉ còn <b>${left}</b>.`, `Of ${before} unknown cell${before === 1 ? "" : "s"}, only <b>${left}</b> ${left === 1 ? "is" : "are"} left.`] : ["Không còn ô nào chưa rõ: lo và hi <b>gặp nhau ở ranh giới</b>.", "No unknown cell is left: lo and hi <b>meet at the border</b>."], { ...now(), lines: less ? [4] : [5, 6] });
    }
    if (lo !== plain) throw new Error("recorded run differs from a linear scan");

    const end = { answer: lo };
    push(3, ["Xong", "Done"], [`Trả về <b>${lo}</b>, sau khi chỉ nhìn ${looks} ô.`, `Return <b>${lo}</b>, after looking at only ${looks} cell${looks === 1 ? "" : "s"}.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần nhìn bỏ đi khoảng <b>một nửa</b>: thời gian <b>O(log n)</b>. Một triệu số chỉ cần khoảng 20 lần. Bộ nhớ O(1).", "Each look drops about <b>half</b>: <b>O(log n)</b> time. A million numbers take about 20 looks. O(1) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng nghĩ “tìm đúng số đó”. Hãy tìm <b>ô đầu tiên thỏa điều kiện</b>. Cách này xử lý luôn cả khi không có số cần tìm.", "Do not think “find that number”. Find <b>the first cell that meets the condition</b>. It also covers the case where the number is missing."], end);
    return { nums, target, answer: lo, steps };
  },

  draw(st, g, { nums, target }) {
    const { W } = g, n = nums.length, pitch = Math.min(84, (W - 4) / (n + 1)), c = Math.min(60, pitch - 5), y = 132, show = (v) => String(v).replace("-", "−");
    const X = (k) => W / 2 + (k - n / 2) * pitch, final = st.answer !== undefined, hit = final && nums[st.answer] === target;
    // When the answer is a gap, the numbers from there on move over to make room.
    const at = (k) => X(final && !hit && k >= st.answer ? k + 1 : k);
    nums.forEach((v, k) => {
      const small = st.small !== undefined && k < st.small, large = st.large !== undefined && k >= st.large, mid = k === st.mid, scan = k < (st.scan || 0), good = hit && k === st.answer;
      g.box("v" + k, at(k), y, c, c, { t: show(v), size: Math.min(26, c * .46), c: mid || scan ? "red" : good ? "g2" : small ? "g1" : large ? "g0" : "line", fill: small || large || good ? "tint" : "pane", on: mid || good, pop: mid || good, dim: (small || large) && st.border === undefined && .5 });
      g.text("n" + k, X(k), y + c / 2 + 16, String(k), { size: 14 });
    });
    if (st.hi !== undefined || final && !hit) g.text("n" + n, X(n), y + c / 2 + 16, String(n), { size: 14 });
    if (st.hi !== undefined) g.box("past", X(n), y, c, c, { dash: true, fill: "none", dim: .6 });
    if (!hit) g.box("goal", final ? X(st.answer) : W / 2, final ? y : 26, final ? c : 96, final ? c : 36, { t: final ? show(target) : [`tìm ${show(target)}`, `find ${show(target)}`], size: final ? Math.min(26, c * .46) : 18, c: "g2", fill: "tint", on: true, bold: true, r: final ? 6 : 18 });
    else g.box("goal", W / 2, 26, 96, 36, { t: [`tìm ${show(target)}`, `find ${show(target)}`], size: 18, c: "g2", fill: "tint", on: true, bold: true, r: 18 });

    const low = y + c / 2 + 28;
    if (st.mid !== undefined) g.tag("mid", X(st.mid), y - c / 2 - 8, y - c / 2 - 34, "mid", "red");
    if (st.lo !== undefined) {
      if (st.lo === st.hi) g.tag("lo", X(st.lo), low, low + 36, "lo = hi", "g2");
      else { g.tag("lo", X(st.lo), low, low + 36, "lo", "g1"); g.tag("hi", X(st.hi), low, low + 36, "hi", "g0"); }
    }
    if (st.border !== undefined) {
      const x = X(st.border) - pitch / 2;
      g.line("cut", x, y - c / 2 - 16, x, y + c / 2 + 16, { c: "red", w: 4 });
      if (st.border > 0) g.text("less", W < 500 && st.border < 3 ? Math.max(48, (X(0) + X(st.border - 1)) / 2) : (X(0) + X(st.border - 1)) / 2, low + 14, [`nhỏ hơn ${show(target)}`, `below ${show(target)}`], { c: "g1", bold: true, size: 14 });
      if (st.border < n) g.text("more", (X(st.border) + X(n - 1)) / 2, low + (st.border > 0 && (st.border < 3 || n - st.border < 3) ? 36 : 14), [`từ ${show(target)} trở lên`, `${show(target)} or more`], { c: "g0", bold: true, size: 14 });
    }
    g.text("floor", 0, low + 44, "");
  },
};
