const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 34, Find First and Last Position of Element in Sorted Array. Every cell answers a yes or no question, and two binary searches find where no turns into yes, which are the two edges of the block of copies. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 3, 5, 8, 8, 8, 8, 10, 12], 8] },
    none: { name: ["Không có số cần tìm", "Target missing"], input: [[2, 4, 4, 7, 9, 9, 11], 6] },
    same: { name: ["Toàn số giống nhau", "All the same"], input: [[7, 7, 7, 7, 7, 7, 7, 7], 7] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 5), a = [];
    for (let v = 1 + Math.floor(Math.random() * 4); a.length < n; v += 1 + Math.floor(Math.random() * 3)) for (let c = 1 + Math.floor(Math.random() * Math.random() * 6); c && a.length < n; c--) a.push(v);
    return [a, Math.random() < .8 ? a[Math.floor(Math.random() * n)] : 1 + Math.floor(Math.random() * 15)];
  },
  code: [
    "def lower_bound(x):",
    ["    # ô đầu tiên có nums[i] >= x", "    # first index with nums[i] >= x"],
    "    lo, hi = 0, len(nums)",
    "    while lo < hi:",
    "        mid = (lo + hi) // 2",
    "        if nums[mid] < x: lo = mid + 1",
    "        else: hi = mid",
    "    return lo",
    "",
    "first = lower_bound(target)",
    "if first == len(nums) or nums[first] != target:",
    "    return [-1, -1]",
    "return [first, lower_bound(target + 1) - 1]",
  ],

  record([nums, target]) {
    const n = nums.length, steps = [], s = (v) => String(v).replace("-", "−"), T = s(target), U = s(target + 1), f = nums.indexOf(target), l = nums.lastIndexOf(target), copies = f < 0 ? 0 : l - f + 1;
    // Each question row holds what is known: "no", "yes" or null.
    const rows = [Array(n).fill(null), Array(n).fill(null)], asks = [target, target + 1];
    let shown = 0, first, last, met = -1;
    for (let lo = 0, hi = n - 1; lo <= hi && met < 0;) { const m = (lo + hi) >> 1; if (nums[m] === target) met = m; else if (nums[m] < target) lo = m + 1; else hi = m - 1; }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: rows.slice(0, shown).map((r) => [...r]), first, last, ...extra });
    const block = copies ? { block: [f, l] } : {};

    push(0, ["Mảng tăng dần, có thể trùng", "Sorted, with possible repeats"], n ? [`${n} số xếp từ nhỏ tới lớn. Một số có thể xuất hiện nhiều lần, các bản sao <b>đứng liền nhau</b>.`, `${n} number${n === 1 ? "" : "s"} from small to large. A number may appear many times, and its copies <b>stand together</b>.`] : ["Mảng này <b>rỗng</b>, cũng là một trường hợp hợp lệ.", "This array is <b>empty</b>, which is also allowed."]);
    push(0, [`Số ${T} nằm từ đâu tới đâu?`, `Where does ${T} start and end?`], copies ? [`Trả về vị trí đầu và cuối của <b>${T}</b>. Ở đây là ô ${f} và ô ${l}${copies === 1 ? ", cùng một ô" : ""}.`, `Return the first and last position of <b>${T}</b>. Here they are cells ${f} and ${l}${copies === 1 ? ", the same cell" : ""}.`] : [`Trả về vị trí đầu và cuối của <b>${T}</b>. Ở đây không có ${T}, nên phải trả về <b>[−1, −1]</b>.`, `Return the first and last position of <b>${T}</b>. There is no ${T} here, so the answer must be <b>[−1, −1]</b>.`], block);
    push(0, ["Phải nhanh", "It has to be fast"], ["Đề bắt buộc <b>O(log n)</b>: không được đọc hết mảng.", "The task demands <b>O(log n)</b>: reading the whole array is not allowed."], block);

    push(1, ["Cách 1: đọc từ trái sang phải", "Idea 1: read left to right"], ["Đúng, nhưng tốn <b>O(n)</b>. Mảng đã sắp xếp mà không dùng tới điều đó thì phí.", "Correct, but it takes <b>O(n)</b>. The array is sorted and we would not use that at all."], { scan: true });
    push(1, ["Cách 2: tìm một bản, rồi bước ra hai bên", "Idea 2: find one copy, then walk"], copies ? [`Tìm nhị phân gặp một số ${T} rồi bước từng ô sang hai bên: qua ${copies} bản sao. Nếu <b>một triệu số đều là ${T}</b> thì lại phải bước cả triệu ô.`, `Binary search hits one ${T}, then we step outwards over ${copies === 1 ? "the only copy" : `all ${copies} copies`}. If <b>a million numbers are all ${T}</b>, that is a million steps again.`] : [`Ở đây không có ${T} nên không phải bước. Nhưng nếu <b>một triệu số đều là ${T}</b> thì phải bước cả triệu ô.`, `There is no ${T} here, so no walking. But if <b>a million numbers were all ${T}</b>, we would walk a million cells.`], { walk: copies ? [met, f, l] : null });

    push(2, ["Hỏi có hay không ở từng ô", "Ask each cell yes or no"], [`Hỏi mỗi ô: "có <b>≥ ${T}</b> không?" Mảng tăng dần, nên câu trả lời luôn là một loạt <b>không</b> rồi một loạt <b>có</b>, không bao giờ xen kẽ.`, `Ask each cell: "are you <b>≥ ${T}</b>?" The array rises, so the answers are always a run of <b>no</b> and then a run of <b>yes</b>, never mixed.`], { rows: [nums.map((v) => v >= target ? "yes" : "no")], preview: true, lines: [0, 1] });
    push(2, ["Chỉ cần tìm chỗ đổi", "Only the turning point matters"], [`Ô <b>có</b> đầu tiên là nơi ${T} bắt đầu, nếu có ${T}. Một câu trả lời giúp ta biết <b>cả một phía</b>, khỏi hỏi từng ô.`, `The first <b>yes</b> is where ${T} starts, if there is any ${T}. One answer settles <b>a whole side</b>, so we need not ask every cell.`], { rows: [Array(n).fill(null)], lo: 0, hi: n, lines: [2, 9] });
    shown = 1;
    let probes = 0;
    const search = (q) => {
      const x = asks[q], X = s(x);
      let lo = 0, hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >> 1, v = nums[mid], yes = v >= x;
        probes++;
        for (let k = yes ? mid : lo; k < (yes ? hi : mid + 1); k++) rows[q][k] = yes ? "yes" : "no";
        const fill = (yes ? hi - mid : mid + 1 - lo) - 1;
        if (yes) hi = mid; else lo = mid + 1;
        push(2, yes ? [`Ô ${mid}: ${s(v)} ≥ ${X}, có`, `Cell ${mid}: ${s(v)} ≥ ${X}, yes`] : [`Ô ${mid}: ${s(v)} < ${X}, không`, `Cell ${mid}: ${s(v)} < ${X}, no`], yes
          ? [fill ? `Các ô bên phải lớn hơn hoặc bằng nó, nên <b>cũng là có</b>. Chỗ đổi nằm ở ô ${mid} hoặc bên trái: hi\u00a0=\u00a0${hi}.` : `Chỗ đổi nằm ở <b>ô ${mid}</b> hoặc bên trái nó: hi\u00a0=\u00a0${hi}.`, fill ? `Cells to its right are at least as large, so they <b>say yes too</b>. The turn is at cell ${mid} or left of it: hi\u00a0=\u00a0${hi}.` : `The turn is at <b>cell ${mid}</b> or left of it: hi\u00a0=\u00a0${hi}.`]
          : [fill ? `Các ô bên trái không lớn hơn nó, nên <b>cũng là không</b>. Chỗ đổi nằm bên phải ô ${mid}: lo\u00a0=\u00a0${lo}.` : `Chỗ đổi nằm <b>bên phải ô ${mid}</b>: lo\u00a0=\u00a0${lo}.`, fill ? `Cells to its left are no larger, so they <b>say no too</b>. The turn is right of cell ${mid}: lo\u00a0=\u00a0${lo}.` : `The turn is <b>right of cell ${mid}</b>: lo\u00a0=\u00a0${lo}.`], { q, mid, lo, hi, lines: [3, 4, yes ? 6 : 5] });
      }
      return lo;
    };
    const a = search(0);
    const hit = a < n && nums[a] === target;
    if (hit) {
      first = a;
      push(2, [`Vị trí đầu là ${a}`, `The first position is ${a}`], [`Hai con trỏ gặp nhau ở ô ${a}, ô <b>có</b> đầu tiên. Trong đó đúng là ${T}, vậy ${T} bắt đầu từ đây.`, `The pointers meet at cell ${a}, the first <b>yes</b>. It does hold ${T}, so ${T} starts here.`], { q: 0, lo: a, hi: a, lines: [7, 9, 10] });
      shown = 2;
      push(2, [`Còn vị trí cuối? Hỏi ≥ ${U}`, `And the last one? Ask ≥ ${U}`], [`Ngay sau bản ${T} cuối cùng là số đầu tiên <b>≥ ${U}</b>, hoặc hết mảng. Dùng lại đúng cách tìm cũ với câu hỏi mới.`, `Right after the last ${T} comes the first number <b>≥ ${U}</b>, or the end of the array. The same search works with the new question.`], { q: 1, lo: 0, hi: n, lines: [0, 2, 12] });
      const b = search(1);
      last = b - 1;
      push(2, [`Vị trí cuối là ${last}`, `The last position is ${last}`], [`${b === n ? `Không ô nào ≥ ${U}, nên chỗ đổi là cuối mảng, vị trí ${b}` : `Ô đầu tiên ≥ ${U} là ô ${b}`}. Lùi một bước: ${b} −\u00a01\u00a0=\u00a0<b>${last}</b>.`, `${b === n ? `No cell is ≥ ${U}, so the turn is the end of the array, position ${b}` : `The first cell ≥ ${U} is cell ${b}`}. One step back: ${b} −\u00a01\u00a0=\u00a0<b>${last}</b>.`], { q: 1, lo: b, hi: b, block: [first, last], lines: [7, 12] });
    } else push(2, a === n ? ["Không có ô nào trả lời có", "No cell says yes"] : [`Ô ${a} chứa ${s(nums[a])}, không phải ${T}`, `Cell ${a} holds ${s(nums[a])}, not ${T}`], a === n ? [n ? `Mọi số đều nhỏ hơn ${T}, nên <b>không có ${T}</b>. Khỏi cần tìm lần hai.` : `Không có số nào để hỏi, nên <b>không có ${T}</b>.`, n ? `Every number is below ${T}, so <b>${T} is absent</b>. No second search needed.` : `There is nothing to ask, so <b>${T} is absent</b>.`] : [`Đây là chỗ ${T} phải bắt đầu, nhưng lại là số khác. Vậy <b>không có ${T}</b>, khỏi cần tìm lần hai.`, `This is where ${T} would have to start, but another number is there. So <b>${T} is absent</b>. No second search needed.`], { q: 0, lo: a, hi: a, bad: true, lines: [10, 11] });
    const answer = hit ? [first, last] : [-1, -1], end = { ...block, answer };
    if (answer[0] !== f || answer[1] !== l) throw new Error("differs from a plain scan");
    push(3, [`Đáp án: [${answer.map(s).join(", ")}]`, `Answer: [${answer.map(s).join(", ")}]`], hit ? [`${T} chiếm các ô nằm giữa <b>hai chỗ đổi</b>. Chỉ hỏi ${probes} lần.`, `${T} fills the cells between the <b>two turning points</b>. We asked only ${probes} question${probes === 1 ? "" : "s"}.`] : [`Không có ${T}. Biết được sau ${probes} lần hỏi.`, `There is no ${T}. It took ${probes} question${probes === 1 ? "" : "s"} to know.`], { ...end, lines: hit ? [12] : [11] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất hai lần tìm nhị phân, mỗi lần O(log n), dù có bao nhiêu bản sao. Thời gian <b>O(log n)</b>, bộ nhớ O(1).", "At most two binary searches of O(log n) each, however many copies there are. <b>O(log n)</b> time, O(1) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng tìm <b>một số</b>, hãy tìm <b>chỗ câu trả lời đổi</b> từ không sang có. Một hàm như vậy dùng được cho cả hai đầu.", "Do not search for <b>a number</b>, search for <b>where no turns into yes</b>. One such function serves both ends."], end);
    return { nums, asks, answer, steps };
  },

  draw(st, g, { nums, asks }) {
    const { W } = g, n = nums.length, s = (v) => String(v).replace("-", "−"), left = 54, pitch = Math.min(64, (W - left - 2) / (n + 1)), w = Math.min(52, pitch - 4), x0 = (W - left - pitch * (n + 1)) / 2, X = (k) => x0 + left + (k + .5) * pitch;
    const tall = W >= 640, h = tall ? 48 : 44, y = 34 + h / 2, yi = y + h / 2 + 12, rh = tall ? 46 : 50, yr = (q) => yi + (tall ? 36 : 44) + q * rh, bh = tall ? 34 : 40, ranged = st.lo !== undefined;
    nums.forEach((v, k) => {
      const mid = k === st.mid, inBlock = st.block && k >= st.block[0] && k <= st.block[1], walk = st.walk && k >= st.walk[1] && k <= st.walk[2], out = ranged && !mid && !inBlock && (k < st.lo || k >= Math.max(st.hi, st.lo + 1));
      g.box("v" + k, X(k), y, w, h, { t: s(v), size: Math.min(20, w * .58), bold: true, c: mid ? "red" : inBlock ? "g2" : walk || st.scan ? "g1" : "g0", fill: mid || inBlock || walk || st.scan ? "tint" : "pane", on: mid || inBlock, edge: 2, dim: out && .4 });
      g.text("n" + k, X(k), yi, k, { size: 13 });
    });
    if (st.part === 2) { g.box("vend", X(n), y, w, h, { t: "", c: "soft", dash: true, fill: "none", dim: .6 }); g.text("nend", X(n), yi, n, { size: 13 }); g.text("nw", X(n), yi + 17, ["hết", "end"], { size: 13 }); }
    if (st.mid !== undefined) g.tag("mid", X(st.mid), y - h / 2 - 3, 10, ["giữa", "mid"]);
    st.rows.forEach((row, q) => {
      const on = st.q === undefined || st.q === q, yy = yr(q);
      g.text("ask" + q, x0 + 25, yy, `≥ ${s(asks[q])}?`, { size: s(asks[q]).length > 3 ? 13 : 16, c: on ? "ink" : "soft", bold: on });
      row.forEach((a, k) => {
        const turn = a === "yes" && (k === 0 || row[k - 1] === "no");
        g.box("a" + q + "_" + k, X(k), yy, w, bh, { t: a === "yes" ? "✓" : a === "no" ? "✗" : "?", size: 17, c: a === "yes" ? "g2" : a === "no" ? "g1" : "line", ink: a === "yes" ? "g2" : a === "no" ? "g1" : "soft", bold: true, fill: a ? "tint" : "none", on: turn, dash: !a, r: 4 });
      });
    });
    if (st.preview) { const k = st.rows[0].indexOf("yes"); g.tag("turn", X(k < 0 ? n : k), yr(0) + bh / 2 + 4, yr(0) + bh / 2 + 34, ["chỗ đổi", "the turn"], "red"); }
    if (st.scan && n) g.line("sc", X(0) - w / 2, yr(0), X(n - 1) + w / 2, yr(0), { arrow: true, c: "red", w: 3 });
    if (st.walk) {
      const [m, a, b] = st.walk;
      g.text("hit", X(m), yr(0) + 26, ["gặp ở đây", "found here"], { size: 14, c: "red", bold: true });
      g.box("dot", X(m), yr(0), 12, 12, { c: "red", fill: "solid", r: 6 });
      if (a < m) g.line("wl", X(m) - 10, yr(0), X(a), yr(0), { arrow: true, c: "red", w: 3 });
      if (b > m) g.line("wr", X(m) + 10, yr(0), X(b), yr(0), { arrow: true, c: "red", w: 3 });
    }
    // The part of the row that is still open, with its two pointers.
    const low = yr(Math.max(st.rows.length, 1) - 1) + bh / 2, yl = low + 12;
    if (ranged) {
      if (st.lo < st.hi) {
        g.line("range", X(st.lo), yl, X(st.hi), yl, { c: "red", w: 3 });
        g.text("lo", X(st.lo), yl + 16, "lo", { c: "red", bold: true, size: 15 });
        g.text("hi", X(st.hi), yl + 16, "hi", { c: "red", bold: true, size: 15 });
      } else g.tag("lh", X(st.lo), low + 3, yl + 16, "lo = hi");
    }
    // What is known so far.
    const yb = yr(1) + bh / 2 + (tall ? 70 : 78), bw = Math.min(200, W / 2 - 6);
    if (st.answer) g.box("ans", W / 2, yb, Math.min(300, W - 8), 46, { t: [`trả về [${st.answer.map(s).join(", ")}]`, `return [${st.answer.map(s).join(", ")}]`], size: 20, c: st.answer[0] < 0 ? "red" : "g2", fill: "tint", on: true });
    else if (st.part === 2 && !st.preview) [[["đầu", "first"], st.first], [["cuối", "last"], st.last]].forEach(([words, v], q) => g.box("got" + q, W / 2 + (q ? 1 : -1) * (bw / 2 + 4), yb, bw, 42, { t: `${g.t(words)}: ${v ?? (st.bad ? "−1" : "?")}`, size: 18, c: v !== undefined ? "g2" : st.bad ? "red" : "line", fill: v !== undefined ? "tint" : "none", on: v !== undefined }));
    g.text("end", 0, yb + 18, "");
  },
};
