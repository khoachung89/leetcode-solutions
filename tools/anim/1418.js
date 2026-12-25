const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1418, Display Table of Food Orders in a Restaurant. Count orders by table and by dish in one pass. Then the only care needed is in printing: dishes sort as text, table numbers sort as numbers, and an empty cell must show 0. Viewers play, pause, step or scrub, switch language, change speed and try random restaurant orders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["Mai", "10", "Soup"], ["Lan", "3", "Tea"], ["Mai", "10", "Cake"], ["Huy", "5", "Soup"], ["Lan", "3", "Tea"], ["Tom", "3", "Cake"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["Laura", "2", "Bean Burrito"], ["Jhon", "2", "Beef Burrito"], ["Melissa", "2", "Soda"]]] },
    ex1: { name: ["Một lượt gọi", "Just one order"], input: [[["Ann", "7", "Tea"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => [["An", "Bo", "Cy"][r(0, 2)], ["1", "2", "3", "10", "12"][r(0, 4)], ["Tea", "Soup", "Cake", "Rice"][r(0, 3)]])];
  },
  code: [
    ["món = tập hợp,     đếm[bàn][món] = 0", "dishes = set,     count[table][dish] = 0"],
    ["với mỗi lượt gọi (khách, bàn, món):     thêm món,     đếm[bàn][món] + 1", "for each order (customer, table, dish):     add the dish,     count[table][dish] + 1"],
    ["hàng đầu:     \"Table\" rồi các món xếp theo chữ cái", "first row:     \"Table\" then the dishes in alphabetical order"],
    ["với mỗi bàn,     xếp theo giá trị số:     ghi số bàn rồi số lượng từng món,     không gọi thì ghi 0", "for each table,     in numeric order:     write its number and the count of every dish,     0 if none"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = [...new Set(A.map((x) => x[2]))].sort(), C = new Map(), T = [], Tb = [...new Set(A.map((x) => Number(x[1])))].sort((a, b) => a - b); Tb.forEach((t) => C.set(t, new Map())); const sm = n <= 8 && F.length <= 4 && Tb.length <= 5 && F.every((f) => f.length <= 12), snap = () => Tb.map((t) => F.map((f) => C.get(t).get(f) || 0)); A.forEach(([, t, f], i) => { const m = C.get(Number(t)); m.set(f, (m.get(f) || 0) + 1); if (sm) T.push({ i, M: snap(), r: Tb.indexOf(Number(t)), c: F.indexOf(f), v: m.get(f) }); }); const answer = [["Table", ...F], ...Tb.map((t) => [String(t), ...F.map((f) => String(C.get(t).get(f) || 0))])], M = sm ? snap() : [], tx = [...Tb].map(String).sort(), wr = tx.join() !== Tb.join(), z = sm ? M.flat().filter((v) => !v).length : 0;
    push(0, ["Từ các lượt gọi món thành một bảng", "From orders to one table"], ["Mỗi lượt gọi có khách, số bàn, tên món. Lập bảng: <b>mỗi bàn một hàng, mỗi món một cột</b>, ghi số phần. Tên khách không dùng tới.", "Each order has a customer, a table and a dish. Build a table: <b>a row per table, a column per dish</b>, with the counts. Customer names are not used."], { k: 0 });
    push(0, [`${num(Tb.length)} bàn, ${num(F.length)} món`, `${numE(Tb.length)} table${es(Tb.length)}, ${numE(F.length)} dish${F.length === 1 ? "" : "es"}`], ["Món xếp theo chữ cái, bàn xếp theo số.", "Dishes in alphabetical order, tables in numeric order."], { k: n, M, z: 1 });
    push(1, ["Số bàn là chuỗi, cứ sắp như chuỗi?", "Table numbers are strings, sort them as such?"], wr ? [`Sẽ ra ${tx.slice(0, 6).join(", ")}: chuỗi so <b>từng ký tự</b>, nên 10 đứng trước 3. Phải đổi sang <b>số</b> rồi mới sắp.`, `That gives ${tx.slice(0, 6).join(", ")}: strings compare <b>character by character</b>, so 10 comes before 3. Turn them into <b>numbers</b> first.`] : ["Sai khi có bàn 3 và bàn 10: chuỗi so <b>từng ký tự</b>, nên \"10\" đứng trước \"3\". Phải đổi sang <b>số</b>.", "Wrong once there are tables 3 and 10: strings compare <b>character by character</b>, so \"10\" comes before \"3\". Turn them into <b>numbers</b>."], { k: 0 });
    push(2, ["Đếm một lượt vào bảng băm", "Count once into a hash map"], ["Ngăn ngoài theo <b>số bàn</b>, ngăn trong theo <b>tên món</b>. Mỗi lượt gọi cộng 1 vào đúng một ô.", "Outer key: <b>table number</b>. Inner key: <b>dish</b>. Each order adds 1 to one cell."], { k: 0, M: sm ? M.map((w) => w.map(() => 0)) : null, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Bàn ${A[t.i][1]}, ${A[t.i][2]}: thành ${t.v}`, `Table ${A[t.i][1]}, ${A[t.i][2]}: now ${t.v}`], [`Lượt gọi thứ ${t.i + 1}, của ${A[t.i][0]}.`, `Order number ${t.i + 1}, by ${A[t.i][0]}.`], { k: t.i + 1, i: t.i, M: t.M, r: t.r, c: t.c, lines: [1] })); else push(2, ["Mỗi lượt gọi một phép cộng", "One addition per order"], ["Bảng băm tìm ngay đúng ô.", "The hash map finds the cell at once."], { k: 0, lines: [1] });
    push(2, ["In bảng ra", "Print the table"], [`Xếp tên món, xếp số bàn.${z ? ` ${z} ô không ai gọi phải ghi <b>0</b>, đừng bỏ trống.` : " Ô không ai gọi thì ghi <b>0</b>."}`, `Sort the dishes, sort the table numbers.${z ? ` ${z} cell${es(z)} nobody ordered must show <b>0</b>, not stay blank.` : " Cells nobody ordered show <b>0</b>."}`], { k: n, M, z: 1, lines: [2, 3] });
    end([`Bảng ${num(Tb.length)} hàng, ${num(F.length)} cột món.`, `${numE(Tb.length)} row${es(Tb.length)}, ${numE(F.length)} dish column${es(F.length)}.`], ["Đếm một lượt, rồi sắp xếp và in: <b>O(N + bàn × món)</b> cộng phần sắp xếp.", "One counting pass, then sort and print: <b>O(N + tables × dishes)</b> plus sorting."], ["Gom theo hai tiêu chí? Dùng <b>bảng băm lồng nhau</b>, và để ý kiểu dữ liệu khi sắp xếp.", "Grouping by two things? Use a <b>nested hash map</b>, and mind the data type when sorting."], { k: n, M, z: 1, lines: [3] });
    return { answer, steps, A: sm ? A.map((x) => [x[1], x[2]]) : [], F: sm ? F : [], Tb: sm ? Tb : [], n, sm, lb: [`${Tb.length} × ${F.length}`, `${Tb.length} × ${F.length}`], answer };
  },

  draw(st, g, { A, F, Tb, n, sm, lb }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lượt gọi để vẽ)", "(too many orders to draw)"]); else { const ln = Math.max(...F.map((f) => f.length)), per = ln > 7 ? 2 : 3, bw = Math.min(150, (W - 16) / per), h = 31; A.forEach(([t, f], i) => { const rw = Math.floor(i / per), nr = Math.min(per, n - rw * per), x = W / 2 + ((i % per) - (nr - 1) / 2) * bw, cur = st.i === i, dn = i < st.k; g.box("o" + i, x, y + 16 + rw * h, bw - 7, h - 5, { t: [`bàn ${t}: ${f}`, `table ${t}: ${f}`], size: 13.5, bold: cur, r: 7, c: cur ? "g1" : dn ? "line" : "g0", fill: dn && !cur ? "pane" : "tint", dim: dn && !cur && st.i != null, on: cur }); }); y += Math.ceil(n / per) * h + 8; if (st.M) { const c = Math.min(100, (W - 74) / F.length), hh = 33, x0 = W / 2 - (F.length * c) / 2 + 26, X = (j) => x0 + (j + 0.5) * c; g.text("hh", x0 - 30, y + 12, "Table", { size: 13, bold: true, c: "soft" }); F.forEach((f, j) => g.text("f" + j, X(j), y + 12, f, { size: ln > 9 ? 12.5 : 14, bold: true, c: st.c === j ? "g1" : "soft" })); y += 24; Tb.forEach((t, i) => { const yy = y + (i + 0.5) * hh; g.box("t" + i, x0 - 30, yy, 38, hh - 7, { t: String(t), size: 15, bold: true, r: 7, c: st.r === i ? "g1" : "g3", fill: "tint", on: st.r === i }); F.forEach((f, j) => { const v = st.M[i][j], cur = st.r === i && st.c === j; g.box("m" + i + "_" + j, X(j), yy, c - 7, hh - 7, { t: v ? String(v) : st.z ? "0" : "", size: 15.5, bold: !!v, r: 7, c: cur ? "g1" : v ? "g2" : "line", fill: v ? "tint" : "pane", on: cur }); }); }); y += Tb.length * hh + 6; } }
    if (st.done) ans(lb);
    g.text("floor", 0, y, "");
  },
};
