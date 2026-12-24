const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1363, Largest Multiple of Three. Digits are sorted by their remainder by 3, and at most two small ones are dropped. Viewers play, pause, step or scrub, switch language, change speed and try random digits. It reads like a digit card and remainder visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 8, 1, 7, 6, 5]] },
    two: { name: ["Phải bỏ hai chữ số", "Two must go"], input: [[8, 3, 5, 2, 9, 5]] },
    zero: { name: ["Chỉ còn số 0", "Only zeros left"], input: [[1, 0, 1, 0]] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 4); return [Array.from({ length: n }, () => Math.floor(Math.random() * 10))]; },
  code: [
    ["đếm số lần có của từng chữ số", "count each digit"],
    "r = sum(digits) % 3",
    ["if r != 0:", "if r != 0:"],
    ["    if có chữ số dư r: bỏ chữ số nhỏ nhất như vậy", "    if some digit has remainder r: drop the smallest one"],
    ["    else: bỏ hai chữ số nhỏ nhất có dư 3 - r", "    else: drop the two smallest with remainder 3 - r"],
    ["ghép các chữ số còn lại từ lớn tới bé", "join the digits left, largest first"],
    ["if bắt đầu bằng \"0\": return \"0\"", "if it starts with \"0\": return \"0\""],
  ],

  record([digits]) {
    const n = digits.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), sum = digits.reduce((a, b) => a + b, 0), r = sum % 3, asc = [...digits.keys()].sort((a, b) => digits[a] - digits[b] || a - b), of = (k) => asc.filter((i) => digits[i] % 3 === k), clean = (s) => (s[0] === "0" ? "0" : s), make = (cut) => clean([...asc].reverse().filter((i) => !cut.includes(i)).map((i) => digits[i]).join(""));
    const one = r ? of(r) : [], two = r ? of(3 - r) : [], cut = !r ? [] : one.length ? [one[0]] : two.slice(0, 2), ans = make(cut), raw = [...asc].reverse().filter((i) => !cut.includes(i)).map((i) => digits[i]).join(""), better = (a, b) => a.length > b.length || (a.length === b.length && a > b);
    if (n <= 9) { let b = ""; for (let m = 1; m < 1 << n; m++) { const z = digits.filter((_, i) => (m >> i) & 1); if (z.reduce((x, y) => x + y, 0) % 3) continue; const s = clean(z.sort((x, y) => y - x).join("")); if (better(s, b)) b = s; } if (b !== ans) throw new Error(`trying every choice gives "${b}", not "${ans}"`); }
    const small = n <= 8, opts = []; if (r && small) { const seen = new Set(); for (const i of one) if (!seen.has(digits[i])) { seen.add(digits[i]); opts.push({ cut: [i], to: make([i]) }); } if (two.length > 1) opts.push({ cut: two.slice(0, 2), to: make(two.slice(0, 2)) }); }

    push(0, ["Số lớn nhất chia hết cho 3", "Largest multiple of 3"], ["Chọn một số thẻ, xếp thành <b>số lớn nhất chia hết cho 3</b>. Mỗi thẻ dùng tối đa một lần, có thể bỏ bớt thẻ.", "Choose some cards and line them up into <b>the largest multiple of 3</b>. Each card is used at most once, and some may be left out."], {});
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], small ? [`${n} thẻ có <b>${2 ** n} cách chọn</b>, chưa kể thứ tự. Với 10\u00a0000 thẻ thì <b>không thể thử hết</b>.`, `${n} ${n === 1 ? "card has" : "cards have"} <b>${2 ** n} choices</b>, before any ordering. With 10,000 cards <b>nobody can try them all</b>.`] : ["Mỗi thẻ thêm vào là <b>gấp đôi số cách chọn</b>, chưa kể thứ tự. Nhiều thẻ thì <b>không thể thử hết</b>.", "Each extra card <b>doubles the choices</b>, before any ordering. With many cards <b>nobody can try them all</b>."], {});
    push(2, ["Chỉ cần nhìn tổng", "Only the sum matters"], [`Số chia hết cho 3 khi <b>tổng các chữ số</b> chia hết cho 3, xếp kiểu gì cũng vậy. Tổng ở đây là ${sum}, ${r ? `<b>dư ${r}</b>` : "<b>không dư</b>"}.`, `A number divides by 3 when <b>its digit sum</b> does, in any order. The sum here is ${sum}, ${r ? `<b>remainder ${r}</b>` : "<b>with no remainder</b>"}.`], { calc: [{ t: `${sum} mod 3 = ${r}`, c: r ? "g1" : "g2" }], lines: [0, 1] });
    push(2, ["Chia thẻ theo số dư", "Group by remainder"], r ? [`Chỉ cần làm mất <b>phần dư ${r}</b>: bỏ một thẻ dư ${r}, hoặc bỏ hai thẻ dư ${3 - r} (vì ${3 - r} + ${3 - r} = ${6 - 2 * r}, cũng dư ${r}).`, `We only need to remove <b>the remainder ${r}</b>: drop one card with remainder ${r}, or two with remainder ${3 - r} (since ${3 - r} + ${3 - r} = ${6 - 2 * r}, also remainder ${r}).`] : ["Tổng đã chia hết cho 3 nên <b>giữ lại tất cả</b>. Càng nhiều chữ số thì số càng lớn.", "The sum already divides by 3, so <b>keep everything</b>. More digits make a larger number."], { sort: true, lines: [2] });
    if (r) push(2, one.length ? ["Bỏ một thẻ là đủ", "One card is enough"] : ["Phải bỏ hai thẻ", "Two cards must go"], one.length ? [`Bỏ một thẻ thì <b>giữ được nhiều chữ số hơn</b> bỏ hai. Chọn thẻ nhỏ nhất, tức là <b>${digits[cut[0]]}</b>, để giữ lại các số lớn.`, `Dropping one card <b>keeps more digits</b> than dropping two. Take the smallest, <b>${digits[cut[0]]}</b>, so the large ones stay.`] : [`Không có thẻ nào dư ${r}. Đành bỏ <b>hai thẻ nhỏ nhất</b> dư ${3 - r}: ${cut.map((i) => digits[i]).join(" và ")}.`, `No card has remainder ${r}. So drop <b>the two smallest</b> with remainder ${3 - r}: ${cut.map((i) => digits[i]).join(" and ")}.`], { sort: true, cut, opts: opts.length <= 4 ? opts : undefined, lines: one.length ? [2, 3] : [2, 4] });
    push(2, ["Xếp từ lớn tới bé", "Largest digits first"], ans === "" ? ["Bỏ xong thì <b>không còn thẻ nào</b>, trả về chuỗi rỗng.", "After dropping, <b>no card is left</b>, so return an empty string."] : raw !== ans ? ["Chỉ còn <b>toàn số 0</b>. Viết gọn lại thành <b>một số 0</b>.", "Only <b>zeros</b> are left. Write them as <b>a single 0</b>."] : ["Chữ số lớn đứng trước thì <b>số lớn nhất</b>.", "Putting larger digits first makes <b>the largest number</b>."], { sort: true, cut, res: raw, lines: raw !== ans ? [5, 6] : [5] });
    const E = { sort: true, cut, res: ans, end: true };
    push(3, ans === "" ? ["Kết quả: rỗng", "Result: empty"] : small ? [`Kết quả: ${ans}`, `Result: ${ans}`] : ["Kết quả", "Result"], ans === "" ? ["<b>Không ghép được</b> số nào chia hết cho 3.", "<b>No multiple of 3</b> can be made."] : small ? [`<b>${ans}</b> là số lớn nhất chia hết cho 3 ghép được.`, `<b>${ans}</b> is the largest multiple of 3 we can make.`] : [`Số tìm được có <b>${ans.length} chữ số</b>.`, `The number found has <b>${ans.length} digits</b>.`], { ...E, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Chỉ có 10 loại chữ số nên <b>đếm thay cho sắp xếp</b>: n bước.", "There are only 10 kinds of digits, so <b>counting replaces sorting</b>: n steps."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn số lớn nhất: <b>giữ nhiều chữ số nhất</b>, rồi mới tới giữ chữ số lớn. Vì vậy bỏ <b>ít và nhỏ</b>.", "For the largest number, <b>keep the most digits</b> first, then the large ones. So drop <b>few and small</b>."], E);
    return { answer: ans, steps, digits, n };
  },

  draw(st, g, { digits, n }) {
    const { W } = g, side = W > 640, N = Math.min(n, 9), idx = [...Array(N).keys()], cs = ["g0", "g4", "g3"], w = Math.min(46, (W - 4) / N), cx = W / 2, bw = Math.min(200, (W - 8) / 3), cell = Math.min(33, (bw - 12) / 3), B = (k) => cx + (k - 1) * bw;
    if (!st.sort) idx.forEach((i, k) => g.box("d" + i, cx + (k - (N - 1) / 2) * w, 60, w - 7, 42, { t: String(digits[i]), size: 20, bold: true, c: cs[digits[i] % 3], fill: "tint", r: 5 }));
    else { for (let k = 0; k < 3; k++) { g.box("b" + k, B(k), 66, bw - 8, 86, { t: "", c: cs[k], fill: "none", r: 6, layer: 0 }); g.text("bl" + k, B(k), 10, k ? [`dư ${k}`, `remainder ${k}`] : ["chia hết", "divides by 3"], { size: 15, bold: true, c: cs[k] }); const z = idx.filter((i) => digits[i] % 3 === k).sort((a, b) => digits[b] - digits[a] || b - a); z.slice(0, 6).forEach((i, q) => { const c = Math.min(3, z.length - Math.floor(q / 3) * 3), x = B(k) + ((q % 3) - (c - 1) / 2) * cell, y = (z.length > 3 ? 47 : 66) + Math.floor(q / 3) * 38, off = st.cut?.includes(i); g.box("d" + i, x, y, cell - 4, 32, { t: String(digits[i]), size: 18, bold: true, c: off ? "red" : cs[k], fill: off ? "none" : "tint", dash: off, on: !!off, r: 4 }); }); if (!z.length) g.text("be" + k, B(k), 66, ["không có", "none"], { size: 14, dim: true }); } }
    if (st.opts) st.opts.forEach((o, i) => { const y = 140 + i * 30, best = o.cut.join() === st.cut.join(), t = o.cut.map((x) => digits[x]); g.text("o" + i, cx - 12, y, [`bỏ ${t.join(" và ")}`, `drop ${t.join(" and ")}`], { size: 15, a: "end", bold: best, c: best ? "ink" : undefined }); g.text("a" + i, cx + 6, y, "→", { size: 15 }); g.text("p" + i, cx + 24, y, o.to || ["rỗng", "empty"], { size: 17, a: "start", bold: best, c: best ? "g2" : undefined }); });
    if (st.res !== undefined) { const s = st.res.slice(0, 9), sw = Math.min(46, (W - 4) / Math.max(1, s.length)); if (!s) g.box("r", cx, 160, 110, 40, { t: ["rỗng", "empty"], size: 17, c: "soft", fill: "none", dash: true, r: 5 }); [...s].forEach((x, k) => g.box("r" + k, cx + (k - (s.length - 1) / 2) * sw, 160, sw - 7, 42, { t: x, size: 20, bold: true, c: st.end ? "g2" : "g0", fill: "tint", on: !!st.end, r: 5 })); }
    g.text("floor", 0, 250, "");
  },
};
