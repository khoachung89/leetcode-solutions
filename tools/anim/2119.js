const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2119, A Number After a Double Reversal. The first reversal throws away exactly the zeros at the end of the number and nothing brings them back, so only the last digit has to be checked. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of up to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1800] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [526] },
    ex1: { name: ["Số 0", "Zero"], input: [0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 1) ? r(1, 999) * 10 ** r(1, 3) : r(1, 999999)];
  },
  code: [
    "if num == 0:",
    "    return True",
    "return num % 10 != 0",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = String(N), rev = [...a].reverse().join(""), b = String(Number(rev)), c = String(Number([...b].reverse().join(""))), z = rev.length - b.length, answer = N === 0 || N % 10 !== 0, last = N % 10;
    if (answer !== (c === a)) throw new Error("recorded run differs from two real reversals");
    push(0, ["Đảo ngược hai lần, có về số cũ?", "Reverse twice: the same number again?"], ["Đảo thứ tự các chữ số, số 0 ở đầu thì <b>bỏ đi</b>. Rồi đảo thêm một lần nữa.", "Reverse the digits and <b>drop</b> any leading zeros. Then reverse once more."], { s: 1 });
    push(0, answer ? [`Vẫn là ${num(N)}: true`, `Still ${numE(N)}: true`] : [`Còn ${num(+c)}, không phải ${num(N)}: false`, `Now ${numE(+c)}, not ${numE(N)}: false`], answer ? ["Hai lần đảo đưa về đúng số ban đầu.", "Two reversals bring the original number back."] : ["Hai lần đảo <b>không</b> đưa về số ban đầu.", "Two reversals do <b>not</b> bring the original number back."], { s: 1 });
    push(1, ["Đảo hai lần thì tất nhiên về chỗ cũ?", "Surely two reversals cancel out?"], ["Với chữ viết thì đúng. Nhưng đây là <b>số</b>, mà số thì không giữ số 0 ở đầu. Thử làm thật xem.", "For text, yes. But this is a <b>number</b>, and a number keeps no leading zeros. Let us really do it."], { s: 1 });
    push(1, [`Đảo lần 1: ${rev}`, `First reversal: ${rev}`], a.length > 1 ? ["Chữ số cuối ra đứng đầu.", "The last digit comes to the front."] : ["Chỉ có một chữ số nên không đổi gì.", "There is only one digit, so nothing changes."], { s: 2 });
    push(1, z ? [`Bỏ ${z} số 0 ở đầu: còn ${b}`, `Drop ${z} leading zero${es(z)}: ${b} is left`] : ["Không có số 0 nào để bỏ", "There is no zero to drop"], z ? ["Chỗ này <b>mất thông tin</b>: từ đây không ai biết đã từng có mấy số 0.", "This is where <b>information is lost</b>: nobody can tell any more how many zeros there were."] : [N === 0 ? "Số 0 đứng một mình vẫn là số 0, không bị bỏ." : "Chữ số đứng đầu khác 0 nên giữ được <b>mọi chữ số</b>.", N === 0 ? "A lone 0 is the number itself, so it stays." : "The front digit is not 0, so <b>every digit</b> survives."], { s: 2, cut: true });
    push(1, [`Đảo lần 2: ${c}`, `Second reversal: ${c}`], answer ? ["Giống hệt số ban đầu.", "Exactly the original number."] : [`Đáng lẽ phải là ${num(N)}. Các số 0 <b>không quay lại</b>.`, `It should have been ${numE(N)}. The zeros <b>do not come back</b>.`], { s: 3, cut: true });
    push(1, ["Chỉ số 0 ở cuối mới bị mất", "Only zeros at the end get lost"], ["Số 0 bị bỏ ở đầu chính là số 0 <b>ở cuối</b> số ban đầu. Vậy chỉ cần nhìn <b>chữ số cuối</b>, không phải đảo gì cả.", "A zero dropped at the front was a zero <b>at the end</b> of the original. So just look at the <b>last digit</b>; nothing needs reversing."], { s: 1, tail: true });
    push(2, N === 0 ? ["Đúng là số 0: trả về true", "It is 0: return true"] : [`${num(N)} khác 0, xem tiếp`, `${numE(N)} is not 0, go on`], N === 0 ? ["Số 0 là <b>ngoại lệ</b>: tận cùng bằng 0 nhưng đảo mấy lần vẫn là 0.", "Zero is the <b>exception</b>: it ends in 0, yet it stays 0 however often it is reversed."] : ["Riêng số 0 tận cùng bằng 0 mà không mất gì, nên phải hỏi trước.", "Only the number 0 ends in 0 and loses nothing, so it is asked about first."], { s: 1, zero: true, lines: N === 0 ? [0, 1] : [0] });
    if (N !== 0) {
      push(2, [`Chữ số cuối: ${num(N)} mod 10 = ${last}`, `Last digit: ${numE(N)} mod 10 = ${last}`], ["Chia cho 10 lấy phần dư là ra chữ số cuối.", "The remainder after dividing by 10 is the last digit."], { s: 1, look: true, lines: [2] });
      push(2, last ? [`${last} khác 0: không mất gì`, `${last} is not 0: nothing gets lost`] : ["Tận cùng là 0: sẽ bị mất", "It ends in 0: that gets lost"], last ? ["Sau khi đảo, chữ số này đứng đầu nên không có gì bị bỏ: <b>true</b>.", "After the reversal this digit is in front, so nothing is dropped: <b>true</b>."] : ["Sau khi đảo nó đứng đầu và bị bỏ: <b>false</b>.", "After the reversal it is in front and gets dropped: <b>false</b>."], { s: 1, look: true, v: true, lines: [2] });
    }
    end(answer ? [`${num(N)} giữ nguyên sau hai lần đảo: <b>true</b>.`, `${numE(N)} survives two reversals: <b>true</b>.`] : [`${num(N)} chỉ còn ${num(+c)}: <b>false</b>.`, `${numE(N)} shrinks to ${numE(+c)}: <b>false</b>.`], ["Một phép chia lấy dư: <b>O(1)</b>.", "One remainder: <b>O(1)</b>."], ["Trước khi mô phỏng, hãy hỏi: <b>phép biến đổi này làm mất thông tin ở đâu?</b>", "Before simulating, ask: <b>where does this step lose information?</b>"], { s: 3, cut: true, lines: [N === 0 ? 1 : 2] });
    return { answer, steps, a, rev, b, c, z };
  },

  draw(st, g, { a, rev, b, c, z, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const o = { idx: false, max: 44, h: 38, size: 20 }, n = a.length, end0 = (i) => i >= n - z;
    note("l1", ["số ban đầu", "the number given"], { size: 13.5 });
    cells("a", [...a], (v, i) => (st.tail ? (end0(i) ? "red#" : "g0") : st.look && i === n - 1 ? (st.v ? (answer ? "g2#" : "red#") : "g1#") : st.zero ? "g1" : "g0"), o);
    if (st.s >= 2) { y += 6; note("l2", ["đảo lần 1", "first reversal"], { size: 13.5 }); cells("b", [...rev], (v, i) => (st.cut ? (i < z ? "red~" : "g3") : "g3"), o); }
    if (st.s >= 3) { y += 6; note("l3", ["đảo lần 2", "second reversal"], { size: 13.5 }); cells("c", [...c], () => (answer ? "g2" : "red"), o); }
    if (st.done) { y += 4; ans(String(answer)); }
    g.text("floor", 0, y, "");
  },
};
