const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4073, Count Good Strings. Good strings are rows of odd blocks, their number follows Fibonacci, and doubling jumps to a length of a million billion in fifty steps. Viewers play, pause, step or scrub, switch language, change speed and try random lengths. It reads like a tiling and fast doubling visualizer.",
  samples: {
    main: { name: ["n = 5", "n = 5"], input: [5] },
    leet: { name: ["n = 4", "n = 4"], input: [4] },
    ten: { name: ["n = 13", "n = 13"], input: [13] },
    huge: { name: ["Một triệu tỉ", "A million billion"], input: [1000000000000000] },
  },
  random() { return [1 + Math.floor(Math.random() * 40)]; },
  code: [
    "def fib(m):                       # (F(m), F(m + 1))",
    "    if m == 0: return 0, 1",
    "    f, g = fib(m // 2)",
    ["    c = f * (2 * g - f)           # F(2k)", "    c = f * (2 * g - f)           # F(2k)"],
    ["    d = f * f + g * g             # F(2k + 1)", "    d = f * f + g * g             # F(2k + 1)"],
    "    if m % 2 == 1: return d, c + d",
    "    return c, d",
    ["return 2 * fib(n)[0] % MOD        # 2 cách chọn chữ đầu", "return 2 * fib(n)[0] % MOD        # 2 first letters"],
  ],

  record([n]) {
    const MOD = 1000000007n, steps = [], big = (x) => x >= 1e15 ? ["một triệu tỉ", "a million billion"] : [x.toLocaleString("de-DE"), x.toLocaleString("en-US")], N = (x) => [Number(x).toLocaleString("de-DE"), Number(x).toLocaleString("en-US")];
    const chain = []; for (let m = n; m > 0; m = Math.floor(m / 2)) chain.unshift(m);
    let f = 0n, g = 1n;
    const rounds = chain.map((m) => { const c = f * (((2n * g - f) % MOD + MOD) % MOD) % MOD, d = (f * f + g * g) % MOD, odd = m % 2 === 1, e = { m, k: Math.floor(m / 2), f, g, c, d, odd }; [f, g] = odd ? [d, (c + d) % MOD] : [c, d]; return { ...e, F: f, G: g }; });
    const answer = Number(2n * f % MOD);
    // Compositions of a small length into odd parts, longest first part last.
    const parts = (len) => len === 0 ? [[]] : Array.from({ length: Math.ceil(len / 2) }, (_, i) => 2 * i + 1).flatMap((p) => parts(len - p).map((r) => [p, ...r]));
    const demo = Math.min(Math.max(n, 3), 5), list = parts(demo), fibs = [0, 1]; for (let i = 2; i <= 9; i++) fibs.push(fibs[i - 1] + fibs[i - 2]);
    if (n <= 14) { let slow = 0; for (let x = 0; x < 1 << n; x++) { const runs = x.toString(2).padStart(n, "0").match(/0+|1+/g); if (runs.every((r) => r.length % 2)) slow++; } if (slow !== answer) throw new Error("Fibonacci differs from checking every string"); }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), show = { rows: list, len: demo };

    push(0, ["Chuỗi tốt: đoạn nào cũng dài lẻ", "Good strings: every run is odd"], [`Bắt đầu từ các khối một chữ có độ dài lẻ, và chỉ được nối khi <b>hai chữ ở chỗ nối khác nhau</b>. Nên mỗi khối giữ nguyên là một đoạn chữ giống nhau, dài lẻ. Ví dụ với độ dài ${demo}.`, `We start from blocks of one letter with odd length, and may join only when <b>the letters at the joint differ</b>. So every block stays one run of equal letters, of odd length. Here for length ${demo}.`], { ...show, letters: true });
    push(0, [`Đếm chuỗi dài ${big(n)[0]}`, `Count those of length ${big(n)[1]}`], n === demo ? [`Có ${list.length} cách chia thành khối lẻ, mỗi cách bắt đầu được bằng a hoặc b: <b>${answer}</b> chuỗi.`, `There are ${list.length} ways to cut into odd blocks, each starting with a or b: <b>${answer}</b> strings.`] : [`Kết quả là <b>${N(answer)[0]}</b>, đã lấy phần dư khi chia cho 1.000.000.007 nếu số quá lớn.`, `The answer is <b>${N(answer)[1]}</b>, taken modulo 1,000,000,007 when the number is too large.`], show);
    push(1, ["Sinh hết chuỗi rồi kiểm tra?", "Write out every string and check?"], [`Độ dài ${demo} có ${2 ** demo} chuỗi, còn được. Độ dài 50 đã hơn <b>một triệu tỉ</b> chuỗi, mà n tới một triệu tỉ.`, `Length ${demo} has ${2 ** demo} strings, which is fine. Length 50 already has more than <b>a million billion</b>, and n itself goes up to a million billion.`], show);
    push(2, ["Quên chữ, chỉ nhìn độ dài khối", "Forget letters, look at block lengths"], ["Chọn xong chữ đầu tiên thì các khối sau <b>tự luân phiên</b> a, b, a, b. Vậy chỉ cần đếm cách viết n thành tổng các số lẻ, rồi nhân 2.", "Once the first letter is chosen, the blocks <b>alternate by themselves</b>: a, b, a, b. So count the ways to write n as a sum of odd numbers, then double it."], { ...show, sums: true, lines: [7] });
    push(2, ["Nhìn khối đầu tiên", "Look at the first block"], [`Khối đầu dài <b>1</b>: bỏ nó đi, còn độ dài ${demo - 1}. Khối đầu dài <b>từ 3</b>: cắt bớt 2 ô, còn độ dài ${demo - 2}. Nên C(${demo}) = C(${demo - 1}) + C(${demo - 2}) = ${fibs[demo - 1]} + ${fibs[demo - 2]} = <b>${fibs[demo]}</b>.`, `First block of length <b>1</b>: drop it, length ${demo - 1} is left. First block of <b>3 or more</b>: cut 2 cells off, length ${demo - 2} is left. So C(${demo}) = C(${demo - 1}) + C(${demo - 2}) = ${fibs[demo - 1]} + ${fibs[demo - 2]} = <b>${fibs[demo]}</b>.`], { ...show, split: true });
    push(2, ["Đó chính là dãy Fibonacci", "That is the Fibonacci sequence"], ["Mỗi số bằng tổng hai số trước: 1, 1, 2, 3, 5, 8… Nhưng cộng dần tới một triệu tỉ thì vẫn mất <b>hàng tuần</b>. Phải nhảy nhanh hơn.", "Each number is the sum of the two before: 1, 1, 2, 3, 5, 8… But adding one by one up to a million billion would still take <b>weeks</b>. We need bigger jumps."], { fibs: true });
    push(2, ["Ý chính: nhân đôi chỉ số", "Key idea: double the index"], ["Biết F(k) và F(k + 1) là tính được ngay F(2k) và F(2k + 1). Nên cứ <b>chia đôi n</b> tới 1, rồi nhân đôi ngược lên.", "From F(k) and F(k + 1) we get F(2k) and F(2k + 1) at once. So keep <b>halving n</b> down to 1, then double back up."], { chain: 0, lines: [2, 3, 4] });
    const cut = rounds.length > 9 ? [...rounds.slice(0, 7), rounds[rounds.length - 1]] : rounds;
    cut.forEach((e, q) => {
      const at = rounds.indexOf(e), skip = q && at > rounds.indexOf(cut[q - 1]) + 1, two = (l) => `F(${N(e.k)[l]})`;
      push(2, [`${skip ? `Sau ${at + 1} lần: ` : ""}F(${big(e.m)[0]}) = ${N(e.F)[0]}`, `${skip ? `After ${at + 1} rounds: ` : ""}F(${big(e.m)[1]}) = ${N(e.F)[1]}`], skip ? ["Mỗi lần nhân đôi chỉ số, các số được lấy phần dư nên không phình ra. Chỉ khoảng <b>50 lần</b> là tới nơi.", "Each round doubles the index, and remainders keep the numbers small. It takes only about <b>50 rounds</b>."] : e.k === 0 ? ["Xuất phát: F(0) = 0, F(1) = 1. Bước đầu cho <b>F(1) = 1, F(2) = 1</b>.", "Start: F(0) = 0, F(1) = 1. The first round gives <b>F(1) = 1, F(2) = 1</b>."] : [`Từ ${two(0)} = ${N(e.f)[0]} và số kế ${N(e.g)[0]}: F(${2 * e.k}) = ${N(e.c)[0]}, F(${2 * e.k + 1}) = ${N(e.d)[0]}. ${e.odd ? `${N(e.m)[0]} lẻ nên <b>dịch thêm một bước</b>.` : `${N(e.m)[0]} chẵn nên dùng ngay.`}`, `From ${two(1)} = ${N(e.f)[1]} and the next, ${N(e.g)[1]}: F(${2 * e.k}) = ${N(e.c)[1]}, F(${2 * e.k + 1}) = ${N(e.d)[1]}. ${e.odd ? `${N(e.m)[1]} is odd, so <b>move one step further</b>.` : `${N(e.m)[1]} is even, so use them as they are.`}`], { chain: at + 1, round: at, lines: e.k ? (e.odd ? [2, 3, 4, 5] : [2, 3, 4, 6]) : [1, 2, 3, 4, 5] });
    });
    push(3, [`Kết quả: ${N(answer)[0]}`, `Result: ${N(answer)[1]}`], [`2 × F(${big(n)[0]})${2n * f >= MOD || n > 44 ? ", lấy phần dư," : ""} = <b>${N(answer)[0]}</b>.`, `2 × F(${big(n)[1]})${2n * f >= MOD || n > 44 ? ", taken modulo," : ""} = <b>${N(answer)[1]}</b>.`], { chain: rounds.length, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bước chia đôi n: thời gian <b>O(log n)</b>, tức khoảng 50 bước cho một triệu tỉ. Bộ nhớ O(log n) vì đệ quy.", "Each step halves n: <b>O(log n)</b> time, about 50 steps for a million billion. O(log n) memory for the recursion."], { chain: rounds.length });
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi đếm, hãy <b>mô tả lại</b> đối tượng cho đơn giản. Gặp công thức cộng dồn kiểu Fibonacci mà n khổng lồ thì <b>nhân đôi chỉ số</b> thay vì đi từng bước.", "Before counting, <b>describe the objects again</b> in a simpler way. When a Fibonacci-like rule meets a gigantic n, <b>double the index</b> instead of walking."], { chain: rounds.length });
    return { n, answer, steps, list, demo, fibs, rounds: rounds.map((e) => ({ m: e.m, odd: e.odd, F: N(e.F), G: N(e.G), name: e.m < 1e9 ? N(e.m) : ["…", "…"] })) };
  },

  draw(st, g, { list, demo, fibs, rounds, n }) {
    const { W } = g, side = W >= 640;
    if (st.rows) {
      const c = Math.min(side ? 48 : 34, (W - 170) / demo), h = side ? 40 : 36, x0 = W / 2 - demo * c / 2 - (side ? 40 : 46), X = (i) => x0 + (i + .5) * c;
      list.forEach((r, q) => {
        const y = 24 + q * h; let at = 0;
        r.forEach((p, k) => {
          const first = st.split && !k;
          for (let i = 0; i < p; i++) g.box(`c${q}-${at + i}`, X(at + i), y, c - 2, h - 10, { t: st.letters || !st.sums && !st.split ? "ab"[k % 2] : "", size: 17, c: first ? (p === 1 ? "g2" : i < 2 ? "red" : "g3") : k % 2 ? "g1" : "g0", fill: "tint", dash: first && (p === 1 || i < 2), r: 4 });
          g.box(`b${q}-${k}`, X(at) + (p - 1) * c / 2, y, p * c, h - 6, { layer: 0, c: k % 2 ? "g1" : "g0", fill: "none", edge: 2, r: 6 });
          at += p;
        });
        g.text("s" + q, X(demo) - c / 2 + 14, y, st.split ? (r[0] === 1 ? [`còn ${demo - 1}`, `${demo - 1} left`] : [`còn ${demo - 2}`, `${demo - 2} left`]) : r.join(" + "), { a: "start", size: side ? 15 : 14, bold: st.split, c: st.split ? (r[0] === 1 ? "g2" : "red") : "soft" });
      });
      const y = 24 + list.length * h + 8;
      g.text("cap", W / 2, y, st.split ? ["nét đứt: phần được bỏ đi", "dashed: the part taken away"] : st.sums ? ["mỗi hàng: một cách viết thành tổng số lẻ", "each row: one sum of odd numbers"] : ["mỗi hàng còn một bản đổi chỗ a và b", "each row also exists with a and b swapped"], { size: 14 });
    } else if (st.fibs) {
      const c = Math.min(side ? 78 : 36, (W - 4) / 9), X = (i) => W / 2 + (i - 5) * c;
      for (let i = 1; i <= 9; i++) { g.text("fi" + i, X(i), 20, i, { size: 14 }); g.box("f" + i, X(i), 54, c - 5, 36, { t: fibs[i], size: side ? 20 : 17, c: i === 5 ? "g2" : i === 3 ? "g0" : i === 4 ? "g1" : "line", fill: i > 2 && i < 6 ? "tint" : "pane" }); }
      g.line("a", X(3), 74, X(5) - 5, 74, { c: "g0", w: 2, arrow: true, bend: -22 }); g.line("b", X(4), 74, X(5) - 1, 74, { c: "g1", w: 2, arrow: true, bend: -10 });
      g.text("cap", W / 2, 124, ["2 + 3 = 5: cộng hai số liền trước", "2 + 3 = 5: add the two before"], { size: 14 });
    }
    const view = rounds.length > 9 ? [...rounds.slice(0, 7), null, rounds[rounds.length - 1]] : rounds, rh = side ? 33 : 31, cw = side ? 190 : Math.min(118, (W - 90) / 2);
    if (st.chain !== undefined) {
      const x0 = W / 2 - (cw * 2 + (side ? 170 : 76)) / 2, w0 = side ? 170 : 76;
      g.text("h0", x0 + w0 / 2, 12, "m", { size: 15, bold: true }); g.text("h1", x0 + w0 + cw / 2, 12, "F(m)", { size: 15, bold: true }); g.text("h2", x0 + w0 + cw * 1.5, 12, "F(m + 1)", { size: 15, bold: true });
      view.forEach((e, q) => {
        const y = 40 + q * rh, i = e ? rounds.indexOf(e) : -1;
        if (!e) { g.text("dots", W / 2, y, "⋮", { size: 18 }); return; }
        const know = i < st.chain, now = st.round === i, name = e.m >= 1e9 ? ["một triệu tỉ", "10^15"] : e.name;
        g.box("m" + i, x0 + w0 / 2, y, w0 - 8, rh - 5, { t: side ? name : e.m >= 1e9 ? "10^15" : name, size: 15, c: e.odd ? "g1" : "g0", fill: "tint", on: now });
        [e.F, e.G].forEach((v, k) => g.box(`v${i}-${k}`, x0 + w0 + cw * (k + .5), y, cw - 8, rh - 5, { t: know ? v : "", size: Math.min(16, (cw - 14) / (v[0].length * .5)), c: now && !k ? "g2" : "line", fill: now && !k ? "tint" : "pane", on: now && !k, dash: !know }));
      });
      const y = 40 + view.length * rh + 4;
      g.text("k0", W / 2 - 10, y, ["xanh: m chẵn", "blue: m is even"], { a: "end", size: 14, c: "g0" }); g.text("k1", W / 2 + 10, y, ["cam: m lẻ", "orange: m is odd"], { a: "start", size: 14, c: "g1" });
    }
    g.text("floor", 0, 24 + list.length * (side ? 40 : 36) + 8, "");
  },
};
