const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 906, Super Palindromes. Half numbers are mirrored into palindromic roots, each root is squared, and only squares that read the same both ways and lie in the range are kept. Viewers play, pause, step or scrub, switch language, change speed and try random ranges. It reads like a palindrome generator visualizer.",
  samples: {
    main: { name: ["Từ 4 đến 1000", "4 to 1000"], input: ["4", "1000"] },
    wide: { name: ["Từ 100 đến 45000", "100 to 45000"], input: ["100", "45000"] },
    none: { name: ["Từ 122 đến 483", "122 to 483"], input: ["122", "483"] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), lo = 1 + R(R(2) ? 400 : 12000);
    return [String(lo), String(lo + 50 + R(R(2) ? 2000 : 32000))];
  },
  code: [
    ["for odd in (True, False):          # căn có số chữ số lẻ, rồi chẵn", "for odd in (True, False):          # odd-length roots, then even"],
    ["    for k in range(1, 100000):     # k là nửa đầu của căn", "    for k in range(1, 100000):     # k is the first half of the root"],
    "        h = str(k)",
    "        root = int(h + h[-2::-1]) if odd else int(h + h[::-1])",
    "        sq = root * root",
    "        if sq > hi: break",
    "        if sq >= lo and str(sq) == str(sq)[::-1]:",
    "            count += 1",
    "return count",
  ],

  record([left, right]) {
    const lo = BigInt(left), hi = BigInt(right), steps = [], cells = [], solve = [], rev = (s) => [...s].reverse().join(""), CAP = 42;
    let count = 0;
    const calc = () => [{ c: "g2", t: [`Đếm được: <strong>${count}</strong>`, `Counted: <strong>${count}</strong>`] }];
    const say = (title, text, lines, extra = {}) => { if (solve.length < 60) solve.push({ part: 2, title, text, lines, shown: cells.length, calc: calc(), table: true, ...extra }); };
    for (const odd of [true, false]) {
      let group = null;
      const flush = () => {
        if (!group) return;
        const { kind, list } = group, a = list[0], z = list.at(-1), many = list.length > 1, roots = many ? `${a.r} … ${z.r}` : a.r;
        if (kind === "low") say([`Căn ${roots}: bình phương quá nhỏ`, `Root ${roots}: square too small`], many ? [`Các bình phương này đều nhỏ hơn ${left}, chưa vào khoảng.`, `All these squares are below ${left}, not yet in the range.`] : [`${a.r}² = <b>${a.q}</b>, nhỏ hơn ${left}. Bỏ qua.`, `${a.r}² = <b>${a.q}</b>, below ${left}. Skip it.`], [2, 3, 4, 6], { hot: list.map((c) => c.id) });
        else say([`Căn ${roots}: ${many ? "đều trượt" : "trượt"}`, `Root ${roots}: ${many ? "none works" : "no"}`], [`${many ? `Từ ${a.r}² = ${a.q} đến ${z.r}² = ${z.q}, không số nào` : `${a.r}² = ${a.q} không`} đọc ngược lại như cũ. Ví dụ ${a.q} đọc ngược thành <b>${rev(a.q)}</b>.`, `${many ? `From ${a.r}² = ${a.q} to ${z.r}² = ${z.q}, none reads` : `${a.r}² = ${a.q} does not read`} the same backwards. ${a.q} reversed is <b>${rev(a.q)}</b>.`], [2, 3, 4, 6], { hot: list.map((c) => c.id) });
        group = null;
      };
      for (let k = 1; k < 100000; k++) {
        const h = String(k), r = odd ? h + rev(h).slice(1) : h + rev(h), sq = BigInt(r) ** 2n, q = String(sq);
        const kind = sq > hi ? "high" : sq < lo ? "low" : q === rev(q) ? "yes" : "no", c = { id: cells.length, r, q, odd, kind, h };
        if (kind === "high") {
          flush();
          if (cells.length < CAP) cells.push(c);
          say([`Căn ${r}: vượt quá, dừng`, `Root ${r}: too large, stop`], [`${r}² = <b>${q}</b> đã lớn hơn ${right}. Căn cứ tăng dần, nên mọi căn sau còn lớn hơn nữa.`, `${r}² = <b>${q}</b> is above ${right}. Roots keep growing, so everything after it is larger still.`], [2, 3, 4, 5], { hot: [c.id] });
          break;
        }
        if (kind === "yes") { flush(); count++; }
        if (cells.length < CAP) cells.push(c);
        if (kind === "yes") say([`Căn ${r}: ${q} đạt!`, `Root ${r}: ${q} counts!`], [`${r}² = <b>${q}</b> đọc xuôi hay ngược đều như nhau, lại nằm trong khoảng. Đếm thêm một.`, `${r}² = <b>${q}</b> reads the same both ways and lies in the range. One more.`], [2, 3, 4, 6, 7], { hot: [c.id] });
        else { if (group && group.kind !== kind) flush(); (group ||= { kind, list: [] }).list.push(c); }
      }
      if (odd) say(["Giờ tới căn có số chữ số chẵn", "Now roots of even length"], ["Cũng nửa đầu đó, nhưng lần này soi gương <b>cả chữ số cuối</b>: 1 thành 11, 12 thành 1221.", "The same halves, but now the <b>last digit is mirrored too</b>: 1 becomes 11, 12 becomes 1221."], [0, 1, 3]);
    }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, shown: 0, ...extra });
    push(0, ["Số siêu đối xứng", "Super palindromes"], ["Một số là <b>siêu đối xứng</b> khi nó đọc xuôi ngược như nhau, và căn bậc hai của nó <b>cũng vậy</b>. Ví dụ 484 = 22 × 22.", "A number is a <b>super palindrome</b> when it reads the same both ways <b>and so does its square root</b>. For example 484 = 22 × 22."], { demo: [["22", "484", 1, 1]] });
    push(0, ["Thiếu một trong hai là trượt", "Both halves are needed"], ["676 đối xứng nhưng căn 26 thì không. Còn 4 đối xứng nhưng 4 × 4 = 16 lại không. Cả hai đều <b>không</b> được tính.", "676 is a palindrome but its root 26 is not. And 4 is one, but 4 × 4 = 16 is not. <b>Neither</b> counts."], { demo: [["22", "484", 1, 1], ["26", "676", 0, 1], ["4", "16", 1, 0]] });
    push(0, [`Đếm trong khoảng ${left} đến ${right}`, `Count between ${left} and ${right}`], [`Có bao nhiêu số siêu đối xứng từ <b>${left}</b> đến <b>${right}</b>, tính cả hai đầu? Đề cho số lớn tới gần 10¹⁸.`, `How many super palindromes lie from <b>${left}</b> to <b>${right}</b>, ends included? The numbers can be almost 10¹⁸.`], { demo: [["22", "484", 1, 1]] });
    push(1, ["Dò từng số trong khoảng?", "Scan every number?"], ["Khoảng lớn nhất có gần <b>10¹⁸</b> số. Mỗi giây xem một tỉ số thì cũng mất hơn 30 năm.", "The largest range has almost <b>10¹⁸</b> numbers. At a billion per second that takes over 30 years."], { bars: 1 });
    push(1, ["Dò từng căn bậc hai?", "Scan every square root?"], ["Căn chỉ tới 10⁹, đỡ hơn nhiều. Nhưng một tỉ phép nhân vẫn chậm, mà <b>hầu hết các căn không đối xứng</b>, thử chỉ phí công.", "Roots go only up to 10⁹, much better. But a billion multiplications are still slow, and <b>most roots are not palindromes</b> anyway."], { bars: 2 });
    push(2, ["Hãy tạo ra căn đối xứng", "Build the palindromic roots"], ["Số đối xứng được quyết định bởi <b>nửa đầu</b>. Viết 12 rồi soi gương: được <b>121</b> nếu chữ số cuối làm tâm, hoặc <b>1221</b> nếu soi cả nó.", "A palindrome is fixed by its <b>first half</b>. Write 12 and mirror it: <b>121</b> if the last digit is the centre, or <b>1221</b> if it is mirrored too."], { mirror: true, lines: [2, 3] });
    push(2, ["Chỉ còn khoảng 110.000 căn", "Only about 110,000 roots left"], ["Nửa đầu chạy từ 1 đến 99.999, cho mọi căn đối xứng tới 10⁹. Mỗi căn chỉ cần bình phương rồi <b>kiểm tra một lần</b>.", "Halves from 1 to 99,999 give every palindromic root up to 10⁹. Square each one and <b>check it once</b>."], { bars: 3, lines: [0, 1] });
    steps.push(...solve);
    const end = { shown: cells.length, table: true, end: true, calc: calc() }, hits = cells.filter((c) => c.kind === "yes").map((c) => c.q);
    push(3, [`Kết quả: ${count}`, `Result: ${count}`], count ? [`Các số tìm được: <b>${hits.slice(0, 8).join(", ")}${hits.length > 8 || count > hits.length ? ", …" : ""}</b>.`, `Found: <b>${hits.slice(0, 8).join(", ")}${hits.length > 8 || count > hits.length ? ", …" : ""}</b>.`] : ["Trong khoảng này không có số siêu đối xứng nào.", "There is no super palindrome in this range."], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Nếu giới hạn là W thì căn tới √W, và nửa đầu chỉ tới khoảng căn bậc hai của số đó: <b>O(W<sup>¼</sup>)</b> lần thử, mỗi lần kiểm tra vài chữ số.", "With limit W the roots go to √W, and halves only to about the square root of that: <b>O(W<sup>¼</sup>)</b> tries, each checking a few digits."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thứ cần tìm rất hiếm, đừng dò rồi loại. Hãy <b>tạo thẳng</b> những ứng viên đúng dạng, ở đây là soi gương nửa đầu.", "When what you want is rare, do not scan and reject. <b>Generate</b> candidates of the right shape directly, here by mirroring halves."], end);
    return { answer: count, steps, cells };
  },

  draw(st, g, { cells }) {
    const { W } = g, side = W > 640, cols = side ? 12 : 6, cw = Math.min(side ? 86 : 62, (W - 4) / cols), ch = 46, x0 = (W - cw * cols) / 2;
    const odd = cells.filter((c) => c.odd), even = cells.filter((c) => !c.odd), yo = 24, ro = Math.ceil(odd.length / cols) || 1, ye = yo + ro * ch + 34, end = ye + (Math.ceil(even.length / cols) || 1) * ch + 28;
    g.text("floor", 0, Math.max(end, 206), "");
    if (st.table) {
      const lane = (key, list, y, words) => {
        g.text(key, x0 + 3, y - 12, words, { a: "start", size: 14, bold: true });
        list.forEach((c, i) => {
          const x = x0 + (i % cols + .5) * cw, yy = y + (Math.floor(i / cols) + .5) * ch, on = c.id < st.shown, hot = st.hot?.includes(c.id), good = c.kind === "yes" && on;
          g.box("c" + c.id, x, yy, cw - 5, ch - 5, { c: good ? "g2" : hot ? "red" : "line", fill: good || hot ? "tint" : on ? "pane" : "none", on: hot || good && st.end, dash: !on, dim: !on ? .5 : !hot && !good && .55 });
          g.text("r" + c.id, x, yy - 9, c.r, { size: 15, bold: true, c: good ? "g2" : hot ? "red" : "ink", dim: !on ? .5 : !hot && !good && .6 });
          g.text("q" + c.id, x, yy + 10, on ? c.q : "?", { size: 14, c: good ? "g2" : hot ? "red" : "soft", dim: on && !hot && !good && .75 });
        });
      };
      lane("lo", odd, yo, ["Căn lẻ chữ số", "Odd-length roots"]);
      lane("le", even, ye, ["Căn chẵn chữ số", "Even-length roots"]);
      g.text("leg", W / 2, end - 12, ["Trên: căn đối xứng. Dưới: bình phương", "Top: palindromic root. Below: its square"], { size: 14 });
      return;
    }
    if (st.demo) st.demo.forEach(([r, q, a, b], i) => {
      const y = 36 + i * 58, u = side ? 38 : 34, mid = W / 2 - (side ? 20 : 32), put = (key, w, x, ok) => [...w].forEach((d, k) => g.box(key + i + k, x + k * u, y, u - 4, u, { t: d, size: 19, c: ok ? "g2" : "red", fill: "tint" }));
      put("dr", r, mid - 60 - (r.length - 1) * u, a);
      g.text("sq" + i, mid - 28, y, "²", { size: 24, c: "ink" });
      g.text("eq" + i, mid + 2, y, "=", { size: 20, c: "ink" });
      put("dq", q, mid + 36, b);
      const ok = a && b;
      if (side || q.length < 4) g.text("ok" + i, mid + 36 + q.length * u + 6, y, ok ? ["được", "yes"] : ["trượt", "no"], { size: 16, bold: true, a: "start", c: ok ? "g2" : "red" });
    });
    if (st.bars) {
      const full = Math.min(W - 12, 560), bx = (W - full) / 2;
      [[["mọi số: 10¹⁸", "all numbers: 10¹⁸"], 18, "red"], [["mọi căn: 10⁹", "all roots: 10⁹"], 9, "g1"], [["căn đối xứng: khoảng 110.000", "palindromic roots: about 110,000"], 5.04, "g2"]].slice(0, st.bars).forEach(([t, e, c], i) => {
        const y = 14 + i * 62, w = full * e / 18;
        g.text("bt" + i, bx, y, t, { a: "start", size: 15, c, bold: true });
        g.box("bb" + i, bx + w / 2, y + 26, w, 24, { c, fill: "tint", on: i === st.bars - 1, layer: 0 });
      });
      g.text("bn", W / 2, 196, ["Mỗi thanh dài theo số chữ số 0", "Bar length follows the number of zeros"], { size: 14 });
    }
    if (st.mirror) {
      const u = 44, rows = [["odd", "121", ["2 là tâm", "2 is the centre"]], ["even", "1221", ["soi cả 2", "2 is mirrored too"]]];
      rows.forEach(([key, w, t], i) => {
        const y = 50 + i * 84, x = W / 2 - (w.length - 1) * u / 2;
        [...w].forEach((d, k) => g.box(key + k, x + k * u, y, u - 5, 42, { t: d, size: 22, c: k < 2 ? "g0" : "g1", fill: "tint", on: k < 2 }));
        const m = i ? x + 1.5 * u : x + u;
        g.line("m" + key, m, y - 32, m, y + 30, { c: "red", dash: true, layer: i ? 2 : 0 });
        g.text("t" + key, W / 2, y + 42, t, { size: 14 });
      });
    }
  },
};
