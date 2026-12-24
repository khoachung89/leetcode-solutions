const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1095, Find in Mountain Array. One binary search finds the peak, a second searches the rising slope and a third the falling slope, reading as few values as possible. Viewers play, pause, step or scrub, switch language, change speed and try random mountains. It reads like a binary search visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, [1, 3, 4, 6, 9, 12, 10, 7, 5, 2]] },
    both: { name: ["Có ở cả hai sườn", "On both slopes"], input: [5, [2, 3, 5, 8, 11, 9, 5, 1]] },
    none: { name: ["Không có", "Not there"], input: [6, [1, 4, 9, 8, 5, 3]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), up = 1 + R(5), down = 1 + R(5), top = 10 + R(6), side = (k) => { const set = new Set(); while (set.size < k) set.add(R(top)); return [...set].sort((x, y) => x - y); };
    const arr = [...side(up), top, ...side(down).reverse()]; return [R(4) ? arr[R(arr.length)] : R(top), arr];
  },
  code: [
    "lo, hi = 0, n - 1",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if get(mid) < get(mid + 1): lo = mid + 1",
    "    else: hi = mid",
    "peak = lo",
    "def search(lo, hi, rising):",
    "    while lo <= hi:",
    "        mid = (lo + hi) // 2; v = get(mid)",
    "        if v == target: return mid",
    "        if (v < target) == rising: lo = mid + 1",
    "        else: hi = mid - 1",
    "    return -1",
    "i = search(0, peak, True)",
    "return i if i != -1 else search(peak + 1, n - 1, False)",
  ],

  record([target, arr]) {
    const n = arr.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const read = new Set(); let calls = 0; const get = (i) => { calls++; read.add(i); return arr[i]; }, snap = () => ({ read: [...read], calls });
    push(0, ["Một dãy hình ngọn núi", "An array shaped like a mountain"], [`${n} số <b>tăng dần</b> tới đỉnh rồi <b>giảm dần</b>.`, `${n} numbers <b>rise</b> to a peak and then <b>fall</b>.`], { all: true });
    push(0, [`Tìm số ${target}, chỉ được hỏi từng ô`, `Find ${target}, asking one cell at a time`], [`Các số bị giấu, muốn biết phải gọi <b>get</b>, tối đa <b>100 lần</b>. Nếu ${target} có ở hai chỗ thì lấy <b>chỗ bên trái</b>.`, `The numbers are hidden. Each look is a <b>get</b> call, at most <b>100</b> of them. If ${target} is in two places, take the <b>left one</b>.`], { read: [], calls: 0 });
    push(1, ["Hỏi lần lượt, hay tìm nhị phân luôn?", "Ask in order, or binary search at once?"], ["Dãy có thể dài 10 000 số, hỏi lần lượt là <b>quá 100 lần</b>. Tìm nhị phân ngay thì sai, vì cả dãy <b>không được sắp thứ tự</b>.", "There may be 10,000 numbers, so asking in order <b>breaks the limit</b>. A plain binary search fails, as the whole array is <b>not sorted</b>."], { read: [], calls: 0 });
    push(2, ["Tách núi thành hai sườn", "Split the mountain into two slopes"], ["Mỗi sườn đã có thứ tự. Nên tìm <b>đỉnh</b> trước, rồi tìm nhị phân ở <b>từng sườn</b>.", "Each slope is sorted. So find the <b>peak</b> first, then binary search <b>each slope</b>."], { ...snap(), range: [0, n - 1], lines: [0] });
    let lo = 0, hi = n - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1, x = get(mid), y = get(mid + 1), up = x < y, old = [lo, hi]; if (up) lo = mid + 1; else hi = mid;
      push(2, up ? ["Tìm đỉnh: còn đang lên dốc", "Peak: still going up"] : ["Tìm đỉnh: đã xuống dốc", "Peak: going down"], up ? [`Ô ${mid} là ${x}, ô kế bên là ${y}, lớn hơn. Đỉnh nằm <b>bên phải ô ${mid}</b>.`, `Cell ${mid} holds ${x} and the next holds ${y}, which is larger. The peak is <b>right of cell ${mid}</b>.`] : [`Ô ${mid} là ${x}, ô kế bên là ${y}, nhỏ hơn. Đỉnh là <b>ô ${mid} hoặc bên trái</b>.`, `Cell ${mid} holds ${x} and the next holds ${y}, which is smaller. The peak is <b>cell ${mid} or left of it</b>.`], { ...snap(), range: [lo, hi], old, cur: [mid, mid + 1], calc: [{ t: `${x} ${up ? "<" : ">"} ${y}`, c: "g1" }], lines: up ? [2, 3] : [2, 3, 4] }); }
    const peak = lo; push(2, [`Đỉnh ở ô ${peak}`, `The peak is cell ${peak}`], [`Chỉ còn một ô nên đó là đỉnh, sau <b>${calls} lần hỏi</b>.`, `Only one cell is left, so it is the peak, after <b>${s(calls, "call", "calls")}</b>.`], { ...snap(), peak, range: [peak, peak], lines: [5] });
    const search = (a, b, rising) => { let l = a, h = b; const [v, e] = rising ? ["Sườn lên", "Rising slope"] : ["Sườn xuống", "Falling slope"];
      while (l <= h) { const mid = (l + h) >> 1, x = get(mid), old = [l, h]; if (x === target) { push(2, [`${v}: thấy ${target}`, `${e}: found ${target}`], [`Ô ${mid} đúng là <b>${target}</b>.${rising ? " Sườn lên nằm bên trái, nên <b>không cần xem sườn kia</b>." : ""}`, `Cell ${mid} holds <b>${target}</b>.${rising ? " The rising slope is on the left, so the other slope <b>need not be searched</b>." : ""}`], { ...snap(), peak, range: old, found: mid, lines: [8, 9] }); return mid; }
        const right = (x < target) === rising; if (right) l = mid + 1; else h = mid - 1; const over = l > h;
        push(2, [`${v}: ô ${mid} là ${x}`, `${e}: cell ${mid} holds ${x}`], [`${x} ${x < target ? "nhỏ" : "lớn"} hơn ${target}, sườn này đang ${rising ? "lên" : "xuống"}, nên tìm về <b>bên ${right ? "phải" : "trái"}</b>.${over ? " Nhưng đã <b>hết ô</b>." : ""}`, `${x} is ${x < target ? "less" : "more"} than ${target} and this slope ${rising ? "rises" : "falls"}, so look to the <b>${right ? "right" : "left"}</b>.${over ? " But <b>no cell is left</b>." : ""}`], { ...snap(), peak, range: over ? null : [l, h], old, cur: [mid], calc: [{ t: `${x} ${x < target ? "<" : ">"} ${target}`, c: "g1" }], lines: right ? [8, 10] : [8, 11] }); }
      return -1; };
    push(2, ["Tìm ở sườn lên trước", "Search the rising slope first"], [`Từ ô 0 tới ô ${peak} các số <b>tăng dần</b>. Tìm bên này trước vì nó cho <b>vị trí nhỏ hơn</b>.`, `Cells 0 to ${peak} <b>increase</b>. This side goes first because it gives the <b>smaller position</b>.`], { ...snap(), peak, range: [0, peak], lines: [13] });
    let answer = search(0, peak, true);
    if (answer < 0) { push(2, ["Chuyển sang sườn xuống", "Move to the falling slope"], [`Từ ô ${peak + 1} tới ô ${n - 1} các số <b>giảm dần</b>, nên hướng đi <b>đảo ngược</b>.`, `Cells ${peak + 1} to ${n - 1} <b>decrease</b>, so the directions are <b>flipped</b>.`], { ...snap(), peak, range: [peak + 1, n - 1], lines: [14] }); answer = search(peak + 1, n - 1, false); }
    if (answer !== arr.indexOf(target)) throw new Error("the first position is " + arr.indexOf(target));
    const end = { ...snap(), peak, ...(answer >= 0 ? { found: answer } : {}) };
    push(3, [`Kết quả: ${String(answer).replace("-", "−")}`, `Result: ${String(answer).replace("-", "−")}`], answer >= 0 ? [`Số ${target} ở <b>ô ${answer}</b>, sau tất cả <b>${calls} lần hỏi</b>.`, `${target} is at <b>cell ${answer}</b>, after <b>${s(calls, "call", "calls")}</b> in all.`] : [`Cả hai sườn đều không có ${target}, nên trả về <b>−1</b>.`, `Neither slope holds ${target}, so return <b>−1</b>.`], { ...end, lines: [14] });
    push(3, ["Chi phí", "Cost"], ["Ba lần tìm nhị phân: thời gian <b>O(log n)</b>, bộ nhớ <b>O(1)</b>. Với 10 000 số chỉ cần <b>khoảng 56 lần hỏi</b>.", "Three binary searches: <b>O(log n)</b> time and <b>O(1)</b> memory. For 10,000 numbers that is <b>about 56 calls</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm nhị phân không cần cả dãy có thứ tự, chỉ cần <b>mỗi lần hỏi loại được một nửa</b>. Đỉnh núi tìm được bằng cách so với <b>ô kế bên</b>.", "Binary search does not need a sorted array, only a question that <b>rules out half</b>. The peak comes from comparing with the <b>next cell</b>."], end);
    return { answer, steps, arr, n, target };
  },

  draw(st, g, { arr, n, target }) {
    const { W } = g, side = W > 640, cx = W / 2, w = Math.min(side ? 64 : 48, (W - 8) / n), X = (i) => cx + (i - (n - 1) / 2) * w, base = 212, top = Math.max(...arr), low = Math.min(...arr), H = (v) => 26 + (v - low) / (top - low || 1) * 122, r = st.range;
    g.text("floor", 0, 300, "");
    arr.forEach((v, i) => {
      const seen = st.all || (st.read || []).includes(i), cur = (st.cur || []).includes(i), hit = st.found === i, isPeak = st.peak === i, out = st.lines && st.range !== undefined && !(r && i >= r[0] && i <= r[1]) && !cur && !hit, h = H(v), c = hit ? "g2" : cur ? "g1" : isPeak ? "g3" : seen ? "g0" : "line";
      g.box("b" + i, X(i), base - h / 2, w - 8, h, { t: "", c, fill: seen ? "tint" : "pane", dash: !seen, on: hit || cur, dim: out, r: 5 });
      g.text("v" + i, X(i), base - h - 13, seen ? String(v) : "?", { size: 17, bold: seen, c: seen ? (c === "line" ? "ink" : c) : "soft", dim: out });
      g.text("i" + i, X(i), base + 15, String(i), { size: 14, bold: hit, c: hit ? "g2" : "soft" });
    });
    if (st.peak !== undefined) g.text("pk", X(st.peak), base - H(top) - 36, ["đỉnh", "peak"], { size: 15, bold: true, c: "g3" });
    if (r) { g.line("rg", X(r[0]) - w / 2 + 6, base + 32, X(r[1]) + w / 2 - 6, base + 32, { c: "g1", w: 4 }); g.text("rt", Math.max(50, Math.min(W - 50, (X(r[0]) + X(r[1])) / 2)), base + 48, ["đang tìm", "searching"], { size: 14, c: "g1", bold: true }); }
    if (st.calls !== undefined) g.text("cn", cx, base + 76, [`Tìm số ${target} · đã hỏi ${st.calls} lần`, `Looking for ${target} · ${st.calls} ${st.calls === 1 ? "call" : "calls"}`], { size: 16, bold: true, c: "ink" });
  },
};
