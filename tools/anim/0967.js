const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 967, Numbers With Same Consecutive Differences. Do not test every number, build only the good ones. Each digit has at most two followers, so numbers grow one digit at a time along the arcs. Viewers play, pause, step or scrub, switch language, change speed and try random small lengths and differences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 7] },
    ex1: { name: ["Chênh lệch 0", "Difference 0"], input: [3, 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 4), r(0, 9)];
  },
  code: [
    ["danh sách = 1, 2, …, 9", "list = 1, 2, …, 9"],
    ["lặp lại n − 1 lần:", "repeat n − 1 times:"],
    ["    với mỗi số,     c = chữ số cuối", "    for each number,     c = its last digit"],
    ["    thử c − k và c + k     (k = 0 thì chỉ thử một)", "    try c − k and c + k     (only one if k = 0)"],
    ["    còn trong 0…9:     nối vào cuối số", "    still within 0…9:     append it to the number"],
    ["trả về danh sách", "return the list"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let L = [1, 2, 3, 4, 5, 6, 7, 8, 9]; const T = [L]; for (let q = 1; q < n; q++) { const o = []; L.forEach((v) => { const c = v % 10; (k ? [c - k, c + k] : [c]).forEach((d) => { if (d >= 0 && d <= 9) o.push(v * 10 + d); }); }); L = o; T.push(L); } const answer = L, m = answer.length, al = 9 * 10 ** (n - 1), sh = (a) => a.length <= 18, dead = L.length ? T[0].filter((d) => d - k < 0 && d + k > 9) : [], ls = (a) => a.slice(0, 18).join(", ");
    push(0, [`Số ${n} chữ số, hai chữ số kề nhau lệch ${k}`, `${n}-digit numbers, neighbours ${k} apart`], ["Không được bắt đầu bằng 0. Tìm <b>tất cả</b>, thứ tự nào cũng được.", "The first digit may not be 0. Find <b>all of them</b>, in any order."], { v: null });
    push(0, [`Có ${num(m)} số`, `There ${m === 1 ? "is 1 number" : `are ${numE(m)} numbers`}`], [sh(answer) ? "Đường cong nối hai chữ số được phép đứng cạnh nhau." : `Ví dụ: ${ls(answer.slice(0, 5))}…`, sh(answer) ? "An arc joins two digits that may stand side by side." : `For example: ${ls(answer.slice(0, 5))}…`], { v: answer });
    push(1, [`Kiểm tra mọi số ${n} chữ số?`, `Check every ${n}-digit number?`], [`Có ${num(al)} số, mà chỉ ${num(m)} số đúng. Với 9 chữ số thì phải thử <b>900 triệu</b>.`, `There are ${numE(al)}, and only ${numE(m)} fit. With 9 digits it would be <b>900 million</b> tries.`], { v: null });
    push(2, ["Chỉ dựng những số đúng", "Build only the right ones"], [`Sau chữ số c chỉ có thể là <b>c − ${k}</b> hoặc <b>c + ${k}</b>. Bắt đầu từ 1 tới 9 rồi nối dần.${k ? "" : " Khi k = 0, hai lựa chọn trùng nhau: <b>chỉ lấy một</b>."}`, `After digit c only <b>c − ${k}</b> or <b>c + ${k}</b> can follow. Start from 1 to 9 and grow.${k ? "" : " With k = 0 both choices are the same: <b>take just one</b>."}`], { v: T[0], q: 1, lines: [0] });
    T.slice(1).forEach((l, i) => { const p = T[i], de = p.filter((v) => { const c = v % 10; return c - k < 0 && c + k > 9; }), two = k ? p.filter((v) => v % 10 - k >= 0 && v % 10 + k <= 9) : []; push(2, [`${i + 2} chữ số: ${num(l.length)} số`, `${i + 2} digits: ${numE(l.length)} number${es(l.length)}`], [`${p.length <= 40 ? `Ví dụ ${p.find((v) => !de.includes(v))} → <b>${l.slice(0, 1).concat(two[0] === p.find((v) => !de.includes(v)) ? l.slice(1, 2) : []).join(", ")}</b>. ` : ""}${de.length ? `${de.length <= 4 ? `Số ${de.join(", ")} đi vào ngõ cụt.` : `${de.length} số đi vào ngõ cụt.`}` : "Không số nào vào ngõ cụt."}`, `${p.length <= 40 ? `Say ${p.find((v) => !de.includes(v))} → <b>${l.slice(0, 1).concat(two[0] === p.find((v) => !de.includes(v)) ? l.slice(1, 2) : []).join(", ")}</b>. ` : ""}${de.length ? `${de.length <= 4 ? `${de.join(", ")} ${de.length === 1 ? "is a dead end" : "are dead ends"}.` : `${de.length} of them are dead ends.`}` : "No dead ends."}`], { v: l, q: i + 2, lines: [2, 3, 4] }); });
    end([sh(answer) ? `<b>${answer.join(", ")}</b>` : `Có <b>${num(m)}</b> số.`, sh(answer) ? `<b>${answer.join(", ")}</b>` : `There are <b>${numE(m)}</b> numbers.`], ["Mỗi bước tối đa nhân đôi: <b>O(2ⁿ)</b>, đúng bằng cỡ kết quả.", "Each step at most doubles the list: <b>O(2ⁿ)</b>, the size of the answer."], ["Điều kiện chặt thì đừng lọc: <b>sinh thẳng ra lời giải</b>, từng phần một.", "With a tight rule do not filter: <b>generate the answers</b> piece by piece."], { v: answer });
    return { answer, steps, n, k, m: num(m), mE: numE(m), answer };
  },

  draw(st, g, { n, k, m, mE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = Math.min(38, (W - 12) / 10), X = (i) => W / 2 + (i - 4.5) * u, K = ["g0", "g1", "g2", "g3", "g4"], hh = k ? Math.min(66, 14 + k * 8) : 24, cy = y + hh + 16, r = Math.min(14, u / 2 - 1.5); for (let d = 0; d + k <= 9; d++) { const c = K[(k > 4 ? d : d % k || 0) % 5]; if (k) g.line("a" + d, X(d), cy - r - 1, X(d + k), cy - r - 1, { c, w: 2.4, bend: hh - 8, layer: 0 }); else g.line("a" + d, X(d) - 5, cy - r, X(d) + 5, cy - r, { c: "g0", w: 2.4, bend: 16, layer: 0 }); } for (let d = 0; d < 10; d++) { const ok = !k || d - k >= 0 || d + k <= 9; g.box("d" + d, X(d), cy, 2 * r, 2 * r, { t: String(d), size: 14.5, bold: true, r, c: ok ? K[k > 4 ? (d >= k ? d - k : d) % 5 : k ? (d % k) % 5 : 0] : "line", fill: ok ? "tint" : "pane" }); } y = cy + r + 10; note("lg", [`đường cong: lệch nhau ${k}`, `arcs: ${k} apart`], { size: 12.5, c: "soft" }); if (st.v) { const f = st.v.slice(0, 18), z = st.v.length - f.length; chips("v" + (st.q || n), f.map(String).concat(z ? ["+ " + z] : []), (v, i) => (i >= f.length ? "" : st.q && st.q < n ? "g1" : "g2"), { size: 14, h: 26 }); }
    if (st.done) ans([`${m} số`, `${mE} number${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
