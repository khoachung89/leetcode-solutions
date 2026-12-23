const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 214, Shortest Palindrome. The string slides along its own reversed copy, KMP style, until the overlap at the end is the longest palindrome at the front. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a KMP failure function visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aacaaab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aacecaaa"] },
    none: { name: ["Phải thêm nhiều nhất", "The worst case"], input: ["abcd"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)];
    return [Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => pick("aaabbc")).join("")];
  },
  code: [
    "rev = s[::-1]",
    'combined = s + "#" + rev',
    "fail = [0] * len(combined)",
    "for i in range(1, len(combined)):",
    "    k = fail[i - 1]",
    "    while k > 0 and combined[i] != combined[k]:",
    "        k = fail[k - 1]",
    "    if combined[i] == combined[k]:",
    "        k += 1",
    "    fail[i] = k",
    ["keep = fail[-1]   # đoạn đầu đối xứng dài nhất", "keep = fail[-1]   # longest palindrome at the front"],
    "return rev[:len(s) - keep] + s",
  ],

  record([s]) {
    const n = s.length, steps = [], rev = [...s].reverse().join(""), all = s + "#" + rev, N = all.length, Q = (x) => x ? `“<b>${x}</b>”` : null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // Plain check of every prefix, longest first; also counts the comparisons it needs.
    let keep = n, compares = 0;
    for (; keep > 1; keep--) { let a = 0, b = keep - 1; while (a < b && (compares++, s[a] === s[b])) { a++; b--; } if (a >= b) break; }
    const add = rev.slice(0, n - keep), out = add + s, front = s.slice(0, keep), L = (x) => [`${x} chữ`, `${x} letter${x === 1 ? "" : "s"}`];
    const word = (pre, extra) => ({ mode: "word", word: pre + s, pre: pre.length, ...extra });

    push(0, ["Chỉ được thêm vào phía trước", "Add letters only at the front"], n ? [`Cho chuỗi ${Q(s)}. Thêm ít chữ nhất vào <b>đầu chuỗi</b> để đọc xuôi hay ngược đều giống nhau.`, `Take the string ${Q(s)}. Add as few letters as possible <b>in front</b> so that it reads the same both ways.`] : ["Chuỗi rỗng vốn đã đọc xuôi ngược như nhau.", "The empty string already reads the same both ways."], word(""));
    push(0, add ? [`Ở đây thêm ${add.length} chữ là đủ`, `Here ${L(add.length)[1]} ${add.length === 1 ? "is" : "are"} enough`] : ["Ở đây không cần thêm gì", "Here nothing needs adding"], add ? [`Thêm ${Q(add)} thì được ${Q(out)}. Các đường cong nối những chữ phải giống nhau.`, `Adding ${Q(add)} gives ${Q(out)}. The curves join the letters that must be equal.`] : [n ? `${Q(s)} đã đối xứng sẵn.` : "Đáp án là chuỗi rỗng.", n ? `${Q(s)} is already a palindrome.` : "The answer is the empty string."], word(add, { arcs: true }));
    const full = n ? rev.slice(0, n - 1) : "", more = full.length - add.length;
    push(1, ["Cách chắc ăn: chép cả chuỗi ngược lại", "The safe way: mirror the whole string"], full ? [`Đặt ${Q(full)} vào trước thì chắc chắn đối xứng, nhưng thêm tới <b>${L(full.length)[0]}</b>${more ? `, thừa ${more}` : ". Ở đây xui là không bớt được chữ nào"}.`, `Putting ${Q(full)} in front always works, but it adds <b>${L(full.length)[1]}</b>${more ? `, ${more} too many` : ". Here, by bad luck, none can be saved"}.`] : ["Với chuỗi ngắn thế này thì không phải thêm gì. Với chuỗi dài, cách này gần như nhân đôi độ dài.", "With a string this short nothing is added. On a long one this nearly doubles the length."], word(full, { arcs: true }));
    push(1, ["Thử từng đoạn đầu: quá chậm", "Trying every beginning: too slow"], [`Có thể kiểm tra từng đoạn đầu, dài trước, xem đoạn nào đối xứng. Ở đây tốn ${compares} lần so sánh, nhưng với 50.000 chữ có thể tới <b>hơn 300 triệu</b>.`, `We could test each beginning, longest first, for symmetry. That takes ${compares} comparison${compares === 1 ? "" : "s"} here, but with 50,000 letters it can pass <b>300 million</b>.`], word("", { front: keep }));

    push(2, ["Giữ đoạn đầu đã đối xứng", "Keep the beginning that already mirrors"], n ? [`Đoạn đầu đối xứng dài nhất là ${Q(front)}, tự nó lo được. Chỉ phần đuôi${add ? ` ${Q(s.slice(keep))}` : ""} cần bản sao ngược ở phía trước. Vậy phải tìm nhanh <b>đoạn đầu dài nhất</b> này.`, `The longest palindrome at the front is ${Q(front)}; it takes care of itself. Only the tail${add ? ` ${Q(s.slice(keep))}` : ""} needs a mirrored copy in front. So we must find that <b>longest beginning</b> fast.`] : ["Chuỗi rỗng: không có đuôi nào cần chép.", "The string is empty: there is no tail to copy."], word(add, { front: keep, arcs: !!add }));
    const F = Array(N).fill(null);
    F[0] = 0;
    const view = (i, k, extra) => ({ mode: "kmp", i, k, fail: [...F], ...extra });
    push(2, ["Mẹo: ghép chuỗi với bản đảo ngược", "The trick: join it with its reverse"], n ? [`Đoạn đối xứng đọc ngược vẫn là nó. Nên đoạn đầu ${Q(front)} của s cũng nằm ở <b>cuối bản đảo ngược</b>. Dấu # ngăn hai nửa.`, `A palindrome read backwards is itself. So the beginning ${Q(front)} of s also sits <b>at the end of the reverse</b>. The # keeps the halves apart.`] : ["Ghép lại chỉ còn dấu #, không có chữ nào để khớp.", "Joined, only the # is left, with no letters to match."], view(null, 0, { ends: keep, lines: [0, 1] }));
    if (n) push(2, ["fail[i]: đoạn đầu nào vừa kết thúc ở đây?", "fail[i]: which beginning ends right here?"], ["fail[i] là độ dài lớn nhất của một <b>đoạn đầu</b> cũng là đoạn kết thúc tại i (không tính cả đoạn 0..i). Ta trượt bản sao của s ở dưới để tìm.", "fail[i] is the length of the longest <b>beginning</b> that also ends at i (not counting all of 0..i). We slide a copy of s underneath to find it."], view(0, 0, { shift: 1, lines: [2], idle: true }));
    for (let i = 1; i < N; i++) {
      let k = F[i - 1];
      const ch = all[i];
      if (ch === "#") {
        F[i] = 0;
        push(2, ["Dấu # không khớp chữ nào", "The # matches no letter"], ["Mọi đoạn đang khớp bị cắt ở đây, fail = 0. Nhờ vậy đoạn tìm được <b>không bao giờ dài quá s</b>. Bắt đầu nửa thứ hai.", "Every match is cut here, so fail = 0. That way a match <b>never grows longer than s</b>. The second half begins."], view(i, 0, { hit: false, lines: [3, 4, 5, 6, 9] }));
        continue;
      }
      while (k > 0 && ch !== all[k]) {
        const to = F[k - 1], part = all.slice(0, k);
        push(2, [`${ch} khác ${all[k] === "#" ? "dấu #" : all[k]}: trượt bản sao`, `${ch} is not ${all[k]}: slide the copy`], to ? [`Đang khớp ${Q(part)}. Cuối đoạn này có sẵn ${Q(part.slice(0, to))}, cũng là đoạn đầu (fail = ${to}). Trượt để <b>giữ lại ${to}</b>, khỏi so từ đầu.`, `We have matched ${Q(part)}. It ends with ${Q(part.slice(0, to))}, which is a beginning too (fail = ${to}). Slide and <b>keep ${to === 1 ? "that" : "those"} ${to}</b> instead of starting over.`] : [`Đang khớp ${Q(part)}, nhưng cuối đoạn này không có đoạn đầu nào ngắn hơn (fail = 0). Trượt hết, <b>thử lại từ chữ đầu</b>.`, `We have matched ${Q(part)}, but no shorter beginning sits at its end (fail = 0). Slide all the way and <b>retry from the first letter</b>.`], view(i, k, { hit: false, lines: [3, 5, 6] }));
        k = to;
      }
      const ok = ch === all[k], half = i > n;
      F[i] = ok ? k + 1 : 0;
      push(2, ok ? [`${ch} khớp: fail = ${k + 1}`, `${ch} fits: fail = ${k + 1}`] : [`${ch} khác ${all[0]}: fail = 0`, `${ch} is not ${all[0]}: fail = 0`], ok ? [`${half ? "Bản đảo ngược" : "Chuỗi s"}, tính tới đây, kết thúc bằng ${Q(all.slice(0, k + 1))}, cũng là ${L(k + 1)[0]} đầu của s.`, `Up to here, ${half ? "the reverse" : "s"} ends with ${Q(all.slice(0, k + 1))}, which is also how s begins.`] : ["Không đoạn đầu nào kết thúc ở chữ này. Bước sau thử lại từ chữ đầu tiên của s.", "No beginning ends at this letter. The next step tries again from the first letter of s."], view(i, k, { hit: ok, lines: ok ? [3, 4, 7, 8, 9] : [3, 4, 7, 9] }));
    }
    const kept = n ? F[N - 1] : 0;
    if (kept !== (n ? keep : 0)) throw new Error("KMP and the plain check disagree");
    push(2, [`fail cuối cùng = ${kept}`, `The last fail = ${kept}`], n ? [`Bản đảo ngược kết thúc bằng ${Q(front)}, cũng là đoạn đầu của s. Đó chính là <b>đoạn đầu đối xứng dài nhất</b>.`, `The reverse ends with ${Q(front)}, which is also the beginning of s. That is the <b>longest palindrome at the front</b>.`] : ["Không có gì để giữ, cũng không có gì để thêm.", "There is nothing to keep and nothing to add."], view(null, kept, { ends: keep, shift: N - kept, lines: [10] }));
    push(3, add ? [`Thêm ${add} vào trước`, `Put ${add} in front`] : ["Không phải thêm gì", "Nothing to add"], add ? [`Đuôi ${Q(s.slice(keep))} viết ngược là ${Q(add)}. Kết quả: ${Q(out)}.`, `The tail ${Q(s.slice(keep))} reversed is ${Q(add)}. The result is ${Q(out)}.`] : [n ? `Cả chuỗi đã đối xứng: ${Q(out)}.` : "Kết quả là chuỗi rỗng.", n ? `The whole string is a palindrome: ${Q(out)}.` : "The result is the empty string."], word(add, { arcs: true, lines: [11] }));
    push(3, ["Chi phí", "Cost"], ["Mỗi bước k tăng nhiều nhất 1, nên tổng số lần trượt lùi không quá số bước tiến: thời gian <b>O(n)</b>. Bộ nhớ O(n) cho chuỗi ghép và mảng fail.", "k grows by at most 1 per step, so it cannot fall back more often than it grew: <b>O(n)</b> time. The joined string and the fail array take O(n) memory."], word(add, { arcs: true }));
    push(3, ["Điều nên nhớ", "What to remember"], ["Đoạn đối xứng ở đầu chuỗi chính là chỗ <b>đầu của s trùng với cuối của s đảo ngược</b>. Gặp “đầu trùng cuối”, hãy nghĩ tới KMP.", "A palindrome at the front is where <b>the start of s meets the end of its reverse</b>. When a start must equal an end, think of KMP."], word(add, { arcs: true }));
    return { s, n, all, N, answer: out, steps };
  },

  draw(st, g, { s, n, all, N }) {
    const { W } = g, side = W >= 700, c = Math.min(side ? 56 : 34, (W - 4) / Math.max(N, 1)), size = Math.max(13, Math.min(26, c * .56)), gap = c > 28 ? 4 : 2;
    const low = 78 + c * 2.5 + 74;
    g.text("floor", 0, low, "");
    if (st.mode === "word") {
      const w = st.word, m = w.length, cc = Math.min(side ? 60 : 38, (W - 4) / Math.max(m, 9)), x0 = (W - cc * m) / 2, X = (i) => x0 + (i + .5) * cc, y = side ? 130 : 112, half = m / 2;
      // Curves join the letters that mirror each other; the outermost bends most.
      if (st.arcs) for (let i = 0; i < Math.floor(half); i++) { const span = X(m - 1 - i) - X(i); g.line("arc" + i, X(i), y - cc / 2, X(m - 1 - i), y - cc / 2, { bend: Math.min(span * .26, side ? 100 : 86) * (span / (X(m - 1) - X(0) || 1)), c: i < st.pre ? "g1" : "g2", w: 2 }); }
      [...w].forEach((ch, i) => {
        const added = i < st.pre, mine = i - st.pre, inFront = st.front !== undefined && mine >= 0 && mine < st.front;
        g.box(added ? "a" + i : "s" + mine, X(i), y, cc - 4, cc - 4, { t: ch, size: Math.max(14, Math.min(26, cc * .54)), c: added ? "g1" : inFront ? "g2" : "line", fill: added || inFront ? "tint" : "pane", on: added || inFront });
      });
      const under = (key, a, b, words, color, row) => { const yy = y + cc / 2 + 10 + row * 34; g.line(key, X(a) - cc / 2 + 4, yy, X(b) + cc / 2 - 4, yy, { c: color, w: 3 }); g.text(key + "t", Math.max(90, Math.min(W - 90, (X(a) + X(b)) / 2)), yy + 17, words, { c: color, bold: true, size: 15 }); };
      if (st.pre) under("ua", 0, st.pre - 1, [`thêm vào: ${st.pre} chữ`, `added: ${st.pre} letter${st.pre === 1 ? "" : "s"}`], "g1", st.front ? 1 : 0);
      if (st.front) under("uf", st.pre, st.pre + st.front - 1, ["đoạn đầu đối xứng", "palindrome at the front"], "g2", 0);
      if (!m) g.text("empty", W / 2, y, ["(chuỗi rỗng)", "(empty string)"], { size: 18 });
      return;
    }
    const x0 = (W - c * N) / 2, X = (i) => x0 + (i + .5) * c, y1 = 34 + c / 2, yf = y1 + c / 2 + 15, y3 = yf + 58 + c / 2, k = st.k, i = st.i, shift = st.shift ?? i - k;
    const ends = st.ends, run = i !== null && !st.idle;
    if (n) {
      g.text("hs", X((n - 1) / 2), 14, "s", { size: 17, bold: true, c: "ink" });
      g.text("hr", X(n + (n + 1) / 2), 14, ["s đảo ngược", "s reversed"], { size: 16, bold: true, c: "ink" });
    }
    [...all].forEach((ch, q) => {
      const cur = run && q === i, same = run && q >= i - k && q < i, end = ends && (q < ends || q >= N - ends);
      g.box("t" + q, X(q), y1, c - gap, c - gap, { t: ch, size, r: 4, c: cur ? st.hit ? "g2" : "red" : end ? "g2" : same ? "g0" : "line", fill: cur || same || end ? "tint" : ch === "#" ? "none" : "pane", on: cur || end || same });
      const f = st.fail[q], now = run && q === i;
      if (f !== null) g.text("f" + q, X(q), yf, String(f), { size: now ? 17 : 15, bold: now || q === N - 1 && !run, c: now ? "ink" : q === N - 1 && !run ? "g2" : "soft" });
    });
    { const right = run && i < N / 2; g.text("fl", right ? x0 + c * N - 4 : x0 + 4, yf + 22, ["↑ hàng số: fail", "↑ the numbers: fail"], { size: 14, a: right ? "end" : "start" }); }
    if (n && (i !== null || st.shift !== undefined)) {
      for (let q = 0; q < n && shift + q < N; q++) {
        const cmp = run && q === k, same = q < k;
        g.box("p" + q, X(shift + q), y3, c - gap, c - gap, { t: s[q], size, r: 4, c: cmp ? st.hit ? "g2" : "red" : same ? run ? "g0" : "g2" : "line", fill: cmp || same ? "tint" : "none", on: cmp || same, dim: !cmp && !same && .5 });
      }
      if (run && k < n) g.line("cmp", X(i), yf + 32, X(i), y3 - c / 2 - 2, { c: st.hit ? "g2" : "red", w: 3 });
      g.text("pl", W / 2, y3 + c / 2 + 18, run ? k ? [`bản sao của s trượt bên dưới, ${k} chữ đã khớp`, `a copy of s slides below, ${k} letter${k === 1 ? "" : "s"} matched`] : ["bản sao của s trượt bên dưới", "a copy of s slides below"] : ["bản sao của s trượt bên dưới", "a copy of s slides below"], { size: 14 });
    }
  },
};
