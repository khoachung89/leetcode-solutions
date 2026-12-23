const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 30, Substring with Concatenation of All Words. A window slides over a string word by word while counters show which words are still needed. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a sliding window visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["barfoofoobarthefoobarman", ["bar", "foo", "the"]] },
    short: { name: ["Hai từ", "Two words"], input: ["barfoothefoobarman", ["foo", "bar"]] },
    twice: { name: ["Từ lặp lại", "A repeated word"], input: ["gogoupgoupup", ["go", "up", "go"]] },
  },
  random() {
    const bag = ["ab", "ba", "aa"], pick = () => bag[Math.floor(Math.random() * 3)];
    return [(Math.random() < .4 ? "b" : "") + Array.from({ length: 6 + Math.floor(Math.random() * 3) }, pick).join(""), Array.from({ length: 2 + Math.floor(Math.random() * 2) }, pick)];
  },
  code: [
    "need = Counter(words)",
    "for offset in range(L):",
    "    window, left, count = Counter(), offset, 0",
    "    for right in range(offset, len(s) - L + 1, L):",
    "        w = s[right:right + L]",
    "        if w not in need:",
    "            window.clear(); count = 0; left = right + L",
    "            continue",
    "        window[w] += 1; count += 1",
    "        while window[w] > need[w]:",
    "            window[s[left:left + L]] -= 1; left += L; count -= 1",
    "        if count == n:",
    "            result.append(left)",
    "            window[s[left:left + L]] -= 1; left += L; count -= 1",
  ],

  record([s, words]) {
    const L = words[0].length, n = words.length, size = L * n, kinds = [...new Set(words)], steps = [];
    const need = Object.fromEntries(kinds.map((w) => [w, words.filter((x) => x === w).length]));
    const cut = (i) => s.slice(i, i + L), zero = () => Object.fromEntries(kinds.map((w) => [w, 0]));
    let found = [], window = zero(), left = 0, right = 0, offset = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, found: [...found], window: { ...window }, left, right, offset, ...extra });
    const wants = kinds.map((w) => need[w] > 1 ? `${w} ×${need[w]}` : w).join(", ");
    // Plain check of every start, used by the introduction and to verify the recorded run.
    const plain = [];
    for (let i = 0; i + size <= s.length; i++) if (Array.from({ length: n }, (_, k) => cut(i + k * L)).sort().join() === [...words].sort().join()) plain.push(i);

    push(0, ["Tìm đoạn ghép từ mọi từ", "Find runs made of all the words"], [`Các từ cần dùng: <b>${wants}</b>, đều dài ${L} chữ. Tìm mọi vị trí mà từ đó các từ nối liền nhau, <b>mỗi từ dùng đúng số lần</b>, thứ tự tùy ý.`, `The words to use: <b>${wants}</b>, each ${L} letters long. Find every start where they stand back to back, <b>each used exactly as often as given</b>, in any order.`]);
    if (plain.length) push(0, ["Một đoạn hợp lệ", "A valid run"], [`Bắt đầu ở vị trí <b>${plain[0]}</b>: ${Array.from({ length: n }, (_, k) => cut(plain[0] + k * L)).join(" + ")}. Đoạn hợp lệ luôn dài ${n} × ${L} = ${size} chữ.`, `Starting at position <b>${plain[0]}</b>: ${Array.from({ length: n }, (_, k) => cut(plain[0] + k * L)).join(" + ")}. A valid run is always ${n} × ${L} = ${size} letters long.`], { show: [plain[0], n], offset: plain[0] % L });
    else push(0, ["Có thể không có đoạn nào", "There may be none"], [`Đoạn hợp lệ phải dài đúng ${n} × ${L} = ${size} chữ. Chuỗi này không có đoạn nào như vậy.`, `A valid run must be exactly ${n} × ${L} = ${size} letters. This string happens to have none.`]);

    const starts = Math.max(0, s.length - size + 1);
    push(1, ["Cách dễ nghĩ: thử từng vị trí", "The obvious way: try every start"], [`Ở mỗi vị trí, cắt ra ${n} từ rồi đếm. Có ${starts} vị trí để thử. Bắt đầu với vị trí 0.`, `At each start, cut out ${n} words and count them. There are ${starts} starts to try. Begin with 0.`], { show: starts ? [0, n] : null, offset: 0 });
    if (starts > L) push(1, ["Đếm lại những từ đã đếm", "Counting the same words again"], [`Tới vị trí ${L}, ta lại cắt và đếm từ đầu, dù <b>${n - 1} từ</b> trong đó vừa mới đếm ở vị trí 0.`, `At start ${L} we cut and count from scratch, although <b>${n - 1} of those words</b> were just counted at start 0.`], { show: [L, n], again: [L, n - 1], offset: 0 });
    push(1, [`Chỉ có ${L} đường ray`, `There are only ${L} tracks`], [`Các vị trí cách nhau ${L} chữ dùng chung cách cắt từ. Gọi mỗi cách cắt là một <b>đường ray</b>. Trên một đường ray, cứ <b>trượt cửa sổ từng từ một</b>, khỏi đếm lại.`, `Starts that are ${L} letters apart cut the text into the same words. Call each cutting a <b>track</b>. On one track, <b>slide a window word by word</b> and never recount.`], { tracks: true });

    for (offset = 0; offset < L; offset++) {
      window = zero(); left = right = offset;
      const chunks = Math.floor((s.length - offset) / L);
      push(2, [`Đường ray ${offset}`, `Track ${offset}`], chunks > 0 ? [`Cắt chuỗi thành từng từ bắt đầu từ vị trí ${offset}: có ${chunks} từ. Cửa sổ đang rỗng.`, `Cut the string into words starting at position ${offset}: that gives ${chunks}. The window is empty.`] : ["Không đủ chữ cho một từ nào trên đường ray này.", "Not enough letters for a single word on this track."], { lines: offset ? [1, 2] : [0, 1, 2] });
      let count = 0;
      for (let r = offset; r + L <= s.length; r += L) {
        const w = cut(r);
        if (!need[w]) {
          // Foreign words in a row are shown in one step.
          let last = r;
          while (last + 2 * L <= s.length && !need[cut(last + L)]) last += L;
          const many = (last - r) / L + 1;
          window = zero(); count = 0; left = right = last + L;
          push(2, many > 1 ? [`${many} từ lạ liền nhau`, `${many} foreign words in a row`] : [`“${w}” là từ lạ`, `“${w}” is a foreign word`], ["Không đoạn hợp lệ nào chứa được từ này. <b>Xóa sạch cửa sổ</b> và bắt đầu lại ngay sau nó.", "No valid run can contain it. <b>Empty the window</b> and start again right after it."].map((x, k) => many > 1 ? (k ? x.replace("contain it", "contain them").replace("after it", "after them") : x.replace("từ này", "các từ này").replace("sau nó", "sau chúng")) : x), { foreign: [r, many], lines: [4, 5, 6, 7] });
          r = last;
          continue;
        }
        window[w]++; count++; right = r + L;
        const over = window[w] > need[w];
        push(2, [`Nhận “${w}”`, `Take in “${w}”`], over ? [`Giờ cửa sổ có ${window[w]} chữ “${w}” mà chỉ cần ${need[w]}: <b>thừa</b>. Phải bỏ bớt từ bên trái.`, `The window now has ${window[w]} of “${w}” but needs only ${need[w]}: <b>too many</b>. Drop words on the left.`]
          : [`“${w}” đang cần. Cửa sổ có ${count}/${n} từ.`, `“${w}” is needed. The window holds ${count} of ${n} words.`], { fresh: r, over: over ? w : null, lines: [4, 8] });
        while (window[w] > need[w]) {
          const gone = cut(left);
          window[gone]--; left += L; count--;
          const still = window[w] > need[w];
          push(2, [`Bỏ “${gone}” bên trái`, `Drop “${gone}” on the left`], still ? [`Vẫn thừa “${w}”, bỏ tiếp.`, `Still too many “${w}”, so keep dropping.`] : [`Hết thừa “${w}”. Cửa sổ còn ${count} từ, không phải đếm lại từ đầu.`, `“${w}” is fine again. The window keeps ${count} word${count === 1 ? "" : "s"}, with no recount.`], { dropped: left - L, over: still ? w : null, lines: [9, 10] });
        }
        if (count === n) {
          found.push(left);
          push(2, [`Đủ ${n} từ: ghi vị trí ${left}`, `All ${n} words: record ${left}`], [`Mọi bộ đếm đều đầy. <b>${left}</b> là một đáp án.`, `Every counter is full. <b>${left}</b> is an answer.`], { hit: true, lines: [11, 12] });
          const gone = cut(left);
          window[gone]--; left += L; count--;
          if (r + 2 * L <= s.length) push(2, [`Bỏ “${gone}” để trượt tiếp`, `Drop “${gone}” and slide on`], ["Cửa sổ đã đủ dài, nên bỏ một từ bên trái rồi mới nhận từ kế tiếp.", "The window is at full length, so drop one word on the left before taking the next."], { dropped: left - L, lines: [13] });
        }
      }
    }
    offset = null; window = zero();
    if ([...found].sort((a, b) => a - b).join() !== plain.join()) throw new Error("recorded run differs from checking every start");
    push(3, ["Xong", "Done"], found.length ? [`Các vị trí tìm được: <b>${plain.join(", ")}</b>.`, `Starts found: <b>${plain.join(", ")}</b>.`] : ["Không có vị trí nào hợp lệ, trả về danh sách rỗng.", "No start is valid, so the result is an empty list."], { runs: true });
    push(3, ["Chi phí", "Cost"], [`Trên mỗi đường ray, mỗi từ vào cửa sổ một lần và ra nhiều nhất một lần. Có L đường ray, cắt một từ tốn O(L): tổng cộng <b>O(|s|·L)</b>. Thử từng vị trí thì tốn O(|s|·n·L).`, `On each track a word enters the window once and leaves at most once. With L tracks and O(L) to cut a word, the total is <b>O(|s|·L)</b>. Trying every start costs O(|s|·n·L).`], { runs: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi mọi mảnh dài bằng nhau, hãy coi <b>cả mảnh là một ký tự</b>. Bài toán lạ trở thành cửa sổ trượt quen thuộc.", "When all pieces have the same length, treat <b>a whole piece as one letter</b>. A strange problem becomes a familiar sliding window."], { runs: true });
    return { s, L, n, kinds, need, answer: plain, steps };
  },

  draw(st, g, { s, L, n, kinds, need }) {
    const { W } = g, len = s.length, cw = Math.min(44, (W - 4) / len), x0 = (W - cw * len) / 2, y = 54, h = Math.min(46, Math.max(30, cw * 1.15));
    const X = (i) => x0 + i * cw, color = (w) => "g" + kinds.indexOf(w) % 5, span = (key, from, to, o) => g.box(key, (X(from) + X(to)) / 2, o.y ?? y, X(to) - X(from) - (o.inset ?? 4), o.h ?? h, o);
    [...s].forEach((ch, i) => {
      g.text("c" + i, X(i) + cw / 2, y, ch, { size: Math.min(24, Math.max(13, cw * .62)), c: "ink", layer: 2 });
      if (cw > 17 || i % L === 0) g.text("i" + i, X(i) + cw / 2, y - h / 2 - 12, String(i), { size: 13, c: st.found.includes(i) ? "red" : "soft", bold: st.found.includes(i) });
    });
    const known = (i) => kinds.includes(s.slice(i, i + L)), box = (key, i, o = {}) => span(key, i, i + L, { c: known(i) ? color(s.slice(i, i + L)) : "line", fill: known(i) ? "tint" : "pane", ...o });
    const under = y + h / 2 + 12;
    if (st.tracks) {
      for (let t = 0; t < L; t++) for (let i = t; i + L <= len; i += L) box(`t${t}-${i}`, i, { y: under + 14 + t * 30, h: 22, inset: 3 });
      for (let t = 0; t < L; t++) for (let i = t; i + L <= len; i += L) if (cw * L > 24) g.text(`tt${t}-${i}`, X(i) + cw * L / 2, under + 14 + t * 30, s.slice(i, i + L), { size: Math.min(15, cw * 1.05), c: "ink" });
    } else if (st.offset !== null) {
      for (let i = st.offset; i + L <= len; i += L) {
        const inWin = st.show ? i >= st.show[0] && i < st.show[0] + st.show[1] * L : i >= st.left && i < st.right, bad = st.foreign && i >= st.foreign[0] && i < st.foreign[0] + st.foreign[1] * L;
        box("w" + i, i, { on: inWin, dim: !inWin && !bad && .55, pop: st.fresh === i, ...(bad ? { c: "red", fill: "none", on: true, dash: true } : {}), ...(st.dropped === i ? { dash: true, dim: .8, fill: "none" } : {}) });
      }
    } else [...s].forEach((_, i) => span("k" + i, i, i + 1, { inset: Math.min(4, cw * .12), layer: 1 }));
    if (st.runs) st.found.forEach((f, k) => { span("r" + f, f, f + L * n, { y: under + 6 + k % 3 * 16, h: 8, r: 4, c: "red", fill: "solid" }); });
    const a = st.show ? st.show[0] : st.left, z = st.show ? st.show[0] + st.show[1] * L : st.right;
    if (!st.tracks && st.offset !== null && z > a) {
      span("win", a, z, { y: under + 4, h: 6, r: 3, inset: 6, c: "red", fill: "solid" });
      g.text("wt", Math.max(60, Math.min(W - 60, (X(a) + X(z)) / 2)), under + 22, st.hit ? [`đủ ${n} từ`, `all ${n} words`] : st.show ? [`${n} từ, từ vị trí ${a}`, `${n} words from ${a}`] : ["cửa sổ", "window"], { c: "red", bold: true, size: 14 });
      if (st.again) { span("again", st.again[0], st.again[0] + st.again[1] * L, { y: under + 40, h: 6, r: 3, inset: 6, c: "g1", fill: "solid" }); g.text("at", (X(st.again[0]) + X(st.again[0] + st.again[1] * L)) / 2, under + 58, ["vừa đếm rồi", "just counted"], { c: "g1", bold: true, size: 14 }); }
    }
    // Counters: one slot per copy of a word that is needed.
    const top = under + Math.max(48, 30 * L - 4) + 44, col = Math.min(210, W / kinds.length), left0 = (W - col * kinds.length) / 2;
    if (!st.tracks) kinds.forEach((w, k) => {
      const mid = left0 + (k + .5) * col, have = st.show && !st.again && st.part === 0 ? need[w] : st.window[w], slots = Math.max(need[w], have), sw = Math.min(30, (col - 10) / slots - 4), over = st.over === w;
      g.text("n" + w, mid, top - 26, w, { size: 18, c: over ? "red" : color(w), bold: true });
      for (let q = 0; q < slots; q++) g.box(`s${w}${q}`, mid + (q - (slots - 1) / 2) * (sw + 5), top, sw, 24, { c: q >= need[w] ? "red" : color(w), fill: q < have ? "solid" : "none", dash: q >= have });
      g.text("q" + w, mid, top + 26, W < 500 ? `${have}/${need[w]}` : [`có ${have}, cần ${need[w]}`, `have ${have}, need ${need[w]}`], { size: 14, c: over ? "red" : "soft", bold: over });
    });
  },
};
