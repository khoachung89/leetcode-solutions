const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 728, Self Dividing Numbers. Each number is peeled digit by digit with remainder and division, and every digit must divide it. Viewers play, pause, step or scrub, switch language, change speed and try random ranges. It reads like a digit peeling visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [122, 130] },
    small: { name: ["Từ 1 tới 22", "From 1 to 22"], input: [1, 22] },
    none: { name: ["Có chữ số 0", "A digit 0"], input: [98, 104] },
  },
  random() { const a = 1 + Math.floor(Math.random() * [30, 300, 3000][Math.floor(Math.random() * 3)]); return [a, a + 3 + Math.floor(Math.random() * 7)]; },
  code: [
    "def ok(x):",
    "    y = x",
    "    while y:",
    "        d = y % 10",
    "        if d == 0 or x % d: return False",
    "        y //= 10",
    "    return True",
    "return [x for x in range(left, right + 1) if ok(x)]",
  ],

  record([left, right]) {
    const all = Array.from({ length: right - left + 1 }, (_, i) => left + i), steps = [], good = [], bad = [];
    // Reference answer: work on the written digits.
    const plain = all.filter((x) => [...String(x)].every((d) => d !== "0" && x % d === 0)), list = (a, more = 8) => a.length > more ? a.slice(0, more).join(", ") + ", …" : a.join(", ");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, good: [...good], bad: [...bad], ...extra });

    push(0, ["Số chia hết cho mọi chữ số của mình", "Numbers divisible by all their digits"], [`Ví dụ 128 chia hết cho 1, 2 và 8. Số có <b>chữ số 0</b> thì không tính. Tìm mọi số như vậy từ ${left} tới ${right}.`, `For instance, 128 is divisible by 1, 2 and 8. A number with <b>a digit 0</b> does not count. Find them all from ${left} to ${right}.`]);
    push(0, plain.length ? [`Ở đây có ${plain.length} số`, `Here there ${plain.length === 1 ? "is" : "are"} ${plain.length}`] : ["Ở đây không có số nào", "Here there is none"], plain.length ? [`<b>${list(plain)}</b>.`, `<b>${list(plain)}</b>.`] : ["Trả về danh sách rỗng.", "Return an empty list."], { good: plain });
    push(1, ["Đổi sang chuỗi để lấy chữ số?", "Turn it into text to get the digits?"], ["Được, nhưng phải tạo chuỗi rồi đổi ngược từng chữ. Dùng phép chia thì <b>gọn hơn</b>.", "It works, but makes a string and converts every digit back. Division is <b>neater</b>."]);
    push(1, ["Chia 10 để bóc chữ số cuối", "Divide by 10 to peel the last digit"], ["<b>Dư</b> khi chia 10 là chữ số cuối, <b>thương</b> là phần còn lại. Gặp một chữ số hỏng thì <b>dừng luôn</b>.", "The <b>remainder</b> by 10 is the last digit, the <b>quotient</b> is the rest. One bad digit and we <b>stop</b>."]);

    push(2, [`Thử từ ${left} tới ${right}`, `Try ${left} to ${right}`], [`${all.length} số.`, `${all.length} number${all.length === 1 ? "" : "s"}.`], { lines: [7] });
    const test = (x) => { const seen = []; let y = x; while (y) { const d = y % 10; seen.push(d); if (d === 0 || x % d) return { seen, fail: d }; y = Math.floor(y / 10); } return { seen }; };
    const take = (x) => { const r = test(x); (r.fail === undefined ? good : bad).push(x); return r; };
    if (all.length <= 12) for (const x of all) {
      const { seen, fail } = take(x), ok = fail === undefined;
      push(2, [`${x}: ${ok ? "được" : "không"}`, `${x}: ${ok ? "yes" : "no"}`], ok ? [`Chia hết cho ${seen.join(", ")}.`, `Divisible by ${seen.join(", ")}.`] : fail === 0 ? ["Có chữ số 0: <b>không thể chia cho 0</b>.", "It has a digit 0: <b>nothing divides by 0</b>."] : [`${x} chia ${fail} dư ${x % fail}. Dừng.`, `${x} by ${fail} leaves ${x % fail}. Stop.`], { x, seen, fail, lines: ok ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4] });
    }
    else for (let k = 0; k < all.length; k += 10) { const part = all.slice(k, k + 10), before = good.length; part.forEach(take); const got = good.slice(before); push(2, [`Từ ${part[0]} tới ${part[part.length - 1]}`, `From ${part[0]} to ${part[part.length - 1]}`], got.length ? [`Giữ lại <b>${got.join(", ")}</b>.`, `Keep <b>${got.join(", ")}</b>.`] : ["Không giữ số nào.", "None is kept."], { span: [part[0], part[part.length - 1]], lines: [0, 1, 2, 3, 4, 5, 6, 7] }); }
    if (good.join() !== plain.join()) throw new Error("recorded run differs from the written digits");

    push(3, ["Xong", "Done"], good.length ? [`Trả về <b>${list(good, 14)}</b>.`, `Return <b>${list(good, 14)}</b>.`] : ["Trả về <b>danh sách rỗng</b>.", "Return <b>an empty list</b>."], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số có vài chữ số: thời gian <b>O(số lượng × số chữ số)</b>. Ngoài kết quả ra, bộ nhớ <b>O(1)</b>.", "Each number has a few digits: <b>O(numbers × digits)</b> time. Beyond the result, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Mẫu <b>% 10 rồi // 10</b> dùng cho mọi bài về chữ số. Nhớ xét <b>chữ số 0 trước</b> khi chia.", "The pattern <b>% 10, then // 10</b> fits every digit problem. Test <b>for digit 0 first</b>, before dividing."]);
    return { all, answer: good, steps };
  },

  draw(st, g, { all }) {
    const { W } = g, n = all.length, len = String(all[n - 1]).length, cols = Math.min(n, W < 500 ? Math.max(4, Math.min(10, Math.floor((W - 10) / (len * 11 + 14)))) : 10), p = Math.min(78, (W - 10) / Math.max(cols, 5)), h = 40, X = (i) => W / 2 + (i % cols - (cols - 1) / 2) * p, Y = (i) => 28 + Math.floor(i / cols) * (h + 7), low = 28 + Math.ceil(n / cols) * (h + 7) + 34;
    all.forEach((x, i) => { const now = st.x === x, ok = st.good.includes(x), no = st.bad.includes(x), t = String(x), here = st.span && x >= st.span[0] && x <= st.span[1]; g.box("n" + x, X(i), Y(i), p - 7, h, { t, size: Math.min(19, (p - 13) / t.length * 1.7), c: ok ? "g2" : now ? "red" : "g0", fill: ok || now ? "tint" : "pane", on: now || here && ok, dim: no && !now && .35 }); });
    // The digits peeled so far, last digit first in time, but drawn in place.
    if (st.x !== undefined) {
      const ds = [...String(st.x)], q = 58, m = ds.length;
      ds.forEach((d, k) => { const nth = m - 1 - k, seen = nth < st.seen.length, broke = seen && st.fail !== undefined && nth === st.seen.length - 1; g.box("d" + k, W / 2 + (k - (m - 1) / 2) * q, low + 6, 48, 48, { t: d, size: 25, c: broke ? "red" : seen ? "g2" : "soft", fill: seen ? "tint" : "pane", on: broke, dim: !seen && .5 }); g.text("m" + k, W / 2 + (k - (m - 1) / 2) * q, low + 46, seen ? broke ? "✗" : "✓" : "", { size: 18, bold: true, c: broke ? "red" : "g2" }); });
    }
    g.text("floor", 0, low + (n <= 12 ? 66 : -10), "");
  },
};
