const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3981, Count Distinct Ways to Form Target from Two Strings. Drop the rule that both words must be used, count everything with a table over what is left of each word, one target letter at a time from the end, then take away the ways that use only one word. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a distinct subsequences DP visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abc", "bac", "abc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cd", "cd", "ccd"] },
    none: { name: ["Không có cách nào", "No way"], input: ["a", "a", "a"] },
  },
  random() {
    const w = (n) => Array.from({ length: n }, () => "ab"[Math.floor(Math.random() * 2)]).join("");
    return [w(2 + Math.floor(Math.random() * 3)), w(2 + Math.floor(Math.random() * 3)), w(2 + Math.floor(Math.random() * 2))];
  },
  code: [
    ["F = bảng toàn 1                 # không còn chữ nào phải tạo", "F = table of ones               # no letters left to form"],
    ["for ch in reversed(target):", "for ch in reversed(target):"],
    ["    # lấy ch từ word1, ở chỗ p hoặc sau đó", "    # take ch from word1, at place p or later"],
    "    A[p][q] = A[p + 1][q] + (word1[p] == ch) * F[p + 1][q]",
    ["    # lấy ch từ word2, ở chỗ q hoặc sau đó", "    # take ch from word2, at place q or later"],
    "    B[p][q] = B[p][q + 1] + (word2[q] == ch) * F[p][q + 1]",
    "    F = A + B",
    ["# bỏ các cách chỉ dùng một từ", "# remove ways that use only one word"],
    "return F[0][0] - single(word1, target) - single(word2, target)",
  ],

  record([w1, w2, target]) {
    const n1 = w1.length, n2 = w2.length, L = target.length, M = 1000000007, steps = [], small = n1 <= 6 && n2 <= 6 && L <= 6, es = (x) => (x === 1 ? "" : "s"), grid = (v) => Array.from({ length: n1 + 1 }, () => Array(n2 + 1).fill(v));
    let F = grid(1); const log = [];
    for (let i = L - 1; i >= 0; i--) { const ch = target[i], A = grid(0), G = grid(0); for (let p = n1 - 1; p >= 0; p--) for (let q = 0; q <= n2; q++) A[p][q] = (A[p + 1][q] + (w1[p] === ch ? F[p + 1][q] : 0)) % M; for (let p = 0; p <= n1; p++) { let b = 0; G[p][n2] = A[p][n2]; for (let q = n2 - 1; q >= 0; q--) { if (w2[q] === ch) b = (b + F[p][q + 1]) % M; G[p][q] = (A[p][q] + b) % M; } } if (small) log.push({ i, ch, next: F, A, G }); F = G; }
    const single = (w) => { const d = [1, ...Array(L).fill(0)]; for (const c of w) for (let j = L; j > 0; j--) if (target[j - 1] === c) d[j] = (d[j] + d[j - 1]) % M; return d[L]; }, all = F[0][0], s1 = single(w1), s2 = single(w2), answer = ((all - s1 - s2) % M + M) % M;
    const ways = []; if (small) { const go = (i, p, q, o) => { if (i === L) { ways.push(o); return; } for (let x = p; x < n1; x++) if (w1[x] === target[i]) go(i + 1, x + 1, q, [...o, [0, x]]); for (let x = q; x < n2; x++) if (w2[x] === target[i]) go(i + 1, p, x + 1, [...o, [1, x]]); }; go(0, 0, 0, []); if (ways.length !== all || ways.filter((o) => o.some((e) => e[0]) && o.some((e) => !e[0])).length !== answer) throw new Error("the tables differ from listing every way"); }
    const both = ways.filter((o) => o.some((e) => e[0]) && o.some((e) => !e[0])), solo = ways.filter((o) => !both.includes(o)), switches = (o) => o.filter((e, i) => i && e[0] !== o[i - 1][0]).length, nice = [...both].sort((a, b) => switches(b) - switches(a))[0], push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, pow = 2 ** L - 2;

    push(0, ["Lấy chữ từ hai từ", "Take letters from two words"], [`Tạo “${target}” từng chữ một, mỗi chữ lấy ở một chỗ khớp trong từ trên hoặc từ dưới. Trong mỗi từ, các chỗ lấy phải <b>đi từ trái sang phải</b>, và <b>cả hai từ đều phải được dùng</b>.`, `Build “${target}” one letter at a time, each from a matching place in the upper or the lower word. Within a word the places must <b>go left to right</b>, and <b>both words must be used</b>.`], { words: true, way: nice });
    push(0, ["Đếm số cách", "Count the ways"], [answer ? `Hai cách khác nhau khi có một chữ lấy ở chỗ khác. Ở đây có <b>${answer}</b> cách. Hình là một cách${both.length > 1 ? " nữa" : ""}.` : "Hai cách khác nhau khi có một chữ lấy ở chỗ khác. Ở đây <b>không có cách nào</b> dùng được cả hai từ.", answer ? `Two ways differ when some letter comes from another place. Here there ${answer === 1 ? "is" : "are"} <b>${answer}</b>. The picture shows one${both.length > 1 ? " more" : ""}.` : "Two ways differ when some letter comes from another place. Here <b>no way</b> uses both words."], { words: true, way: both.find((o) => o !== nice) || nice });
    push(1, ["Mỗi chữ hai lựa chọn?", "Two choices per letter?"], pow !== answer ? [`Mỗi chữ lấy từ trên hoặc dưới: 2${"⁰¹²³⁴⁵⁶"[L] || "ⁿ"} − 2 = <b>${pow}</b>, nhưng đúng là <b>${answer}</b>. Có cách bị cấm vì phải đi lùi hoặc thiếu chữ, có chữ lại xuất hiện ở nhiều chỗ.`, `Each letter from above or below: 2${"⁰¹²³⁴⁵⁶"[L] || "ⁿ"} − 2 = <b>${pow}</b>, but the truth is <b>${answer}</b>. Some choices would go backwards or miss a letter, and some letters appear in several places.`] : [`Mỗi chữ lấy từ trên hoặc dưới: 2${"⁰¹²³⁴⁵⁶"[L] || "ⁿ"} − 2 = ${pow}, ở đây tình cờ đúng. Nói chung thì sai: có cách phải đi lùi, và có chữ xuất hiện ở nhiều chỗ.`, `Each letter from above or below: 2${"⁰¹²³⁴⁵⁶"[L] || "ⁿ"} − 2 = ${pow}, which happens to be right here. In general it fails: some choices go backwards, and some letters appear in several places.`], { words: true });
    push(1, ["Liệt kê hết?", "List them all?"], ["Mỗi từ và chuỗi đích dài tới 100 chữ. Số cách tăng theo <b>lũy thừa</b>, nên đề chỉ hỏi phần dư. Không thể liệt kê.", "Each word and the target can have 100 letters. The number of ways grows <b>exponentially</b>, which is why only a remainder is asked. Listing is impossible."], { words: true });
    push(2, ["Bỏ luật khó, rồi trừ đi", "Drop the hard rule, then subtract"], ["“Phải dùng cả hai từ” làm mọi thứ rối. Hãy đếm <b>mọi cách</b>, kể cả cách chỉ dùng một từ, rồi trừ số cách <b>chỉ dùng từ trên</b> và số cách <b>chỉ dùng từ dưới</b>.", "“Use both words” makes things messy. Count <b>every way</b>, even those using one word, then subtract the ways using <b>only the upper word</b> and those using <b>only the lower one</b>."], { words: true, way: solo[0], lines: [7, 8] });
    if (small) {
      push(2, ["Bảng: còn được dùng phần nào", "A table of what is left"], ["Đi từ <b>chữ cuối</b> của chuỗi đích. Ô hàng p, cột q: số cách tạo phần còn lại khi từ trên chỉ còn từ chỗ p, từ dưới chỉ còn từ chỗ q. Khi không còn chữ nào phải tạo thì có đúng 1 cách.", "Work from the <b>last letter</b> of the target. Cell at row p, column q: the ways to form the rest when the upper word is usable from place p and the lower from place q. With nothing left to form there is exactly 1 way."], { left: grid(1), right: null, i: L, lines: [0] });
      for (const e of log) {
        const f1 = [...w1].map((c, p) => p).filter((p) => w1[p] === e.ch), f2 = [...w2].map((c, q) => q).filter((q) => w2[q] === e.ch), t1 = f1.map((p) => e.next[p + 1][0]), t2 = f2.map((q) => e.next[0][q + 1]), B = (e.G[0][0] - e.A[0][0] + M) % M;
        push(2, [`Chữ ${e.ch}: lấy từ từ trên`, `Letter ${e.ch}: from the upper word`], f1.length ? [`Từ trên có ${e.ch} ở ${f1.length} chỗ (hàng cam). Mỗi hàng bằng hàng dưới nó, cộng thêm hàng dưới của bảng cũ nếu chính hàng này là ${e.ch}. Ô góc: ${t1.join(" + ")}${t1.length > 1 ? ` = ${e.A[0][0]}` : ""}.`, `The upper word has ${e.ch} in ${f1.length} place${es(f1.length)} (orange rows). Each row copies the row below, plus the old table's row below when this row is ${e.ch}. Corner cell: ${t1.join(" + ")}${t1.length > 1 ? ` = ${e.A[0][0]}` : ""}.`] : [`Từ trên không có chữ ${e.ch}, nên phần này toàn 0.`, `The upper word has no ${e.ch}, so this part is all 0.`], { left: e.next, right: e.A, i: e.i, rows: f1, pick: f1.map((p) => [p + 1, 0]), lines: [1, 2, 3] });
        push(2, [`Chữ ${e.ch}: thêm phần từ dưới`, `Letter ${e.ch}: add the lower word`], f2.length ? [`Làm y như vậy theo cột cho từ dưới (cột tím) rồi cộng vào. Ô góc: ${e.A[0][0]} + ${t2.join(" + ")} = <b>${e.G[0][0]}</b> cách tạo “${target.slice(e.i)}”.`, `Do the same by columns for the lower word (purple columns) and add it. Corner cell: ${e.A[0][0]} + ${t2.join(" + ")} = <b>${e.G[0][0]}</b> way${es(e.G[0][0])} to form “${target.slice(e.i)}”.`] : [`Từ dưới không có chữ ${e.ch}, nên không thêm gì. Ô góc vẫn là <b>${e.G[0][0]}</b>.`, `The lower word has no ${e.ch}, so nothing is added. The corner stays <b>${e.G[0][0]}</b>.`], { left: e.next, right: e.G, i: e.i, cols: f2, pick: f2.map((q) => [0, q + 1]), calc: [{ c: "g2", t: [`Mọi cách: <strong>${e.G[0][0]}</strong>`, `All ways: <strong>${e.G[0][0]}</strong>`] }], lines: [1, 4, 5, 6] });
      }
    }
    push(2, [`Trừ đi: ${all} − ${s1} − ${s2}`, `Subtract: ${all} − ${s1} − ${s2}`], [`Có ${s1} cách chỉ dùng từ trên và ${s2} cách chỉ dùng từ dưới (bài đếm dãy con quen thuộc). Còn lại <b>${answer}</b>.`, `${s1} way${es(s1)} use${s1 === 1 ? "s" : ""} only the upper word and ${s2} only the lower one (the familiar count of subsequences). That leaves <b>${answer}</b>.`], { sum: [all, s1, s2, answer], lines: [7, 8] });
    push(3, [`Có ${answer} cách`, `${answer} way${es(answer)}`], [`Đáp án là <b>${answer}</b> (lấy phần dư cho 10⁹ + 7).`, `The answer is <b>${answer}</b> (as a remainder by 10⁹ + 7).`], { words: true, way: nice, calc: [{ c: "g2", t: [`Số cách: <strong>${answer}</strong>`, `Ways: <strong>${answer}</strong>`] }], lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ của đích tính lại một bảng: <b>O(L · n₁ · n₂)</b>, khoảng 1 triệu bước. Chỉ cần giữ hai bảng nên bộ nhớ O(n₁ · n₂).", "Each target letter recomputes one table: <b>O(L · n₁ · n₂)</b>, about 1 million steps. Only two tables are kept, so memory is O(n₁ · n₂)."], { words: true, way: nice });
    push(3, ["Điều nên nhớ", "What to remember"], ["Luật “phải có cả hai” thì <b>đếm hết rồi trừ</b> phần thiếu một bên. Còn tổng “lấy ở chỗ p hoặc sau đó” thì <b>cộng dồn từ dưới lên</b>, mỗi ô chỉ mất một phép cộng.", "For a “must have both” rule, <b>count everything, then subtract</b> what lacks one side. And a sum over “at place p or later” is <b>accumulated from the end</b>, one addition per cell."], { words: true, way: nice });
    return { w1, w2, target, n1, n2, L, answer, steps, small };
  },

  draw(st, g, { w1, w2, target, n1, n2, L, small }) {
    const { W } = g, side = W >= 640, h = small ? Math.min(34, 180 / (n1 + 1)) : 30, H = Math.max(216, 50 + (n1 + 1) * h + 34), fs = (t, w, m) => Math.min(m, w * 1.6 / String(t).length);
    if (st.words) {
      const most = Math.max(n1, n2, L), a = Math.min(side ? 62 : 52, (W - 8) / most), B = Math.min(40, a - 6), X = (k, len) => W / 2 + (k - (len - 1) / 2) * a, ys = [34, 104, 174], used = new Set((st.way || []).map((e) => e.join()));
      [w1, target, w2].forEach((s, r) => [...s].forEach((ch, k) => { const u = r === 1 ? st.way?.[k] : used.has(`${r / 2},${k}`), top = r === 1 ? st.way?.[k]?.[0] === 0 : r === 0; g.box(`c${r}-${k}`, X(k, s.length), ys[r], B, B * .85, { t: ch, size: Math.min(20, B * .5), bold: true, r: 7, c: r === 1 && !st.way ? "g2" : u ? top ? "g1" : "g3" : r === 1 ? "g2" : "line", fill: u ? r === 1 ? "tint" : "solid" : "pane" }); }));
      (st.way || []).forEach(([w, k], i) => { const s = w ? w2 : w1, y = ys[w * 2], d = w ? 1 : -1; g.line("l" + i, X(k, s.length), y - d * B * .45, X(i, L), ys[1] + d * B * .45, { c: w ? "g3" : "g1", w: 3, arrow: true }); });
      g.text("cap", W / 2, H - 8, ["giữa: chuỗi cần tạo", "middle: the target"], { size: side ? 14 : 13, c: "g2" });
    } else if (st.sum) {
      const labels = [["mọi cách", "all ways"], ["chỉ từ trên", "upper only"], ["chỉ từ dưới", "lower only"], ["còn lại", "left"]], cs = ["g0", "g1", "g3", "g2"], a = Math.min(110, (W - 6) / 4);
      st.sum.forEach((v, k) => { const x = W / 2 + (k - 1.5) * a; g.box("v" + k, x, 90, a - 24, 46, { t: v, size: fs(v, a - 26, 22), bold: true, r: 9, c: cs[k], fill: k === 3 ? "solid" : "tint" }); g.text("vl" + k, x, 132, labels[k], { size: Math.min(14, a * .165), c: cs[k] }); if (k) g.text("op" + k, x - a / 2, 90, k === 3 ? "=" : "−", { size: 20, bold: true, c: "soft" }); });
    } else {
      const mid = side ? 60 : 12, lab = 18, w = Math.min(side ? 52 : 38, (W - mid - 2 * lab - 4) / 2 / (n2 + 1)), tw = lab + (n2 + 1) * w, y0 = 48;
      const table = (key, x0, T, title, cur) => {
        g.text(key + "t", x0 + tw / 2 + lab / 2, 12, title, { size: side ? 14.5 : 13, bold: true, c: cur ? "g2" : "soft" });
        for (let q = 0; q <= n2; q++) g.text(`${key}q${q}`, x0 + lab + (q + .5) * w, 34, q < n2 ? w2[q] : "·", { size: 15, bold: true, c: cur && st.cols?.includes(q) ? "g3" : "soft" });
        for (let p = 0; p <= n1; p++) { g.text(`${key}p${p}`, x0 + 7, y0 + (p + .5) * h, p < n1 ? w1[p] : "·", { size: 15, bold: true, c: cur && st.rows?.includes(p) ? "g1" : "soft" }); for (let q = 0; q <= n2; q++) { const src = !cur && st.pick?.some((e) => e[0] === p && e[1] === q), corner = cur && !p && !q, hot = cur && (st.rows?.includes(p) || st.cols?.includes(q)); g.box(`${key}${p}-${q}`, x0 + lab + (q + .5) * w, y0 + (p + .5) * h, w - 3, h - 4, { t: T ? T[p][q] : "", size: fs(T ? T[p][q] : "", w - 4, 15), bold: src || corner, r: 4, c: src ? st.rows ? "g1" : "g3" : corner ? "g2" : hot ? st.rows ? "g1" : "g3" : "line", fill: src || corner && T ? "solid" : hot ? "tint" : "pane" }); } }
      };
      const word = (i) => i >= L ? ["đã xong", "done"] : [`tạo “${target.slice(i)}”`, `form “${target.slice(i)}”`], one = !st.right, xL = one ? W / 2 - tw / 2 : W / 2 - mid / 2 - tw;
      table("L", xL, st.left, word(one ? st.i : st.i + 1), false);
      if (st.right) table("R", W / 2 + mid / 2, st.right, word(st.i), true);
      g.text("cap", W / 2, y0 + (n1 + 1) * h + 14, one ? ["chữ bên trái: từ trên, chữ trên đầu: từ dưới", "letters at left: upper word, on top: lower word"] : ["ô đậm bên trái góp vào ô góc", "solid cells on the left feed the corner"], { size: side ? 14 : 12.5, c: "soft" });
    }
    g.text("floor", 0, H, "");
  },
};
