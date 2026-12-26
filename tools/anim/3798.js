const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3798, Largest Even Number. An even number made of 1s and 2s must end in 2, and more digits always win. So cut only what follows the last 2 and keep everything before it. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 1s and 2s.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["121211"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["221"] },
    ex1: { name: ["Không có chữ số 2", "No 2 at all"], input: ["111"] },
    ex2: { name: ["Đã chẵn sẵn", "Already even"], input: ["1112"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => (Math.random() < .6 ? "1" : "2")).join("")];
  },
  code: [
    ["# vị trí chữ số 2 cuối cùng, −1 nếu không có", "# position of the last 2, −1 if there is none"],
    "last = s.rfind(\"2\")",
    "return s[:last + 1]",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, p = s.lastIndexOf("2"), answer = s.slice(0, p + 1), twos = s.replace(/1/g, "");
    if (n <= 12) { let b = ""; for (let m = 1; m < 1 << n; m++) { const t = [...s].filter((_, i) => m >> i & 1).join(""); if (t.at(-1) === "2" && (t.length > b.length || (t.length === b.length && t > b))) b = t; } if (b !== answer) throw new Error("brute force differs"); }
    const grp = (t) => t, two = 2 ** n;
    push(0, ["Xóa bớt để còn số chẵn lớn nhất", "Delete digits to leave the largest even number"], ["Chuỗi chỉ có 1 và 2. Được xóa bao nhiêu chữ số tùy ý, <b>giữ nguyên thứ tự</b>. Không thể chẵn thì trả về chuỗi rỗng.", "The string has only 1s and 2s. Delete any digits, <b>keep the order</b>. If it cannot be even, return an empty string."], {});
    push(0, answer ? [`Đáp án: ${grp(answer, ".")}`, `Answer: ${grp(answer, ",")}`] : ["Đáp án: chuỗi rỗng", "Answer: an empty string"], answer ? [n - p - 1 ? `Chỉ xóa ${n - p - 1} chữ số ở cuối.` : "Không phải xóa gì cả.", n - p - 1 ? `Only the last ${n - p - 1 === 1 ? "digit is" : `${n - p - 1} digits are`} deleted.` : "Nothing has to be deleted."] : ["Toàn chữ số 1 thì số nào cũng lẻ.", "With only 1s, every number is odd."], { keep: p });
    push(1, twos && twos !== answer ? ["Chỉ giữ các chữ số 2? Quá ngắn", "Keep only the 2s? Too short"] : ["Thử mọi cách xóa?", "Try every deletion?"], twos && twos !== answer ? [`Được <b>${grp(twos, ".")}</b>, toàn chữ số lớn, nhưng thua <b>${grp(answer, ".")}</b> vì <b>ít chữ số hơn</b>. Còn thử mọi cách xóa thì có 2^${n} = ${num(two)} cách.`, `That gives <b>${grp(twos, ",")}</b>: big digits, yet it loses to <b>${grp(answer, ",")}</b> because it has <b>fewer digits</b>. Trying every deletion means 2^${n} = ${numE(two)} ways.`] : [`Mỗi chữ số giữ hoặc xóa: 2^${n} = <b>${num(two)}</b> cách. Quá phí.`, `Each digit is kept or deleted: 2^${n} = <b>${numE(two)}</b> ways. Far too many.`], twos && twos !== answer ? { only: 1 } : {});
    push(1, ["Chẵn thì phải tận cùng bằng 2", "Even means it ends in 2"], ["Và số <b>nhiều chữ số hơn luôn lớn hơn</b>. Vậy tìm chữ số 2 cuối cùng rồi giữ tất cả từ đầu tới đó.", "And <b>more digits always means larger</b>. So find the last 2 and keep everything up to it."], {});
    push(2, ["Tìm từ cuối về đầu", "Search from the end"], ["Chưa xóa gì. Chữ số cuối quyết định số chẵn hay lẻ.", "Nothing is deleted yet. The last digit decides even or odd."], { cut: n, lines: [0, 1] });
    for (let i = n - 1; i > p; i--) push(2, [`Vị trí ${i} là 1: bỏ`, `Position ${i} is 1: drop it`], ["Giữ nó làm chữ số cuối thì số sẽ <b>lẻ</b>, mà phía sau nó không còn chữ số 2 nào.", "Keeping it last would make the number <b>odd</b>, and no 2 comes after it."], { cut: i, i, lines: [1] });
    if (p >= 0) { push(2, [`Vị trí ${p} là 2: dừng`, `Position ${p} is 2: stop here`], ["Kết thúc ở đây thì số là <b>chẵn</b>.", "Ending here makes the number <b>even</b>."], { cut: p + 1, i: p, lines: [1] }); push(2, p ? [`Giữ cả ${p} chữ số phía trước`, `Keep ${p === 1 ? "the digit" : `all ${p} digits`} before it`] : ["Phía trước không còn gì", "Nothing comes before it"], p ? ["Xóa thêm chữ số nào cũng làm số <b>ngắn đi</b>, tức là nhỏ đi. Chữ số 1 cũng đáng giữ.", "Deleting any more makes the number <b>shorter</b>, so smaller. Even a 1 is worth keeping."] : ["Chỉ còn lại một chữ số 2.", "Just the single 2 is left."], { keep: p, lines: [2] }); } else push(2, ["Hết chuỗi mà không gặp số 2", "The whole string has no 2"], ["Vị trí là −1, nên phần giữ lại rỗng.", "The position is −1, so the part kept is empty."], { keep: p, lines: [1, 2] });
    end(answer ? [`Số chẵn lớn nhất là <b>${grp(answer, ".")}</b>.`, `The largest even number is <b>${grp(answer, ",")}</b>.`] : ["<b>Chuỗi rỗng</b>: không tạo được số chẵn.", "An <b>empty string</b>: no even number is possible."], ["Quét một lượt từ cuối: <b>O(n)</b> thời gian.", "One scan from the end: <b>O(n)</b> time."], ["So hai số không có chữ số 0 đứng đầu: <b>độ dài trước, chữ số sau</b>. Bài 1903 tìm số lẻ lớn nhất cũng cắt đuôi như vậy.", "With no leading zeros, compare <b>length first, digits second</b>. Problem 1903, the largest odd number, trims the tail the same way."], { keep: p });
    return { answer, steps, S: [...s], p, twos };
  },

  draw(st, g, { S, p, twos, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    cells("s", S, (v, i) => (st.only ? (v === "2" ? "g1#" : "red~") : st.keep !== undefined ? (i <= st.keep ? "g2#" : "red~-") : st.cut !== undefined ? (i === st.i ? (v === "2" ? "g2#!" : "red#") : i >= st.cut ? "red~-" : "g0") : "g0"), { h: 44, size: 22, max: 56 });
    if (st.only) { note("o", ["chỉ các số 2:", "only the 2s:"], { size: 14 }); cells("w", [...twos], () => "g1", { idx: false, h: 34, max: 40 }); note("o2", ["giữ tới số 2 cuối, dài hơn nên lớn hơn:", "up to the last 2, longer and so larger:"], { size: 14 }); cells("b", [...answer], () => "g2#", { idx: false, h: 34, max: 40 }); }
    if ((st.keep !== undefined && st.keep < S.length - 1) || (st.cut !== undefined && st.cut < S.length - (st.i === st.cut ? 1 : 0))) note("lg", ["viền đỏ đứt: chữ số bị xóa", "dashed red: deleted digits"], { size: 13 });
    if (st.done) ans(answer || '""');
    g.text("floor", 0, y, "");
  },
};
