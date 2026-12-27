const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2057, Smallest Index With Equal Value. Compare the last digit of each index with the value stored there and stop at the first match. Only that one cell matters, so a single scan from the left is enough. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 14 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 1, 5, 2, 9, 8, 6, 0, 7, 3, 1, 2]] },
    ex1: { name: ["Khớp ngay ô 0", "Match at index 0"], input: [[0, 1, 2]] },
    ex2: { name: ["Không ô nào khớp", "No match"], input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(5, 14), () => r(0, 9)); A.forEach((v, i) => { if (v === i % 10 && r(0, 3)) A[i] = (v + r(1, 9)) % 10; }); return [A];
  },
  code: [
    ["với i, x trong nums, từ trái sang:", "for i, x in nums, from the left:"],
    ["    nếu i mod 10 == x:", "    if i mod 10 == x:"],
    ["        trả về i", "        return i"],
    ["trả về −1", "return −1"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let answer = -1; for (let i = n - 1; i >= 0; i--) if (String(i).slice(-1) === String(A[i])) answer = i;
    const S = []; let hit = -1; for (let i = 0; i < n && hit < 0;) { if (i % 10 === A[i]) { hit = i; S.push([i, i, true]); break; } let b = i; while (b + 1 < n && b - i < 2 && (b + 1) % 10 && (b + 1) % 10 !== A[b + 1]) b++; S.push([i, b, false]); i = b + 1; }
    if (hit !== answer) throw new Error("recorded run differs from the plain search");
    const nv = A.findIndex((v, i) => v === i), s = (x) => (x < 0 ? "−1" : String(x)), none = { a: -1, b: -1, seen: 0 };
    push(0, ["Chữ số cuối của chỉ số bằng giá trị trong ô", "The last digit of the index equals the value"], ["Tìm chỉ số <b>nhỏ nhất</b> có chữ số hàng đơn vị bằng đúng số nằm ở đó. Không có thì trả về −1.", "Find the <b>smallest</b> index whose last digit equals the number stored there. If there is none, return −1."], none);
    push(0, [`Đáp án: ${s(answer)}`, `The answer: ${s(answer)}`], answer < 0 ? ["Không ô nào khớp.", "No cell matches."] : [`Chỉ số ${answer} có chữ số cuối là <b>${answer % 10}</b>, và trong ô cũng là <b>${A[answer]}</b>.`, `Index ${answer} ends in <b>${answer % 10}</b>, and the cell also holds <b>${A[answer]}</b>.`], { ...none, hit: answer });
    push(1, ["So thẳng chỉ số với giá trị?", "Compare the index itself?"], nv === answer ? ["Ở đây vẫn ra đúng, nhưng từ chỉ số <b>10</b> trở đi thì hỏng: ô chỉ chứa số từ 0 đến 9.", "It happens to work here, but from index <b>10</b> on it breaks: a cell only holds 0 to 9."] : [`Tìm nums[i] = i thì ra <b>${s(nv)}</b>, sai. Ở ô ${answer}: ${answer} khác ${A[answer]}, nhưng chữ số cuối thì bằng.`, `Looking for nums[i] = i gives <b>${s(nv)}</b>, which is wrong. At index ${answer}, ${answer} is not ${A[answer]}, but its last digit is.`], { ...none, bad: nv === answer ? -1 : answer });
    push(1, ["Mỗi ô tự trả lời được", "Each cell answers for itself"], ["Chỉ cần <b>i mod 10</b> và giá trị của chính ô đó. Quét từ trái, gặp ô khớp đầu tiên thì <b>dừng</b>.", "All it takes is <b>i mod 10</b> and the value in that cell. Scan from the left and <b>stop</b> at the first match."], none);
    for (const [a, b, ok] of S) { const c = [...Array(b - a + 1)].map((_, k) => a + k), t = (w) => c.map((i) => `${i % 10} ${w} ${A[i]}`).join(", "); push(2, ok ? [`Ô ${a}: khớp, dừng ở đây`, `Index ${a}: a match, stop here`] : a === b ? [`Ô ${a}: không khớp`, `Index ${a}: no match`] : [`Ô ${a} đến ${b}: không khớp`, `Indices ${a} to ${b}: no match`], ok ? [`${a} mod 10 = <b>${a % 10}</b>, bằng giá trị ${A[a]}. ${a ? "Các ô trước đều đã loại, nên đây là nhỏ nhất." : "Không có chỉ số nào nhỏ hơn 0."}`, `${a} mod 10 = <b>${a % 10}</b>, equal to the value ${A[a]}. ${a ? "Everything before it is ruled out, so it is the smallest." : "No index is smaller than 0."}`] : a >= 10 && a === b ? [`${a} mod 10 = <b>${a % 10}</b>, khác ${A[a]}.`, `${a} mod 10 = <b>${a % 10}</b>, not ${A[a]}.`] : [`Chữ số cuối so với giá trị: ${t("và")}.`, `Last digit against value: ${t("and")}.`], { a, b, ok, seen: b + 1, lines: ok ? [0, 1, 2] : [0, 1] }); }
    end(answer < 0 ? ["Quét hết mà không ô nào khớp: <b>−1</b>.", "The scan ends without a match: <b>−1</b>."] : [`Chỉ số nhỏ nhất: <b>${answer}</b>.`, `The smallest index: <b>${answer}</b>.`], ["Xấu nhất là nhìn mỗi ô một lần: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "At worst each cell is looked at once: <b>O(n)</b> time, O(1) memory."], ["Điều kiện chỉ dính tới <b>một ô</b> và hỏi ô <b>đầu tiên</b>? Một vòng lặp dừng sớm là đủ.", "Does the condition involve only <b>one cell</b>, and is the <b>first</b> one asked for? One loop with an early stop will do."], { a: -1, b: -1, seen: answer < 0 ? n : answer + 1, hit: answer, lines: answer < 0 ? [3] : [2] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const K = 7; for (let b = 0; b < n; b += K) { const I = A.slice(b, b + K).map((_, j) => b + j), pad = (l) => [...l, ...Array(n > K ? K - l.length : 0).fill(null)];
    const lk = (j) => { const i = b + j; return i === st.hit ? "g2#" : i === st.bad ? "g1" : i >= st.a && i <= st.b ? (st.ok ? "g2#" : "g1") : i < st.seen ? "soft" : "g0"; };
    table("t" + b + "r", [pad(I.map(String)), pad(I.map((i) => (i < st.seen || i === st.hit || i === st.bad ? String(i % 10) : ""))), pad(I.map((i) => String(A[i])))], (v, i, j) => (i === 0 ? "line" : i === 1 && v === "" ? "line~" : lk(j)), { side: [g.t(["chỉ số", "index"]), g.t(["chữ số cuối", "last digit"]), g.t(["giá trị", "value"])], sw: 82, max: 44, h: 29, size: 16 }); y += 10; }
    if (st.done) ans(answer < 0 ? "−1" : String(answer));
    g.text("floor", 0, y, "");
  },
};
