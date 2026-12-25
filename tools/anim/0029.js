const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 29, Divide Two Integers. The dividend is a long bar, and the divisor is doubled again and again until the biggest copy that still fits is cut off the bar. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a bit manipulation division visualizer.",
  samples: {
    main: { name: ["Ví dụ chính: 100 và 7", "Main example: 100 by 7"], input: [100, 7] },
    minus: { name: ["Khác dấu: −45 và 4", "Mixed signs: −45 by 4"], input: [-45, 4] },
    over: { name: ["Tràn 32 bit", "32-bit overflow"], input: [-2147483648, -1] },
  },
  random() {
    const sign = () => Math.random() < .35 ? -1 : 1;
    return [sign() * (10 + Math.floor(Math.random() * 111)), sign() * (2 + Math.floor(Math.random() * 8))];
  },
  code: [
    "if dividend == INT_MIN and divisor == -1: return INT_MAX",
    "negative = (dividend < 0) != (divisor < 0)",
    "a, b, q = -abs(dividend), -abs(divisor), 0",
    "while a <= b:",
    "    d, m = b, -1",
    "    while d >= HALF_MIN and d + d >= a:",
    "        d += d; m += m",
    "    a -= d; q += m",
    "return q if negative else -q",
  ],

  record([dividend, divisor]) {
    const MIN = -(2 ** 31), MAX = 2 ** 31 - 1, HALF = MIN / 2, steps = [], cuts = [];
    // Numbers are grouped the way each language writes them.
    const N = (v) => [".", ","].map((dot) => (v < 0 ? "−" : "") + String(Math.abs(v)).replace(/\B(?=(\d{3})+$)/g, dot));
    const A = Math.abs(dividend), B = Math.abs(divisor), exact = Math.trunc(dividend / divisor) + 0, over = dividend === MIN && divisor === -1, count = Math.trunc(A / B), left = A % B;
    const [av, ae] = N(dividend), [bv, be] = N(divisor), [Av, Ae] = N(A), [Bv, Be] = N(B), [cv, ce] = N(count), times = (k) => k === 1 ? "copy" : "copies";
    let a = -A, q = 0;
    const b = -B;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, rest: -a, cuts: cuts.map((x) => ({ ...x })), range: over, ...extra });
    const chips = () => [{ c: "g0", t: [`a = <strong>${N(a)[0]}</strong>`, `a = <strong>${N(a)[1]}</strong>`] }, { c: "g2", t: [`q = <strong>${N(q)[0]}</strong>`, `q = <strong>${N(q)[1]}</strong>`] }];

    push(0, ["Chia mà không được chia", "Divide without dividing"], [`Tính <b>${av} chia ${bv}</b>, lấy phần nguyên, nhưng <b>không được dùng</b> phép nhân, chia và chia lấy dư.`, `Compute <b>${ae} divided by ${be}</b>, whole part only, <b>without</b> multiplication, division or remainder.`]);
    push(0, over ? ["Kết quả vượt quá 32 bit", "The result does not fit in 32 bits"] : [`Ở đây đáp án là ${N(exact)[0]}`, `Here the answer is ${N(exact)[1]}`], over
      ? [`Đáng lẽ là ${N(count)[0]}, nhưng số 32 bit lớn nhất chỉ là <b>${N(MAX)[0]}</b>. Đề bảo khi đó trả về số lớn nhất này.`, `It should be ${N(count)[1]}, but the largest 32-bit number is only <b>${N(MAX)[1]}</b>. The task says to return that instead.`]
      : [`${Av} chứa được <b>${cv}</b> lần ${Bv}${left ? `, còn dư ${N(left)[0]} thì bỏ` : ", vừa khít"}.${exact < 0 ? " Hai số khác dấu nên kết quả <b>âm</b>." : " Làm tròn luôn về phía 0."}`, `${Ae} holds <b>${ce}</b> ${times(count)} of ${Be}${left ? `, and the ${N(left)[1]} left over is dropped` : ", with nothing left over"}.${exact < 0 ? " The signs differ, so the result is <b>negative</b>." : " We always round towards 0."}`], { goal: true });

    push(1, ["Trừ từng lần một?", "Subtract one copy at a time?"], over
      ? [`Trừ 1 mỗi lần thì phải trừ <b>hơn 2 tỉ lần</b>. Quá chậm.`, "Taking away 1 at a time means <b>over 2 billion</b> subtractions. Far too slow."]
      : [`${count ? `Phải trừ ${Bv} đúng <b>${cv}</b> lần.` : `Ở đây chưa trừ được lần nào.`} Nhưng với 2.147.483.647 chia 1 thì là <b>hơn 2 tỉ lần</b> trừ. Quá chậm.`, `${count ? `That takes <b>${ce}</b> subtraction${count === 1 ? "" : "s"} of ${Be}.` : "Here not even one is possible."} But 2,147,483,647 divided by 1 takes <b>over 2 billion</b>. Far too slow.`], { slices: count });
    push(1, ["Đổi sang số dương cũng nguy hiểm", "Going positive is risky too"], ["Trong 32 bit, <b>−2.147.483.648</b> không có số dương đối ứng, vì bên dương ít hơn một số. Vậy ta đổi cả hai số sang <b>âm</b>, luôn an toàn.", "In 32 bits <b>−2,147,483,648</b> has no positive twin, because the positive side is one shorter. So we turn both numbers <b>negative</b>, which is always safe."], { range: true, twin: true });

    if (over) {
      push(2, ["Trường hợp duy nhất bị tràn", "The only case that overflows"], ["Kết quả chỉ vượt giới hạn khi lấy <b>số nhỏ nhất chia cho −1</b>. Kiểm tra riêng ngay từ đầu.", "The result leaves the range only when the <b>smallest number is divided by −1</b>. Check for it first."], { lines: [0] });
      push(2, ["Trả về số lớn nhất", "Return the largest number"], [`Đúng là trường hợp này, nên trả về <b>${N(MAX)[0]}</b>, không cần chạy vòng lặp.`, `This is that case, so return <b>${N(MAX)[1]}</b> without running the loop.`], { clamp: true, lines: [0] });
      q = -MAX;
    } else {
      push(2, ["Nhân đôi để trừ thật nhiều một lúc", "Double up to subtract a lot at once"], [`${Bv} + ${Bv} được hai lần, cộng tiếp được bốn, tám lần… chỉ bằng phép <b>cộng</b>. Mỗi lượt, cắt khỏi thanh dài <b>bản lớn nhất còn vừa</b>.`, `${Be} + ${Be} makes two copies, doubling again makes four, then eight… using only <b>addition</b>. Each round, cut the <b>biggest one that still fits</b> off the long bar.`], { ladder: [{ m: 1, d: B }] });
      push(2, ["Làm việc với số âm", "Work with negative numbers"], [`a = ${N(a)[0]}, b = ${N(b)[0]}, thương q = 0. Hình vẽ theo <b>độ lớn</b>, còn trong code các số đều mang dấu trừ.`, `a = ${N(a)[1]}, b = ${N(b)[1]}, quotient q = 0. The picture shows <b>sizes</b>; in the code the numbers all carry a minus sign.`], { calc: chips(), lines: [1, 2] });
      let round = 0;
      while (a <= b) {
        let d = b, m = -1;
        const ladder = [{ m: 1, d: B }], first = !round++, slow = first && A / B < 64;
        const show = (title, text, lines) => push(2, title, text, { ladder: ladder.map((x) => ({ ...x })), calc: chips(), lines });
        if (slow) show([`Bắt đầu với một lần ${Bv}`, `Start with one copy of ${Be}`], [`${Bv} nằm vừa trong ${Av}. Thử nhân đôi xem còn vừa không.`, `${Be} fits into ${Ae}. Let us double it and see whether it still fits.`], [3, 4]);
        while (d >= HALF && d + d >= a) {
          d += d; m += m;
          ladder.push({ m: -m, d: -d });
          if (slow) show([`Nhân đôi: ${N(-m)[0]} lần là ${N(-d)[0]}`, `Double: ${N(-m)[1]} copies make ${N(-d)[1]}`], [`${N(-d / 2)[0]} + ${N(-d / 2)[0]} = <b>${N(-d)[0]}</b>, vẫn vừa trong ${N(-a)[0]}.`, `${N(-d / 2)[1]} + ${N(-d / 2)[1]} = <b>${N(-d)[1]}</b>, still within ${N(-a)[1]}.`], [5, 6]);
        }
        const D = N(-d), M = N(-m), next = N(-2 * d), room = d >= HALF, was = N(-a);
        ladder.push({ m: -2 * m, d: -2 * d, bad: true });
        const why = room ? [`Nhân đôi nữa là ${next[0]}, <b>quá dài</b> so với ${was[0]}.`, `Doubling again gives ${next[1]}, <b>too long</b> for ${was[1]}.`] : [`Nhân đôi nữa sẽ <b>tràn 32 bit</b>.`, "Doubling again would <b>overflow 32 bits</b>."];
        show([`Bản lớn nhất còn vừa: ${D[0]}`, `The biggest that fits: ${D[1]}`], slow
          ? [`${why[0]} Vậy bản lớn nhất là <b>${D[0]}</b>, tức ${M[0]} lần.`, `${why[1]} So the biggest is <b>${D[1]}</b>, that is ${M[1]} ${times(-m)}.`]
          : [`Lại nhân đôi từ đầu, lần này gộp vào một bước. ${why[0]}`, `Double up from the start again, shown in one step. ${why[1]}`], slow ? [5] : [3, 4, 5, 6]);
        cuts.push({ m: -m, d: -d });
        a -= d; q += m;
        push(2, [`Cắt đi ${D[0]}, cộng thêm ${M[0]} lần`, `Cut off ${D[1]}, count ${M[1]} more`], first
          ? [`Còn ${was[0]} − ${D[0]} = <b>${N(-a)[0]}</b>. Phần cắt đi luôn <b>hơn một nửa</b> số đang có, nên thanh ngắn lại rất nhanh.`, `${was[1]} − ${D[1]} = <b>${N(-a)[1]}</b> is left. Each cut takes <b>more than half</b> of what was there, so the bar shrinks fast.`]
          : [`Còn ${was[0]} − ${D[0]} = <b>${N(-a)[0]}</b>. Tổng cộng đã lấy <b>${N(-q)[0]}</b> lần.`, `${was[1]} − ${D[1]} = <b>${N(-a)[1]}</b> is left. We have taken <b>${N(-q)[1]}</b> ${times(-q)} so far.`], { fresh: true, calc: chips(), lines: [7] });
      }
      push(2, a ? [`Còn ${N(-a)[0]}, không đủ ${Bv}: dừng`, `${N(-a)[1]} left, less than ${Be}: stop`] : ["Không còn gì: dừng", "Nothing left: stop"], [`${a ? "Phần dư này bỏ đi. " : ""}Số lần đã lấy là <b>${cuts.length > 1 ? cuts.map((x) => N(x.m)[0]).join(" + ") + " = " : ""}${cv}</b>.`, `${a ? "This remainder is dropped. " : ""}The number of copies taken is <b>${cuts.length > 1 ? cuts.map((x) => N(x.m)[1]).join(" + ") + " = " : ""}${ce}</b>.`], { sum: true, calc: chips(), lines: [3] });
      const negative = (dividend < 0) !== (divisor < 0);
      push(2, ["Gắn lại dấu", "Put the sign back"], negative
        ? [`Hai số <b>khác dấu</b> nên kết quả âm. q vốn đang âm, trả về luôn: <b>${N(exact)[0]}</b>.`, `The signs <b>differ</b>, so the result is negative${exact ? "" : " or zero"}. q is kept negative already: return <b>${N(exact)[1]}</b>.`]
        : [`Hai số <b>cùng dấu</b> nên kết quả không âm. q đang giữ dạng âm, nên đổi dấu: <b>${N(exact)[0]}</b>.`, `The signs <b>match</b>, so the result is not negative. q is kept negative, so flip it: <b>${N(exact)[1]}</b>.`], { sum: true, calc: chips(), lines: [8] });
      q = negative ? q : -q;
    }
    const answer = over ? MAX : q + 0;
    if (answer !== (over ? MAX : exact)) throw new Error("recorded run differs from real division");

    const end = over ? { clamp: true } : { sum: true };
    push(3, ["Xong", "Done"], over ? [`Trả về <b>${N(answer)[0]}</b>.`, `Return <b>${N(answer)[1]}</b>.`] : [`${av} chia ${bv} là <b>${N(answer)[0]}</b>, chỉ với ${cuts.length} lần cắt thay vì ${cv} lần trừ.`, `${ae} divided by ${be} is <b>${N(answer)[1]}</b>, with ${cuts.length} cut${cuts.length === 1 ? "" : "s"} instead of ${ce} subtraction${count === 1 ? "" : "s"}.`], { ...end, lines: [over ? 0 : 8] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất cỡ 31 lần cắt, mỗi lần nhân đôi nhiều nhất cỡ 31 bước: thời gian <b>O(log² n)</b> với n là độ lớn số bị chia. Bộ nhớ <b>O(1)</b>.", "At most about 31 cuts with about 31 doublings each: <b>O(log² n)</b> time, where n is the size of the dividend. Memory is <b>O(1)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>Nhân đôi</b> biến việc lặp hàng tỉ lần thành vài chục lần. Với số 32 bit, hãy làm việc ở <b>phía âm</b> để không bị tràn.", "<b>Doubling</b> turns billions of steps into a few dozen. With 32-bit numbers, work on the <b>negative side</b> to avoid overflow."], end);
    return { A, B, answer, steps };
  },

  draw(st, g, { A, B, answer }) {
    const { W } = g, phone = W < 500, dot = (v) => [".", ","].map((s) => (v < 0 ? "−" : "") + String(Math.abs(v)).replace(/\B(?=(\d{3})+$)/g, s)), mid = W / 2;
    if (st.range) {
      // The 32-bit numbers from end to end; the positive side is one number shorter.
      const half = Math.min(400, mid - 34), y = 96, l = mid - half, r = mid + half;
      g.box("neg", (l + mid) / 2, y, half, 40, { c: "g0", fill: "tint", t: ["số âm", "negative"], size: 16, r: 4 });
      g.box("pos", (r + mid) / 2, y, half, 40, { c: "g1", fill: "tint", t: ["số dương", "positive"], size: 16, r: 4 });
      g.text("zero", mid, y + 36, "0", { size: 16, bold: true, c: "ink" });
      g.line("zl", mid, y - 24, mid, y + 24, { c: "ink", w: 2, layer: 1 });
      g.text("lo", l, y + 36, dot(-(2 ** 31)), { a: "start", size: phone ? 14 : 16, bold: true, c: "g0" });
      g.text("hi", r, y + 36, dot(2 ** 31 - 1), { a: "end", size: phone ? 14 : 16, bold: true, c: st.clamp ? "g2" : "g1" });
      g.box("out", r + 16, y, 20, 40, { c: "red", fill: "tint", dash: true, on: true, t: "✗", size: 14, r: 4 });
      g.text("outt", r + 28, y - (st.twin ? phone ? 62 : 74 : 42), dot(2 ** 31).map((x, k) => x + [": không có chỗ", ": no room"][k]), { a: "end", size: 15, bold: true, c: "red" });
      if (st.clamp) {
        g.line("cl", r - 4, y + 66, r - 4, y + 48, { arrow: true, c: "g2", w: 3 });
        g.text("clt", r, y + 80, ["trả về số này", "return this one"], { a: "end", size: 15, bold: true, c: "g2" });
      } else if (st.twin) {
        g.line("tw", l + 6, y - 24, r + 14, y - 24, { bend: phone ? 14 : 26, arrow: true, dash: true, c: "red", w: 2 });
      }
      g.text("floor", 0, y + 90, "");
      return;
    }
    // The dividend as a bar. What was cut off is on the left, what remains on the right.
    const full = Math.min(940, W - 46), x0 = mid - full / 2 - (phone ? 13 : 0), u = full / A, y = 48, h = 36, end = x0 + full, clamp = (x, m) => Math.max(m, Math.min(W - m, x));
    g.text("cap", x0, 14, dot(A).map((x, k) => [`số bị chia, độ lớn ${x}`, `dividend, size ${x}`][k]), { a: "start", size: 15, c: "g0", bold: true });
    let x = x0;
    st.cuts.forEach(({ m, d }, k) => {
      const w = d * u, last = st.fresh && k === st.cuts.length - 1;
      g.box("cut" + k, x + w / 2, y, w, h, { c: "g2", fill: "tint", on: last, r: 3, t: w > 74 ? [`${m} lần`, `${m} ${m === 1 ? "copy" : "copies"}`] : w > 20 ? String(m) : "", size: 16, bold: true, layer: last ? 2 : 1 });
      x += w;
    });
    const rw = st.rest * u, off = x;
    if (st.rest) {
      g.box("rest", x + rw / 2, y, rw, h, { c: "g0", fill: "tint", r: 3, layer: 1 });
      if (!st.slices && !st.goal) g.text("restt", clamp(x + rw / 2, 40), y + h / 2 + 15, dot(st.rest).map((s, k) => [`còn ${s}`, `${s} left`][k]), { size: 15, bold: true, c: "g0" });
    }
    if (st.goal || st.slices) {
      const n = Math.floor(A / B);
      for (let k = 1; k <= Math.min(n, 64); k++) g.line("sl" + k, x0 + k * B * u, y - h / 2, x0 + k * B * u, y + h / 2, { c: st.slices ? "red" : "g2", w: 2, layer: 2 });
      g.text("slt", mid, y + 62, st.slices ? [`mỗi vạch là một lần trừ ${B}: ${n} lần`, `each mark is one subtraction of ${B}: ${n} in all`] : [`mỗi đoạn dài ${B}: có ${n} đoạn đủ`, `each piece is ${B} long: ${n} full ${n === 1 ? "piece" : "pieces"}`], { size: 15, bold: true, c: st.slices ? "red" : "g2" });
    }
    if (st.ladder) {
      const top = y + 72, step = 29, rows = st.ladder.slice(-8);
      g.line("limit", end, y + h / 2 + 26, end, top + rows.length * step - 10, { dash: true, c: "g0", w: 2 });
      rows.forEach(({ m, d, bad }, k) => {
        const best = !bad && st.ladder[st.ladder.length - 1].bad && k === rows.length - 2, now = k === rows.length - 1 && !bad, yy = top + k * step;
        // A copy that is too long is drawn past the end of the bar, then cut short by the page.
        const w = Math.min(d * u, W - 4 - off), c = bad ? "red" : best ? "g2" : "g1", V = dot(d), words = [`${m} lần: ${V[0]}${bad ? ", quá dài" : ""}`, `${m} ${m === 1 ? "copy" : "copies"}: ${V[1]}${bad ? ", too long" : ""}`];
        const need = bad ? 168 : 100, inside = w > need, right = !inside && off + w + need < end;
        g.box("d" + m, off + w / 2, yy, w, 23, { c, fill: bad ? "none" : "tint", dash: bad, on: best || now, r: 3, t: inside ? words : "", size: 15, bold: best });
        if (!inside) g.text("dt" + m, right ? off + w + 9 : off - 9, yy, words, { a: right ? "start" : "end", size: 15, bold: best, c });
      });
    }
    if (st.sum) {
      const yy = y + 84;
      g.text("sum", mid, yy, st.cuts.length ? [`${st.cuts.map((x) => x.m).join(" + ")}${st.cuts.length > 1 ? " = " + Math.floor(A / B) : ""} lần`, `${st.cuts.map((x) => x.m).join(" + ")}${st.cuts.length > 1 ? " = " + Math.floor(A / B) : ""} ${Math.floor(A / B) === 1 ? "copy" : "copies"}`] : ["0 lần", "0 copies"], { size: 22, bold: true, c: "g2" });
      if (st.part === 3) g.box("ans", mid, yy + 48, 150, 42, { c: "g2", fill: "solid", t: [`đáp án ${dot(answer)[0]}`, `answer ${dot(answer)[1]}`], size: 19 });
    }
    g.text("floor", 0, y + 160, "");
  },
};
