const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 41, First Missing Positive. Numbers swap places until each one sits in its own numbered slot, and the first wrong slot gives the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like an in-place cyclic sort visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, -1, 1, 9, 2, 6]] },
    twin: { name: ["Có số trùng", "With duplicates"], input: [[2, 2, 1, 4, 4]] },
    full: { name: ["Đủ mọi số", "Nothing missing"], input: [[5, 3, 1, 2, 4]] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, () => Math.floor(Math.random() * (n + 4)) - 1)];
  },
  code: [
    "for i in range(n):",
    "    while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:",
    "        j = nums[i] - 1",
    "        nums[i], nums[j] = nums[j], nums[i]",
    "for i in range(n):",
    "    if nums[i] != i + 1:",
    "        return i + 1",
    "return n + 1",
  ],

  record([input]) {
    // items[k] is the card in slot k; a card keeps its id when it moves.
    const n = input.length, items = input.map((v, id) => ({ v, id })), steps = [], show = (v) => String(v).replace("-", "−");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, items: items.map((x) => ({ ...x })), slots: part > 1, ...extra });
    let plain = 1;
    while (input.includes(plain)) plain++;

    push(0, ["Số dương nhỏ nhất bị thiếu", "The smallest positive number missing"], [`Mảng có ${n} số, không sắp xếp, có thể có số âm và số trùng. Tìm <b>số nguyên dương nhỏ nhất</b> không có trong mảng.`, `The array holds ${n} numbers in no order, maybe with negatives and duplicates. Find the <b>smallest positive integer</b> that is not in it.`]);
    const have = Array.from({ length: plain - 1 }, (_, k) => k + 1);
    push(0, [`Ở đây đáp án là ${plain}`, `Here the answer is ${plain}`], have.length ? [`Có đủ ${have.join(", ")}, nhưng <b>không có ${plain}</b>.`, `We have ${have.join(", ")}, but <b>no ${plain}</b>.`] : ["Ngay cả số <b>1</b> cũng không có.", "Even <b>1</b> is not there."], { mark: input.map((v, k) => v >= 1 && v < plain ? k : -1) });
    push(0, ["Hai điều kiện khó", "Two strict limits"], ["Chỉ được dùng thời gian <b>O(n)</b> và bộ nhớ thêm <b>O(1)</b>.", "Only <b>O(n)</b> time and <b>O(1)</b> extra memory are allowed."]);

    push(1, ["Cách 1: tìm 1, rồi 2, rồi 3…", "Idea 1: look for 1, then 2, then 3…"], [`Mỗi lần tìm phải quét cả mảng. Ở đây mất ${plain} lần quét, trường hợp xấu là n lần: <b>O(n²)</b>, quá chậm.`, `Each search scans the whole array. That is ${plain} scan${plain === 1 ? "" : "s"} here and n in the worst case: <b>O(n²)</b>, too slow.`], { scan: true });
    push(1, ["Cách 2: bỏ vào một tập hợp", "Idea 2: put them in a set"], ["Tra cứu nhanh, nhưng tập hợp tốn <b>O(n) bộ nhớ</b>. Sắp xếp thì lại tốn O(n log n). Cả hai đều phạm luật.", "Lookups are fast, but the set takes <b>O(n) memory</b>. Sorting takes O(n log n). Both break a rule."], { set: [...new Set(input)] });
    push(1, ["Đáp án chỉ nằm trong 1 tới n + 1", "The answer lies in 1 to n + 1"], [`${n} ô chỉ chứa được nhiều nhất các số 1 tới ${n}. Vậy đáp án không vượt quá ${n + 1}, và số ngoài khoảng 1 tới ${n} là <b>vô dụng</b>.`, `${n} cells can hold at most the numbers 1 to ${n}. So the answer is never above ${n + 1}, and anything outside 1 to ${n} is <b>useless</b>.`], { junk: true });

    push(2, ["Dùng chính mảng làm bảng tra", "Use the array itself as the table"], [`Có đúng ${n} ô cho ${n} số, nên cho mỗi số một <b>nhà</b>: số v ở ô ghi nhãn v. Số nào chưa về nhà thì đổi chỗ.`, `There are exactly ${n} cells for ${n} numbers, so give each a <b>home</b>: number v lives in the cell labelled v. Swap until everyone is home.`], { junk: true });
    let swaps = 0;
    for (let i = 0; i < n; i++) {
      let moved = false;
      while (true) {
        const v = items[i].v, inside = v >= 1 && v <= n;
        if (!inside || items[v - 1].v === v) {
          const why = !inside ? [`<b>${show(v)}</b> nằm ngoài 1 tới ${n} nên không có nhà. Để yên đó, đi tiếp.`, `<b>${show(v)}</b> is outside 1 to ${n} and has no home. Leave it and move on.`]
            : v - 1 === i ? [`<b>${v}</b> đang ở đúng nhà. Đi tiếp.`, `<b>${v}</b> is in its own home. Move on.`]
            : [`Nhà của <b>${v}</b> đã có một số ${v} khác. Đổi nữa thì lặp mãi không dừng, nên để yên và đi tiếp.`, `The home of <b>${v}</b> already holds another ${v}. Swapping again would loop forever, so leave it and move on.`];
          push(2, [`Ô ${i + 1}: không cần đổi${moved ? " nữa" : ""}`, `Cell ${i + 1}: ${moved ? "done" : "nothing to swap"}`], why, { i, junk: true, twin: inside && v - 1 !== i ? v - 1 : undefined, lines: [0, 1] });
          break;
        }
        const j = v - 1, w = items[j].v;
        push(2, [`Ô ${i + 1}: số ${v} chưa về nhà`, `Cell ${i + 1}: ${v} is not home`], [`Nhà của ${v} là ô ${v}, đang có ${show(w)}. <b>Đổi chỗ</b> hai số.`, `The home of ${v} is cell ${v}, which holds ${show(w)}. <b>Swap</b> the two.`], { i, j, junk: true, lines: [0, 1, 2] });
        [items[i], items[j]] = [items[j], items[i]];
        swaps++; moved = true;
        push(2, [`${v} đã về nhà`, `${v} is home`], [`Giờ ô ${i + 1} giữ <b>${show(w)}</b>. Vẫn đứng ở ô này và xét số mới.`, `Cell ${i + 1} now holds <b>${show(w)}</b>. Stay here and check the newcomer.`], { i, j, home: j, junk: true, lines: [3] });
      }
    }
    push(2, ["Duyệt lần hai", "The second pass"], ["Mọi số có nhà đều đã về nhà. Giờ tìm <b>ô đầu tiên</b> mà số bên trong khác với nhãn.", "Every number that has a home is in it. Now find the <b>first cell</b> whose number differs from its label."], { check: 0, lines: [4] });
    let answer = n + 1;
    for (let i = 0; i < n; i++) if (items[i].v !== i + 1) { answer = i + 1; break; }
    push(2, answer <= n ? [`Ô ${answer} sai`, `Cell ${answer} is wrong`] : ["Không ô nào sai", "No cell is wrong"], answer <= n
      ? [`Ô ${answer} đang giữ ${show(items[answer - 1].v)} chứ không phải ${answer}. Vậy <b>${answer}</b> không có trong mảng.`, `Cell ${answer} holds ${show(items[answer - 1].v)}, not ${answer}. So <b>${answer}</b> is not in the array.`]
      : [`Mảng chứa đủ 1 tới ${n}, nên số bị thiếu là <b>${n + 1}</b>.`, `The array holds all of 1 to ${n}, so the missing number is <b>${n + 1}</b>.`], { check: answer, lines: answer <= n ? [4, 5, 6] : [4, 7] });
    if (answer !== plain) throw new Error("recorded run differs from searching 1, 2, 3...");
    push(3, ["Xong", "Done"], [`Đáp án là <b>${answer}</b>, sau ${swaps} lần đổi chỗ.`, `The answer is <b>${answer}</b>, after ${swaps} swap${swaps === 1 ? "" : "s"}.`], { check: answer });
    push(3, ["Chi phí", "Cost"], ["Vòng lặp trong trông như O(n²), nhưng mỗi lần đổi chỗ đưa <b>một số về nhà vĩnh viễn</b>, nên có nhiều nhất n lần đổi. Thời gian O(n), bộ nhớ thêm O(1).", "The inner loop looks like O(n²), but each swap sends <b>one number home for good</b>, so there are at most n swaps. O(n) time, O(1) extra memory."], { check: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi giá trị cần quan tâm nằm trong 1 tới n, <b>chỉ số của mảng chính là bảng tra</b>. Không cần thêm bộ nhớ.", "When the values that matter are 1 to n, <b>the array's own indices are the lookup table</b>. No extra memory needed."], { check: answer });
    return { n, answer, steps };
  },

  draw(st, g, { n, answer }) {
    const { W } = g, pitch = Math.min(96, (W - 4) / n), c = Math.min(68, pitch - 5), y = 84, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, size = Math.min(28, c * .46), show = (v) => String(v).replace("-", "−");
    if (st.slots) for (let k = 0; k < n; k++) {
      const wrong = st.check === k + 1, right = st.items[k].v === k + 1, passed = st.check !== undefined && k + 1 < st.check;
      g.box("slot" + k, X(k), y, c + 8 > pitch ? pitch - 1 : c + 8, c + 10, { layer: 0, fill: "none", dash: true, r: 10, c: wrong ? "red" : right ? "g2" : "line", on: wrong || st.home === k });
      g.text("lab" + k, X(k), y + c / 2 + 24, W < 500 ? `${k + 1}` : [`ô ${k + 1}`, `cell ${k + 1}`], { size: 15, c: wrong ? "red" : right ? "g2" : "soft", bold: wrong || right });
      if (passed || wrong) g.text("ok" + k, X(k), y - c / 2 - 18, wrong ? "✗" : "✓", { size: 20, c: wrong ? "red" : "g2", bold: true });
    }
    st.items.forEach(({ v, id }, k) => {
      const junk = v < 1 || v > n, home = st.slots && v === k + 1, hot = k === st.i || k === st.j && st.home === undefined, mark = st.mark?.includes(k);
      g.box("v" + id, X(k), y, c, c, { t: show(v), size, c: hot ? "red" : home || mark ? "g2" : st.slots && !junk ? "g0" : "line", fill: home || mark ? "tint" : "pane", on: hot || st.twin === k, pop: st.home === k, dim: st.junk && junk && !hot && .4 });
    });
    if (st.j !== undefined && st.home === undefined) {
      const a = X(st.i), b = X(st.j), dir = Math.sign(b - a), up = Math.min(36, 14 + Math.abs(b - a) * .08);
      g.line("go", a, y - c / 2 - 6, b, y - c / 2 - 8, { bend: dir * up, arrow: true, c: "red", w: 3 });
    }
    if (st.i !== undefined) g.tag("i", X(st.i), y + c / 2 + 36, y + c / 2 + 76, "i");
    const low = y + c / 2 + 66;
    if (st.set) {
      g.text("st", W / 2, low - 28, ["tập hợp phụ: thêm O(n) bộ nhớ", "extra set: O(n) more memory"], { c: "red", bold: true, size: 15 });
      st.set.forEach((v, k) => g.box("set" + v, W / 2 + (k - (st.set.length - 1) / 2) * Math.min(56, pitch), low + 6, Math.min(48, pitch - 6), 36, { t: show(v), c: "red", fill: "tint", r: 18, size: 16 }));
    }
    if (st.scan) for (let q = 1; q <= Math.min(answer, 5); q++) {
      const yy = y + c / 2 + 12 + q * 18, miss = q === answer;
      g.text("sn" + q, X(0) - c / 2 + 4, yy, [`tìm ${q}`, `find ${q}`], { a: "start", size: 14, c: miss ? "red" : "soft", bold: miss });
      g.line("sl" + q, X(0) - c / 2 + 62, yy, X(n - 1) + c / 2, yy, { arrow: true, c: miss ? "red" : "soft", w: 2 });
    }
    if (st.check === n + 1) g.text("beyond", W / 2, low + 14, [`thiếu ${n + 1}`, `${n + 1} is missing`], { c: "red", bold: true, size: 18 });
    g.text("floor", 0, low + 20, "");
  },
};
