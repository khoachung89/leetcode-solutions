const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1163, Last Substring in Lexicographical Order. Two starting places are compared letter by letter, and the loser jumps past everything that was equal. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabcacb"] },
    first: { name: ["Chỗ đầu thắng", "The first start wins"], input: ["babaab"] },
    same: { name: ["Toàn chữ giống nhau", "All letters equal"], input: ["eeee"] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 5 + R(4) }, () => "aabbc"[R(5)]).join("")]; },
  code: [
    "i, j, k = 0, 1, 0",
    "while j + k < n:",
    "    if s[i+k] == s[j+k]:",
    "        k += 1",
    "    elif s[i+k] < s[j+k]:",
    "        i = max(i+k+1, j); j = i+1; k = 0",
    "    else:",
    "        j += k + 1; k = 0",
    "return s[i:]",
  ],

  record([str]) {
    const n = str.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, cut = (x) => x.length > 12 ? x.slice(0, 12) + "…" : x;
    const seen = []; let i = 0, j = 1, k = 0;
    while (j + k < n) { const a = str[i + k], b = str[j + k], o = { i, j, k, a, b }; if (a === b) k++; else if (a < b) { i = Math.max(i + k + 1, j); j = i + 1; k = 0; } else { j += k + 1; k = 0; } seen.push({ ...o, ni: i, nj: j }); }
    const answer = str.slice(i); if (n <= 60) { let best = ""; for (let a = 0; a < n; a++) for (let b = a + 1; b <= n; b++) if (str.slice(a, b) > best) best = str.slice(a, b); if (best !== answer) throw new Error("the largest of all substrings is " + best); }
    const total = n * (n + 1) / 2, end = { win: i };

    push(0, ["Đoạn con đứng cuối từ điển", "The last substring in the dictionary"], [`Lấy mọi đoạn liền nhau của chuỗi và xếp như trong từ điển. Đoạn nào <b>đứng cuối cùng</b>?`, `Take every run of letters in the string and sort them like a dictionary. Which one comes <b>last</b>?`]);
    push(0, [`Đáp án: ${cut(answer)}`, `Answer: ${cut(answer)}`], [`Ở đây <b>${cut(answer)}</b> đứng cuối, bắt đầu từ vị trí ${i}.`, `Here <b>${cut(answer)}</b> comes last, starting at position ${i}.`], end);
    push(1, ["So mọi đoạn với nhau?", "Compare every substring?"], [`Chuỗi này có <b>${total} đoạn</b>. Chuỗi dài 400 000 chữ thì có khoảng <b>80 tỷ đoạn</b>.`, `This string has <b>${s(total, "substring", "substrings")}</b>. With 400,000 letters there are about <b>80 billion</b>.`]);
    push(2, ["Chỉ cần chọn chỗ bắt đầu", "Only the start matters"], ["Kéo dài một đoạn tới hết chuỗi chỉ làm nó <b>đứng sau hơn</b>. Vậy đáp án luôn chạy tới cuối, chỉ còn tìm <b>chỗ bắt đầu</b>.", "Stretching a substring to the end only moves it <b>later</b>. So the answer always runs to the end, and we just need its <b>start</b>."]);
    if (n > 1) push(2, ["Cho hai chỗ bắt đầu đấu nhau", "Two starts compete"], ["<b>i</b> là chỗ tốt nhất tới giờ, <b>j</b> là chỗ thách đấu. So hai đoạn từng chữ một, <b>k</b> là số chữ đã giống nhau.", "<b>i</b> is the best start so far, <b>j</b> the challenger. Compare letter by letter; <b>k</b> counts the equal letters."], { duel: { i: 0, j: 1, k: 0 }, start: true, lines: [0, 1] });
    seen.slice(0, 20).forEach((o) => { const eq = o.a === o.b, up = o.a < o.b, more = o.k ? [` Bắt đầu ở giữa phần giống nhau cũng thua, nên bỏ luôn.`, ` Starts inside the equal part lose too, so skip them all.`] : ["", ""];
      push(2, eq ? [`${o.a} = ${o.b}: so chữ tiếp`, `${o.a} = ${o.b}: next letter`] : up ? [`${o.a} đứng trước ${o.b}: i thua`, `${o.a} comes before ${o.b}: i loses`] : [`${o.b} đứng trước ${o.a}: j thua`, `${o.b} comes before ${o.a}: j loses`],
        eq ? [`Vẫn hòa, đã giống nhau <b>${o.k + 1} chữ</b>.`, `Still a tie, <b>${s(o.k + 1, "letter", "letters")}</b> equal so far.`] : up ? [`<b>i nhảy tới ${o.ni}</b>, j sang ${o.nj}.${more[0]}`, `<b>i jumps to ${o.ni}</b>, j moves to ${o.nj}.${more[1]}`] : [`Giữ i. <b>j nhảy tới ${o.nj}</b>.${more[0]}`, `Keep i. <b>j jumps to ${o.nj}</b>.${more[1]}`],
        { duel: { i: o.i, j: o.j, k: o.k, res: eq ? "=" : up ? "<" : ">" }, lines: eq ? [2, 3] : up ? [4, 5] : [6, 7] }); });
    if (seen.length > 20) push(2, ["Làm tiếp tới hết chuỗi", "On to the end"], ["Phần còn lại làm <b>y như vậy</b>.", "The rest works <b>the same way</b>."], { ...end, lines: [1] });
    else push(2, ["j đã tới cuối chuỗi", "j has reached the end"], [k ? `Hai đoạn vẫn hòa nhưng đoạn từ j <b>hết chữ trước</b>, nên i thắng.` : `Không còn chỗ nào để thách đấu, nên <b>i = ${i}</b> thắng.`, k ? `Still a tie, but the one from j <b>runs out first</b>, so i wins.` : `No challenger is left, so <b>i = ${i}</b> wins.`], { ...end, lines: [1, 8] });
    push(3, [`Kết quả: ${cut(answer)}`, `Result: ${cut(answer)}`], [`Trả về phần chuỗi từ vị trí <b>${i}</b> tới hết, sau <b>${seen.length} lần so chữ</b>.`, `Return the string from position <b>${i}</b> to the end, after <b>${s(seen.length, "comparison", "comparisons")}</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần so hoặc tăng k, hoặc nhảy qua cả phần đã giống. Tổng thời gian <b>O(n)</b>, bộ nhớ thêm <b>O(1)</b>.", "Each comparison grows k or jumps past the equal part. Total time <b>O(n)</b>, extra memory <b>O(1)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thua sau k chữ giống nhau, <b>k chỗ bắt đầu ở giữa cũng thua theo</b>. Nhảy qua hết chúng là thứ biến O(n²) thành O(n).", "After losing with k equal letters, <b>the k starts in between lose as well</b>. Jumping past them turns O(n²) into O(n)."], end);
    return { answer, steps, str, n };
  },

  draw(st, g, { str, n }) {
    const { W } = g, side = W > 640, cx = W / 2, w = Math.min(side ? 62 : 46, (W - 8) / n), X = (i) => cx + (i - (n - 1) / 2) * w, d = st.duel, win = st.win, Y = 62;
    g.text("floor", 0, 268, "");
    [...str].forEach((ch, p) => { const inI = d && p >= d.i && p <= d.i + d.k, inJ = d && p >= d.j && p <= d.j + d.k, out = d ? p < d.j && p !== d.i : false, W1 = win !== undefined && p >= win;
      g.box("c" + p, X(p), Y, w - 5, 42, { t: ch, size: Math.min(21, w * 0.6), bold: inI || inJ || W1, c: W1 ? "g2" : inJ ? "g1" : inI ? "g3" : "ink", fill: W1 || inI || inJ ? "tint" : "pane", on: W1, dim: win !== undefined && !W1 });
      if (n <= 14) g.text("n" + p, X(p), Y + 36, out ? "✕" : String(p), { size: 13, c: out ? "red" : "soft" }); });
    if (d) { const tag = (key, p, c, t) => g.text(key, X(p), Y - 38, t, { size: 18, bold: true, c }); tag("ti", d.i, "g3", "i"); if (d.j < n) tag("tj", d.j, "g1", "j");
      const show = Math.min(n, side ? 14 : 8), cw = Math.min(40, (W - 108) / show), x0 = cx - (show * cw) / 2 + 44, res = d.res;
      [["i", d.i, "g3", 146], ["j", d.j, "g1", 210]].forEach(([nm, from, c, y]) => { g.text("l" + nm, x0 - cw / 2 - 12, y, [`từ ${nm}`, `from ${nm}`], { size: 14, bold: true, c, a: "end" });
        for (let q = 0; q < show && from + q < n; q++) { const same = q < d.k || (q === d.k && res === "="), now = q === d.k && res; g.box(nm + q, x0 + q * cw, y, cw - 4, 36, { t: str[from + q], size: 18, bold: q <= d.k, c: !res && q === d.k ? c : now ? (res === "=" ? "g2" : (res === "<") === (nm === "i") ? "red" : "g2") : same ? c : "soft", fill: q <= d.k ? "tint" : "none", on: !!now, dim: q > d.k }); } });
      if (res) g.text("op", x0 + d.k * cw, 178, res === "=" ? "=" : "≠", { size: 18, bold: true, c: res === "=" ? "g2" : "red" });
      g.text("k", cx, 254, [`Đã giống nhau: k = ${d.k}`, `Equal so far: k = ${d.k}`], { size: 14 }); }
  },
};
