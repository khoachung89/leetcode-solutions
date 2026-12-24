const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4105, Repeated String Match II. Two endlessly repeated strings are laid on top of each other. Only a few starting places differ, and one common period decides everything after it. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aab", "abaaba", 5, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcd", "cdab", 2, 1] },
    no: { name: ["Không có", "Not inside"], input: ["abc", "bc", 2, 3] },
    huge: { name: ["Một tỉ lần", "A billion times"], input: ["ab", "ba", 1000000000, 1000000000] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), la = 2 + R(3), a = Array.from({ length: la }, () => "ab"[R(2)]).join(""), s = R(la), turn = (a + a).slice(s, s + la);
    const b = R(3) ? (R(2) ? turn : turn + turn) : Array.from({ length: 2 + R(2) }, () => "ab"[R(2)]).join("");
    return [a, b, 2 + R(5), 1 + R(3)];
  },
  code: [
    "length = len(b) * y",
    ["check = min(length, lcm(la, lb))   # một chu kỳ chung", "check = min(length, lcm(la, lb))   # one common period"],
    ["for o in range(la):                # chỉ thử la chỗ", "for o in range(la):                # only la places"],
    ["    if o + length > la * x: break  # lòi ra ngoài", "    if o + length > la * x: break  # sticks out"],
    "    if all(b[i % lb] == a[(o + i) % la]",
    "           for i in range(check)):",
    "        return True",
    "return False",
  ],

  record([a, b, x, y]) {
    const la = a.length, lb = b.length, len = lb * y, total = la * x, gcd = (p, q) => q ? gcd(q, p % q) : p, lcm = la * lb / gcd(la, lb), check = Math.min(len, lcm), steps = [], N = (v) => [v.toLocaleString("de-DE"), v.toLocaleString("en-US")];
    const cells = Math.min(16, Math.max(total, len)), tries = [];
    let answer = false;
    for (let o = 0; o < la; o++) {
      if (o + len > total) { tries.push({ o, out: true }); break; }
      let i = 0;
      while (i < check && b[i % lb] === a[(o + i) % la]) i++;
      tries.push({ o, i, ok: i === check });
      if (i === check) { answer = true; break; }
    }
    if (total <= 5000 && a.repeat(x).includes(b.repeat(y)) !== answer) throw new Error("one period differs from the full strings");
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 40) steps.push({ part, title, text, ...extra }); }, [T, U] = [N(total), N(len)], [X, Y] = [N(x), N(y)], hit = tries.find((e) => e.ok);
    const end = hit ? { o: hit.o, good: true, seen: check } : { o: tries[0].out ? 0 : tries[0].o, seen: 0 };

    push(0, ["Hai chuỗi lặp đi lặp lại", "Two strings, repeated"], [`Hàng trên là “${a}” viết <b>${X[0]}</b> lần, dài ${T[0]}. Hàng dưới là “${b}” viết <b>${Y[0]}</b> lần, dài ${U[0]}. Mỗi màu là một lần lặp.`, `The top row is “${a}” written <b>${X[1]}</b> time${x === 1 ? "" : "s"}, length ${T[1]}. The bottom row is “${b}” written <b>${Y[1]}</b> time${y === 1 ? "" : "s"}, length ${U[1]}. Each colour is one copy.`], { o: 0, seen: 0 });
    push(0, ["Hàng dưới có nằm trong hàng trên?", "Does the bottom fit inside the top?"], answer ? [`Trượt hàng dưới tìm chỗ khớp từng chữ. Ở đây khớp khi bắt đầu từ vị trí <b>${hit.o}</b>, nên trả về <b>true</b>.`, `Slide the bottom row to find a place where every letter matches. Here it fits from position <b>${hit.o}</b>, so the answer is <b>true</b>.`] : ["Trượt hàng dưới tìm chỗ khớp từng chữ. Ở đây không có chỗ nào, nên trả về <b>false</b>.", "Slide the bottom row to find a place where every letter matches. Here there is none, so the answer is <b>false</b>."], end);
    push(1, ["Viết hẳn hai chuỗi ra rồi tìm?", "Write both strings out and search?"], ["Mỗi chuỗi dài tới 100 chữ, lặp tới một tỉ lần: <b>100 tỉ</b> chữ. Không bộ nhớ nào chứa nổi.", "Each string has up to 100 letters and is repeated up to a billion times: <b>100 billion</b> letters. That does not fit in memory."], { o: 0, seen: 0 });
    push(2, [`Chỉ có ${la} chỗ bắt đầu đáng thử`, `Only ${la} starting place${la === 1 ? "" : "s"} matter`], [`Lùi hàng dưới đúng một bản “${a}”, tức ${la} ô, thì các chữ phía trên <b>y hệt như cũ</b>. Nên chỗ nào khớp cũng lùi được về một chỗ <b>nhỏ hơn ${la}</b>.`, `Move the bottom row back by one copy of “${a}”, ${la} place${la === 1 ? "" : "s"}, and the letters above are <b>exactly the same</b>. So any fit can be moved back to a start <b>below ${la}</b>.`], { o: la, back: true, seen: 0, lines: [2] });
    push(2, [`Chỉ cần so ${N(check)[0]} chữ`, `Comparing ${N(check)[1]} letter${check === 1 ? "" : "s"} is enough`], lcm <= len ? [`Hàng trên lặp sau ${la} ô, hàng dưới lặp sau ${lb} ô, nên cặp chữ trên dưới lặp lại sau <b>${lcm}</b> ô, bội chung nhỏ nhất. Khớp ${lcm} ô đầu là khớp mãi mãi.`, `The top repeats every ${la}, the bottom every ${lb}, so the pairs repeat every <b>${lcm}</b>, the least common multiple. If the first ${lcm} match, everything matches.`] : [`Cặp chữ trên dưới lặp lại sau ${lcm} ô, bội chung nhỏ nhất của ${la} và ${lb}. Hàng dưới còn ngắn hơn thế, nên so hết <b>${len}</b> chữ của nó.`, `The pairs repeat every ${lcm}, the least common multiple of ${la} and ${lb}. The bottom row is shorter than that, so compare all <b>${len}</b> of its letters.`], { o: 0, span: check, seen: 0, lines: [0, 1] });
    for (const e of tries) {
      const at = N(e.o + len);
      if (e.out) push(2, [`Bắt đầu ở ${e.o}: lòi ra ngoài`, `Start at ${e.o}: it sticks out`], [`Cần tới ô ${at[0]}, mà hàng trên chỉ dài ${T[0]}. Bắt đầu muộn hơn càng lòi thêm, nên <b>dừng</b>.`, `It would reach length ${at[1]}, but the top row has only ${T[1]}. Later starts stick out even more, so <b>stop</b>.`], { o: e.o, seen: 0, out: true, lines: [2, 3, 7] });
      else if (e.ok) push(2, [`Bắt đầu ở ${e.o}: khớp hết`, `Start at ${e.o}: it all matches`], len > check ? [`${N(check)[0]} chữ đầu đều khớp. Phần sau chỉ là lặp lại nên <b>khỏi xem</b>. Trả về true.`, `The first ${N(check)[1]} letters match. The rest only repeats them, so <b>no need to look</b>. Return true.`] : [`Cả ${N(check)[0]} chữ đều khớp. Trả về true.`, `All ${N(check)[1]} letters match. Return true.`], { o: e.o, seen: check, good: true, lines: [4, 5, 6] });
      else push(2, [`Bắt đầu ở ${e.o}: lệch`, `Start at ${e.o}: mismatch`], [`${e.i ? `Khớp ${e.i} chữ, rồi` : "Ngay chữ đầu,"} trên là <b>${a[(e.o + e.i) % la]}</b> mà dưới là <b>${b[e.i % lb]}</b>. Thử chỗ kế tiếp.`, `${e.i ? `${e.i} letter${e.i === 1 ? "" : "s"} match${e.i === 1 ? "es" : ""}, then` : "At the very first letter,"} the top has <b>${a[(e.o + e.i) % la]}</b> and the bottom has <b>${b[e.i % lb]}</b>. Try the next place.`], { o: e.o, seen: e.i, bad: e.i, lines: [2, 4, 5] });
    }
    if (!answer && !tries[tries.length - 1].out) push(2, [`Hết ${la} chỗ để thử`, `All ${la} place${la === 1 ? "" : "s"} tried`], ["Không chỗ nào khớp. Các chỗ xa hơn chỉ lặp lại những gì đã thấy, nên trả về <b>false</b>.", "None matched. Starting further along only repeats what we have seen, so return <b>false</b>."], { o: la - 1, seen: 0, lines: [7] });
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], answer ? [`Hàng dưới nằm gọn trong hàng trên, bắt đầu từ vị trí <b>${hit.o}</b>.`, `The bottom row fits inside the top row, starting at position <b>${hit.o}</b>.`] : ["Không có chỗ nào đặt vừa hàng dưới.", "There is no place where the bottom row fits."], end);
    push(3, ["Chi phí", "Cost"], ["Tối đa 100 chỗ bắt đầu, mỗi chỗ so nhiều nhất 9.900 chữ: thời gian <b>O(|a| · lcm(|a|, |b|))</b>, khoảng một triệu bước. Bộ nhớ <b>O(1)</b>.", "At most 100 starts, each comparing up to 9,900 letters: <b>O(|a| · lcm(|a|, |b|))</b> time, about a million steps. <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thứ gì lặp lại thì chỉ cần xem <b>một chu kỳ</b>. Hai thứ lặp cùng lúc thì xem một <b>bội chung nhỏ nhất</b>, dù độ dài thật là hàng tỉ.", "For something that repeats, look at <b>one period</b>. For two repeating things together, look at one <b>least common multiple</b>, even if the real length is in the billions."], end);
    return { a, b, la, lb, len, total, check, cells, answer, steps };
  },

  draw(st, g, { a, b, la, lb, len, total, cells }) {
    const { W } = g, side = W >= 640, pad = side ? 40 : 20, view = cells, c = Math.min(side ? 58 : 44, (W - 2 * pad) / Math.max(view, 6)), h = Math.max(28, Math.min(c - 4, 42)), x0 = W / 2 - view * c / 2, X = (i) => x0 + (i + .5) * c, gap = c > 30 ? 6 : 3, size = Math.max(11, Math.min(20, c * .56)), y0 = 34 + h / 2, y1 = y0 + h + 22;
    g.text("la", x0 - 8, y0, "a", { a: "end", size: 17, bold: true, c: "g0" });
    g.text("lb", x0 - 8, y1, "b", { a: "end", size: 17, bold: true, c: "g3" });
    for (let i = 0; i < view; i++) {
      if (i < total) {
        g.box("a" + i, X(i), y0, c - gap, h, { t: a[i % la], size, c: Math.floor(i / la) % 2 ? "g4" : "g0", fill: "tint", r: 5 });
        g.text("i" + i, X(i), 14, i < la || side ? i : "", { size: 13, bold: i === st.o, c: i === st.o ? "red" : "soft" });
      }
      const q = i - st.o;
      if (q >= 0 && q < len) {
        const ok = q < st.seen, bad = st.bad === q, over = i >= total;
        g.box("b" + q, X(i), y1, c - gap, h, { t: b[q % lb], size, c: bad || over ? "red" : ok ? "g2" : Math.floor(q / lb) % 2 ? "g1" : "g3", fill: bad || ok ? "solid" : "tint", on: bad, dash: over, r: 5, dim: (st.bad !== undefined && q > st.bad || st.good && q >= st.seen) && .4 });
      }
      if (st.back && i < Math.min(len, view)) g.box("g" + i, X(i), y1 + h + 10, c - gap, h, { t: b[i % lb], size, c: Math.floor(i / lb) % 2 ? "g1" : "g3", fill: "none", dash: true, r: 5 });
    }
    const y2 = y1 + h / 2 + 16;
    if (view < total) g.text("ma", x0 + view * c + 4, y0, "…", { a: "start", size: 17 });
    if (view < st.o + len) g.text("mb", x0 + view * c + 4, y1, "…", { a: "start", size: 17 });
    if (st.span) { const e = Math.min(st.span, view); g.line("sp", x0 + 2, y2, x0 + e * c - 2, y2, { c: "g2", w: 4 }); g.text("spt", Math.max(64, x0 + e * c / 2), y2 + 18, ["một chu kỳ chung", "one common period"], { size: 14, bold: true, c: "g2" }); }
    const y3 = y1 + h * 1.5 + 32;
    g.text("cap", W / 2, y3, st.back ? ["nét đứt: lùi lại một bản sao, chữ phía trên vẫn vậy", "dashed: one copy back, same letters above"] : st.out ? ["nét đứt đỏ: phần lòi ra ngoài", "red dashed: the part that sticks out"] : st.good ? ["xanh đậm: các chữ đã so và khớp", "green: letters compared and equal"] : st.bad !== undefined ? ["đỏ: chỗ lệch đầu tiên", "red: the first mismatch"] : "", { size: side ? 14 : 13, c: st.good ? "g2" : st.back ? "soft" : "red" });
    g.text("floor", 0, y3 + 2, "");
  },
};
