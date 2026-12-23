const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 564, Find the Closest Palindrome. The left half of the number is mirrored, also after adding or subtracting one, and five candidates are compared by their distance. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a string and math visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1283"] },
    tie: { name: ["Hòa thì lấy số nhỏ", "A tie: take the smaller"], input: ["1000"] },
    longer: { name: ["Tăng số chữ số", "One digit more"], input: ["99"] },
  },
  random() {
    const r = Math.random(), len = 2 + Math.floor(Math.random() * 5), low = 10 ** (len - 1), n = low + Math.floor(Math.random() * 9 * low);
    if (r > .2) return [String(n)];
    const s = String(n), left = s.slice(0, Math.ceil(len / 2));
    return [left + [...left].reverse().join("").slice(len % 2)];
  },
  code: [
    "L, num = len(n), int(n)",
    "candidates = {10 ** (L - 1) - 1, 10 ** L + 1}",
    "half = int(n[:(L + 1) // 2])",
    "for h in (half - 1, half, half + 1):",
    "    left = str(h)",
    "    right = left[::-1] if L % 2 == 0 else left[:-1][::-1]",
    "    if len(left + right) == L:",
    "        candidates.add(int(left + right))",
    "candidates.discard(num)",
    "return str(min(candidates, key=lambda p: (abs(p - num), p)))",
  ],

  record([n]) {
    const L = n.length, num = BigInt(n), h0 = L + 1 >> 1, half = BigInt(n.slice(0, h0)), steps = [], rows = [];
    const abs = (x) => x < 0n ? -x : x, mirror = (left) => left + [...left].reverse().join("").slice(L % 2), odd = L % 2 === 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rows: rows.map((r) => ({ ...r })), ...extra });
    const list = [half - 1n, half, half + 1n].map((h, k) => { const left = String(h), pal = mirror(left); return { h, k, left, pal, fits: pal.length === L }; });
    const small = 10n ** BigInt(L - 1) - 1n, big = 10n ** BigInt(L) + 1n;
    const pool = new Set([small, big, ...list.filter((x) => x.fits).map((x) => BigInt(x.pal))]);
    pool.delete(num);
    const best = [...pool].reduce((a, b) => { const x = abs(a - num), y = abs(b - num); return y < x || y === x && b < a ? b : a; }), gap = abs(best - num);

    push(0, ["Số đối xứng gần nhất", "The closest palindrome"], [`Số đối xứng đọc xuôi hay ngược đều giống nhau. Tìm số đối xứng <b>gần ${n} nhất</b>, nhưng không được là chính nó.`, `A palindrome reads the same both ways. Find the palindrome <b>closest to ${n}</b>, but not the number itself.`]);
    push(0, [`Ở đây là ${best}`, `Here it is ${best}`], [`${best} cách ${n} đúng <b>${gap}</b>. Nếu có hai số cách đều nhau thì lấy <b>số nhỏ hơn</b>.`, `${best} is exactly <b>${gap}</b> away from ${n}. If two are equally close, take the <b>smaller</b> one.`], { cand: String(best), done: true });
    push(1, ["Dò từng số sang hai bên?", "Walk outward one by one?"], [`Thử ${num - 1n}, ${num + 1n}, rồi xa dần thì cần <b>${gap}</b> vòng. Nhưng n có thể dài 18 chữ số, và khi đó khoảng cách có thể tới <b>hàng trăm triệu</b>.`, `Trying ${num - 1n}, ${num + 1n} and moving out takes <b>${gap}</b> round${gap === 1n ? "" : "s"}. But n can have 18 digits, and then the gap can be <b>hundreds of millions</b>.`]);
    const own = list[1].pal, ownGap = abs(BigInt(own) - num);
    push(1, ["Chỉ lật nửa trái là xong?", "Just mirror the left half?"], ownGap === 0n
      ? [`Lật nửa trái của ${n} sang phải thì ra <b>chính nó</b>, mà đề không cho phép.`, `Mirroring the left half of ${n} gives <b>the number itself</b>, which is not allowed.`]
      : BigInt(own) === best ? [`Lật nửa trái sang phải được ${own}, cách ${ownGap}. Lần này đúng luôn, nhưng <b>không phải lúc nào</b> cũng vậy: với 1283 thì 1331 gần hơn 1221.`, `Mirroring the left half gives ${own}, ${ownGap} away. It is right this time, but <b>not always</b>: for 1283, 1331 is closer than 1221.`]
        : [`Lật nửa trái sang phải được ${own}, cách ${ownGap}. Nhưng ${best} chỉ cách <b>${gap}</b>, ${gap === ownGap ? "bằng nhau mà lại nhỏ hơn" : "gần hơn"}.`, `Mirroring the left half gives ${own}, ${ownGap} away. But ${best} is only <b>${gap}</b> away, ${gap === ownGap ? "a tie, and it is smaller" : "which is closer"}.`], { cand: own, arcs: true, half: true });

    push(2, ["Nửa trái quyết định tất cả", "The left half decides everything"], [`Biết ${h0} chữ số đầu là biết cả số đối xứng: nửa phải chỉ là <b>hình trong gương</b>.${odd ? " Chữ số giữa đứng một mình." : ""}`, `The first ${h0} digit${h0 === 1 ? "" : "s"} fix${h0 === 1 ? "es" : ""} the whole palindrome: the right half is just a <b>mirror image</b>.${odd ? " The middle digit stands alone." : ""}`], { half: true, cand: own, arcs: true, lines: [0, 2] });
    push(2, ["Chỉ đổi nửa trái đi 1", "Change the left half by 1 only"], [`Muốn gần n thì nửa trái phải gần ${half}. Đổi nhiều hơn 1 chỉ làm số <b>xa thêm</b>. Vậy với cùng số chữ số, chỉ cần thử ${half} − 1, ${half} và ${half} + 1.`, `To stay near n, the left half must stay near ${half}. Changing it by more than 1 only moves <b>further away</b>. So with the same digit count, try just ${half} − 1, ${half} and ${half} + 1.`], { half: true, lines: [2, 3] });

    const add = (name, value, extra) => { const d = BigInt(value) - num; rows.push({ name, value: String(value), gap: String(abs(d)), side: d < 0n ? -1 : d > 0n ? 1 : 0, share: Number(abs(d)), ...extra }); };
    for (const x of list) {
      const op = ["− 1", "", "+ 1"][x.k], name = x.k === 1 ? ["nửa trái", "half"] : [`nửa ${op}`, `half ${op}`], self = x.fits && BigInt(x.pal) === num;
      const d = abs(BigInt(x.pal) - num);
      if (x.fits) add(name, x.pal, { self });
      else rows.push({ name, value: x.pal, bad: true, side: 0, share: 0, gap: "" });
      push(2, x.k === 1 ? [`Giữ nguyên ${half}`, `Keep ${half}`] : [`${half} ${op} = ${x.h}`, `${half} ${op} = ${x.h}`], !x.fits
        ? [`Lật ra <b>${x.pal}</b>, không còn đủ ${L} chữ số. Bỏ, vì số khác độ dài sẽ xét riêng.`, `Mirroring gives <b>${x.pal}</b>, which does not have ${L} digits. Drop it: other lengths are handled separately.`]
        : self ? [`Lật ra đúng <b>${n}</b>, chính là n nên phải loại.`, `Mirroring gives <b>${n}</b>, which is n itself, so it must go.`]
          : [`${odd ? `Lật ${x.left}, giữ chữ số cuối ở giữa` : `Lật ${x.left} sang phải`}, được <b>${x.pal}</b>, cách n ${d}.`, `${odd ? `Mirror ${x.left}, keeping its last digit in the middle` : `Mirror ${x.left} to the right`}: <b>${x.pal}</b>, ${d} away from n.`], { half: true, cand: x.pal, arcs: true, bad: !x.fits || self, at: rows.length - 1, lines: self ? [3, 4, 5, 6, 7, 8] : [3, 4, 5, 6, 7] });
    }
    add(["ngắn hơn", "shorter"], small);
    push(2, ["Ít hơn một chữ số", "One digit fewer"], [`Số đối xứng lớn nhất ${L > 1 ? `có ${L - 1} chữ số là <b>${small}</b>` : "đứng trước 1 chữ số ở đây là <b>0</b>"}, cách n ${abs(small - num)}. Mọi số ngắn hơn nữa đều xa hơn.`, `${L > 1 ? `The largest palindrome with ${L - 1} digit${L === 2 ? "" : "s"} is <b>${small}</b>` : "Below the 1-digit numbers here comes <b>0</b>"}, ${abs(small - num)} away from n. Anything shorter is further.`], { cand: String(small), at: 3, lines: [1] });
    add(["dài hơn", "longer"], big);
    push(2, ["Nhiều hơn một chữ số", "One digit more"], [`Số đối xứng nhỏ nhất có ${L + 1} chữ số là <b>${big}</b>, cách n ${big - num}.`, `The smallest palindrome with ${L + 1} digits is <b>${big}</b>, ${big - num} away from n.`], { cand: String(big), at: 4, lines: [1] });
    const pick = rows.findIndex((r) => !r.bad && !r.self && r.value === String(best)), ties = new Set(rows.filter((r) => !r.bad && !r.self && r.gap === String(gap)).map((r) => r.value)).size > 1;
    push(2, ["Chọn số gần nhất", "Pick the closest"], ties ? [`Có hai số cùng cách <b>${gap}</b>. Hòa thì lấy số nhỏ hơn: <b>${best}</b>.`, `Two numbers are both <b>${gap}</b> away. On a tie take the smaller: <b>${best}</b>.`] : [`Khoảng cách nhỏ nhất là <b>${gap}</b>, của số <b>${best}</b>.`, `The smallest distance is <b>${gap}</b>, for <b>${best}</b>.`], { cand: String(best), pick, done: true, lines: [8, 9] });
    if (num < 1000000n) { // walk outward to be sure
      const pal = (x) => { const s = String(x); return s === [...s].reverse().join(""); };
      let d = 1;
      const v = Number(num);
      while (!(v - d >= 0 && pal(v - d)) && !pal(v + d)) d++;
      if (String(v - d >= 0 && pal(v - d) ? v - d : v + d) !== String(best)) throw new Error("the candidates miss the closest palindrome");
    }
    const last = { cand: String(best), pick, done: true };
    push(3, ["Đáp án", "Answer"], [`Số đối xứng gần ${n} nhất là <b>${best}</b>, cách ${gap}.`, `The palindrome closest to ${n} is <b>${best}</b>, ${gap} away.`], { ...last, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Luôn chỉ có tối đa 5 ứng viên, mỗi ứng viên dài cỡ L chữ số: thời gian <b>O(L)</b>, bộ nhớ O(L). Số tới 10¹⁸ nên JavaScript cần BigInt.", "There are never more than 5 candidates, each about L digits long: <b>O(L)</b> time and O(L) memory. Values reach 10¹⁸, so JavaScript needs BigInt."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay vì dò quanh n, hãy <b>dựng thẳng</b> vài ứng viên có cấu trúc đúng. Và nhớ các ca biên khi số chữ số thay đổi: 99, 100, 1.", "Instead of searching around n, <b>build</b> the few candidates that have the right shape. And mind the edges where the length changes: 99, 100, 1."], last);
    return { n, L, h0, answer: String(best), steps };
  },

  draw(st, g, { n, L, h0 }) {
    const { W } = g, wide = W > 800, zone = wide ? W * .42 : W, label = wide ? 90 : 72, c = Math.min(wide ? 52 : 42, (zone - label - 6) / (L + 1) - 4), pitch = c + 4, x0 = (zone - label - pitch * (L + 1)) / 2 + label + (st.rows.length ? 0 : (W - zone) / 2), size = c * .56;
    const X = (i) => x0 + (i + .5) * pitch, y1 = 18 + c / 2, y2 = y1 + c + 26;
    g.text("nl", x0 - 14, y1, "n", { a: "end", size: 19, bold: true, c: "ink" });
    [...n].forEach((d, i) => g.box("n" + i, X(i), y1, c, c, { t: d, size, c: st.half && i < h0 ? "g0" : "soft", fill: st.half && i < h0 ? "tint" : "pane", on: st.half && i < h0 }));
    if (st.half) g.text("hl", X((h0 - 1) / 2), y1 + c / 2 + 12, ["nửa trái", "left half"], { size: 13, c: "g0", bold: true });
    if (st.cand) {
      const s = st.cand, len = s.length, left = len + 1 >> 1, key = s + (st.arcs ? "m" : "");
      g.text("cl", x0 - 14, y2, st.done ? ["đáp án", "answer"] : ["thử", "try"], { a: "end", size: 15, bold: true, c: st.bad ? "red" : "ink" });
      [...s].forEach((d, i) => {
        const back = len - 1 - i, mirrored = i >= left;
        g.box(`c${key}${i}`, X(i), y2, c, c, { t: d, size, c: st.bad ? "red" : st.done ? "g2" : mirrored ? "g1" : "g0", fill: st.done ? "solid" : "tint", from: st.arcs && mirrored ? [X(back), y2] : undefined });
        if (st.arcs && mirrored) g.line("arc" + i, X(back), y2 + c / 2 + 3, X(i), y2 + c / 2 + 3, { bend: -Math.min(24, (i - back) * 7), c: st.bad ? "red" : "g1", w: 2, arrow: true });
      });
    }
    // Candidates: name, value and how far they are, smaller ones to the left of n.
    const tx = wide ? zone + 20 : 0, tw = W - tx, ty = wide ? 18 : y2 + c / 2 + 46, h = wide ? 44 : 33, nameW = 74, valueW = wide ? 100 : 66, gapW = 62, barX = tx + nameW + valueW, barW = tw - nameW - valueW - gapW - 8, mid = barX + barW / 2;
    // Bars are to scale for candidates of the same length as n; a longer bar is cut off and dashed.
    const shown = st.rows, most = Math.max(...shown.slice(0, 3).map((r) => r.share), 1), cut = (r) => r.share > most;
    if (shown.length) {
      g.text("tn", tx + 4, ty, ["ứng viên", "candidate"], { a: "start", size: 14 });
      g.text("tm", mid, ty, "n", { size: 15, bold: true, c: "ink" });
      g.text("tg", tx + tw - 4, ty, ["cách n", "gap"], { a: "end", size: 14 });
      g.line("axis", mid, ty + 11, mid, ty + 14 + 5 * h, { c: "soft", w: 1.5, dash: true });
    }
    shown.forEach((r, i) => {
      const y = ty + 12 + (i + .5) * h, out = r.bad || r.self, on = st.at === i || st.pick === i, color = out ? "red" : st.pick === i ? "g2" : "ink";
      if (on) g.box("row" + i, tx + tw / 2, y, tw - 2, h - 4, { r: 8, c: st.pick === i ? "g2" : out ? "red" : "line", fill: st.pick === i ? "tint" : "pane", edge: 2, layer: 0 });
      g.text("rn" + i, tx + 6, y, r.name, { a: "start", size: 15, c: color, bold: on });
      g.text("rv" + i, tx + nameW + valueW - 8, y, r.value, { a: "end", size: 16, c: color, bold: on });
      if (out) g.text("rx" + i, tx + tw - 6, y, r.self ? ["chính n", "n itself"] : ["sai độ dài", "bad length"], { a: "end", size: 14, c: "red" });
      else {
        const w = Math.max(3, Math.min(1, r.share / most) * (barW / 2 - 4));
        g.box("rb" + i, mid + r.side * w / 2, y, w, h * .4, { r: 3, c: st.pick === i ? "g2" : r.side < 0 ? "g3" : "g4", fill: "tint", edge: 2, dash: cut(r) });
        g.text("rg" + i, tx + tw - 6, y, r.gap, { a: "end", size: 16, c: color, bold: st.pick === i });
      }
    });
    const end = ty + 22 + 5 * h;
    if (shown.some(cut)) g.text("note", tx + tw / 2, end, ["thanh viền đứt: dài quá nên bị cắt bớt", "dashed bar: too long, so cut short"], { size: 13 });
    g.text("floor", 0, end, "");
  },
};
