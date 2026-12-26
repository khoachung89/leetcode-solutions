const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3190, Find Minimum Operations to Make All Elements Divisible by Three. The numbers do not affect each other, and a remainder of 1 or 2 is always a single step from a multiple of 3. So count the numbers not divisible by 3. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 9, 4, 8, 12, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4]] },
    ex1: { name: ["Chia hết sẵn", "Already divisible"], input: [[3, 6, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 50))];
  },
  code: [
    "count = 0",
    "for x in nums:",
    "    if x % 3 != 0:",
    "        count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, near = (x) => (x % 3 === 0 ? x : x % 3 === 1 ? x - 1 : x + 1), F = A.map(near); let answer = 0;
    const plain = A.reduce((s, x) => { let d = 0; while ((x - d) % 3 && (x + d) % 3) d++; return s + d; }, 0), down = A.reduce((s, x) => s + x % 3, 0), none = A.map(() => null), two = A.find((x) => x % 3 === 2);
    push(0, ["Làm mọi số chia hết cho 3", "Make every number divisible by 3"], ["Mỗi thao tác cộng 1 hoặc trừ 1 vào một số bất kỳ. Cần <b>ít nhất</b> bao nhiêu thao tác?", "One operation adds 1 to or subtracts 1 from any number. What is the <b>fewest</b> needed?"], { i: -1, res: none });
    push(0, [`Cần ${plain} thao tác`, `It takes ${plain} operation${es(plain)}`], [plain ? "Hàng dưới là các số sau khi sửa." : "Số nào cũng chia hết cho 3 sẵn rồi.", plain ? "The lower row shows the numbers afterwards." : "Every number is already divisible by 3."], { i: -1, res: F });
    push(1, [`Chỉ trừ xuống: ${down} thao tác`, `Only going down: ${down} operation${es(down)}`], two ? [`Trừ hết phần dư thì số ${two} tốn 2. Nhưng cộng 1 là tới <b>${two + 1}</b>, chỉ tốn <b>1</b>.`, `Subtracting the remainder costs 2 for ${two}. Adding 1 reaches <b>${two + 1}</b> for only <b>1</b>.`] : ["Ở đây vẫn đúng, nhưng gặp số chia 3 dư 2 thì sẽ <b>tốn 2 thay vì 1</b>.", "It is fine here, but a remainder of 2 would <b>cost 2 instead of 1</b>."], { i: -1, res: none, trap: 1 });
    push(1, ["Dư 1 hay dư 2 đều cách đúng 1 bước", "Remainder 1 or 2: always one step"], ["Dư 1 thì trừ 1, dư 2 thì cộng 1. Các số không ảnh hưởng nhau, nên chỉ cần <b>đếm số không chia hết</b>.", "With 1 subtract 1, with 2 add 1. The numbers are independent, so just <b>count those not divisible</b>."], { i: -1, res: none, rem: n });
    const res = [...none]; A.forEach((x, i) => { const m = x % 3; if (m) answer++; res[i] = F[i]; push(2, m ? [`${x} chia 3 dư ${m}: ${m === 1 ? "trừ" : "cộng"} 1`, `${x} mod 3 is ${m}: ${m === 1 ? "subtract" : "add"} 1`] : [`${x} chia hết cho 3: bỏ qua`, `${x} is divisible by 3: skip`], m ? [`Tới ${F[i]}. Tổng cộng <b>${answer}</b> thao tác.`, `It reaches ${F[i]}. That makes <b>${answer}</b> operation${es(answer)}.`] : [`Vẫn là <b>${answer}</b> thao tác.`, `Still <b>${answer}</b> operation${es(answer)}.`], { i, res: [...res], rem: i + 1, c: answer, lines: m ? [1, 2, 3] : [1, 2] }); });
    if (answer !== plain) throw new Error("differs from the distances");
    end([`Số thao tác ít nhất: <b>${answer}</b>.`, `The fewest operations: <b>${answer}</b>.`], ["Mỗi số một phép chia lấy dư: <b>O(n)</b>, không cần mô phỏng.", "One remainder per number: <b>O(n)</b>, with nothing to simulate."], ["Bội gần nhất có thể ở <b>phía trên</b>. Với số k bất kỳ, chi phí là <b>min(dư, k − dư)</b>.", "The nearest multiple may be <b>above</b>. For any k the cost is <b>min(remainder, k − remainder)</b>."], { i: -1, res: F, rem: n, lines: [4] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rem = A.map((x, i) => (st.trap || i < (st.rem || 0) ? x % 3 : null)), rows = [A, rem, st.res], lk = (v, i, j) => { const m = A[j] % 3; if (i === 0) return (m && (st.trap || j < (st.rem || 0)) ? "g1" : "g0") + (st.i === j ? "!" : ""); if (i === 1) return st.trap ? (m === 2 ? "red#" : m ? "g1" : "line") : m ? "g1" : "line"; return "g2"; };
    table("t", rows, lk, { side: [["số", "number"], st.trap ? ["trừ đi", "minus"] : st.rem ? ["chia 3 dư", "mod 3"] : "", st.trap || st.res.every((v) => v === null) ? "" : ["thành", "becomes"]], sw: 66, max: 50, h: 36 });
    y += 6; const y0 = y;
    if (st.i >= 0) { const x = A[st.i], m = x % 3, lo = x - m, p = Math.min(72, (W - 20) / 4), X = (v) => W / 2 + (v - lo - 1.5) * p, yy = y + 54; g.line("ax", X(lo), yy, X(lo + 3), yy, { c: "line", w: 3 }); for (let v = lo; v <= lo + 3; v++) g.box("n" + (v - lo), X(v), yy, 40, 34, { t: v, size: 17, bold: true, r: 8, ...look((v % 3 ? (v === x ? "g1#" : "line") : v === x ? "g2#" : "g2") + (v === x ? "!" : "")) }); if (m) { const t = m === 1 ? x - 1 : x + 1; g.line("jp", X(x), yy - 20, X(t), yy - 20, { c: "g1", w: 3, arrow: true, bend: m === 1 ? -16 : 16 }); g.text("jt", (X(x) + X(t)) / 2, yy - 46, m === 1 ? "−1" : "+1", { size: 15, bold: true, c: "g1" }); } g.text("mt", W / 2, yy + 31, ["xanh ngọc: bội của 3", "green: multiples of 3"], { size: 13 }); g.text("cc", W / 2, yy + 54, [`đã dùng ${st.c}`, `used ${st.c}`], { size: 15, bold: true, c: "g1" }); y = yy + 68; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
