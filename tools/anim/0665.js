const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 665, Non-decreasing Array. At the first drop there are two repairs. Lower the earlier number if that does not break the pair before it, since a low value never hurts later. Otherwise raise the later one. A second drop means no. Viewers play, pause, step or scrub, switch language, change speed and try random up to nine small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 8, 4, 9, 10]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 3]] },
    ex1: { name: ["Một chỗ giảm mà vẫn hỏng", "One drop and still impossible"], input: [[3, 4, 2, 3]] },
    ex2: { name: ["Hai chỗ giảm", "Two drops"], input: [[5, 3, 6, 4, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), A = arr(n, () => r(1, 9)).sort((a, b) => a - b); for (let q = r(0, 2); q--;) A[r(0, n - 1)] = r(1, 9); return [A];
  },
  code: [
    ["đã sửa = chưa,     trước = a[0]", "changed = no,     prev = a[0]"],
    ["với i từ 1:", "for i from 1:"],
    ["    a[i] ≥ trước:     trước = a[i],     đi tiếp", "    a[i] ≥ prev:     prev = a[i],     go on"],
    ["    đã sửa rồi:     trả về false", "    already changed:     return false"],
    ["    đã sửa = rồi", "    changed = yes"],
    ["    i = 1 hoặc a[i − 2] ≤ a[i]:     hạ a[i − 1],     trước = a[i]", "    i = 1 or a[i − 2] ≤ a[i]:     lower a[i − 1],     prev = a[i]"],
    ["    không thì nâng a[i] lên bằng trước", "    otherwise raise a[i] to prev"],
    ["trả về true", "return true"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 12, S = [], B = [...A]; let ch = -1, pv = A[0], answer = true; const dr = A.map((v, i) => i).filter((i) => i && A[i] < A[i - 1]); for (let i = 1; i < n; i++) { if (A[i] >= pv) { pv = A[i]; S.push({ i, t: "ok", B: [...B], ch }); continue; } if (ch >= 0) { answer = false; S.push({ i, t: "no", B: [...B], ch }); break; } const low = i < 2 || A[i - 2] <= A[i]; S.push({ i, t: "drop", B: [...B], ch: -1, low }); if (low) { B[i - 1] = A[i]; ch = i - 1; pv = A[i]; } else { B[i] = pv; ch = i; } S.push({ i, t: low ? "low" : "up", B: [...B], ch, nx: pv }); } const d0 = dr[0], bl = d0 >= 2 && A[d0 - 2] > A[d0], LB = [...A]; if (bl) LB[d0 - 1] = A[d0]; const s0 = (i) => num(A[i]), e0 = (i) => numE(A[i]);
    push(0, ["Sửa nhiều nhất một số để dãy không giảm?", "Change at most one number to stop all drops?"], ["Được đổi <b>một</b> số bất kỳ thành giá trị tùy ý. Dãy có thể thành <b>không chỗ nào đi xuống</b> không?", "You may change <b>one</b> number to anything. Can the row be made to <b>never go down</b>?"], { B: A, ch: -1 });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [ch < 0 ? "Dãy vốn đã không giảm." : `Đổi ${s0(ch)} thành ${num(B[ch])}.`, ch < 0 ? "It never goes down anyway." : `Change ${e0(ch)} into ${numE(B[ch])}.`] : ["Sửa số nào cũng vẫn còn chỗ đi xuống.", "Whichever number we change, a drop remains."], { B: answer ? B : A, ch: answer ? ch : -1 });
    push(1, bl && answer ? ["Gặp chỗ giảm thì hạ số trước?", "At a drop, lower the earlier number?"] : dr.length === 1 && !answer ? ["Chỉ một chỗ giảm thì sửa được?", "Just one drop, so it can be fixed?"] : ["Đếm số chỗ giảm là đủ?", "Is counting the drops enough?"], bl && answer ? [`Hạ ${s0(d0 - 1)} xuống ${s0(d0)} thì lại hỏng cặp trước: ${s0(d0 - 2)} > ${s0(d0)}. <b>Sửa bên nào</b> phải xem kỹ.`, `Lowering ${e0(d0 - 1)} to ${e0(d0)} breaks the pair before it: ${e0(d0 - 2)} > ${e0(d0)}. <b>Which side</b> to change needs care.`] : dr.length === 1 && !answer ? [`Chỗ giảm duy nhất là ${s0(d0 - 1)} → ${s0(d0)}. Nhưng hạ ${s0(d0 - 1)} thì hỏng cặp trước, nâng ${s0(d0)} thì <b>hỏng cặp sau</b>.`, `The only drop is ${e0(d0 - 1)} → ${e0(d0)}. But lowering ${e0(d0 - 1)} breaks the pair before, and raising ${e0(d0)} <b>breaks the pair after</b>.`] : ["Không đủ: dãy 3, 4, 2, 3 chỉ giảm <b>một chỗ</b> mà đổi số nào cũng không cứu được.", "No: the row 3, 4, 2, 3 drops <b>only once</b>, yet no single change can save it."], bl && answer ? { B: LB, ch: d0 - 1, bad: 1 } : { B: A, ch: -1, dr: 1 });
    push(2, ["Hạ được thì hạ, không thì nâng", "Lower if possible, otherwise raise"], ["Hạ số trước là tốt nhất: <b>giá trị thấp không bao giờ gây khó cho phần sau</b>. Chỉ khi hạ làm hỏng cặp phía trước thì mới nâng số sau. Gặp chỗ giảm thứ hai là không được.", "Lowering the earlier number is best: <b>a low value never makes the rest harder</b>. Only if that breaks the pair before it do we raise the later one. A second drop means no."], { B: A, ch: -1, lines: [0] });
    if (sm) S.forEach((t) => { const i = t.i; if (t.t === "ok") push(2, [`${num(A[i])}: không giảm`, `${numE(A[i])}: no drop`], [`${num(A[i])} ≥ ${num(t.B[i - 1])}.`, `${numE(A[i])} ≥ ${numE(t.B[i - 1])}.`], { B: t.B, ch: t.ch, i, lines: [1, 2] }); else if (t.t === "drop") push(2, [`${num(A[i])} < ${num(A[i - 1])}: chỗ giảm`, `${numE(A[i])} < ${numE(A[i - 1])}: a drop`], i < 2 ? ["Phía trước không còn số nào, hạ thoải mái.", "Nothing stands before it, so lowering is free."] : t.low ? [`Số trước nữa là ${s0(i - 2)} ≤ ${s0(i)}: <b>hạ được</b>.`, `The one before is ${e0(i - 2)} ≤ ${e0(i)}: <b>we can lower</b>.`] : [`Số trước nữa là ${s0(i - 2)} > ${s0(i)}: hạ sẽ hỏng, phải <b>nâng</b>.`, `The one before is ${e0(i - 2)} > ${e0(i)}: lowering fails, we must <b>raise</b>.`], { B: t.B, ch: -1, i, r: 1, lines: [1, 5] }); else if (t.t === "no") push(2, ["Lại một chỗ giảm nữa", "Yet another drop"], [`${num(A[i])} < ${num(t.B[i - 1])} mà đã dùng lượt sửa: <b>false</b>.`, `${numE(A[i])} < ${numE(t.B[i - 1])}, and the one change is used up: <b>false</b>.`], { B: t.B, ch: t.ch, i, r: 1, lines: [3] }); else push(2, t.t === "low" ? [`Hạ ${s0(i - 1)} xuống ${s0(i)}`, `Lower ${e0(i - 1)} to ${e0(i)}`] : [`Nâng ${s0(i)} lên ${num(t.nx)}`, `Raise ${e0(i)} to ${numE(t.nx)}`], ["Đã dùng lượt sửa duy nhất.", "The one change is used."], { B: t.B, ch: t.ch, i, lines: [4, t.t === "low" ? 5 : 6] }); }); else push(2, ["Đọc từ trái sang phải", "Read from left to right"], [`${num(n)} số.`, `${numE(n)} numbers.`], { B: A, ch: -1, lines: [1, 2, 3, 4, 5, 6] });
    end(answer ? ["Được: <b>true</b>.", "Yes: <b>true</b>."] : ["Không được: <b>false</b>.", "No: <b>false</b>."], ["Một lượt đọc: <b>O(n)</b>, bộ nhớ O(1).", "One pass: <b>O(n)</b> time, O(1) memory."], ["Có hai cách sửa thì chọn cách <b>ít gây khó cho phần sau</b> nhất.", "With two possible repairs take the one that <b>makes the rest easiest</b>."], { B: answer ? B : A, ch: answer ? ch : -1, dr: answer ? 0 : 1 });
    return { answer, steps, A: sm ? A : [], nm: sm ? Object.fromEntries(A.map((v) => [v, num(v)])) : {}, n, sm, answer };
  },

  draw(st, g, { A, nm, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const vs = [...new Set(A)].sort((a, b) => a - b), m = vs.length, cw = Math.min(56, (W - 20) / n), x0 = (W - n * cw) / 2, u = Math.min(34, 190 / Math.max(1, m - 1)), t0 = y + 20, X = (i) => x0 + (i + 0.5) * cw, Y = (v) => t0 + (m - 1 - vs.indexOf(v)) * u, B = st.B, bw = Math.min(cw - 6, 38), long = Math.max(...Object.values(nm).map((s) => s.length)); for (let i = 0; i + 1 < n; i++) { const dn = B[i + 1] < B[i], see = st.i == null ? st.dr || st.bad : i + 1 <= st.i; g.line("l" + i, X(i), Y(B[i]), X(i + 1), Y(B[i + 1]), { c: dn && see ? "red" : st.i == null || i + 1 > st.i ? "line" : "g0", w: dn && see ? 4 : 2.4, layer: 0 }); } for (let i = 0; i < n; i++) { const c = i === st.ch, cur = i === st.i; if (c) g.box("o" + i, X(i), Y(A[i]), bw, 26, { t: "", r: 8, c: "soft", fill: "none", dash: true, layer: 0 }); g.box("n" + i, X(i), Y(B[i]), bw, 26, { t: nm[B[i]], size: Math.max(11, Math.min(15, (bw - 2) / (long * 0.56))), bold: true, r: 8, c: c ? (st.bad ? "red" : "g1") : cur && st.r ? "red" : "g0", fill: c || cur ? "solid" : "tint", on: cur, layer: 1 }); } y = t0 + (m - 1) * u + 26; note("lg", st.ch >= 0 ? ["nét đứt: giá trị cũ", "dashed: the old value"] : [" ", " "], { size: 12.5, c: "soft" }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
