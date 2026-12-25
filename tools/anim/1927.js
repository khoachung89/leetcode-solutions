const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1927, Sum Game. Bob can answer every move so that a pair of question marks adds a fixed amount, 0 across the halves or 9 on one side. So he wins only on an exact balance, and an odd count always favours Alice. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings with question marks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["7?52??5?"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["25??"] },
    ex1: { name: ["Số dấu ? lẻ", "An odd number of ?"], input: ["?3?12?"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const h = r(1, 5), p = r(2, 7); return [arr(2 * h, () => (r(0, 9) < p ? "?" : String(r(0, 9)))).join("")];
  },
  code: [
    ["lệch = tổng số bên trái − tổng số bên phải", "diff = digit sum on the left − digit sum on the right"],
    ["qT, qP = số dấu ? bên trái, bên phải", "qL, qR = question marks on the left, on the right"],
    ["qT + qP lẻ:     trả về Alice thắng          (Alice đi nước cuối)", "qL + qR odd:     return Alice wins          (Alice moves last)"],
    ["Bob thắng khi và chỉ khi     lệch = 9 × (qP − qT) / 2", "Bob wins exactly when     diff = 9 × (qR − qL) / 2"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, h = n / 2, sum = (L, a, b) => L.slice(a, b).reduce((x, c) => x + (c === "?" ? 0 : +c), 0), Z = [...s]; let df = sum(Z, 0, h) - sum(Z, h, n), qL = Z.slice(0, h).filter((c) => c === "?").length, qR = Z.slice(h).filter((c) => c === "?").length; const q0 = qL + qR, d0 = df, L0 = qL, R0 = qR, odd = q0 % 2 === 1, answer = odd || 2 * df !== 9 * (qR - qL), sm = n <= 12, T = [], cur = Z.slice();
    const put = (left, d) => { let i = -1; for (let x = left ? 0 : h; x < (left ? h : n); x++) if (cur[x] === "?") { i = x; break; } cur[i] = String(d); if (left) { qL--; df += d; } else { qR--; df -= d; } return i; }, eff = () => 2 * df - 9 * (qR - qL); if (sm) { const pick = [8, 3, 6, 1, 7, 2]; let x = 0; while (qL + qR > 0) { let a, b = null, da, db; if (answer) { if (eff() >= 0) { da = qL ? 9 : 0; a = put(qL > 0, da); } else { da = qR ? 9 : 0; a = put(qR === 0, da); } if (qL + qR) { if (eff() > 0) { db = qR ? 9 : 0; b = put(qR === 0, db); } else { db = qL ? 9 : 0; b = put(qL > 0, db); } } } else { da = pick[x++ % 6]; const lf = qL >= qR; a = put(lf, da); if (lf ? qR : qL) { db = da; b = put(!lf, db); } else { db = 9 - da; b = put(lf, db); } } T.push({ a, b, da, db, z: cur.slice(), same: b != null && a < h === b < h, df }); } if ((df !== 0) !== answer) throw new Error("play " + s); }
    const need = (9 * (R0 - L0)) / 2, sv = (v) => String(v).replace("-", "−").replace(".", ","), se = (v) => String(v).replace("-", "−"), late = !answer && d0 !== 0;
    push(0, ["Alice muốn lệch, Bob muốn bằng", "Alice wants unequal, Bob wants equal"], ["Hai người lần lượt thay một dấu “?” bằng một chữ số, Alice đi trước. Cuối cùng <b>hai nửa có tổng bằng nhau</b> thì Bob thắng.", "They take turns replacing a “?” with a digit, Alice first. If <b>both halves have equal sums</b> at the end, Bob wins."], { z: Z });
    push(0, answer ? ["Alice thắng", "Alice wins"] : ["Bob thắng", "Bob wins"], ["Cả hai đều chơi khéo nhất.", "Both play as well as possible."], { z: sm ? cur.slice() : Z });
    push(1, ["Nhìn tổng hiện tại là biết?", "Judge by the current sums?"], late ? [`Đang lệch <b>${sv(d0)}</b>, tưởng Alice thắng. Nhưng các dấu “?” còn lại <b>bù được đúng ngần ấy</b>.`, `The gap is <b>${se(d0)}</b>, so Alice seems to win. But the remaining “?” can <b>make up exactly that</b>.`] : ["Chưa đủ: các dấu “?” còn lại có thể <b>bù vào hoặc làm lệch đi</b>. Thử mọi cách chơi thì có 10 lựa chọn mỗi dấu.", "Not enough: the remaining “?” can <b>close or open the gap</b>. And trying every game means 10 choices per mark."], { z: Z, bad: late });
    push(2, ["Bob luôn có nước đáp lại", "Bob always has a reply"], ["Alice viết d. Bob viết <b>d ở nửa bên kia</b>: độ lệch như cũ. Nếu chỉ còn dấu “?” cùng nửa, Bob viết <b>9 − d</b>: đôi đó cộng đúng 9.", "Alice writes d. Bob writes <b>d in the other half</b>: the gap stays. If only the same half has “?”, he writes <b>9 − d</b>: that pair adds exactly 9."], { z: Z, lines: [0, 1] });
    if (odd) push(2, [`${num(q0)} dấu “?”: số lẻ`, `${numE(q0)} “?”: an odd count`], ["Alice đi nước cuối. Nhiều nhất <b>một chữ số</b> làm hai bên bằng nhau, Alice chọn số khác.", "Alice moves last. At most <b>one digit</b> would make the sides equal, so she picks another."], { z: Z, lines: [2] }); else push(2, [answer ? `Lệch ${sv(d0)}, cần ${sv(need)}` : `Lệch ${sv(d0)}, đúng bằng ${sv(need)}`, answer ? `Gap ${se(d0)}, needed ${se(need)}` : `Gap ${se(d0)}, exactly ${se(need)}`], [answer ? `Bob chỉ ép được 9 × (${num(R0)} − ${num(L0)}) / 2 = ${sv(need)}. Khác nhau nên <b>Alice thắng</b>.` : `9 × (${num(R0)} − ${num(L0)}) / 2 = ${sv(need)}. Bob đáp từng nước là <b>cân bằng</b>.`, answer ? `Bob can only force 9 × (${numE(R0)} − ${numE(L0)}) / 2 = ${se(need)}. They differ, so <b>Alice wins</b>.` : `9 × (${numE(R0)} − ${numE(L0)}) / 2 = ${se(need)}. Replying move by move, Bob <b>balances it</b>.`], { z: Z, lines: [3] });
    if (sm) T.forEach((t, i) => push(2, t.b == null ? [`Nước cuối: Alice viết ${t.da}`, `Last move: Alice writes ${t.da}`] : [`Alice viết ${t.da}, Bob viết ${t.db}`, `Alice writes ${t.da}, Bob writes ${t.db}`], t.b == null ? ["Hai bên không thể bằng nhau nữa.", "The sides can no longer be equal."] : answer ? [`Alice đẩy độ lệch <b>ra xa</b>, Bob kéo lại hết sức vẫn không kịp.`, "Alice pushes the gap <b>wider</b>; Bob pulls back as hard as he can, but it isn’t enough."] : t.same ? [`Cùng một nửa: ${t.da} + ${t.db} = <b>9</b>.`, `Same half: ${t.da} + ${t.db} = <b>9</b>.`] : ["Khác nửa: độ lệch <b>không đổi</b>.", "Different halves: the gap <b>doesn’t change</b>."], { z: t.z, a: t.a, b: t.b, lines: [odd ? 2 : 3] }));
    end(answer ? ["<b>Alice</b> thắng.", "<b>Alice</b> wins."] : ["<b>Bob</b> thắng.", "<b>Bob</b> wins."], ["Đếm một lượt: <b>O(n)</b>.", "One pass of counting: <b>O(n)</b>."], ["Trò chơi hai người? Tìm <b>nước đáp lại</b> giữ cho một con số không đổi.", "A two-player game? Look for <b>a reply</b> that keeps some number fixed."], { z: sm ? cur.slice() : Z, lines: [odd ? 2 : 3] });
    return { answer, steps, n, h, sm, answer };
  },

  draw(st, g, { n, h, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(36, (W - 34) / n), gap = 22, X = (i) => W / 2 + (i - (n - 1) / 2) * u + (i < h ? -gap / 2 : gap / 2), yc = y + 50, z = st.z; ["trái|left", "phải|right"].forEach((w, k) => g.text("h" + k, (X(k * h) + X(k * h + h - 1)) / 2, y + 14, w.split("|"), { size: 13, c: "soft" })); z.forEach((c, i) => g.box("c" + i, X(i), yc, u - 4, 38, { t: c, size: Math.min(20, u - 7), bold: true, r: 6, c: i === st.a ? "g1" : i === st.b ? "g3" : c === "?" ? "soft" : "g0", fill: c === "?" ? "pane" : "tint", dash: c === "?", on: i === st.a || i === st.b })); if (st.a != null) g.text("ta", X(st.a), yc + 30, "A", { size: 13, bold: true, c: "g1" }); if (st.b != null) g.text("tb", X(st.b), yc + 30, "B", { size: 13, bold: true, c: "g3" }); const S = (a, b) => z.slice(a, b).reduce((x, c) => x + (c === "?" ? 0 : +c), 0), Q = (a, b) => z.slice(a, b).filter((c) => c === "?").length, L = S(0, h), R = S(h, n), qa = Q(0, h), qb = Q(h, n), eq = L === R && !qa && !qb, cl = eq ? "g2" : st.bad ? "red" : "g0"; y = yc + 48; const bw = Math.min(120, W / 2 - 40); [[L, qa], [R, qb]].forEach(([v, q], k) => g.box("s" + k, W / 2 + (k ? 1 : -1) * (bw / 2 + 26), y + 18, bw, 32, { t: q ? `${v} + ${q} × ?` : String(v), size: 16, bold: true, r: 7, c: cl, fill: "tint" })); g.text("eq", W / 2, y + 18, qa + qb ? (L === R ? "=" : L > R ? ">" : "<") : eq ? "=" : "≠", { size: 20, bold: true, c: cl }); y += 44; }
    if (st.done) ans(answer ? ["Alice thắng", "Alice wins"] : ["Bob thắng", "Bob wins"]);
    g.text("floor", 0, y, "");
  },
};
