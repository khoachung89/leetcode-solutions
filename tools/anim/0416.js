const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 416, Partition Equal Subset Sum. Two equal halves means one group reaching half the total. There are far too many groups to list, but only a few possible sums, so keep the list of sums that can be reached and shift it by each new number. Viewers play, pause, step or scrub, switch language, change speed and try random three to six numbers from 1 to 6.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 2, 1, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 11, 5]] },
    ex1: { name: ["Tổng chẵn mà không chia được", "An even total that fails"], input: [[2, 2, 3, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 6))];
  },
  code: [
    ["tổng lẻ:     trả về false", "the total is odd:     return false"],
    ["đích = tổng / 2,     được = { 0 }", "target = total / 2,     reachable = { 0 }"],
    ["với mỗi số x:", "for each number x:"],
    ["    với s từ đích XUỐNG tới x:", "    for s from target DOWN to x:"],
    ["        s − x đã được:     s cũng được", "        s − x is reachable:     s is reachable too"],
    ["trả về (đích đã được chưa)", "return whether target is reachable"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tot = A.reduce((a, b) => a + b, 0), odd = tot % 2 === 1, T = Math.floor(tot / 2), R = [new Array(T + 1).fill(false)]; R[0][0] = true; let hit = -1; if (!odd) for (let i = 0; i < n && hit < 0; i++) { const p = R.at(-1), q = [...p]; for (let s = A[i]; s <= T; s++) if (p[s - A[i]]) q[s] = true; R.push(q); if (q[T]) hit = i; } const answer = hit >= 0, sm = !odd && T <= 14 && n <= 8, grp = Array(n).fill(false); if (answer) { let s = T; for (let i = hit; i >= 0; i--) if (!R[i][s]) { grp[i] = true; s -= A[i]; } } const g1 = A.filter((_, i) => grp[i]), gq = A.filter((_, i) => !grp[i]), pw = n <= 40 ? 2 ** n : null, sh = (a, f) => a.slice(0, 9).map(f).join(" + ") + (a.length > 9 ? " + …" : ""), lst = (a) => a.length > 7 ? a.slice(0, 7).join(", ") + ", …" : a.join(", ");
    push(0, ["Chia thành hai nhóm bằng nhau được không?", "Can we split into two equal groups?"], [`${n <= 9 ? `Các số ${A.map(num).join(", ")}, t` : "T"}ổng là <b>${num(tot)}</b>. Mỗi số vào một trong hai nhóm, hai nhóm phải có <b>cùng tổng</b>.`, `${n <= 9 ? `The numbers ${A.map(numE).join(", ")} have the total` : "The total is"} <b>${numE(tot)}</b>. Each number joins one of two groups, and both must have <b>the same sum</b>.`], { k: -1 });
    push(0, answer ? [`Được: mỗi nhóm ${num(T)}`, `Yes: ${numE(T)} each`] : ["Không được", "No"], answer ? [`${sh(g1, num)} = ${sh(gq, num)}`, `${sh(g1, numE)} = ${sh(gq, numE)}`] : odd ? [`Tổng ${num(tot)} là số lẻ.`, `The total ${numE(tot)} is odd.`] : [`Tổng chẵn, nhưng không nhóm nào có tổng ${num(T)}.`, `The total is even, but no group sums to ${numE(T)}.`], { k: -1, gp: 1 });
    push(1, ["Thử mọi cách chia?", "Try every split?"], [`${pw ? `Có tới 2<sup>${n}</sup> = ${num(pw)} cách ở đây. ` : ""}Với 200 số thì là <b>2<sup>200</sup></b> cách, không bao giờ xong.`, `${pw ? `There are 2<sup>${n}</sup> = ${numE(pw)} ways here. ` : ""}With 200 numbers it is <b>2<sup>200</sup></b>, which never ends.`], { k: -1 });
    if (odd) push(2, ["Tổng lẻ thì thôi ngay", "An odd total settles it"], [`${num(tot)} không chia đôi được: <b>false</b>.`, `${numE(tot)} cannot be halved: <b>false</b>.`], { k: -1, lines: [0] }); else { push(2, [`Chỉ cần một nhóm có tổng ${num(T)}`, `One group with the sum ${numE(T)} is enough`], ["Phần còn lại tự thành nhóm kia. Không nhớ nhóm nào, chỉ nhớ <b>những tổng nào đạt được</b>: nhiều nhất là từ 0 tới đích.", "The rest is the other group. Do not remember groups, only <b>which sums are reachable</b>: at most 0 up to the target."], { k: 0, lines: [0, 1] }); if (sm) for (let i = 0; i < R.length - 1; i++) { const nw = R[i + 1].map((v, s) => (v && !R[i][s] ? s : -1)).filter((s) => s >= 0), x = A[i]; push(2, nw.length ? [`Thêm số ${x}: được thêm ${lst(nw)}`, `Add ${x}: now also ${lst(nw)}`] : [`Thêm số ${x}: không có tổng mới`, `Add ${x}: no new sums`], R[i + 1][T] && i === hit ? [`Đã chạm đích <b>${T}</b>: trả lời được ngay, khỏi xét các số sau.`, `The target <b>${T}</b> is reached: answer at once, skip the rest.`] : [`Mỗi tổng cũ cộng ${x}. Đi từ lớn xuống nhỏ để số ${x} <b>không bị dùng hai lần</b>.`, `Every old sum plus ${x}. Go from large to small so that ${x} is <b>not used twice</b>.`], { k: i + 1, lines: i === hit ? [2, 3, 4, 5] : [2, 3, 4] }); } else push(2, ["Thêm lần lượt từng số", "Add the numbers one by one"], [`Bảng có ${num(T + 1)} ô.`, `The table has ${numE(T + 1)} cells.`], { k: -1, lines: [2, 3, 4] }); if (!answer) push(2, [`Hết số mà chưa có tổng ${num(T)}`, `No numbers left and no sum ${numE(T)}`], ["Trả về <b>false</b>.", "Return <b>false</b>."], { k: sm ? n : -1, lines: [5] }); }
    end(answer ? ["Được: <b>true</b>.", "Yes: <b>true</b>."] : ["Không: <b>false</b>.", "No: <b>false</b>."], ["Mỗi số quét bảng một lượt: <b>O(n · đích)</b>, bộ nhớ O(đích).", "Each number sweeps the table once: <b>O(n · target)</b>, O(target) memory."], ["Quá nhiều nhóm nhưng <b>ít tổng khác nhau</b>: nhớ các tổng (cái túi 0/1).", "Far too many groups but <b>few different sums</b>: remember the sums (0/1 knapsack)."], { k: sm ? R.length - 1 : -1, gp: 1 });
    return { answer, steps, A: n <= 9 ? A : [], R: sm ? R : [], T, sm, grp, answer };
  },

  draw(st, g, { A, R, T, sm, grp, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (A.length) { const cw = Math.min(46, (W - 6) / A.length); A.forEach((v, i) => g.box("a" + i, W / 2 + (i - (A.length - 1) / 2) * cw, y + 18, cw - 6, 32, { t: String(v), size: 16, bold: true, r: 6, c: st.gp && answer ? (grp[i] ? "g2" : "g3") : st.k === i + 1 ? "g1" : "g0", fill: "tint", on: st.k === i + 1 && !st.gp })); y += 46; } else note("na", ["(dãy số quá dài để vẽ)", "(too many numbers to draw)"]); if (sm) { const m = T + 1, cw = Math.min(40, (W - 38) / m), rh = 38, x0 = (W + 30 - m * cw) / 2, X = (s) => x0 + (s + 0.5) * cw, y0 = y + 12; for (let s = 0; s < m; s++) g.text("h" + s, X(s), y0, String(s), { size: 12.5, bold: s === T, c: s === T ? "red" : "soft" }); R.forEach((q, i) => { const yy = y0 + 26 + i * rh, on = st.k >= 0 && i <= st.k; g.text("l" + i, x0 - 8, yy, i ? "+" + A[i - 1] : "∅", { size: 13.5, bold: true, a: "end", c: !on ? "line" : i === st.k ? "g1" : "soft" }); q.forEach((v, s) => { const nw = i && v && !R[i - 1][s]; g.box("q" + i + "_" + s, X(s), yy, cw - 3, 24, { t: on && v ? "✓" : "", size: 13, bold: true, r: 4, c: !on || !v ? "line" : s === T ? "g2" : nw ? "g1" : "g0", fill: on && v ? (s === T || (nw && i === st.k) ? "solid" : "tint") : "none" }); if (on && nw && i === st.k && !st.done) g.line("ar" + s, X(s - A[i - 1]), yy - rh + 13, X(s), yy - 14, { c: "g1", w: 1.8, arrow: true, layer: 2 }); }); }); y = y0 + 26 + (R.length - 1) * rh + 20; }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
