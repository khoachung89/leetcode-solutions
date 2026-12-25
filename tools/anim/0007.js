const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 7, Reverse Integer. Digits drop one at a time from the ones place of x into the ones place of the result, and before each push the result is compared with a limit so that it never leaves the 32-bit range. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [-1230] },
    over: { name: ["Tràn 32 bit", "Too big for 32 bits"], input: [1534236469] },
    edge: { name: ["Sát giới hạn", "Right at the limit"], input: [1463847412] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 9), v = Math.min(2147483647, Math.floor((.1 + Math.random() * .9) * 10 ** n));
    return [Math.random() < .4 ? -v : v];
  },
  code: [
    "sign = -1 if x < 0 else 1",
    "x = abs(x); result = 0",
    "while x:",
    "    digit = x % 10",
    "    x //= 10",
    "    if result > INT_MAX // 10 or \\",
    "       (result == INT_MAX // 10 and digit > 7):",
    "        return 0",
    "    result = result * 10 + digit",
    "return sign * result",
  ],

  record([input]) {
    const MAX = 2147483647, TEN = 214748364, sign = input < 0 ? -1 : 1, d = String(Math.abs(input)), n = d.length, minus = sign < 0 ? "-" : "", steps = [];
    const true_ = Number([...d].reverse().join("")), fits = true_ <= MAX, want = fits ? sign * true_ : 0;
    let left = n, taken = 0, result = 0, x = Math.abs(input);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, left, taken, mid: null, sign: minus, ...extra });
    const all = { left: 0, taken: n };

    push(0, ["Viết ngược các chữ số", "Write the digits backwards"], [`Cho x = <b>${input}</b>. Đảo thứ tự các chữ số, giữ nguyên dấu.`, `Given x = <b>${input}</b>, reverse the order of its digits and keep its sign.`]);
    push(0, fits ? [`Đáp án: ${want}`, `The answer: ${want}`] : ["Không vừa thì trả về 0", "If it does not fit, return 0"], fits ? [`${input} thành <b>${want}</b>. ${n > 1 && d[n - 1] === "0" ? "Số 0 ở đầu biến mất. " : ""}Nếu kết quả không vừa số nguyên 32 bit thì phải trả về 0.`, `${input} becomes <b>${want}</b>. ${n > 1 && d[n - 1] === "0" ? "Zeros at the front vanish. " : ""}If the result does not fit in a 32-bit integer, we must return 0.`]
      : [`Đảo lại được ${minus}${true_}, nhưng số nguyên 32 bit chỉ tới <b>${MAX}</b>. Vậy đáp án là <b>0</b>.`, `Reversed it is ${minus}${true_}, but a 32-bit integer only reaches <b>${MAX}</b>. So the answer is <b>0</b>.`], { ...all, limit: fits ? null : "full", bad: !fits });

    // An input that overflows, to show the trap: this one if it does, otherwise a fixed example.
    const bad = fits ? 9646324351 : true_, from = fits ? 1534236469 : Math.abs(input), wrap = Number(BigInt.asIntN(32, BigInt(bad)));
    push(1, ["Cách dễ nghĩ: đảo xong rồi kiểm tra", "The obvious way: reverse, then check"], [`Thử với x = ${from}: đảo lại là <b>${bad}</b>, lớn hơn INT_MAX. Cứ tính xong rồi so với giới hạn, được không?`, `Take x = ${from}: reversed it is <b>${bad}</b>, more than INT_MAX. Can we just compute it, then compare with the limit?`], { demo: [null, bad], limit: "full" });
    push(1, ["Lúc đó thì đã quá muộn", "By then it is too late"], [`Biến 32 bit không giữ nổi ${bad}. Nhiều ngôn ngữ âm thầm giữ lại <b>${wrap}</b>, trông như một số bình thường, nên kiểm tra sau không phát hiện được.`, `A 32-bit variable cannot hold ${bad}. Many languages silently keep <b>${wrap}</b>, which looks like a normal number, so a later check misses it.`], { demo: [wrap, bad], limit: "full" });

    push(2, ["Lấy ra và đẩy vào ở hàng đơn vị", "Pop and push at the ones place"], ["<b>x % 10</b> lấy chữ số cuối của x. <b>result × 10 + digit</b> dời result sang trái một chỗ rồi đặt chữ số đó vào hàng đơn vị.", "<b>x % 10</b> takes the last digit of x. <b>result × 10 + digit</b> shifts the result one place left, then puts that digit in the ones place."], { band: true, sign: "", away: minus, lines: [0, 1] });
    push(2, ["Kiểm tra trước khi đẩy", "Check before you push"], [`INT_MAX = 214748364<b>7</b>. Nối thêm chữ số chỉ an toàn khi result <b>nhỏ hơn 214748364</b>, hoặc bằng đúng số đó và chữ số không quá 7.`, `INT_MAX = 214748364<b>7</b>. Adding a digit is safe only if result is <b>below 214748364</b>, or exactly that with a digit of at most 7.`], { band: true, sign: "", away: minus, limit: "ten", lines: [5, 6] });
    let out = null;
    while (x) {
      const digit = x % 10;
      x = Math.floor(x / 10); left--;
      const more = result > TEN, equal = result === TEN, stop = more || equal && digit > 7, at = { band: true, sign: "", away: minus, mid: left, limit: "ten" };
      const comp = more ? "&gt;" : equal ? "=" : "&lt;", calc = [{ t: `digit = <strong>${digit}</strong>`, c: "g1" }, { t: `${result} ${comp} ${TEN}`, c: stop ? "red" : "g2" }];
      if (stop) {
        push(2, ["Đẩy vào là tràn: trả về 0", "A push would overflow: return 0"], more ? [`${result} đã <b>lớn hơn</b> ${TEN}. Nhân 10 lên sẽ vượt INT_MAX, dù chữ số là gì. Dừng ngay, chưa hề tính số quá lớn đó.`, `${result} is already <b>more than</b> ${TEN}. Times 10 it passes INT_MAX whatever the digit is. Stop here, without ever computing the oversized number.`] : [`result đúng bằng ${TEN}, mà chữ số ${digit} &gt; 7, nên sẽ vượt INT_MAX.`, `result is exactly ${TEN} and the digit ${digit} &gt; 7, so it would pass INT_MAX.`], { ...at, stop: true, calc, lines: [3, 4, 5, 6, 7] });
        out = 0;
        break;
      }
      const long = result >= 100000000;
      push(2, [`Lấy ra chữ số ${digit}`, `Pop the digit ${digit}`], long ? [`Kiểm tra: ${result} ${comp} ${TEN}` + (equal ? `, và ${digit} ≤ 7. Vẫn an toàn.` : ". So từ trái sang, số của ta <b>nhỏ hơn</b>, nên an toàn."), `Check: ${result} ${comp} ${TEN}` + (equal ? ` and ${digit} ≤ 7. Still safe.` : ". Compared from the left, ours is <b>smaller</b>, so it is safe.")]
        : [`x còn lại ${x}. result = ${result} còn ít chữ số hơn giới hạn, nên chắc chắn an toàn.`, `x becomes ${x}. result = ${result} has fewer digits than the limit, so it is surely safe.`], { ...at, calc, lines: [2, 3, 4, 5, 6] });
      const was = result;
      result = result * 10 + digit; taken++;
      push(2, [`Đẩy ${digit} vào result`, `Push ${digit} onto the result`], result === 0 ? ["0 × 10 + 0 vẫn là <b>0</b>: số 0 đứng đầu tự biến mất.", "0 × 10 + 0 is still <b>0</b>: a leading zero vanishes by itself."] : [`${was} × 10 + ${digit} = <b>${result}</b>. ${was ? "Các chữ số cũ dời sang trái một chỗ." : "Chữ số đầu tiên đã vào chỗ."}`, `${was} × 10 + ${digit} = <b>${result}</b>. ${was ? `The old digit${was > 9 ? "s" : ""} moved one place left.` : "The first digit is in place."}`], { band: true, sign: "", away: minus, limit: "ten", fresh: left, lines: [8] });
    }
    if (out === null) {
      out = sign * result;
      push(2, sign < 0 ? ["Trả lại dấu trừ", "Put the minus sign back"] : ["x đã hết", "x is used up"], sign < 0 ? [`x đã về 0. Nhân với dấu đã cất: <b>${out}</b>.`, `x has reached 0. Multiply by the sign we set aside: <b>${out}</b>.`] : [`x đã về 0, dấu là dương. Trả về <b>${out}</b>.`, `x has reached 0 and the sign is plus. Return <b>${out}</b>.`], { lines: [2, 9] });
    }
    if (out !== want && !(out === 0 && want === 0)) throw new Error("recorded run differs from reversing the text");
    const end = fits ? all : { ...all, bad: true, limit: "full" };
    push(3, [`Đáp án: ${want}`, `Answer: ${want}`], fits ? [`${input} đảo thành <b>${want}</b>, vừa trong 32 bit.`, `${input} reversed is <b>${want}</b>, which fits in 32 bits.`] : [`${minus}${true_} không vừa 32 bit, nên trả về <b>0</b>. Ta biết điều đó mà không cần tạo ra số ấy.`, `${minus}${true_} does not fit in 32 bits, so we return <b>0</b>. We learned that without ever building the number.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ số một vòng lặp, nhiều nhất 10 vòng: thời gian <b>O(log |x|)</b>, bộ nhớ <b>O(1)</b>.", "One round per digit, at most 10 rounds: <b>O(log |x|)</b> time, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tránh tràn số, hãy <b>kiểm tra trước phép nhân</b>, bằng cách so với giới hạn đã chia 10. Kiểm tra sau thì số đã hỏng rồi.", "To avoid overflow, <b>check before you multiply</b> by comparing with the limit divided by 10. Afterwards the number is already spoiled."], end);
    return { d, n, answer: out, steps };
  },

  draw(st, g, { d, n }) {
    const { W } = g, p = Math.min(56, (W - 32) / 10), x0 = (W - p * 10 + 24) / 2 - 3, S = (k) => x0 + (9.5 - k) * p, h = Math.min(44, p * 1.15), left = x0 - 24, size = Math.min(24, p * .58);
    const Y = { x: 26 + h / 2, mid: 40 + h * 1.5 }; Y.res = Y.mid + h + 34; Y.lim = Y.res + h + 34;
    const tile = (key, k, y, t, o = {}) => g.box(key, S(k), y, p - 4, h, { t, size, ...o });
    const label = (key, y, words, c = "soft") => g.text(key, left, y - h / 2 - 11, words, { a: "start", c, size: 14, bold: c !== "soft" });
    // The first digit, from the left, where a 9-digit result and the limit differ.
    const res = st.limit === "ten" && st.taken === 9 ? [...d].reverse().slice(0, 9).join("") : null, diff = res ? [..."214748364"].findIndex((c, i) => c !== res[i]) : -1;
    if (st.band) {
      g.box("band", S(0), (Y.x + Y.res) / 2, p + 4, Y.res - Y.x + h + 12, { layer: 0, c: "g1", fill: "none", dash: true, edge: 2, r: 9 });
      g.text("bandt", S(0) - p / 2 - 10, Y.mid + (st.mid === null ? 0 : 10), st.mid === null ? ["hàng đơn vị", "ones place"] : [`digit = ${d[st.mid]}`, `digit = ${d[st.mid]}`], { a: "end", c: "g1", bold: true });
    }
    if (st.demo) {
      const row = (key, v, y, o) => [...String(Math.abs(v))].reverse().forEach((ch, k) => tile(key + k, k, y, ch, o));
      if (st.demo[0] !== null) {
        label("lw", Y.x, ["thứ còn lại trong biến 32 bit", "what the 32-bit variable keeps"], "g3");
        row("w", st.demo[0], Y.x, { c: "g3", fill: "tint", dash: true });
        if (st.demo[0] < 0) g.text("wm", S(String(Math.abs(st.demo[0])).length) + p * .3, Y.x, "-", { c: "g3", bold: true, size: 24 });
        g.line("wa", W / 2, Y.res - h / 2 - 26, W / 2, Y.x + h / 2 + 6, { arrow: true, c: "g3" });
      }
      label("lr", Y.res, ["số đã đảo", "the reversed number"], "red");
      row("r", st.demo[1], Y.res, { c: "red", fill: "tint" });
    } else {
      // Digits keep their key all the way: from x, through the ones place, into the result.
      const front = (() => { let k = 0; while (k < st.taken - 1 && d[n - 1 - k] === "0") k++; return k; })();
      if (st.left || st.part === 2) label("lx", Y.x, st.left ? (st.part ? ["x còn lại", "x, what is left"] : ["x", "x"]) : ["x = 0", "x = 0"], "g0");
      if (!(st.part === 0 && st.left)) label("lr", Y.res, ["result", "result"], st.bad ? "red" : "g2");
      if (st.taken === 0 && st.part === 2 || n === 1 && d === "0" && !st.left && !st.taken) tile("zero", 0, Y.res, "0", { c: "line", dash: true, ink: "soft" });
      for (let i = 0; i < n; i++) {
        const k = n - 1 - i, inRes = k < st.taken, lead = inRes && k < front;
        if (i < st.left) tile("d" + i, st.left - 1 - i, Y.x, d[i], { c: "g0", fill: "tint", on: st.band && i === st.left - 1 && st.mid === null });
        else if (st.mid === i) tile("d" + i, 0, Y.mid, d[i], { c: st.stop ? "red" : "g1", fill: "tint", on: true, pop: true });
        else if (inRes && (!lead || st.band)) tile("d" + i, st.taken - 1 - k, Y.res, d[i], { c: st.bad ? "red" : lead ? "line" : "g2", fill: lead ? "none" : "tint", dash: lead, dim: lead && .5, on: st.fresh === i || st.mid !== null && k === diff });
      }
      const m = st.left || st.taken - front;
      if (st.sign) g.text("sg", S(m) + p * .28, st.left ? Y.x : Y.res, "-", { c: "red", bold: true, size: 26 });
      if (st.away) g.text("sg", left + 8, Y.x, "-", { c: "red", bold: true, size: 26 }), S(st.left - 1) - p / 2 > left + 95 && g.text("sgt", left + 20, Y.x, ["cất dấu", "sign kept"], { a: "start", c: "red", size: 14 });
      if (st.bad) g.text("no", W / 2, Y.mid + 4, ["lớn hơn INT_MAX: không vừa", "more than INT_MAX: does not fit"], { c: "red", bold: true });
    }
    if (st.limit) {
      const ten = st.limit === "ten", v = ten ? "214748364" : "2147483647";
      label("ll", Y.lim, ten ? ["giới hạn trước khi đẩy: INT_MAX // 10", "limit before a push: INT_MAX // 10"] : ["INT_MAX, số 32 bit lớn nhất", "INT_MAX, the largest 32-bit integer"], "ink");
      [...v].reverse().forEach((c, k) => { const i = v.length - 1 - k, here = st.mid !== null && i === diff; tile("m" + (ten ? k + 1 : k), k, Y.lim, c, { c: here ? st.stop ? "red" : "g2" : "soft", on: here }); });
    }
    g.text("floor", 0, Y.lim + h / 2, "");
  },
};
