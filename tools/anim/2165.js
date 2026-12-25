const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2165, Smallest Value of the Rearranged Number. A positive number is smallest with its digits ascending, except that a zero may not lead, so the smallest nonzero digit goes first. A negative number is smallest when its size is largest, so its digits go descending. Viewers play, pause, step or scrub, switch language, change speed and try random positive and negative numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [50430] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [310] },
    ex1: { name: ["Số âm", "A negative number"], input: [-7605] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 2) ? r(0, 99999) : -r(0, 9999)];
  },
  code: [
    ["số âm:   xếp các chữ số giảm dần,     gắn lại dấu trừ", "negative:   sort the digits descending,     put the minus back"],
    ["số dương:   xếp các chữ số tăng dần", "positive:   sort the digits ascending"],
    ["    đổi chỗ chữ số khác 0 đầu tiên lên đầu          (không để số 0 đứng đầu)", "    swap the first nonzero digit to the front          (no leading zero)"],
    ["trả về số vừa ghép", "return the number built"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ng = N < 0, S = String(Math.abs(N)), D = [...S].map(Number), id = D.map((_, i) => i), so = [...id].sort((a, b) => (ng ? D[b] - D[a] : D[a] - D[b]) || a - b), sw = [...so], fz = ng ? -1 : so.findIndex((i) => D[i] !== 0), z0 = fz > 0; if (z0) [sw[0], sw[fz]] = [sw[fz], sw[0]]; const v = Number(sw.map((i) => D[i]).join("")), answer = ng ? (v ? -v : 0) : v, bk = [...so].reverse(), wv = so.map((i) => D[i]).join(""), up = [...id].sort((a, b) => D[a] - D[b] || a - b);
    push(0, ["Xếp lại chữ số cho nhỏ nhất", "Rearrange digits for the smallest value"], ["Giữ nguyên <b>dấu</b>. Không được có số 0 đứng đầu.", "The <b>sign</b> stays. No zero may lead."], { o: id });
    push(0, [`Kết quả: ${num(answer)}`, `Result: ${numE(answer)}`], ["Nhỏ nhất trong mọi cách xếp.", "The smallest of all arrangements."], { o: sw });
    push(1, ng ? ["Xếp tăng dần như số dương?", "Sort ascending as for a positive number?"] : ["Xếp tăng dần là xong?", "Just sort ascending?"], ng ? (D.length > 1 && up.some((i, k) => D[i] !== D[so[k]]) ? ["Với số âm, phần số <b>càng lớn</b> thì giá trị <b>càng nhỏ</b>. Xếp thế này lại cho số lớn nhất.", "For a negative number, a <b>larger</b> magnitude means a <b>smaller</b> value. This way gives the largest instead."] : ["Với số âm, phần số <b>càng lớn</b> thì giá trị <b>càng nhỏ</b>.", "For a negative number, a <b>larger</b> magnitude means a <b>smaller</b> value."]) : z0 ? [`Được “${wv}”: số 0 đứng đầu, <b>không hợp lệ</b>.`, `That gives “${wv}”: a leading zero, <b>not allowed</b>.`] : ["Lần này đúng vì không có số 0. Có số 0 thì nó sẽ <b>đứng đầu</b>.", "Right here, as there is no zero. Otherwise it would <b>lead</b>."], { o: ng ? up : so, bad: ng ? D.length > 1 : z0, z: !ng && z0 });
    push(2, ng ? ["Số âm: phần số phải lớn nhất", "Negative: make the magnitude largest"] : ["Số dương: hàng cao phải nhỏ", "Positive: high places must be small"], ["Chữ số ở <b>hàng cao</b> luôn quyết định trước, hơn mọi hàng sau cộng lại.", "A digit in a <b>higher place</b> always beats everything after it."], { o: id, lines: [ng ? 0 : 1] });
    push(2, ng ? ["Xếp giảm dần", "Sort descending"] : ["Xếp tăng dần", "Sort ascending"], ng ? ["Số 0 tự về cuối nên không bao giờ đứng đầu. Gắn lại dấu trừ.", "Zeros end up last, so they never lead. Put the minus back."] : z0 ? [`Có ${num(fz)} số 0 ở đầu, phải sửa.`, `There ${fz === 1 ? "is 1 zero" : `are ${numE(fz)} zeros`} in front, fix that.`] : fz < 0 ? ["Chỉ toàn số 0, giữ nguyên.", "Only zeros, leave it."] : ["Không có số 0 đứng đầu, xong luôn.", "No zero in front, done already."], { o: so, z: z0, lines: [ng ? 0 : 1] });
    if (z0) { push(2, [`Chữ số khác 0 nhỏ nhất: ${D[so[fz]]}`, `The smallest nonzero digit: ${D[so[fz]]}`], ["Nó đứng ngay sau các số 0. Chữ số đầu nhỏ nhất có thể chính là nó.", "It stands right after the zeros. It is the smallest digit allowed to lead."], { o: so, z: true, p: so[fz], lines: [2] }); push(2, ["Đổi chỗ lên đầu", "Swap it to the front"], [`Các số 0 nằm ngay sau nó, là chỗ tốt nhất cho chúng: <b>${num(answer)}</b>.`, `The zeros follow it, the best place for them: <b>${numE(answer)}</b>.`], { o: sw, p: so[fz], lines: [2] }); }
    end([`Nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest is <b>${numE(answer)}</b>.`], ["Sắp xếp tối đa 16 chữ số: gần như <b>tức thì</b>.", "Sorting at most 16 digits: practically <b>instant</b>."], ["Ghép số nhỏ nhất? Lo <b>hàng cao nhất trước</b>, và để ý dấu.", "Building the smallest number? <b>Highest place first</b>, and mind the sign."], { o: sw, lines: [3] });
    return { answer, steps, D, ng, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { D, ng, out, outE }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = D.length + (ng ? 1 : 0), s = Math.min(52, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 34, k = ng ? 1 : 0; if (ng) g.text("mn", X(0), yc, "−", { size: Math.min(32, s * 0.7), bold: true, c: "red" }); st.o.forEach((i, z) => { const v = D[i], p = st.p === i, lead = st.z && v === 0 && z < st.o.findIndex((j) => D[j] !== 0); g.box("d" + i, X(z + k), yc, s - 6, Math.min(48, s * 1.1), { t: String(v), size: Math.min(24, s * 0.6), bold: true, r: 7, c: p ? "g2" : lead || (st.bad && !st.z) ? "red" : v ? "g0" : "g1", fill: p ? "solid" : "tint", on: p || lead }); }); g.text("hi", X(k), yc + 40, ["↑ cao nhất", "↑ highest"], { size: 12, c: "soft" }); y = yc + 56;
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
