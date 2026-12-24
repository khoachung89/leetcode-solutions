const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 927, Three Equal Parts. A row of bits is cut into three pieces with the same binary value by sharing out the ones and comparing three aligned copies bit by bit. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a three-pointer visualizer.",
  samples: {
    main: { name: ["Cắt được", "It works"], input: [[0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0]] },
    tail: { name: ["Thiếu số 0 ở cuối", "Too few zeros"], input: [[1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0]] },
    shape: { name: ["Khác hình dạng", "Different shape"], input: [[1, 0, 1, 1, 1, 0, 0, 1, 0, 1]] },
    odd: { name: ["Không chia hết", "Not divisible"], input: [[1, 1, 0, 1, 0, 1]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), z = (c) => Array(c).fill(0);
    const v = [1, ...Array.from({ length: R(3) }, () => R(2))], a = [...z(R(2)), ...v, ...z(R(2)), ...v, ...z(R(2)), ...v];
    if (!R(3)) a[R(a.length)] ^= 1;
    if (!R(3)) a.push(0);
    return [a];
  },
  code: [
    "ones = sum(arr)",
    "if ones % 3: return [-1, -1]",
    "if ones == 0: return [0, n - 1]",
    "k = ones // 3",
    ["p1, p2, p3 = ones number 1, k + 1, 2k + 1   # số 1 mở đầu mỗi phần", "p1, p2, p3 = ones number 1, k + 1, 2k + 1   # where values start"],
    "while p3 < n and arr[p1] == arr[p2] == arr[p3]:",
    "    p1 += 1; p2 += 1; p3 += 1",
    "return [p1 - 1, p2] if p3 == n else [-1, -1]",
  ],

  record([arr]) {
    const n = arr.length, steps = [], at = arr.flatMap((v, i) => v ? [i] : []), ones = at.length, push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const k = ones / 3, whole = ones > 0 && ones % 3 === 0, start = whole ? [at[0], at[k], at[2 * k]] : [], len = whole ? n - start[2] : 0;
    let m = 0;
    if (whole) while (m < len && arr[start[0] + m] === arr[start[1] + m] && arr[start[1] + m] === arr[start[2] + m]) m++;
    const answer = ones % 3 ? [-1, -1] : !ones ? [0, n - 1] : m === len ? [start[0] + m - 1, start[1] + m] : [-1, -1], ok = answer[0] >= 0;
    if (n <= 40) {
      const val = (a, b) => arr.slice(a, b).join("").replace(/^0+/, "");
      let can = false;
      for (let i = 1; i < n - 1; i++) for (let j = i + 1; j < n; j++) if (val(0, i) === val(i, j) && val(i, j) === val(j, n)) can = true;
      if (can !== ok) throw new Error("brute force disagrees");
    }
    const cuts = (n - 1) * (n - 2) / 2, no = ["không cắt được", "impossible"], some = [Math.max(1, Math.floor(n / 3)), Math.max(2, Math.floor(2 * n / 3))];

    push(0, ["Một dãy bit", "A row of bits"], [`Có ${n} bit 0 và 1. Hãy cắt dãy thành <b>ba phần liền nhau</b>, phần nào cũng không rỗng.`, `Here are ${n} bits, 0s and 1s. Cut the row into <b>three consecutive parts</b>, none of them empty.`], { cut: some });
    push(0, ["Ba phần phải bằng giá trị", "All three must be equal"], ["Đọc mỗi phần như một số nhị phân thì ba số phải <b>bằng nhau</b>. Số 0 đứng đầu không ảnh hưởng: 010 cũng là 10.", "Read each part as a binary number: all three must be <b>equal</b>. Leading zeros do not matter, so 010 is the same as 10."], { cut: some });
    push(0, ["Trả về hai chỗ cắt", "Return the two cuts"], ["Trả về [i, j]: phần đầu kết thúc ở i, phần cuối bắt đầu từ j. Nếu không cắt được thì trả về <b>[-1, -1]</b>.", "Return [i, j]: the first part ends at i, the last one starts at j. If it cannot be done, return <b>[-1, -1]</b>."]);
    push(1, ["Thử mọi cặp chỗ cắt?", "Try every pair of cuts?"], [`Dãy này đã có <b>${cuts}</b> cách cắt. Với 30.000 bit thì có gần 450 triệu cách, mỗi cách lại phải so ba số rất dài.`, `This row already has <b>${cuts}</b> ways to cut. With 30,000 bits there are almost 450 million, each comparing three very long numbers.`], { cut: some });
    push(1, ["Đổi ra số rồi so?", "Turn them into numbers?"], ["Một phần có thể dài hàng nghìn bit, <b>vượt xa kiểu số 64 bit</b>. Phải so trực tiếp từng bit.", "A part may have thousands of bits, <b>far beyond a 64-bit number</b>. We have to compare the bits themselves."]);
    push(2, ["Đếm số bit 1", "Count the ones"], ones ? [`Ba số bằng nhau thì có <b>số bit 1 bằng nhau</b>. Ở đây có ${ones} bit 1${whole ? `, vậy mỗi phần có đúng <b>${k}</b>.` : ", không chia hết cho 3."}`, `Equal numbers have <b>equally many ones</b>. Here there ${ones === 1 ? "is 1 one" : `are ${ones} ones`}${whole ? `, so each part gets exactly <b>${k}</b>.` : ", which 3 does not divide."}`] : ["Không có bit 1 nào, nên phần nào cũng bằng 0. <b>Cắt đâu cũng được</b>.", "There are no ones, so every part is 0. <b>Any cut works</b>."], { count: true, lines: ones ? whole ? [0, 1, 3] : [0, 1] : [0, 2] });
    if (whole) {
      push(2, ["Giá trị bắt đầu từ bit 1 đầu tiên", "A value starts at its first one"], [`Bỏ qua các số 0 đứng đầu. Bit 1 mở đầu ba phần là bit 1 <b>thứ 1, thứ ${k + 1} và thứ ${2 * k + 1}</b>, ở vị trí ${start.join(", ")}.`, `Skip leading zeros. The three values start at ones <b>number 1, ${k + 1} and ${2 * k + 1}</b>, at positions ${start.join(", ")}.`], { count: true, from: 0, lines: [4] });
      push(2, ["Phần cuối làm khuôn", "The last part is the mould"], [`Phần cuối phải kéo tới hết dãy, nên giá trị của nó <b>đã cố định</b>: ${arr.slice(start[2]).join("")}. Hai phần kia phải chép đúng khuôn này.`, `The last part must run to the end, so its value is <b>already fixed</b>: ${arr.slice(start[2]).join("")}. The other two must copy it exactly.`], { count: true, from: 0, mould: true, lines: [4, 5] });
      for (let i = 0; i <= Math.min(m, len - 1); i++) {
        const b = start.map((s) => arr[s + i]), good = i < m;
        if (i > 9 && good && i < len - 1) continue;
        const over = start[1] + i >= start[2] || start[0] + i >= start[1];
        push(2, good ? [`Bit thứ ${i + 1}: khớp`, `Bit ${i + 1}: they agree`] : [`Bit thứ ${i + 1}: lệch`, `Bit ${i + 1}: they differ`], good ? [`Cả ba con trỏ cùng thấy <b>${b[0]}</b>. Cùng tiến một bước.`, `All three pointers see <b>${b[0]}</b>. Move them on together.`]
          : [`Ba con trỏ thấy <b>${b.join(", ")}</b>. Khuôn không đổi được, nên <b>không có cách cắt nào</b>${over ? ". Phần trước đã hết số 0 để chép" : ""}.`, `The pointers see <b>${b.join(", ")}</b>. The mould cannot change, so <b>no cut works</b>${over ? ". An earlier part ran out of zeros to copy" : ""}.`], { from: i, bad: !good, count: true, lines: good ? [5, 6] : [5, 7] });
      }
      if (ok) push(2, ["Khớp tới hết dãy", "They agree to the end"], [`Con trỏ 1 dừng ngay sau phần đầu, con trỏ 2 dừng đúng <b>chỗ phần cuối bắt đầu</b>. Cắt ở ${answer[0]} và ${answer[1]}.`, `Pointer 1 stops right after the first part, and pointer 2 stops where <b>the last part begins</b>. Cut at ${answer[0]} and ${answer[1]}.`], { from: len, cut: [answer[0] + 1, answer[1]], done: true, lines: [7] });
    } else if (ones) push(2, ["Dừng luôn", "Stop here"], [`${ones} bit 1 không thể chia đều cho ba phần. <b>Không cách cắt nào</b> dùng được.`, `${ones} one${ones === 1 ? "" : "s"} cannot be shared equally among three parts. <b>No cut</b> can work.`], { count: true, lines: [1] });
    const end = ok ? { cut: [answer[0] + 1, answer[1]], done: true, from: len } : { count: whole, from: whole ? m : undefined, bad: whole };
    const part = (a, b) => arr.slice(a, b).join("");
    push(3, [`Kết quả: [${answer.join(", ")}]`, `Result: [${answer.join(", ")}]`], ok ? [`Ba phần là <b>${part(0, answer[0] + 1)}</b>, <b>${part(answer[0] + 1, answer[1])}</b> và <b>${part(answer[1], n)}</b>. Bỏ số 0 đứng đầu thì giống hệt nhau.`, `The parts are <b>${part(0, answer[0] + 1)}</b>, <b>${part(answer[0] + 1, answer[1])}</b> and <b>${part(answer[1], n)}</b>. Without leading zeros they are identical.`] : [`Dãy này <b>${no[0]}</b>.`, `This row is <b>${no[1]}</b> to cut.`], { ...end, lines: ok ? ones ? [7] : [2] : whole ? [7] : [1] });
    push(3, ["Chi phí", "Cost"], ["Một lượt đếm, một lượt tìm ba điểm đầu, một lượt so: <b>O(n)</b>. Chỉ nhớ ba con trỏ, tức O(1).", "One pass to count, one to find the three starts, one to compare: <b>O(n)</b>. Only three pointers are kept, O(1)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm thứ <b>không thể thay đổi</b> trước: số bit 1 mỗi phần và phần cuối cùng. Từ đó chỉ còn một ứng viên để kiểm tra.", "Look first for what <b>cannot change</b>: the ones in each part, and the last part. That leaves a single candidate to check."], end);
    return { answer, steps, arr, n, start, len, k };
  },

  draw(st, g, { arr, n, start, len, k }) {
    const { W } = g, side = W > 640, u = Math.min(side ? 52 : 40, (W - 2) / n), x0 = W / 2 - (n - 1) * u / 2, y = 52, s = u - (u < 30 ? 2 : 5), bh = Math.min(42, Math.max(32, s)), X = (i) => x0 + i * u, col = ["g0", "g1", "g3"], fs = Math.min(22, Math.max(15, s * .62));
    let seen = 0;
    const owner = arr.map((v, i) => {
      if (st.cut) return (i >= st.cut[0]) + (i >= st.cut[1]);
      if (st.count && k % 1 === 0 && v) return Math.floor(seen++ / k);
      return -1;
    });
    if (st.cut) {
      const [a, b] = st.cut;
      [[0, a], [a, b], [b, n]].forEach(([p, q], i) => {
        g.text("part" + i, (X(p) + X(q - 1)) / 2, 10, side || q - p > 2 ? [`phần ${i + 1}`, `part ${i + 1}`] : String(i + 1), { size: 14, bold: true, c: col[i] });
        if (i) g.line("cut" + i, X(p) - u / 2, y - bh / 2 - 9, X(p) - u / 2, y + bh / 2 + 9, { c: "ink", w: 2.5, layer: 2 });
      });
    }
    const ptr = st.from !== undefined && !st.done ? start.map((p) => p + st.from) : [];
    arr.forEach((v, i) => {
      const o = owner[i], p = ptr.indexOf(i);
      g.box("b" + i, X(i), y, s, bh, { t: String(v), size: fs, bold: v === 1, c: o >= 0 ? col[o] : st.count && v ? "g0" : "line", fill: o >= 0 || st.count && v ? "tint" : "pane", on: p >= 0, r: 5, dim: st.mould && i < start[2] && .4 });
      if (u >= 22) g.text("i" + i, X(i), y + bh / 2 + 13, String(i), { size: 14, bold: p >= 0 });
    });
    ptr.forEach((p, i) => p < n && g.text("p" + i, X(p), y - bh / 2 - 13, `p${i + 1}`, { size: 15, bold: true, c: col[i] }));
    // The three copies, lined up at their first one.
    const top = y + bh / 2 + 52, rh = 36, v = Math.min(40, (W - 80) / Math.max(1, len)), cx = Math.max(74, W / 2 - (len * v) / 2 + 30);
    g.text("floor", 0, start.length ? top + 3 * rh : y + bh / 2 + 30, "");
    if (st.from === undefined || !start.length) return;
    g.text("cmp", cx + (len * v) / 2 - 30, top - 14, ["So từng bit, tính từ bit 1 đầu tiên", "Compare bit by bit from the first one"], { size: 14 });
    start.forEach((p, i) => {
      const yy = top + (i + .5) * rh + 4;
      g.text("nm" + i, cx - 10, yy, [`phần ${i + 1}`, `part ${i + 1}`], { a: "end", size: 14, bold: true, c: col[i] });
      for (let j = 0; j < len; j++) {
        const past = j < st.from, now = j === st.from, b = arr[p + j], shown = i === 2 || past || now;
        g.box(`m${i}_${j}`, cx + (j + .5) * v, yy, v - 4, rh - 5, { t: shown ? String(b) : "", size: 17, bold: now, c: now ? st.bad ? "red" : "g2" : past ? "g2" : "line", fill: past ? "tint" : now ? "tint" : "pane", on: now, dash: !shown });
      }
    });
  },
};
