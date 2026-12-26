const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3471, Find the Largest Almost Missing Integer. Ask how many windows cover a position rather than a value. Inner positions always lie in at least two windows, so only the first and the last element can qualify, apart from the cases k = 1 and k = n. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 7, 2, 1, 7], 4] },
    ex1: { name: ["k bằng 1", "Windows of length 1"], input: [[1, 2, 5, 5], 1] },
    ex2: { name: ["Cửa sổ dài bằng cả mảng", "One window for everything"], input: [[4, 1, 4], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(0, 9)), r(1, n)];
  },
  code: [
    "if k == n:",
    "    return max(nums)",
    "if k == 1:",
    "    return max(values seen once, default=-1)",
    "best = -1",
    "for x in (nums[0], nums[-1]):",
    "    if cnt[x] == 1:",
    "        best = max(best, x)",
    "return best",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = n - k + 1, cov = A.map((_, p) => Math.min(p, n - k) - Math.max(0, p - k + 1) + 1), vals = [...new Set(A)], hit = (v) => { let c = 0; for (let i = 0; i < m; i++) if (A.slice(i, i + k).includes(v)) c++; return c; }, okv = vals.filter((v) => hit(v) === 1), plain = okv.length ? Math.max(...okv) : -1, cnt = (v) => A.filter((x) => x === v).length, mx = Math.max(...A);
    let answer = -1; if (k === n) answer = mx; else if (k === 1) vals.forEach((v) => { if (cnt(v) === 1) answer = Math.max(answer, v); }); else for (const v of [A[0], A[n - 1]]) if (cnt(v) === 1) answer = Math.max(answer, v);
    if (answer !== plain) throw new Error("recorded run differs from checking every window");
    const once = vals.filter((v) => cnt(v) === 1), big = once.length ? Math.max(...once) : -1, pw = (v) => A.map((x, i) => (x === v ? i : -1)).filter((i) => i >= 0), wins = (v) => Array.from({ length: m }, (_, i) => i).filter((i) => A.slice(i, i + k).includes(v)), W0 = { w: 1 }, N = hit(mx);
    push(0, [`Số nằm trong đúng một cửa sổ dài ${num(k)}`, `A value in exactly one window of length ${numE(k)}`], [`Cửa sổ là ${k > 1 ? num(k) + " ô liền nhau" : "một ô"}. Tìm giá trị <b>lớn nhất</b> chỉ có mặt trong <b>đúng một</b> cửa sổ, không có thì trả về −1.`, `A window is ${k > 1 ? numE(k) + " cells in a row" : "a single cell"}. Find the <b>largest</b> value present in <b>exactly one</b> window, or return −1.`], W0);
    push(0, answer < 0 ? ["Không có giá trị nào: −1", "No such value: −1"] : [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], answer < 0 ? ["Giá trị nào cũng có mặt trong hai cửa sổ trở lên.", "Every value is present in two windows or more."] : [`Chỉ một cửa sổ có chứa ${num(answer)}.`, `Only one window contains ${numE(answer)}.`], { w: 1, res: answer < 0 ? [] : pw(answer), wh: answer < 0 ? [] : wins(answer) });
    const tb = big > answer && k > 1 ? big : N > 1 ? mx : -1;
    push(1, tb >= 0 ? [`Lấy ngay số lớn ${num(tb)}?`, `Just take the large ${numE(tb)}?`] : ["Đếm từng cửa sổ?", "Count window by window?"], tb >= 0 ? [`${cnt(tb) === 1 ? `${num(tb)} chỉ xuất hiện một lần trong mảng, nhưng` : `${num(tb)} lớn nhất, nhưng`} nằm trong tận <b>${num(hit(tb))}</b> cửa sổ. Đếm cho từng giá trị thì đúng, nhưng tốn O(n·k).`, `${cnt(tb) === 1 ? `${numE(tb)} appears once in the array, but` : `${numE(tb)} is the largest, but`} it lies in <b>${numE(hit(tb))}</b> windows. Counting windows for every value works, but costs O(n·k).`] : ["Ghi lại giá trị nào nằm trong những cửa sổ nào thì đúng, nhưng tốn O(n·k) và <b>phí công</b>.", "Recording which windows hold which values works, but it costs O(n·k) and is <b>wasted effort</b>."], tb >= 0 ? { w: 1, bad: pw(tb), wb: wins(tb) } : W0);
    push(1, ["Đừng hỏi về giá trị, hỏi về vị trí", "Ask about the position, not the value"], [k === n ? "Mỗi vị trí nằm trong mấy cửa sổ? Ở đây chỉ có <b>một</b> cửa sổ, chứa tất cả." : k === 1 ? "Mỗi vị trí nằm trong mấy cửa sổ? Ở đây mỗi ô <b>là</b> một cửa sổ." : "Mỗi vị trí nằm trong mấy cửa sổ? Hai đầu mảng ít hơn hẳn phần giữa.", k === n ? "How many windows cover each position? Here there is just <b>one</b> window, and it holds everything." : k === 1 ? "How many windows cover each position? Here each cell <b>is</b> a window." : "How many windows cover each position? Far fewer at the two ends than in the middle."], { w: 1, cov: 1 });
    if (k === n) { push(2, ["k = n: chỉ có một cửa sổ", "k = n: there is a single window"], ["Giá trị nào cũng nằm trong đúng cửa sổ ấy, kể cả giá trị lặp lại.", "Every value lies in exactly that window, repeated values too."], { w: 1, cov: 1, res: A.map((_, i) => i), wh: [0], lines: [0] }); push(2, [`Lấy số lớn nhất: ${num(mx)}`, `Take the largest: ${numE(mx)}`], ["Tất cả đều đạt nên chọn số lớn nhất.", "They all qualify, so choose the largest."], { w: 1, cov: 1, res: pw(mx), wh: [0], lines: [1] }); }
    else if (k === 1) { push(2, ["k = 1: mỗi ô là một cửa sổ", "k = 1: every cell is a window"], ["Giá trị xuất hiện mấy lần thì nằm trong bấy nhiêu cửa sổ. Cần giá trị có <b>đúng một</b> lần.", "A value lies in as many windows as it has copies. We need values with <b>exactly one</b>."], { w: 1, cov: 1, lines: [2] }); let b = -1; [...vals].forEach((v) => { const ok = cnt(v) === 1; if (ok) b = Math.max(b, v); push(2, ok ? [`${num(v)} xuất hiện một lần: đạt`, `${numE(v)} appears once: it qualifies`] : [`${num(v)} xuất hiện ${num(cnt(v))} lần: loại`, `${numE(v)} appears ${numE(cnt(v))} times: out`], b < 0 ? ["Chưa có giá trị nào đạt.", "Nothing qualifies yet."] : [`Lớn nhất tới giờ: <b>${num(b)}</b>.`, `Largest so far: <b>${numE(b)}</b>.`], { w: 1, cov: 1, [ok ? "res" : "bad"]: pw(v), [ok ? "wh" : "wb"]: wins(v), best: b, lines: [3] }); }); }
    else { const mid = A.map((_, i) => i).slice(1, -1), lo = Math.min(...mid.map((i) => cov[i])); push(2, ["Ô đầu: chỉ cửa sổ đầu tiên phủ", "First cell: only the first window"], ["Cửa sổ trượt đi một bước là <b>bỏ lại</b> ô này.", "One step to the right and the window <b>leaves</b> this cell behind."], { w: 1, cov: 1, now: [0], wn: [0], lines: [4, 5] }); push(2, ["Ô cuối: chỉ cửa sổ cuối cùng phủ", "Last cell: only the last window"], ["Phải tới bước cuối cửa sổ mới <b>chạm tới</b> ô này.", "The window <b>reaches</b> this cell only at its last step."], { w: 1, cov: 1, now: [n - 1], wn: [m - 1], lines: [4, 5] }); push(2, [`Ô giữa: ít nhất ${num(lo)} cửa sổ`, `Middle cells: at least ${numE(lo)} windows`], ["Số nằm ở giữa chắc chắn <b>bị loại</b>. Chỉ còn hai ứng viên ở hai đầu.", "A number in the middle is <b>certainly out</b>. Only the two ends remain as candidates."], { w: 1, cov: 1, bad: mid, lines: [4, 5] }); let b = -1; [0, n - 1].forEach((e) => { const v = A[e], ok = cnt(v) === 1; if (ok) b = Math.max(b, v); const o = pw(v).filter((i) => i !== e); push(2, ok ? [`${e ? "Ô cuối" : "Ô đầu"}: ${num(v)} không lặp lại, đạt`, `${e ? "Last" : "First"} cell: ${numE(v)} has no copy, it qualifies`] : [`${e ? "Ô cuối" : "Ô đầu"}: ${num(v)} còn ở chỗ khác, loại`, `${e ? "Last" : "First"} cell: ${numE(v)} is elsewhere too, out`], ok ? [`Nó chỉ nằm trong một cửa sổ. Lớn nhất tới giờ: <b>${num(b)}</b>.`, `It lies in one window only. Largest so far: <b>${numE(b)}</b>.`] : [`Bản sao ở ô ${o.join(", ")} nằm trong cửa sổ khác nữa.${b < 0 ? "" : ` Lớn nhất vẫn là <b>${num(b)}</b>.`}`, `The copy in cell ${o.join(", ")} lies in other windows as well.${b < 0 ? "" : ` The largest is still <b>${numE(b)}</b>.`}`], { w: 1, cov: 1, [ok ? "res" : "bad"]: pw(v), [ok ? "wh" : "wb"]: wins(v), best: b, lines: ok ? [5, 6, 7] : [5, 6] }); }); }
    end(answer < 0 ? ["Không giá trị nào đạt: <b>−1</b>.", "No value qualifies: <b>−1</b>."] : [`Giá trị lớn nhất đạt yêu cầu: <b>${num(answer)}</b>.`, `The largest value that qualifies: <b>${numE(answer)}</b>.`], ["Chỉ cần đếm số lần xuất hiện: <b>O(n)</b>, thay vì O(n·k).", "Counting occurrences is enough: <b>O(n)</b> instead of O(n·k)."], ["Bài nói về cửa sổ? Hỏi <b>mỗi vị trí nằm trong mấy cửa sổ</b>. Nhớ tách riêng k = 1 và k = n.", "A question about windows? Ask <b>how many windows cover each position</b>. Treat k = 1 and k = n apart."], { w: 1, cov: 1, res: answer < 0 ? [] : pw(answer), wh: answer < 0 ? [] : wins(answer) });
    return { answer, steps, A, k, n, m, cov, as: num(answer) };
  },

  draw(st, g, { A, k, n, m, cov, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const has = (l, i) => l && l.includes(i), R = cells("a", A, (v, i) => (has(st.res, i) ? "g2#" : has(st.bad, i) ? "red" : has(st.now, i) ? "g1#" : "g0"), { max: 50 });
    y += 4; const rh = m > 8 ? 14 : 20; for (let i = 0; i < m; i++) { const c = has(st.wh, i) ? "g2" : has(st.wb, i) ? "red" : has(st.wn, i) ? "g1" : "g3", hot = has(st.wh, i) || has(st.wb, i) || has(st.wn, i); g.box("w" + i, (R.X(i) + R.X(i + k - 1)) / 2, y + rh / 2, R.c * k - 7, rh - 7, { t: "", r: 5, c, fill: hot ? "solid" : "tint", dim: !hot && (st.wh || st.wb || st.wn) ? .5 : 0 }); y += rh; }
    note("wl", [`${m} cửa sổ, mỗi cửa sổ là một thanh`, `${m} window${m === 1 ? "" : "s"}, one bar each`], { size: 13.5, c: "soft" });
    if (st.cov) { y += 4; cells("v", cov, (v) => (v === 1 ? "g2" : "line"), { max: 50, h: 28, size: 15, idx: false }); note("vl", ["số cửa sổ phủ lên mỗi ô", "windows covering each cell"], { size: 13.5, c: "soft" }); }
    if (st.best >= 0) note("b", [`lớn nhất tới giờ: ${st.best}`, `largest so far: ${st.best}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
