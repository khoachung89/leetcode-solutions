const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1784, Check if Binary String Has at Most One Segment of Ones. The string starts with 1, so a second block of ones can only begin right after a 0: the answer is false exactly when the pair 01 occurs. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings of 4 to 9 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1110010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1001"] },
    ex1: { name: ["Chỉ một khối", "A single block"], input: ["1111000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return ["1" + (r(0, 2) ? arr(r(3, 8), () => r(0, 1)).join("") : "1".repeat(r(0, 4)) + "0".repeat(r(3, 4)))];
  },
  code: [
    "for i in range(1, len(s)):",
    "    if s[i - 1] == \"0\" and s[i] == \"1\":",
    "        return False",
    "return True",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let at = -1; for (let i = 1; i < n; i++) { const pr = s[i - 1] + s[i]; S.push({ i, pr }); if (pr === "01") { at = i; break; } }
    const answer = at < 0, blocks = s.split("0").filter(Boolean).length; if (answer !== (blocks <= 1)) throw new Error("recorded run differs from counting blocks");
    const ones = [...s].filter((c) => c === "1").length, one = "1".repeat(ones) + "0".repeat(n - ones), fin = { at, end: 1 };
    const other = answer && ones > 1 && ones < n ? "1".repeat(ones - 1) + "01" + "0".repeat(n - ones - 1) : "";
    push(0, ["Các số 1 có đứng chung một khối?", "Do all the 1s stand in one block?"], ["Chuỗi chỉ có 0 và 1, và <b>luôn bắt đầu bằng 1</b>. Trả về true nếu mọi số 1 nằm liền nhau.", "The string has only 0s and 1s and <b>always starts with 1</b>. Return true if all the 1s are next to each other."]);
    push(0, answer ? ["Chỉ có một khối: true", "Just one block: true"] : [`Có ${blocks} khối: false`, `There are ${blocks} blocks: false`], answer ? ["Không có số 0 nào chen vào giữa các số 1.", "No 0 comes between the 1s."] : ["Có số 0 <b>chen vào giữa</b> các số 1.", "There is a 0 <b>in between</b> the 1s."], { blk: 1, show: 1 });
    push(1, ["Đếm số 1 và số 0 là đủ?", "Is counting 1s and 0s enough?"], !answer && s.length < 40 ? [`Không. <b>${one}</b> cũng có đúng ${ones} số 1 và ${n - ones} số 0 như ${s}, nhưng chỉ có một khối. Cùng số đếm mà đáp án <b>khác nhau</b>.`, `No. <b>${one}</b> has the same ${ones} one${es(ones)} and ${n - ones} zero${es(n - ones)} as ${s}, yet it is a single block. Same counts, <b>different answers</b>.`] : other && s.length < 40 ? [`Không. <b>${other}</b> cũng có ${ones} số 1 và ${n - ones} số 0 như ${s}, nhưng bị tách thành hai khối. Cùng số đếm mà đáp án <b>khác nhau</b>.`, `No. <b>${other}</b> has the same ${ones} ones and ${n - ones} zero${es(n - ones)} as ${s}, yet it splits into two blocks. Same counts, <b>different answers</b>.`] : ["Không. 1100 và 1010 đều có hai số 1 và hai số 0, mà một chuỗi có một khối, chuỗi kia có hai.", "No. 1100 and 1010 both have two 1s and two 0s, yet one has a single block and the other has two."], { cmp: !answer ? one : other });
    push(1, ["Khối thứ hai bắt đầu bằng 01", "A second block starts with 01"], ["Chuỗi mở đầu bằng 1, nên khối đầu tiên nằm ngay đầu. Muốn có khối nữa thì phải có số 1 đứng <b>ngay sau số 0</b>. Vậy chỉ cần tìm cặp <b>01</b>.", "The string opens with 1, so the first block is right at the start. Another block needs a 1 standing <b>right after a 0</b>. So just look for the pair <b>01</b>."]);
    push(2, ["Bắt đầu ở số 1 đầu tiên", "Start at the first 1"], [n > 1 ? "Xem từng cặp hai chữ số cạnh nhau." : "Chuỗi chỉ có một chữ số, không có cặp nào để xem.", n > 1 ? "Look at each pair of neighbouring digits." : "The string is a single digit, so there is no pair to look at."], { i: 0, lines: [0] });
    const say = { "11": [["Cặp 11: khối 1 còn tiếp", "Pair 11: the block of 1s goes on"], ["Chưa có số 0 nào xen vào.", "No 0 has come in yet."]], "10": [["Cặp 10: khối 1 kết thúc", "Pair 10: the block of 1s ends"], ["Từ đây trở đi phải <b>toàn số 0</b> thì mới còn một khối.", "From here on it must be <b>all 0s</b> to stay a single block."]], "00": [["Cặp 00: vẫn là số 0", "Pair 00: still zeros"], ["Không có khối mới.", "No new block."]], "01": [["Cặp 01: khối thứ hai xuất hiện", "Pair 01: a second block appears"], ["Số 1 đứng ngay sau số 0. Biết chắc là <b>false</b>, dừng luôn.", "A 1 right after a 0. It is certainly <b>false</b>, stop here."]] };
    S.forEach((q) => push(2, say[q.pr][0], say[q.pr][1], { i: q.i, pr: q.pr, lines: q.pr === "01" ? [1, 2] : [0, 1] }));
    end(answer ? ["Không có cặp 01 nào: <b>true</b>.", "The pair 01 never occurs: <b>true</b>."] : [`Có cặp 01 ở vị trí ${at - 1} và ${at}: <b>false</b>.`, `The pair 01 occurs at positions ${at - 1} and ${at}: <b>false</b>.`], ["Đọc chuỗi nhiều nhất một lần: <b>O(n)</b>. Trong Python chỉ cần một dòng: <b>\"01\" not in s</b>.", "The string is read at most once: <b>O(n)</b>. In Python it is one line: <b>\"01\" not in s</b>."], ["Thay vì đếm khối, hãy tìm <b>dấu hiệu nhỏ nhất</b> cho biết có khối mới. Nếu chuỗi được bắt đầu bằng 0 thì mẹo này hỏng: 01 có thể là khối đầu tiên.", "Instead of counting blocks, look for the <b>smallest sign</b> of a new one. If the string could start with 0 this breaks: 01 might be the very first block."], { ...fin, lines: answer ? [3] : [2] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = [...s]; let b = 0; const blk = C.map((c, i) => { if (c === "1" && (!i || C[i - 1] === "0")) b++; return c === "1" ? b : 0; });
    const f = (v, i) => { if (st.blk) return !blk[i] ? "line" : answer ? "g2" : blk[i] % 2 ? "g0" : "g1"; if (st.end) return st.at > 0 && (i === st.at || i === st.at - 1) ? "red#" : v === "1" ? (answer ? "g2" : "g0") : "line"; if (st.pr && (i === st.i || i === st.i - 1)) return st.pr === "01" ? "red#" : "g1!"; if (st.i !== undefined && i > st.i) return v === "1" ? "g0-" : "line-"; return st.i === 0 && i === 0 ? "g1!" : v === "1" ? "g0" : "line"; };
    const R = cells("a", C, f);
    if (st.cmp) { note("cl", ["cùng số đếm, nhưng xếp khác", "the same counts, arranged differently"], { size: 13 }); cells("o", [...st.cmp], (v) => (v === "1" ? "g3" : "line"), { idx: false }); }
    if (st.pr) note("p", [`cặp đang xem: ${st.pr}`, `current pair: ${st.pr}`], { size: 17, bold: true, c: st.pr === "01" ? "red" : "g1" });
    if (st.blk) note("bl", answer ? ["một khối số 1", "one block of 1s"] : ["các khối số 1 được tô màu xen kẽ", "blocks of 1s in alternating colors"], { size: 13 });
    if (st.done || st.show) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
