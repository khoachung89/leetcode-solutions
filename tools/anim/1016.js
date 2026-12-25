const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1016, Binary String With Substrings Representing 1 To N. Do not look for each of up to a billion numbers. Ask instead which numbers the short string holds: read on from every 1, and tick off what turns up. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10110010", 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["0110", 4] },
    ex1: { name: ["Đủ cả", "All there"], input: ["0110", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => (r(0, 2) ? "1" : "0")).join(""), r(1, 7)];
  },
  code: [
    ["đã thấy = tập rỗng", "seen = empty set"],
    ["với mỗi vị trí i có chữ số 1:", "for each position i holding a 1:"],
    ["    đọc tiếp từng chữ số:     x = 2x + chữ số", "    read on digit by digit:     x = 2x + digit"],
    ["        x > n:     dừng", "        x > n:     stop"],
    ["        thêm x vào đã thấy", "        add x to seen"],
    ["trả về: đã thấy có đủ n số?", "return: does seen hold n numbers?"],
  ],

  record([s, n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = s.length, seen = new Set(), S = []; for (let i = 0; i < L; i++) { const o = [], nw = []; let x = 0, over = null; if (s[i] === "1") for (let j = i; j < L; j++) { x = x * 2 + (s[j] === "1" ? 1 : 0); if (x > n) { over = x; break; } if (o.length < 40) o.push(x); if (!seen.has(x)) { seen.add(x); nw.push(x); } } if (L <= 14) S.push({ i, o, nw, over, seen: [...seen] }); } const answer = seen.size === n, sm = L <= 14 && n <= 10, b2 = (x) => x.toString(2); let ms = 1; while (ms <= n && seen.has(ms)) ms++;
    push(0, [`Chuỗi có chứa mọi số từ 1 tới ${num(n)} không?`, `Does the string hold every number 1 to ${numE(n)}?`], ["Viết mỗi số ở <b>hệ nhị phân</b>. Số đó phải nằm trong chuỗi như một <b>đoạn liền nhau</b>.", "Write each number in <b>binary</b>. It must appear in the string as <b>one unbroken piece</b>."], { sn: [] });
    push(0, answer ? ["Có đủ cả", "Yes, all of them"] : [`Không: thiếu số ${num(ms)}`, `No: ${numE(ms)} is missing`], answer ? [`Cả ${num(n)} số đều có mặt.`, `All ${numE(n)} number${es(n)} are there.`] : [`${num(ms)} = ${b2(ms)} không có trong chuỗi.`, `${numE(ms)} = ${b2(ms)} does not occur in the string.`], { sn: sm ? [...seen] : [], f: 1 });
    push(1, [`Tìm từng số từ 1 tới n?`, "Search for each number from 1 to n?"], [`Ở đây chỉ ${num(n)} số, nhưng n có thể tới <b>một tỷ</b>, trong khi chuỗi chỉ dài tối đa 1.000.`, `Here that is only ${numE(n)}, but n can be <b>a billion</b>, while the string has at most 1,000 digits.`], { sn: [] });
    push(2, ["Hỏi ngược lại: chuỗi chứa những số nào?", "Ask the other way: what does it hold?"], ["Số nào ≤ một tỷ cũng chỉ dài tối đa 30 chữ số nhị phân. Vậy từ mỗi vị trí chỉ cần đọc <b>nhiều nhất 30 chữ số</b>.", "Any number up to a billion has at most 30 binary digits. So from each position read <b>no more than 30 digits</b>."], { sn: [], lines: [0] });
    if (sm) S.forEach((t) => push(2, s[t.i] === "0" ? [`Vị trí ${t.i}: số 0, bỏ qua`, `Position ${t.i}: a 0, skip`] : [`Vị trí ${t.i}: đọc được ${t.o.join(", ")}`, `Position ${t.i}: reads ${t.o.join(", ")}`], s[t.i] === "0" ? ["Số 0 đứng đầu không cho số nào mới.", "A leading zero gives no new number."] : [`${t.nw.length ? `Mới: <b>${t.nw.join(", ")}</b>.` : "Không có số nào mới."}${t.over ? ` Tiếp theo là ${t.over}, quá ${n}, dừng.` : ""}`, `${t.nw.length ? `New: <b>${t.nw.join(", ")}</b>.` : "Nothing new."}${t.over ? ` Next comes ${t.over}, above ${n}, so stop.` : ""}`], { i: t.i, o: t.o, nw: t.nw, sn: t.seen, lines: s[t.i] === "0" ? [1] : t.over ? [2, 3, 4] : [2, 4] })); else push(2, ["Đọc từ mọi số 1", "Read on from every 1"], [`Thấy ${num(seen.size)} số khác nhau.`, `${numE(seen.size)} different number${es(seen.size)} seen.`], { sn: [], lines: [1, 2, 3, 4] });
    end([answer ? `<b>true</b>: đã thấy đủ ${num(n)} số.` : `<b>false</b>: mới thấy ${num(seen.size)} trong ${num(n)} số.`, answer ? `<b>true</b>: all ${numE(n)} were seen.` : `<b>false</b>: only ${numE(seen.size)} of ${numE(n)} were seen.`], ["Mỗi vị trí đọc tối đa 30 chữ số: <b>O(30 · độ dài)</b>.", "At most 30 digits per position: <b>O(30 · length)</b>."], ["Một bên quá nhiều để thử? <b>Lật ngược câu hỏi</b> và liệt kê bên ít hơn.", "One side too many to try? <b>Turn the question round</b> and list the smaller side."], { sn: sm ? [...seen] : [], f: 1 });
    return { answer, steps, ch: sm ? [...s] : [], n, sm, answer };
  },

  draw(st, g, { ch, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const l = st.o ? st.o.length : 0; cells("ch", ch, (v, i) => (st.i === i && !l ? "soft!" : l && i >= st.i && i < st.i + l ? "g1" + (i === st.i ? "!" : "") : ""), { max: 38, h: 34 }); if (l) chips("rd", st.o.map((x) => x.toString(2) + " = " + x), (v, i) => (st.nw.includes(st.o[i]) ? "g1!" : "g1"), { size: 13.5, h: 26 }); note("nl", [`các số từ 1 tới ${n}`, `the numbers 1 to ${n}`], { size: 13, bold: true, c: "soft" }); const s = new Set(st.sn); chips("nm", Array.from({ length: n }, (_, i) => String(i + 1)), (v, i) => (s.has(i + 1) ? "g2" + (st.nw && st.nw.includes(i + 1) ? "!" : "") : st.f ? "red" : "line"), { size: 15, h: 30, min: 30 }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
