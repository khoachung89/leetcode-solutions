const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2384, Largest Palindromic Number. Only the count of each digit matters. Pairs go on the two ends from the biggest digit inwards, one leftover digit sits in the middle, and a pair of zeros must never stand at the front. Viewers play, pause, step or scrub, switch language, change speed and try random short digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["5300805359"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["444947137"] },
    ex1: { name: ["Bẫy số 0 ở đầu", "The leading zero trap"], input: ["00009"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 3) === 0 ? 0 : r(0, 9)).join("")];
  },
  code: [
    ["đếm[d] = số lần chữ số d xuất hiện", "count[d] = how many times digit d appears"],
    ["nửa = rỗng;   với d từ 9 xuống 0:", "half = empty;   for d from 9 down to 0:"],
    ["    nối đếm[d] / 2 bản của d vào nửa          (mỗi cặp: một bản mỗi bên)", "    add count[d] / 2 copies of d to half          (each pair: one per side)"],
    ["nếu nửa bắt đầu bằng 0:   nửa = rỗng", "if half starts with 0:   half = empty"],
    ["giữa = chữ số lớn nhất có đếm lẻ          (nếu có)", "middle = biggest digit with an odd count          (if any)"],
    ["trả về nửa + giữa + nửa đảo ngược          (rỗng thì \"0\")", "return half + middle + half reversed          (\"0\" if empty)"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = Array(10).fill(0); for (const c of s) C[+c]++; const DD = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0].filter((d) => C[d] > 0), pr = []; for (const d of DD) for (let k = 0; k < C[d] >> 1; k++) pr.push(d); const zero = pr.length > 0 && pr[0] === 0, H = zero ? [] : pr, md = DD.find((d) => C[d] % 2 === 1), h = H.join(""), res = h + (md === undefined ? "" : md) + [...h].reverse().join(""), answer = res || "0", sm = pr.length <= 7, sh = answer.length <= 15, w = Math.max(pr.length, 1), full = (q, m) => [...q, ...Array(w - q.length).fill(null), m ?? null, ...Array(w - q.length).fill(null), ...[...q].reverse()], big = DD[0];
    push(0, ["Ghép số đối xứng lớn nhất", "Build the largest palindrome"], ["Chọn vài chữ số rồi <b>xếp lại tuỳ ý</b>. Số phải đọc xuôi ngược như nhau và không bắt đầu bằng 0.", "Pick some digits and <b>arrange them freely</b>. It must read the same both ways and not start with 0."], { st0: true });
    push(0, sh ? [`Lớn nhất là ${answer}`, `The largest is ${answer}`] : [`Kết quả dài ${num(answer.length)} chữ số`, `The result has ${numE(answer.length)} digits`], ["Vì được xếp lại, chỉ <b>số lượng</b> mỗi chữ số là quan trọng.", "Since we may rearrange, only the <b>count</b> of each digit matters."], { r: full(H, md) });
    push(1, [`Đặt chữ số lớn nhất, ${big}, ở đầu?`, `Put the biggest digit, ${big}, first?`], C[big] < 2 ? [`Chỉ có <b>một</b> số ${big}, mà đầu và cuối phải giống nhau. Cần <b>một cặp</b> mới đặt được ở hai đầu.`, `There is only <b>one</b> ${big}, but both ends must match. The ends need <b>a pair</b>.`] : big === 0 ? ["Số không được bắt đầu bằng 0.", "A number may not start with 0."] : [`Có ${num(C[big])} số ${big} nên được. Nhưng nếu chỉ có một thì không thể, vì đầu và cuối <b>phải giống nhau</b>.`, `There are ${numE(C[big])}, so yes. With just one it would fail: both ends <b>must match</b>.`], { bad: C[big] < 2 ? big : null });
    push(2, ["Đếm từng chữ số", "Count every digit"], ["Mỗi <b>cặp</b> đặt đối xứng ở hai bên. Chữ số lẻ ra thì chỉ có thể nằm chính giữa.", "Each <b>pair</b> goes on both sides. A leftover can only sit in the middle."], { r: full([]), lines: [0] });
    if (sm) { const q = []; for (const d of DD) { const k = C[d] >> 1; for (let z = 0; z < k; z++) q.push(d); if (k) push(2, [`${k > 1 ? `${k} cặp` : "Cặp"} số ${d}`, `${k > 1 ? `${k} pairs` : "A pair"} of ${d}`], d === 0 ? (zero ? ["Chưa có gì phía trước: số 0 đang <b>đứng đầu</b>!", "Nothing stands before it: the 0 is <b>in front</b>!"] : ["Đã có chữ số khác ở đầu, nên số 0 ở trong <b>không sao</b>.", "Another digit is already in front, so an inner 0 is <b>fine</b>."]) : ["Chữ số lớn hơn đặt ngoài hơn. Thêm cặp thì số dài hơn, tức là <b>lớn hơn</b>.", "Bigger digits go farther out. More pairs mean a longer, so <b>larger</b>, number."], { r: full(q), d, dn: DD.filter((x) => x > d), bz: d === 0 && zero, lines: [1, 2] }); } } else push(2, ["Xếp các cặp từ ngoài vào", "Place pairs from outside in"], ["Chữ số lớn đặt ngoài cùng.", "The biggest digits go outermost."], { lines: [1, 2] });
    if (zero) push(2, ["Bỏ các cặp số 0", "Drop the zero pairs"], ["Số không được bắt đầu bằng 0, nên bỏ hết.", "A number may not start with 0, so all of them go."], { r: full([]), dn: DD, lines: [3] });
    push(2, md === undefined ? ["Không có chữ số lẻ", "No leftover digit"] : [`Chính giữa: số ${md}`, `In the middle: ${md}`], md === undefined ? (res ? ["Giữa để trống.", "The middle stays empty."] : ["Không còn gì, nên đáp án là <b>0</b>.", "Nothing is left, so the answer is <b>0</b>."]) : ["Chữ số <b>lớn nhất</b> còn dư một bản.", "The <b>biggest</b> digit with one copy left over."], { r: full(H, md), d: md, mid: true, dn: DD, lines: [4] });
    end([sh ? `Lớn nhất: <b>${answer}</b>.` : `Số lớn nhất dài <b>${num(answer.length)}</b> chữ số.`, sh ? `The largest: <b>${answer}</b>.` : `The largest has <b>${numE(answer.length)}</b> digits.`], ["Đếm một lượt rồi ghép: <b>O(n)</b>.", "Count once, then join: <b>O(n)</b>."], ["Chuỗi đối xứng = <b>các cặp</b> + tối đa <b>một chữ số giữa</b>.", "A palindrome = <b>pairs</b> + at most <b>one middle digit</b>."], { r: full(H, md), dn: DD, lines: [5] });
    return { answer, steps, s: s.length <= 16 ? s : "", DD, CC: DD.map((d) => C[d]), sm, w, answer, sh };
  },

  draw(st, g, { s, DD, CC, sm, w, answer, sh }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (s && !st.done) cells("s", [...s], (c) => (st.bad != null && +c === st.bad ? "red!" : ""), { idx: false, max: 30, h: 28 }); const cw = Math.min(40, (W - 64) / DD.length), xx = W / 2 + 22 - (cw * DD.length) / 2, yt = y + 14; g.text("l0", xx - 26, yt, ["chữ số", "digit"], { size: 12, c: "soft" }); g.text("l1", xx - 26, yt + 28, ["đếm", "count"], { size: 12, c: "soft" }); DD.forEach((d, i) => { const X = xx + (i + 0.5) * cw, on = st.d === d, dn = st.dn && st.dn.includes(d); g.box("d" + d, X, yt, cw - 4, 26, { t: String(d), size: 15, bold: true, r: 5, c: st.bad === d ? "red" : on ? "g1" : dn ? "soft" : "g0", fill: dn && !on ? "pane" : "tint", on: on || st.bad === d }); g.text("c" + d, X, yt + 28, String(CC[i]), { size: 14, bold: true, c: CC[i] % 2 ? "g3" : "ink" }); }); y = yt + 52;
    if (!sm) note("b", ["(kết quả quá dài để vẽ)", "(result too long to draw)"]); else { const n = 2 * w + 1, k = Math.min(36, (W - 12) / n), yc = y + 18, R = st.r || Array(n).fill(null); for (let i = 0; i < n; i++) { const v = R[i], mid = i === w; g.box("r" + i, W / 2 + (i - w) * k, yc, k - 3, 32, { t: v == null ? "" : String(v), size: Math.min(17, k * 0.55), bold: true, r: 5, c: v == null ? "line" : st.bz ? "red" : mid ? "g3" : "g2", fill: v == null ? "none" : "tint", dash: v == null, on: v != null && st.d != null && (st.mid ? mid : v === st.d) }); } y = yc + 30; note("lg", ["cặp | giữa | cặp", "pairs | middle | pairs"], { c: "soft", size: 12.5 }); }
    if (st.done) ans([sh ? answer : `${answer.slice(0, 8)}…`, sh ? answer : `${answer.slice(0, 8)}…`]);
    g.text("floor", 0, y, "");
  },
};
