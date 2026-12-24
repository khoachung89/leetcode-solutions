const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 972, Equal Rational Numbers. The point is shifted twice so that the endless repeating tails line up and cancel, which turns each decimal into a reduced fraction. Viewers play, pause, step or scrub, switch language, change speed and try random decimals. It reads like a repeating decimal to fraction visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0.4(9)", "0.5"] },
    shift: { name: ["Vòng lặp lệch nhau", "Shifted blocks"], input: ["0.(52)", "0.5(25)"] },
    not: { name: ["Không bằng nhau", "Not equal"], input: ["0.1(6)", "0.16"] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), D = (n) => Array.from({ length: n }, () => R(10)).join("");
    const i = R(4), a = R(3), b = 1 + R(a > 1 ? 1 : 2), N = D(a), B = R(3) ? D(b) : "9".repeat(b), s = `${i}.${N}(${B})`;
    if (/^9+$/.test(B)) { const p = a || 1, v = (i * 10 ** p + +(a ? N : 9)) + 1; const w = String(v).padStart(p + 1, "0"); return [s, R(4) ? `${w.slice(0, -p)}.${w.slice(-p)}` : `${i}.${N}9`]; }
    const roll = a + b < 3 ? `${i}.${N}${B[0]}(${B.slice(1) + B[0]})` : `${i}.${N}(${B})`;
    return R(3) ? [s, roll] : [s, `${i}.${N}${B}`];
  },
  code: [
    "def fraction(s):",
    ["    I, N, R = split(s)       # 0.4(9) -> 0, 4, 9", "    I, N, R = split(s)       # 0.4(9) -> 0, 4, 9"],
    "    a, b = len(N), len(R)",
    "    small = int(I + N)",
    "    if b == 0: return reduce(small, 10**a)",
    "    big = int(I + N + R)",
    "    return reduce(big - small, 10**(a+b) - 10**a)",
    "return fraction(s) == fraction(t)",
  ],

  record([s, t]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), gcd = (a, b) => b ? gcd(b, a % b) : a;
    const parse = (v, name) => {
      const [I, rest = ""] = v.split("."), [N, r = ""] = rest.split("("), R = r.replace(")", ""), a = N.length, b = R.length, small = Number(I + N), big = Number(I + N + R), num = b ? big - small : small, den = b ? 10 ** (a + b) - 10 ** a : 10 ** a, k = gcd(num, den);
      const tail = (m) => b ? R.repeat(Math.ceil(m / b) + 1).slice(0, m) : "";
      return { v, name, I, N, R, a, b, small, big, num, den, k, p: num / k, q: den / k, tail, wide: (m) => (N + tail(m) + "0".repeat(m)).slice(0, m) };
    };
    const A = parse(s, "s"), B = parse(t, "t"), answer = A.p === B.p && A.q === B.q;
    // Check with 30 digits of each number: equal values differ by at most one last unit.
    const long = (x) => BigInt(x.I + x.wide(30)), gap = long(A) - long(B);
    if ((gap <= 1n && gap >= -1n) !== answer) throw new Error("thirty digits disagree");
    const M = 7, ea = A.wide(M), eb = B.wide(M), diff = A.I !== B.I ? -1 : [...ea].findIndex((c, i) => c !== eb[i]), alike = A.I === B.I && diff < 0, frac = (x) => `${x.p}/${x.q}`, bl = [A, B].find((x) => x.b) || A;

    push(0, ["Hai số thập phân", "Two decimals"], [`Đề cho <b>${s}</b> và <b>${t}</b>. Phần trong ngoặc là <b>đoạn lặp mãi mãi</b>.`, `We are given <b>${s}</b> and <b>${t}</b>. The part in brackets <b>repeats forever</b>.`]);
    push(0, ["Có cùng một giá trị không?", "Are they the same value?"], bl.b ? [`Viết dài ra, ${bl.v} là <b>${bl.I}.${bl.wide(M)}…</b> Hỏi hai số có bằng nhau hay không.`, `Written out, ${bl.v} is <b>${bl.I}.${bl.wide(M)}…</b> Decide whether the two numbers are equal.`] : ["Ở đây cả hai đều không có đoạn lặp. Hỏi chúng <b>có bằng nhau hay không</b>.", "Neither has a repeating part here. Decide whether they are <b>equal</b>."], { long: true });
    push(1, ["So hai chuỗi?", "Compare the strings?"], s === t ? ["Lần này hai chuỗi giống hệt nhau. Nhưng cùng một số có <b>nhiều cách viết</b>, như 1 và 1.0.", "Here the strings are identical. But one number has <b>many spellings</b>, such as 1 and 1.0."] : [`“${s}” và “${t}” khác nhau, nhưng cùng một số có thể có <b>nhiều cách viết</b>. Chuỗi khác chưa nói lên gì.`, `“${s}” and “${t}” differ, yet one number can have <b>many spellings</b>. Different strings prove nothing.`]);
    push(1, ["So từng chữ số viết dài?", "Compare the long digits?"], alike ? [`Lần này ${M} chữ số đầu giống nhau. Nhưng cách này <b>hỏng với đoạn lặp 9</b>: 0.(9) = 1 mà chữ số nào cũng khác.`, `This time the first ${M} digits match. But it <b>breaks when 9 repeats</b>: 0.(9) = 1, and every digit differs.`] : answer ? [`Các chữ số <b>khác nhau</b>, vậy mà hai số lại bằng nhau. Đoạn lặp 9 luôn có một cách viết khác.`, `The digits <b>differ</b>, and yet the two numbers are equal. A repeating 9 always has a second spelling.`] : ["Lần này chữ số khác và hai số khác thật. Nhưng 0.4(9) và 0.5 cũng khác chữ số mà <b>lại bằng nhau</b>.", "Here the digits differ and so do the numbers. But 0.4(9) and 0.5 differ in digits and are <b>still equal</b>."], { long: true, diff: alike ? undefined : Math.max(diff, 0), first: A.I !== B.I });
    push(2, ["Đổi ra phân số tối giản", "Turn both into reduced fractions"], ["Mỗi số chỉ có <b>một phân số tối giản</b>. Khó ở phần đuôi vô hạn, nên ta tìm cách làm nó triệt tiêu.", "Each number has <b>exactly one reduced fraction</b>. The endless tail is the hard part, so we make it cancel."], { lines: [0] });
    const done = [];
    for (const x of [A, B]) {
      const n = x.name, m0 = 10 ** x.a, m1 = 10 ** (x.a + x.b), base = { on: n, done: [...done] };
      push(2, [`${n} = ${x.v}: tách phần`, `${n} = ${x.v}: split it`], x.b ? [`Phần nguyên ${x.I}, ${x.a ? `phần không lặp ${x.N}` : "không có phần không lặp"}, <b>đoạn lặp ${x.R}</b>.`, `Whole part ${x.I}, ${x.a ? `fixed digits ${x.N}` : "no fixed digits"}, <b>repeating block ${x.R}</b>.`] : [`Phần nguyên ${x.I}, ${x.a ? `phần thập phân ${x.N}` : "không có phần thập phân"} và <b>không có đoạn lặp</b>.`, `Whole part ${x.I}, ${x.a ? `decimals ${x.N}` : "no decimals"} and <b>no repeating block</b>.`], { ...base, lines: [1, 2] });
      if (x.b) {
        push(2, ["Đưa dấu chấm tới sát đoạn lặp", "Move the point up to the block"], [`${x.a ? `Nhân ${m0}` : "Dấu chấm đã nằm sẵn ở đó"}: bên trái dấu chấm là ${x.small}, bên phải <b>chỉ còn đoạn lặp</b>.`, `${x.a ? `Multiply by ${m0}` : "The point is already there"}: ${x.small} on the left, and <b>only the repeating block</b> on the right.`], { ...base, rows: 1, lines: [3] });
        push(2, ["Dời thêm đúng một đoạn lặp", "Move by one more block"], [`Nhân ${m1}: bên trái là ${x.big}, bên phải <b>vẫn là cái đuôi y hệt</b>.`, `Multiply by ${m1}: ${x.big} on the left, and <b>the very same tail</b> on the right.`], { ...base, rows: 2, lines: [5] });
        push(2, ["Trừ hai dòng", "Subtract the two rows"], [`Hai đuôi vô hạn <b>triệt tiêu</b>, còn ${m1 - m0} · ${n} = ${x.num}.`, `The endless tails <b>cancel</b>, leaving ${m1 - m0} · ${n} = ${x.num}.`], { ...base, rows: 3, lines: [6], calc: [{ t: `${m1} − ${m0} = ${m1 - m0}` }, { t: `${x.big} − ${x.small} = ${x.num}`, c: "g2" }] });
      } else push(2, ["Đưa dấu chấm về cuối", "Move the point to the end"], [`Không có đuôi vô hạn nên chỉ cần nhân ${m0}: <b>${m0} · ${n} = ${x.num}</b>.`, `With no endless tail, multiplying by ${m0} is enough: <b>${m0} · ${n} = ${x.num}</b>.`], { ...base, rows: 1, lines: [3, 4] });
      done.push(n);
      push(2, [`Rút gọn: ${n} = ${frac(x)}`, `Reduce: ${n} = ${frac(x)}`], x.k > 1 ? [`${x.num}/${x.den}, chia cả hai cho ước chung lớn nhất ${x.k}, được <b>${frac(x)}</b>.`, `${x.num}/${x.den}, both divided by their greatest common divisor ${x.k}, gives <b>${frac(x)}</b>.`] : [`${x.num}/${x.den} <b>đã tối giản</b>.`, `${x.num}/${x.den} is <b>already reduced</b>.`], { ...base, done: [...done], rows: x.b ? 3 : 1, frac: true, lines: [x.b ? 6 : 4] });
    }
    const end = { done, win: true };
    push(3, answer ? ["Kết quả: bằng nhau", "Result: equal"] : ["Kết quả: khác nhau", "Result: not equal"], answer ? [`Cả hai đều là <b>${frac(A)}</b>, nên trả về true.`, `Both are <b>${frac(A)}</b>, so return true.`] : [`<b>${frac(A)}</b> khác <b>${frac(B)}</b>, nên trả về false.`, `<b>${frac(A)}</b> is not <b>${frac(B)}</b>, so return false.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chuỗi chỉ dài vài ký tự, nên thời gian và bộ nhớ đều là <b>O(1)</b>. Mọi phép tính đều trên <b>số nguyên</b>, không lo sai số.", "Each string is only a few characters long, so time and memory are <b>O(1)</b>. All arithmetic uses <b>whole numbers</b>, so there is no rounding error."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp cái đuôi lặp vô hạn, hãy <b>dời nó đi đúng một vòng rồi trừ</b>. Đuôi khớp với chính nó và biến mất.", "Facing an endless repeating tail, <b>shift it by one full block and subtract</b>. The tail matches itself and disappears."], end);
    return { answer, steps, A, B, M };
  },

  draw(st, g, { A, B, M }) {
    const { W } = g, side = W > 640, half = side ? 250 : 158, L = W / 2 - half, E = W / 2 + half, cw = side ? 28 : 19, h = 32;
    g.text("floor", 0, 268, "");
    [A, B].forEach((x, r) => {
      const y = 22 + r * 46, k = x.name, off = st.on && st.on !== k, chars = [];
      const add = (str, col, part) => [...str].forEach((c) => chars.push([c, col, part]));
      add(x.I, "g0"); if (x.v.includes(".")) add(".", null);
      if (st.long) { if (!x.v.includes(".")) add(".", null); add(x.wide(M), null, "long"); add("…", null); } else { add(x.N, "g1"); if (x.b) { add("(", null); add(x.R, "g3"); add(")", null); } }
      g.text("n" + k, L, y, `${k} =`, { a: "start", size: 17, bold: true, c: off ? "soft" : "ink" });
      let px = L + (side ? 60 : 38), d = 0;
      chars.forEach(([c, col, part], i) => {
        const thin = ".()".includes(c), w = thin ? cw * .5 : cw;
        if (thin || c === "…") g.text(`p${k}${i}${c}`, px + w / 2, y, c, { size: 18, bold: true, dim: off ? .4 : undefined });
        else {
          let color = col || "ink"; if (part) { color = d < x.a ? "g1" : x.b ? "g3" : "line"; }
          const bad = st.diff !== undefined && (part ? !st.first && d >= st.diff && (A.wide(M)[d] !== B.wide(M)[d]) : st.first);
          if (part) d++;
          g.box(`c${k}${i}`, px + w / 2, y, w - 2, h, { t: c, size: 17, bold: true, r: 4, c: bad ? "red" : color, fill: "tint", on: bad, dim: off ? .4 : undefined });
        }
        px += w;
      });
      if (st.done?.includes(k)) g.box("f" + k, E - (side ? 60 : 50), y, side ? 120 : 84, h, { t: `${x.p}/${x.q}`, size: `${x.p}/${x.q}`.length > 8 ? 13 : 17, bold: true, c: st.win ? A.p === B.p && A.q === B.q ? "g2" : "red" : "g2", fill: "tint", on: !!st.win || st.on === k, pop: st.frac && st.on === k });
    });
    if (!st.rows) return;
    const x = st.on === "s" ? A : B, n = x.name, m0 = 10 ** x.a, m1 = 10 ** (x.a + x.b), dot = W / 2 + (side ? 20 : 8), T = side ? 6 : 5, gone = st.rows === 3;
    const row = (key, y, mult, left, tail, col) => {
      g.text(key + "m", L, y, `${mult} · ${n}`, { a: "start", size: 15, bold: true, c: col });
      [...left].forEach((c, i) => g.box(`${key}l${left.length - i}`, dot - (left.length - i) * cw + cw / 2 - 5, y, cw - 2, h, { t: c, size: 17, bold: true, r: 4, c: col, fill: "tint" }));
      if (tail) { g.text(key + "d", dot, y, ".", { size: 20, bold: true, dim: gone ? .4 : undefined }); [...tail].forEach((c, i) => g.box(`${key}t${i}`, dot + 5 + i * cw + cw / 2, y, cw - 2, h, { t: c, size: 17, bold: true, r: 4, c: "g3", fill: "tint", dim: gone ? .35 : undefined })); g.text(key + "e", dot + 5 + T * cw + 10, y, "…", { size: 18, dim: gone ? .4 : undefined }); }
    };
    const tail = x.tail(T);
    if (st.rows > 1) row("big", 128, m1, String(x.big), tail, "g0");
    row("sm", x.b ? 168 : 128, m0, String(x.small), tail, x.b ? "g1" : "g2");
    if (gone) {
      g.text("minus", dot - 5 - Math.max(String(x.big).length, 1) * cw - 12, 168, "−", { size: 20, bold: true });
      [128, 168].forEach((y, i) => g.line("cut" + i, dot + 3, y, dot + 5 + T * cw + 20, y, { c: "red", w: 2.5, layer: 2 }));
      g.line("rule", L, 191, E, 191, { c: "ink", w: 1.5 });
      row("res", 214, m1 - m0, String(x.num), "", "g2");
    }
    if (st.frac) g.text("fr", W / 2, x.b ? 254 : 178, `${n} = ${x.num}/${x.den}${x.k > 1 ? ` = ${x.p}/${x.q}` : ""}`, { size: 19, bold: true, c: "g2" });
  },
};
