const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3703, Remove K-Balanced Substrings. Keep what survives on a stack, squeezed into runs of equal brackets. A block can only appear at the moment a run of closing brackets reaches k on top of at least k opening ones. Viewers play, pause, step or scrub, switch language, change speed and try random bracket strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(((())()))", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(()(", 1] },
    ex1: { name: ["Không khối nào đủ k", "No block reaches k"], input: ["((()()))", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 10); let b = 0; const s = arr(n, () => { const o = b <= 0 ? r(0, 4) > 0 : r(0, 9) < 5; b += o ? 1 : -1; return o ? "(" : ")"; }).join(""); return [s, r(1, Math.min(3, Math.floor(n / 2)))];
  },
  code: [
    ["ngăn xếp các dãy [ngoặc, số lượng] = rỗng", "stack of runs [bracket, count] = empty"],
    ["với mỗi ký tự c:", "for each character c:"],
    ["    c giống dãy trên đỉnh:   số lượng += 1,   ngược lại:   đẩy [c, 1]", "    c equals the top run's bracket:   count += 1,   otherwise:   push [c, 1]"],
    ["    nếu đỉnh là \")\" vừa đủ k,  và dãy \"(\" bên dưới có ≥ k:", "    if the top is \")\" with exactly k,  and the \"(\" run below has ≥ k:"],
    ["        bỏ dãy \")\",   dãy \"(\" bớt k   (về 0 thì bỏ luôn)", "        drop the \")\" run,   take k off the \"(\" run   (drop it at 0)"],
    ["return các dãy còn lại nối nhau", "return the remaining runs joined"],
  ],

  record([s, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, st = [], L = [], cp = () => st.slice(-9).map((q) => [...q]); let cuts = 0; for (let i = 0; i < n; i++) { const c = s[i], same = st.length && st.at(-1)[0] === c; same ? st.at(-1)[1]++ : st.push([c, 1]); const put = (x) => L.length < 26 && L.push({ i, c, st: cp(), ...x }); const cl = c === ")", hit = cl && st.at(-1)[1] === k, ok = hit && st.length > 1 && st.at(-2)[1] >= k; put({ same, hit, ok, low: hit && !ok ? (st.length > 1 ? st.at(-2)[1] : 0) : null, ct: st.at(-1)[1] }); if (ok) { st.pop(); st.at(-1)[1] -= k; if (!st.at(-1)[1]) st.pop(); cuts++; put({ cut: true }); } } const answer = st.map(([c, m]) => c.repeat(m)).join(""), cut = (x) => (x.length > 16 ? x.slice(0, 16) + "…" : x);
    push(0, [`Cắt khối ${k} mở rồi ${k} đóng`, `Cut blocks of ${k} opening then ${k} closing`], [`Khối là <b>${cut("(".repeat(Math.min(k, 9)) + ")".repeat(Math.min(k, 9)))}</b>. Cắt xong hai bên ghép lại, và lặp cho tới khi hết khối.`, `A block is <b>${cut("(".repeat(Math.min(k, 9)) + ")".repeat(Math.min(k, 9)))}</b>. The two sides then join, and we repeat until none is left.`], { t: 0 });
    push(0, answer ? [`Còn lại: ${cut(answer)}`, `What remains: ${cut(answer)}`] : ["Không còn gì", "Nothing remains"], [`Cắt được <b>${cuts}</b> khối.`, `<b>${cuts}</b> block${es(cuts)} cut.`], { t: 0 });
    push(1, ["Cắt xong lại tìm từ đầu?", "Search again after each cut?"], ["Mỗi lần cắt phải <b>quét cả chuỗi</b>. 100.000 ký tự có thể cần hàng chục nghìn lần.", "Every cut <b>rescans the string</b>. 100,000 characters may need tens of thousands of cuts."], { t: 0 });
    push(1, ["Cắt xong có thể sinh khối mới", "A cut may create a new block"], ["Hai phần chạm nhau, nên phải nhớ <b>phần đã sạch</b> ở phía trước. Đó là việc của ngăn xếp.", "The two sides touch, so <b>the clean part before</b> must be remembered. That is a stack's job."], { t: 0 });
    push(2, ["Gộp ngoặc giống nhau thành dãy", "Squeeze equal brackets into runs"], ["Ngăn xếp giữ từng dãy kèm <b>số lượng</b>, thay vì từng ngoặc.", "The stack holds runs with their <b>counts</b>, not single brackets."], { t: 0, st: [], lines: [0] });
    L.slice(0, 20).forEach((q) => push(2, q.cut ? ["Cắt khối", "Cut the block"] : [`Đọc ${q.c}`, `Read ${q.c}`], q.cut ? [`Bỏ ${k} ngoặc đóng và ${k} ngoặc mở. Phần bên dưới <b>lộ ra trở lại</b>.`, `Remove ${k} closing and ${k} opening. What lies below <b>is exposed again</b>.`] : q.ok ? [`Vừa đủ <b>${k}</b> ngoặc đóng, bên dưới có đủ ngoặc mở: <b>thành khối</b>.`, `Exactly <b>${k}</b> closing now, and enough opening below: <b>a block</b>.`] : q.hit ? [`Đủ ${k} ngoặc đóng nhưng bên dưới chỉ có ${q.low} ngoặc mở. <b>Không bao giờ cắt được nữa</b>.`, `${k} closing, but just ${q.low} opening below. <b>This run can never be cut</b>.`] : q.same ? [`Giống đỉnh: số lượng thành <b>${q.ct}</b>.`, `Same as the top: its count becomes <b>${q.ct}</b>.`] : ["Khác đỉnh: <b>đẩy dãy mới</b>.", "Differs from the top: <b>push a new run</b>."], { t: q.i + 1, at: q.i, st: q.st, ok: q.ok, cut: q.cut, lines: q.cut ? [4] : q.hit ? [2, 3] : [2] }));
    if (L.length > 20) push(2, ["Cứ thế tới hết chuỗi", "And so on to the end"], [`Cắt tổng cộng <b>${cuts}</b> khối.`, `<b>${cuts}</b> block${es(cuts)} cut in total.`], { t: n, st: cp(), lines: [1, 2, 3, 4] });
    end(answer ? [`Còn lại <b>${cut(answer)}</b>.`, `<b>${cut(answer)}</b> remains.`] : ["Chuỗi rỗng.", "The empty string."], ["Mỗi ký tự vào và ra <b>một lần</b>: thời gian tuyến tính.", "Each character enters and leaves <b>once</b>: linear time."], ["Xóa xong hai bên chạm nhau? Dùng <b>ngăn xếp</b>, nén dãy giống nhau.", "Sides touch after a removal? Use a <b>stack</b>, with equal items squeezed."], { t: n, st: cp(), lines: [5] });
    return { answer, steps, s, k, n };
  },

  draw(st, g, { s, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`k = ${k}`], () => "g3", { size: 14 }); note("sn", ["chuỗi s", "string s"], { size: 13 }); cells("a", [...s], (v, i) => (i === st.at ? "g1!" : st.t && i < st.t ? "-" : st.t || st.st ? "" : v === "(" ? "g0" : "g1"), { max: 40, h: 34, idx: false });
    if (st.st) { note("st", st.st.length ? ["ngăn xếp (đỉnh ở bên phải)", "stack (top on the right)"] : ["ngăn xếp rỗng", "the stack is empty"], { size: 13 }); const R = st.st, tot = R.reduce((a, q) => a + q[1], 0); if (tot) { const c = Math.min(30, (W - 10 - (R.length - 1) * 12) / tot); let x = W / 2 - (tot * c + (R.length - 1) * 12) / 2; R.forEach(([h, m], q) => { const last = q === R.length - 1, hot = st.ok && (last || q === R.length - 2); g.box("r" + q, x + (m * c) / 2, y + 22, m * c + 4, 40, { r: 8, ...look(hot ? "g2" : h === "(" ? "g0" : "g1") }); for (let i = 0; i < m; i++) { const del = st.ok && (last || (q === R.length - 2 && i >= m - k)); g.box(`c${q}_${i}`, x + (i + 0.5) * c, y + 22, c - 4, 30, { t: h, size: Math.min(18, c * 0.65), bold: true, r: 5, ...look(del ? "red!" : h === "(" ? "g0" : "g1") }); } g.text("m" + q, x + (m * c) / 2, y + 54, m, { size: 14, bold: true }); x += m * c + 12; }); y += 66; } }
    if (st.done) ans(answer ? (answer.length > 20 ? answer.slice(0, 20) + "…" : answer) : ["chuỗi rỗng", "empty string"]);
    g.text("floor", 0, y, "");
  },
};
