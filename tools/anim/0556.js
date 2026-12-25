const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 556, Next Greater Element III. To grow as little as possible, change as far right as possible. Read from the right until a digit is smaller than its neighbour, trade it for the next larger digit behind it, and turn the falling tail around. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of up to eight digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [158642] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [12] },
    ex1: { name: ["Không có số lớn hơn", "Nothing larger"], input: [7431] },
    ex2: { name: ["Vượt quá 32 bit", "Beyond 32 bits"], input: [2147483486] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 3) ? r(10, 99999999) : +[...String(r(100, 999999))].sort((a, b) => b - a).join("")];
  },
  code: [
    ["i = chỗ phải nhất có d[i] < d[i + 1]", "i = rightmost place with d[i] < d[i + 1]"],
    ["không có i:     trả về −1", "no such i:     return −1"],
    ["j = chỗ phải nhất có d[j] > d[i]", "j = rightmost place with d[j] > d[i]"],
    ["đổi chỗ d[i] và d[j]", "swap d[i] and d[j]"],
    ["đảo ngược phần sau i", "reverse everything after i"],
    ["số vượt 2³¹ − 1 thì trả về −1,     không thì trả về số", "return −1 if it exceeds 2³¹ − 1,     otherwise the number"],
  ],

  record([x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...String(x)].map(Number), n = D.length; let i = n - 2; while (i >= 0 && D[i] >= D[i + 1]) i--; let j = -1, answer = -1, res = -1; const id = D.map((_, q) => q), o1 = [...id]; let o2 = [...id]; if (i >= 0) { j = n - 1; while (D[j] <= D[i]) j--; [o1[i], o1[j]] = [o1[j], o1[i]]; o2 = [...o1.slice(0, i + 1), ...o1.slice(i + 1).reverse()]; res = +o2.map((q) => D[q]).join(""); answer = res <= 2147483647 ? res : -1; } const fc = (z) => (z < 2 ? 1 : z * fc(z - 1)), ct = {}; D.forEach((d) => { ct[d] = (ct[d] || 0) + 1; }); const ways = fc(n) / Object.values(ct).reduce((a, c) => a * fc(c), 1), tail = D.slice(i + 1).join(" ");
    push(0, ["Xếp lại chữ số để được số lớn hơn kế tiếp", "Rearrange the digits for the next larger number"], [`Dùng đúng các chữ số của ${x}, tìm số <b>nhỏ nhất mà vẫn lớn hơn</b> nó. Không có, hoặc vượt quá 2<sup>31</sup> − 1, thì trả về −1.`, `With exactly the digits of ${x}, find the <b>smallest number that is still larger</b>. If there is none, or it exceeds 2<sup>31</sup> − 1, return −1.`], { o: id });
    push(0, answer < 0 ? ["Không có: −1", "None: −1"] : [`Số đó là ${answer}`, `It is ${answer}`], i < 0 ? ["Các chữ số đã xếp lớn nhất rồi.", "The digits already form their largest number."] : answer < 0 ? [`Số kế tiếp là ${res}, vượt quá 2147483647.`, `The next one is ${res}, above 2147483647.`] : [`Chỉ thay đổi từ vị trí ${i} trở đi.`, `Only place ${i} and later change.`], { o: answer < 0 ? id : o2, fi: answer < 0 ? 0 : 1 });
    push(1, ["Thử mọi cách xếp?", "Try every arrangement?"], [`Ở đây có <b>${num(ways)}</b> cách; 10 chữ số khác nhau thì hơn <b>3,6 triệu</b>. Phần lớn đều quá lớn hoặc quá nhỏ.`, `There ${ways === 1 ? "is" : "are"} <b>${numE(ways)}</b> here; 10 different digits make over <b>3.6 million</b>. Most are far too large or too small.`], { o: id });
    push(2, ["Đổi càng xa bên phải càng ít tăng", "Changing further right grows less"], ["Đọc <b>từ phải sang</b>: một đuôi toàn đi xuống đã là cách xếp lớn nhất của nó, không nâng được nữa. Tìm chữ số đầu tiên <b>nhỏ hơn chữ số ngay sau</b>.", "Read <b>from the right</b>: a tail that only goes down is already at its largest. Look for the first digit <b>smaller than the one after it</b>."], { o: id, t: n - 1 });
    if (i < 0) push(2, ["Cả số là một đuôi đi xuống", "The whole number is a falling tail"], ["Không có chữ số nào nâng được: <b>−1</b>.", "No digit can be raised: <b>−1</b>."], { o: id, t: 0, lines: [0, 1] }); else {
    push(2, [`Dừng ở ${D[i]}, vì ${D[i]} < ${D[i + 1]}`, `Stop at ${D[i]}, since ${D[i]} < ${D[i + 1]}`], [`Đuôi <b>${tail}</b> ${n - i - 1 > 1 ? "đi xuống nên đã lớn nhất" : "chỉ có một chữ số"}. Phải nâng chữ số ${D[i]}.`, `The tail <b>${tail}</b> ${n - i - 1 > 1 ? "goes down, so it is at its largest" : "is a single digit"}. The ${D[i]} must be raised.`], { o: id, t: i + 1, i, lines: [0] });
    push(2, [`Thay bằng ${D[j]}`, `Replace it by ${D[j]}`], [`Trong đuôi, ${D[j]} là chữ số <b>nhỏ nhất mà vẫn lớn hơn ${D[i]}</b>. Đuôi đi xuống nên chỉ cần tìm từ phải sang.`, `In the tail, ${D[j]} is the <b>smallest digit still above ${D[i]}</b>. The tail goes down, so just search from the right.`], { o: id, t: i + 1, i, j, lines: [2] });
    push(2, ["Đổi chỗ hai chữ số", "Swap the two digits"], [`Đuôi giờ là <b>${o1.slice(i + 1).map((q) => D[q]).join(" ")}</b>${n - i - 1 > 1 ? ", vẫn đi xuống" : ""}.`, `The tail is now <b>${o1.slice(i + 1).map((q) => D[q]).join(" ")}</b>${n - i - 1 > 1 ? ", still going down" : ""}.`], { o: o1, t: i + 1, i, j, sw: 1, lines: [3] });
    push(2, n - i - 1 > 1 ? ["Đảo ngược đuôi cho nhỏ nhất", "Reverse the tail to make it smallest"] : ["Đuôi một chữ số: không cần đảo", "A one-digit tail: nothing to reverse"], n - i - 1 > 1 ? ["Đang đi xuống thì đảo lại là đi lên, tức là <b>nhỏ nhất có thể</b>.", "What goes down, turned around, goes up: <b>as small as possible</b>."] : ["Số sau khi đổi đã là số cần tìm.", "After the swap it is already the number we want."], { o: o2, t: i + 1, i, j, sw: 1, lines: [4] });
    if (answer < 0) push(2, [`${res} quá lớn`, `${res} is too large`], ["Vượt quá 2147483647 nên trả về <b>−1</b>.", "Above 2147483647, so return <b>−1</b>."], { o: o2, bad: 1, lines: [5] }); }
    end(answer < 0 ? ["Không có: <b>−1</b>.", "None: <b>−1</b>."] : [`Số cần tìm: <b>${answer}</b>.`, `The number: <b>${answer}</b>.`], ["Đọc các chữ số vài lượt: <b>O(số chữ số)</b>.", "A few passes over the digits: <b>O(digits)</b>."], ["Cách xếp kế tiếp: <b>tìm chỗ nâng từ bên phải</b>, đổi với số vừa đủ lớn, <b>đảo đuôi</b>.", "The next arrangement: <b>find the place to raise from the right</b>, trade with the next larger, <b>reverse the tail</b>."], { o: answer < 0 ? id : o2, fi: answer < 0 ? 0 : 1 });
    return { answer, steps, D, n, i0: i, answer };
  },

  draw(st, g, { D, n, i0, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cw = Math.min(48, (W - 16) / n), x0 = (W - n * cw) / 2, X = (p) => x0 + (p + 0.5) * cw, H = 116, b0 = y + H + 10, bw = Math.min(36, cw - 5); st.o.forEach((q, p) => { const d = D[q], h = 14 + d * 9.6, I = st.i != null && q === st.i, J = st.j != null && q === st.j, tl = st.t != null && p >= st.t, c = st.bad ? "red" : I ? "g1" : J ? "g2" : tl ? "g3" : st.fi && p >= i0 ? "g2" : "g0"; g.box("b" + q, X(p), b0 - h / 2, bw, h, { t: "", r: 5, c, fill: "tint", on: I || J }); g.box("d" + q, X(p), b0 + 22, bw, 34, { t: String(d), size: Math.min(20, bw * 0.6), bold: true, r: 6, c, fill: I || J ? "solid" : "tint" }); }); for (let p = 0; p < n; p++) g.text("i" + p, X(p), b0 + 50, String(p), { size: 12, c: "soft" }); y = b0 + 62; note("lg", st.t != null && st.t < n ? ["tím: đuôi", "purple: the tail"] : [" ", " "], { size: 13, c: "g3" });
    if (st.done) ans([String(answer).replace("-", "−"), String(answer).replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
