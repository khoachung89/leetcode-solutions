const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1497, Check If Array Pairs Are Divisible by k. Only remainders matter. A number with remainder r needs a partner with remainder k − r, so those two piles must be equally tall; remainder 0 and exactly half of k pair up among themselves. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of even length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 5, -3, 2, 1, 4, 9, 6], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 10, 6, 7, 8, 9], 5] },
    ex1: { name: ["Ghép được hết", "Everything pairs up"], input: [[1, 7, 2, 6, -3, 3], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(1, 4), k = r(1, 7), a = arr(n, () => r(-9, 12)); if (r(0, 1)) for (let i = 0; i < n; i += 2) a[i + 1] = -a[i] + k * r(0, 2); return [a, k];
  },
  code: [
    ["đống[số dư] = số phần tử có số dư đó          (số dư luôn từ 0 tới k − 1)", "pile[remainder] = how many numbers leave it          (always 0 to k − 1)"],
    ["đống[0] lẻ:   trả về sai", "pile[0] is odd:   return false"],
    ["với r = 1, 2, … tới k / 2:", "for r = 1, 2, … up to k / 2:"],
    ["    r = k − r:     đống[r] phải chẵn", "    r = k − r:     pile[r] must be even"],
    ["    còn lại:     đống[r] phải bằng đống[k − r]", "    otherwise:     pile[r] must equal pile[k − r]"],
    ["    không được thì trả về sai", "    if not, return false"],
    ["trả về đúng", "return true"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, md = A.map((x) => ((x % k) + k) % k), C = Array(k).fill(0); md.forEach((x) => C[x]++); let answer = C[0] % 2 === 0, fail = answer ? -1 : 0; const T = [{ r: 0, q: 0, ok: answer }]; for (let r = 1; answer && r <= k >> 1; r++) { const q = k - r, ok = r === q ? C[r] % 2 === 0 : C[r] === C[q]; if (k <= 10) T.push({ r, q, ok }); if (!ok) { answer = false; fail = r; } } const sm = n <= 10 && k <= 10 && A.every((v) => Math.abs(v) <= 99), S = (v) => String(v).replace("-", "−"), sum = A.reduce((a, b) => a + b, 0), neg = A.find((v) => v < 0 && v % k), sd = answer ? "" : fail === 0 ? 1 : 2;
    push(0, [`Ghép cặp để tổng chia hết cho ${num(k)}`, `Pair up into sums divisible by ${numE(k)}`], [`Chia hết mảng thành các cặp sao cho <b>tổng mỗi cặp</b> đều chia hết cho ${num(k)}. Được không?`, `Split the whole array into pairs so that <b>each pair's sum</b> is divisible by ${numE(k)}. Is it possible?`], { b: 0 });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? ["Số nào cũng có bạn ghép.", "Every number finds a partner."] : fail === 0 ? ["Có một số chia hết không còn bạn ghép.", "A number divisible by it is left without a partner."] : ["Có những số không tìm được bạn ghép.", "Some numbers find no partner."], { b: 0 });
    push(1, ["Tổng cả mảng chia hết là đủ?", "Is a divisible total enough?"], sum % k === 0 && !answer && sm ? [`Tổng cả mảng là ${num(sum)}, <b>chia hết</b> cho ${num(k)}, vậy mà vẫn không ghép được.`, `The total is ${numE(sum)}, <b>divisible</b> by ${numE(k)}, and yet it cannot be done.`] : ["Không đủ: với k = 4, các số 1, 1, 1, 1 có tổng 4 nhưng cặp nào cũng ra 2.", "No: with k = 4, the numbers 1, 1, 1, 1 total 4 but every pair gives 2."], { b: 0 });
    push(2, ["Chia thành các đống theo số dư", "Pile up by remainder"], [`Tổng hai số chia hết cho k hay không chỉ do <b>số dư</b>.${neg !== undefined && sm ? ` Số âm thì cộng thêm k: ${S(neg)} dư ${((neg % k) + k) % k}.` : ""}`, `Whether a sum is divisible depends only on the <b>remainders</b>.${neg !== undefined && sm ? ` For negatives add k: ${S(neg)} leaves ${((neg % k) + k) % k}.` : ""}`], { b: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.r === t.q ? [`Đống ${t.r}: có ${C[t.r]} số${t.ok ? ", chẵn" : ", lẻ"}`, `Pile ${t.r}: ${C[t.r]} number${es(C[t.r])}, ${t.ok ? "even" : "odd"}`] : [`Đống ${t.r} và ${t.q}: ${C[t.r]} ${t.ok ? "=" : "≠"} ${C[t.q]}`, `Piles ${t.r} and ${t.q}: ${C[t.r]} ${t.ok ? "=" : "≠"} ${C[t.q]}`], t.r === t.q ? (t.ok ? [`Các số này <b>ghép với nhau</b> được${C[t.r] ? "" : " (đống trống cũng được)"}.`, `These <b>pair among themselves</b>${C[t.r] ? "" : " (an empty pile is fine)"}.`] : ["Ghép với nhau thì <b>thừa một số</b>. Không được.", "Pairing them leaves <b>one over</b>. Impossible."]) : t.ok ? [`${t.r} + ${t.q} = ${k}, nên mỗi số bên này ghép với một số bên kia.`, `${t.r} + ${t.q} = ${k}, so each number on one side takes one on the other.`] : [`Dư ${t.r} chỉ ghép được với dư ${t.q}. Hai đống lệch nhau nên <b>không được</b>.`, `Remainder ${t.r} can only pair with ${t.q}. The piles differ, so <b>impossible</b>.`], { b: 1, r: t.r, q: t.q, ok: t.ok, lines: t.r === 0 ? [1] : t.ok ? [2, t.r === t.q ? 3 : 4] : [2, t.r === t.q ? 3 : 4, 5] })); else push(2, ["So từng cặp đống", "Compare the piles two by two"], ["Đống r phải cao bằng đống k − r.", "Pile r must be as tall as pile k − r."], { b: 1, lines: [1, 2, 3, 4, 5] });
    end([answer ? "<b>Được</b>." : "<b>Không được</b>.", answer ? "<b>Yes</b>." : "<b>No</b>."], ["Đếm một lượt rồi so các đống: <b>O(n + k)</b>.", "One counting pass, then compare piles: <b>O(n + k)</b>."], ["Hỏi về chia hết thì thay mỗi số bằng <b>số dư</b> của nó.", "For divisibility, replace each number by its <b>remainder</b>."], { b: 1, lines: [answer ? 6 : fail === 0 ? 1 : 5] });
    return { answer, steps, A: sm ? A : [], md: sm ? md : [], C: sm ? C : [], n, k, sm, answer };
  },

  draw(st, g, { A, md, C, n, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng hoặc k quá lớn để vẽ)", "(array or k too large to draw)"]); else { const S = (v) => String(v).replace("-", "−"), h = 32, mx = Math.max(2, ...C), u = Math.min(44, (W - 16) / n), xr = W / 2 - (n * u) / 2, c = Math.min(58, (W - 16) / k), xk = W / 2 - (k * c) / 2, seen = Array(k).fill(0), hh = st.b ? mx * h + 34 : 44, yb = y + mx * h + 6; A.forEach((v, i) => { const d = md[i], lv = seen[d]++, hot = st.b && st.r != null && (d === st.r || d === st.q); g.box("a" + i, st.b ? xk + (d + 0.5) * c : xr + (i + 0.5) * u, st.b ? yb - (lv + 0.5) * h : y + 24, Math.min(st.b ? c - 5 : u - 5, 42), st.b ? h - 5 : 36, { t: S(v), size: 15.5, bold: true, r: 7, c: hot ? (st.ok ? (d === st.r ? "g2" : "g3") : "red") : "g0", fill: "tint", on: hot }); }); if (st.b) { for (let d = 0; d < k; d++) { const hot = st.r != null && (d === st.r || d === st.q); g.line("u" + d, xk + d * c + 4, yb + 1, xk + (d + 1) * c - 4, yb + 1, { c: hot ? (st.ok ? "g2" : "red") : "soft", w: 3 }); g.text("t" + d, xk + (d + 0.5) * c, yb + 15, String(d), { size: 15, bold: hot, c: hot ? (st.ok ? "g2" : "red") : "soft" }); } y = yb + 28; note("lg", ["mỗi đống: các số cùng số dư", "each pile: numbers with that remainder"], { size: 13 }); } else y += hh; }
    if (st.done) ans(answer ? ["Được", "Yes"] : ["Không được", "No"]);
    g.text("floor", 0, y, "");
  },
};
