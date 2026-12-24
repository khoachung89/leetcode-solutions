const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 940, Distinct Subsequences II. Each new letter is appended to every string found so far, and the strings are kept in one row per last letter, so repeats show up as a row being replaced. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a dynamic-programming visualizer.",
  samples: {
    main: { name: ["Có chữ lặp", "Letters repeat"], input: ["coco"] },
    plain: { name: ["Không lặp", "No repeats"], input: ["xoa"] },
    same: { name: ["Toàn chữ giống nhau", "All the same"], input: ["aaaa"] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), a = ["abc", "xyo", "mno"][R(3)], n = 3 + R(3);
    return [Array.from({ length: n }, () => a[R(n > 4 ? 2 : 3)]).join("")];
  },
  code: [
    ["end = [0] * 26     # số dãy kết thúc bằng mỗi chữ", "end = [0] * 26     # strings ending in each letter"],
    "total = 0",
    "for c in s:",
    ["    new = total + 1              # mọi dãy cũ + c, và riêng c", "    new = total + 1              # every string + c, and c alone"],
    ["    total = total - end[c] + new # bỏ phần cũ, thay phần mới", "    total = total - end[c] + new # old part out, new part in"],
    "    end[c] = new",
    "return total % (10**9 + 7)",
  ],

  record([s]) {
    const M = 1000000007, n = s.length, small = n <= 8, steps = [], letters = [...new Set(s)], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const end = Object.fromEntries(letters.map((c) => [c, 0])), sets = Object.fromEntries(letters.map((c) => [c, []]));
    const picks = [];
    if (small) for (let b = 1; b < 1 << n; b++) { const at = [...s].flatMap((_, i) => b >> i & 1 ? [i] : []); picks.push({ at, word: at.map((i) => s[i]).join("") }); }
    const distinct = new Set(picks.map((p) => p.word)).size, snap = () => ({ end: { ...end }, sets: JSON.parse(JSON.stringify(sets)) });
    let twin = null;
    for (const p of picks) { const q = picks.find((x) => x !== p && x.word === p.word && x.word.length === Math.min(2, n - 1)); if (q) { twin = [p, q]; break; } }
    const one = picks.find((p) => p.at.length === Math.min(2, n) && p.at.at(-1) - p.at[0] > 1) || picks.at(-1), ways = twin ? picks.filter((p) => p.word === twin[0].word).length : 0;
    const zero = snap();

    push(0, ["Một từ", "A word"], [`Từ <b>"${s}"</b> có ${n} chữ. Ta được xóa bớt vài chữ và giữ nguyên thứ tự các chữ còn lại.`, `The word <b>"${s}"</b> has ${n} letter${n === 1 ? "" : "s"}. We may delete some and keep the rest in order.`]);
    push(0, ["Dãy con", "A subsequence"], one ? [`Giữ lại các chữ được tô thì được <b>"${one.word}"</b>. Đó là một dãy con.`, `Keep the marked letters and we get <b>"${one.word}"</b>. That is a subsequence.`] : ["Các chữ giữ lại ghép thành một <b>dãy con</b>.", "The letters we keep form a <b>subsequence</b>."], { picks: one && [one] });
    push(0, ["Đếm các dãy khác nhau", "Count the different ones"], ["Có bao nhiêu dãy con <b>khác nhau</b> và không rỗng? Kết quả rất lớn nên chỉ cần phần dư cho 1.000.000.007.", "How many <b>different</b> non-empty subsequences are there? The count gets huge, so return it modulo 1,000,000,007."]);
    push(1, ["Mỗi chữ giữ hoặc xóa?", "Keep or delete each letter?"], twin ? [`Cách đó đếm được ${2 ** n - 1}, nhưng <b>"${twin[0].word}"</b> bị tính ${ways} lần vì có nhiều cách chọn chữ.`, `That counts ${2 ** n - 1}, but <b>"${twin[0].word}"</b> is counted ${ways} times because its letters can be picked in several ways.`] : [`Mỗi chữ có hai lựa chọn nên có 2<sup>${n}</sup> − 1 cách. Từ này không có chữ lặp nên may mắn đúng, còn <b>có chữ lặp là đếm thừa</b>.`, `Two choices per letter give 2<sup>${n}</sup> − 1 ways. This word has no repeats, so that happens to be right, but <b>repeats would be overcounted</b>.`], { picks: twin });
    push(1, ["Ghi hết ra rồi bỏ trùng?", "List them all, drop repeats?"], ["Từ dài 2.000 chữ có thể có tới <b>2<sup>2000</sup></b> dãy con. Không thể ghi ra được.", "A word of 2,000 letters can have up to <b>2<sup>2000</sup></b> subsequences. They cannot be written down."]);
    push(2, ["Xếp theo chữ cuối", "Sort by last letter"], ["Chia các dãy tìm được thành từng hàng theo <b>chữ cuối cùng</b>. Hai hàng khác nhau thì không bao giờ có dãy trùng nhau.", "Put the strings we find into rows by their <b>last letter</b>. Two different rows can never share a string."], { ...zero, total: 0, lines: [0, 1] });
    let total = 0;
    [...s].forEach((c, i) => {
      const old = end[c], had = sets[c], fresh = (total + 1) % M, prev = total, all = small ? [c, ...letters.flatMap((x) => sets[x]).map((w) => w + c)] : [];
      end[c] = fresh; sets[c] = all;
      const mid = snap();
      total = (total - old + fresh + M) % M;
      const what = [`${prev === 0 ? "Chưa có dãy nào, nên chỉ có riêng" : `Nối "${c}" vào sau cả ${prev} dãy đang có, thêm riêng`} "${c}": được <b>${fresh}</b> dãy kết thúc bằng "${c}".`, `${prev === 0 ? `There are no strings yet, so only "${c}" itself` : `Append "${c}" to all ${prev} string${prev === 1 ? "" : "s"} so far, plus "${c}" alone`}: <b>${fresh}</b> ending in "${c}".`];
      push(2, [`Chữ thứ ${i + 1}: "${c}"`, `Letter ${i + 1}: "${c}"`], what, { ...mid, at: i, row: c, old: had, total: old ? undefined : total, lines: old ? [2, 3] : [2, 3, 4, 5], calc: old ? undefined : [{ t: `total = ${prev} + ${fresh} = ` }, { t: String(total), c: "g2" }] });
      if (old) push(2, [`Hàng "${c}" được thay mới`, `Row "${c}" is replaced`], [`${old} dãy cũ (màu cam) <b>đã nằm sẵn</b> trong hàng mới. Vậy thay hàng cũ, chứ không cộng thêm.`, `The ${old === 1 ? "old string (orange) is" : `${old} old strings (orange) are`} <b>already in</b> the new row. So replace the old row instead of adding to it.`], { ...mid, at: i, row: c, old: had, show: true, total, lines: [4, 5], calc: [{ t: `total = ${prev} − ` }, { t: String(old), c: "g1" }, { t: ` + ${fresh} = ` }, { t: String(total), c: "g2" }] });
    });
    if (small && distinct !== total) throw new Error("listing disagrees");
    const fin = { ...snap(), total };
    push(3, [`Kết quả: ${total}`, `Result: ${total}`], small ? [`Từ "${s}" có <b>${total}</b> dãy con khác nhau${2 ** n - 1 > total ? `, chứ không phải ${2 ** n - 1}` : ""}. Cả thảy đều có trong bảng.`, `"${s}" has <b>${total}</b> different subsequence${total === 1 ? "" : "s"}${2 ** n - 1 > total ? `, not ${2 ** n - 1}` : ""}. They are all in the table.`] : [`Có <b>${total}</b> dãy con khác nhau (phần dư).`, `There are <b>${total}</b> different subsequences (modulo).`], { ...fin, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ chỉ làm vài phép cộng trừ: <b>O(n)</b>. Chỉ nhớ 26 con số, không cần nhớ các dãy.", "Each letter takes a few additions: <b>O(n)</b>. Only 26 numbers are kept, never the strings themselves."], fin);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn đếm không trùng, hãy chia thành các <b>nhóm không giao nhau</b>. Khi nhóm mới chứa trọn nhóm cũ thì <b>thay</b>, đừng cộng.", "To count without repeats, split into <b>groups that never overlap</b>. When a new group contains the whole old one, <b>replace</b> it, do not add."], fin);
    return { answer: total, steps, s, letters, last: snap().sets };
  },

  draw(st, g, { s, letters, last }) {
    const { W } = g, n = s.length, bw = Math.min(W, 640), bx = (W - bw) / 2, u = Math.min(48, W / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y = 26;
    [...s].forEach((c, i) => {
      const now = st.at === i, past = st.at === undefined ? !!st.total : i < st.at;
      g.box("c" + i, X(i), y, u - 5, 42, { t: c, size: 22, bold: true, c: now ? "g2" : past ? "ink" : st.end ? "line" : "ink", fill: now ? "tint" : "pane", on: now, r: 6 });
    });
    // Where every row of strings sits, taken from the final and largest lists.
    const cx = 92, wide = (w) => w.length * 10 + 16, flow = (list) => { let x = 0, l = 0; return list.map((w) => { if (x + wide(w) > bw - cx && x) { x = 0; l++; } const at = [x + wide(w) / 2, l]; x += wide(w) + 5; return at; }); };
    const top = 80;
    let yy = top + 16;
    const rows = letters.map((c) => { const l = 1 + Math.max(0, ...flow(last[c]).map((p) => p[1])), h = l * 29 + 14, r = { c, y: yy, h }; yy += h + 6; return r; });
    g.text("floor", 0, yy + 36, "");
    if (st.picks) {
      st.picks.forEach((p, k) => {
        const py = top + 22 + k * 56, ux = Math.min(40, (W - 90) / n), px = (i) => W / 2 - 34 + (i - (n - 1) / 2) * ux, r = W / 2 - 34 + n * ux / 2 + 38;
        [...s].forEach((c, i) => { const on = p.at.includes(i); g.box(`p${k}_${i}`, px(i), py, ux - 5, 36, { t: c, size: 18, bold: on, c: on ? "g1" : "line", fill: on ? "tint" : "none", on, dim: !on && .45, r: 5 }); });
        g.text("pr" + k, r, py, `"${p.word}"`, { size: 17, bold: true, c: "g1" });
      });
      return;
    }
    if (!st.end) return;
    g.text("h1", bx + 20, top, ["Cuối", "Last"], { size: 14, bold: true });
    g.text("h2", bx + 64, top, ["Số", "No."], { size: 14, bold: true });
    g.text("h3", bx + cx, top, ["Các dãy con", "The strings"], { size: 14, bold: true, a: "start" });
    for (const { c, y: ry, h } of rows) {
      const on = st.row === c, list = st.sets[c], at = flow(list), k = st.end[c];
      g.box("r" + c, W / 2, ry + h / 2, bw - 2, h, { c: on ? "g2" : "line", fill: "pane", on, r: 8, layer: 0 });
      g.box("k" + c, bx + 20, ry + h / 2, 28, 30, { t: c, size: 18, bold: true, c: on ? "g2" : "ink", fill: on ? "tint" : "none", r: 5 });
      g.text("n" + c, bx + 64, ry + h / 2, String(k), { size: 18, bold: true, c: k ? "ink" : "soft" });
      list.forEach((w, i) => { const dup = on && st.old?.includes(w); g.box("w" + w, bx + cx + at[i][0] - 4, ry + 21 + at[i][1] * 29, wide(w) - 2, 24, { t: w, size: 15, c: on ? dup && st.show ? "g1" : "g2" : "line", fill: on ? "tint" : "none", r: 5, from: on ? [X(st.at), y] : undefined }); });
    }
    if (st.total !== undefined) g.text("tt", W / 2, yy + 16, [`Tổng: ${st.total}`, `Total: ${st.total}`], { size: 18, bold: true, c: "g2" });
  },
};
