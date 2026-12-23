const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 65, Valid Number. Characters are read left to right while three flags switch on and off, and five gates open or close to show which character may come next. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a state machine visualizer.",
  samples: {
    main: { name: ["Hợp lệ: -90.5e+3", "Valid: -90.5e+3"], input: ["-90.5e+3"] },
    exp: { name: ["Sai: 1e2.5", "Invalid: 1e2.5"], input: ["1e2.5"] },
    end: { name: ["Sai: 4.e-", "Invalid: 4.e-"], input: ["4.e-"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], r = Math.random();
    const s = pick(["", "", "+", "-"]) + pick(["7", "30", "4.", ".9", "12.5", "."]) + (r < .6 ? pick(["e", "E"]) + pick(["", "+", "-"]) + pick(["", "2", "10", "3"]) : "");
    if (Math.random() < .65) return [s];
    const at = Math.floor(Math.random() * (s.length + 1));
    return [s.slice(0, at) + pick("+-.e8x") + s.slice(at)];
  },
  code: [
    "seen_digit = seen_dot = seen_exp = False",
    "for i, c in enumerate(s):",
    "    if c.isdigit(): seen_digit = True",
    '    elif c in "+-":',
    '        if i > 0 and s[i - 1] not in "eE": return False',
    '    elif c in "eE":',
    "        if seen_exp or not seen_digit: return False",
    "        seen_exp = True; seen_digit = False",
    '    elif c == ".":',
    "        if seen_dot or seen_exp: return False",
    "        seen_dot = True",
    "    else: return False",
    "return seen_digit",
  ],

  record([s]) {
    const steps = [], n = s.length;
    const reference = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s);
    let digit = false, dot = false, exp = false, at = -1, eAt = -1;
    const now = () => ({ digit, dot, exp, eAt });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at, ...now(), ...extra });

    push(0, ["Chuỗi này có phải là số không?", "Is this string a number?"], [`Cho chuỗi <b>${s}</b>. Một số hợp lệ có thể có dấu ở đầu, một dấu chấm, và phần mũ sau chữ e.`, `Take the string <b>${s}</b>. A valid number may have a sign in front, one decimal point, and an exponent after the letter e.`]);
    push(0, ["Hai phần của một số", "The two parts of a number"], ["Trước e là <b>phần chính</b>, được có dấu chấm. Sau e là <b>số mũ</b>, phải là số nguyên. Phần nào cũng cần <b>ít nhất một chữ số</b>. Ví dụ: −9.5e+3 = −9500.", "Before e is the <b>main part</b>, where a point is allowed. After e is the <b>exponent</b>, a whole number. Each part needs <b>at least one digit</b>. Example: −9.5e+3 = −9500."], { parts: true });

    push(1, ["Cách dễ nghĩ: xét từng dạng", "The obvious way: case by case"], ["Chọn dấu, dạng phần chính, dạng phần mũ: 3 × 4 × 4 = <b>48 dạng</b> hợp lệ. Viết if cho từng dạng thì dài và rất dễ sót.", "Choose a sign, a main form and an exponent form: 3 × 4 × 4 = <b>48 valid shapes</b>. One if for each is long and easy to get wrong."], { forms: true });
    push(1, ["Nhìn từng ký tự riêng cũng không đủ", "Single characters are not enough"], ["Ba chuỗi dưới đây dùng <b>cùng ba ký tự</b>, chỉ khác thứ tự, mà một đúng hai sai. Điều quan trọng là <b>những gì đã đứng trước</b>.", "These three strings use the <b>same three characters</b> in another order, yet one is valid and two are not. What matters is <b>what came before</b>."], { same: true });

    push(2, ["Chỉ cần nhớ ba điều", "Remember just three things"], ["Đọc từ trái sang phải. Ba cờ: đã thấy <b>chữ số</b> chưa, đã thấy <b>dấu chấm</b> chưa, đã thấy <b>e</b> chưa. Lúc đầu cả ba đều tắt.", "Read left to right with three flags: have we seen a <b>digit</b>, a <b>dot</b>, an <b>e</b>? All three start off."], { run: true, lines: [0] });
    push(2, ["Cờ quyết định cổng nào mở", "The flags decide which gates open"], ["Mỗi loại ký tự có một cổng. Lúc này e bị đóng vì <b>chưa có chữ số nào</b> trước nó. Đọc đúng ký tự có cổng mở thì đi tiếp, không thì trả về sai.", "Each kind of character has a gate. Right now e is closed, since <b>no digit</b> stands before it. If the next character finds its gate open we go on, else the answer is false."], { run: true, gates: this.gates(s, 0, now()), lines: [1] });

    let ok = true;
    for (let i = 0; i < n && ok; i++) {
      const c = s[i], gates = this.gates(s, i, now()), kind = /\d/.test(c) ? 0 : "+-".includes(c) ? 1 : c === "." ? 2 : "eE".includes(c) ? 3 : 4, had = digit;
      const say = (title, text, lines, changed = []) => push(2, title, text, { run: true, gates, kind, fail: !gates[kind].open, lines: [1, ...lines], changed });
      at = i;
      const part = exp ? ["số mũ", "exponent"] : ["phần chính", "main part"];
      if (kind === 0) {
        digit = true;
        say([`${c}: chữ số luôn được nhận`, `${c}: a digit is always welcome`], had ? [`Phần này đã có chữ số từ trước, các cờ <b>không đổi</b>.`, `This part already had a digit, so the flags <b>do not change</b>.`] : [`Bật <b>seen_digit</b>: ${part[0]} đã có ít nhất một chữ số.`, `Switch on <b>seen_digit</b>: the ${part[1]} now has a digit.`], [2], had ? [] : [0]);
      } else if (kind === 1) {
        if (i > 0 && !"eE".includes(s[i - 1])) { ok = false; say([`${c}: dấu đứng sai chỗ`, `${c}: a sign in the wrong place`], [`Dấu chỉ được đứng đầu chuỗi hoặc ngay sau e. Trước nó lại là “${s[i - 1]}”, nên trả về <b>sai</b>.`, `A sign may only open the string or follow e. Here “${s[i - 1]}” stands before it, so return <b>false</b>.`], [3, 4]); }
        else say(i ? [`${c}: dấu của số mũ`, `${c}: sign of the exponent`] : [`${c}: dấu ở đầu chuỗi`, `${c}: a sign at the start`], [i ? "Dấu đứng ngay sau e, hợp lệ. Dấu không phải chữ số nên các cờ không đổi." : "Dấu đứng đầu là hợp lệ. Nó không phải chữ số nên các cờ không đổi.", i ? "It comes right after e, which is allowed. A sign is not a digit, so the flags do not change." : "A leading sign is allowed. It is not a digit, so the flags do not change."], [3, 4]);
      } else if (kind === 3) {
        if (exp || !digit) { ok = false; say([`${c}: không được`, `${c}: not allowed`], exp ? ["Đã có một chữ e rồi, không thể có <b>hai phần mũ</b>. Trả về sai.", "There is already an e, and a number cannot have <b>two exponents</b>. Return false."] : ["Trước e phải có ít nhất <b>một chữ số</b>, mà chưa thấy chữ số nào. Trả về sai.", "Before e there must be at least <b>one digit</b>, and none has been seen. Return false."], [5, 6]); }
        else { exp = true; digit = false; eAt = i; say([`${c}: sang phần số mũ`, `${c}: on to the exponent`], ["Bật <b>seen_exp</b>. Và <b>tắt seen_digit</b>: số mũ phải có chữ số của riêng nó, không mượn được của phần chính.", "Switch on <b>seen_exp</b>. And switch <b>seen_digit off</b>: the exponent needs a digit of its own and cannot borrow one."], [5, 6, 7], [0, 2]); }
      } else if (kind === 2) {
        if (dot || exp) { ok = false; say(["Dấu chấm: không được", "The dot: not allowed"], exp ? ["Số mũ phải là <b>số nguyên</b>, nên sau e không được có dấu chấm. Trả về sai.", "The exponent must be a <b>whole number</b>, so no dot after e. Return false."] : ["Đã có một dấu chấm rồi, không thể có <b>hai dấu chấm</b>. Trả về sai.", "There is already a dot, and a number cannot have <b>two</b>. Return false."], [8, 9]); }
        else { dot = true; say(["Dấu chấm đầu tiên", "The first dot"], digit ? ["Chưa có dấu chấm và chưa tới số mũ, nên được nhận. Bật <b>seen_dot</b> để chặn dấu chấm thứ hai.", "No dot so far and no exponent yet, so it passes. Switch on <b>seen_dot</b> to stop a second one."] : ["Được nhận, dù chưa có chữ số: .9 vẫn là số. Bật <b>seen_dot</b> để chặn dấu chấm thứ hai.", "It passes even with no digit yet: .9 is a number. Switch on <b>seen_dot</b> to stop a second one."], [8, 9, 10], [1]); }
      } else { ok = false; say([`${c}: ký tự lạ`, `${c}: a foreign character`], ["Không phải chữ số, dấu, chấm hay e, nên không số nào chứa được nó. Trả về <b>sai</b>.", "It is not a digit, a sign, a dot or e, so no number can contain it. Return <b>false</b>."], [11]); }
    }
    const early = !ok, stop = at;
    if (ok) {
      at = n; ok = digit;
      push(2, ["Hết chuỗi: nhìn cờ seen_digit", "End of the string: check seen_digit"], ok ? [`Mọi ký tự đều qua được cổng, và ${exp ? "số mũ" : "phần chính"} có chữ số. Vậy chuỗi <b>hợp lệ</b>.`, `Every character passed its gate, and the ${exp ? "exponent" : "main part"} has a digit. So the string is <b>valid</b>.`] : [`Mọi ký tự đều qua được cổng, nhưng ${exp ? "sau e" : "cả chuỗi"} <b>không có chữ số nào</b>. Vậy chuỗi không hợp lệ.`, `Every character passed its gate, but ${exp ? "after e" : "in the whole string"} there is <b>no digit at all</b>. So it is not valid.`], { run: true, final: true, lines: [12] });
    }
    if (ok !== reference) throw new Error("recorded run differs from the grammar");
    at = early ? stop : n;
    const look = { end: true, ok };
    push(3, ok ? ["Kết quả: hợp lệ", "Result: valid"] : ["Kết quả: không hợp lệ", "Result: not valid"], ok ? [`<b>${s}</b> là một số. Không cần liệt kê dạng nào cả, chỉ cần ba cờ.`, `<b>${s}</b> is a number. No shape had to be listed, three flags were enough.`] : early ? [`<b>${s}</b> không phải là số. Biết ngay ở vị trí ${stop}, khỏi đọc tiếp.`, `<b>${s}</b> is not a number. We knew at position ${stop} and read no further.`] : [`<b>${s}</b> không phải là số: thiếu chữ số ở cuối.`, `<b>${s}</b> is not a number: a digit is missing at the end.`], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự đọc đúng một lần: thời gian <b>O(n)</b>. Chỉ có ba cờ: bộ nhớ <b>O(1)</b>.", "Each character is read once at most: <b>O(n)</b> time. Only three flags: <b>O(1)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi luật có nhiều dạng, đừng liệt kê dạng. Hãy hỏi: <b>cần nhớ gì về phần đã đọc</b> để biết ký tự tiếp theo có hợp lệ không?", "When a rule has many shapes, do not list them. Ask: <b>what must I remember</b> about the part already read to judge the next character?"], look);
    return { s, n, answer: ok, steps };
  },

  /* Which kind of character may stand at position i, given the flags: digit, sign, dot, e, anything else. */
  gates(s, i, { digit, dot, exp }) {
    return [
      { open: true, why: ["luôn mở", "always"] },
      i === 0 ? { open: true, why: ["ở đầu", "at start"] } : "eE".includes(s[i - 1]) ? { open: true, why: ["ngay sau e", "after e"] } : { open: false, why: ["sai chỗ", "bad place"] },
      exp ? { open: false, why: ["sau e", "after e"] } : dot ? { open: false, why: ["đã có", "used"] } : { open: true, why: ["chưa có", "none yet"] },
      exp ? { open: false, why: ["đã có", "used"] } : digit ? { open: true, why: ["có chữ số", "has digit"] } : { open: false, why: ["thiếu số", "no digit"] },
      { open: false, why: ["không nhận", "never"] },
    ];
  },

  draw(st, g, { s, n }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 58 : 44, (W - 4) / n), x0 = (W - c * n) / 2, X = (i) => x0 + (i + .5) * c, y = 58, h = Math.min(50, Math.max(c, 34));
    g.text("floor", 0, 302, "");
    if (st.forms) {
      const cols = [[["dấu", "sign"], [["không", "none"], "+", "−"]], [["phần chính", "main part"], ["9", "9.", ".9", "9.9"]], [["phần mũ", "exponent"], [["không", "none"], "e9", "e+9", "e−9"]]], cw = Math.min(190, W / 3);
      cols.forEach(([name, items], k) => {
        const x = W / 2 + (k - 1) * cw, color = ["g4", "g0", "g3"][k];
        g.text("fn" + k, x, 24, name, { size: 16, c: color, bold: true });
        items.forEach((w, i) => g.box(`f${k}-${i}`, x, 62 + i * 44, Math.min(110, cw - 26), 34, { t: w, size: 17, c: color, fill: "tint" }));
        g.text("fc" + k, x, 62 + 4 * 44, String(items.length), { size: 20, c: "ink", bold: true });
        if (k) g.text("fx" + k, x - cw / 2, 62 + 4 * 44, "×", { size: 20, c: "ink" });
      });
      return;
    }
    if (st.same) {
      const list = [["1e5", true], ["e15", false], ["15e", false]], cw = Math.min(220, W / 3), t = Math.min(40, cw / 3 - 5);
      list.forEach(([w, ok], k) => {
        const x = W / 2 + (k - 1) * cw;
        [...w].forEach((ch, i) => g.box(`s${k}-${ch}`, x + (i - 1) * t, 80, t - 3, 44, { t: ch, size: 21, c: ch === "e" ? "g1" : "g0", fill: "tint" }));
        g.text("sr" + k, x, 128, ok ? ["✓ đúng", "✓ valid"] : ["✗ sai", "✗ invalid"], { size: 17, c: ok ? "g2" : "red", bold: true });
        g.text("sw" + k, x, 154, [["100000"], ["không có số trước e", "no digit before e"], ["không có số sau e", "no digit after e"]][k].length > 1 && !side ? [["", ""], ["thiếu trước e", "none before e"], ["thiếu sau e", "none after e"]][k] : [["= 100000", "= 100000"], ["không có số trước e", "no digit before e"], ["không có số sau e", "no digit after e"]][k], { size: side ? 15 : 13 });
      });
      return;
    }
    // The string, coloured by part once it has been read.
    const eAt = st.parts || st.end ? [...s].findIndex((x) => "eE".includes(x)) : st.eAt;
    [...s].forEach((ch, i) => {
      const read = st.parts || st.end || i < st.at || i === st.at && !st.fail, zone = eAt >= 0 && i === eAt ? "g1" : eAt >= 0 && i > eAt ? "g3" : "g0", cur = st.run && i === st.at, bad = st.fail && cur || st.end && !st.ok && i === st.at;
      g.box("c" + i, X(i), y, c - Math.min(5, c * .12), h, { t: ch, size: Math.min(26, c * .6), c: bad ? "red" : cur ? "red" : read ? zone : "line", fill: read || bad ? "tint" : "none", on: cur || bad, pop: cur, dim: st.end && i > st.at && .45 });
    });
    if (st.run && st.at >= 0 && st.at < n) g.tag("i", X(st.at), y - h / 2 - 4, y - h / 2 - 16, "i");
    const zy = y + h / 2 + 9, top = eAt < 0 ? n : eAt, upTo = st.run && !st.final ? st.at + (st.fail ? 0 : 1) : st.end && st.at < n ? st.at : n;
    if (st.parts || st.run || st.end) {
      const main = Math.min(top, upTo);
      if (main > 0) { g.line("zm", X(0) - c / 2 + 3, zy, X(main - 1) + c / 2 - 3, zy, { c: "g0", w: 4 }); g.text("zmt", X(0) - c / 2 + 3, zy + 14, ["phần chính", "main part"], { a: "start", size: 14, c: "g0", bold: true }); }
      if (eAt >= 0 && upTo > eAt + 1) { g.line("ze", X(eAt + 1) - c / 2 + 3, zy, X(upTo - 1) + c / 2 - 3, zy, { c: "g3", w: 4 }); g.text("zet", X(upTo - 1) + c / 2 - 3, zy + 14 + (top * c < 90 ? 18 : 0), ["số mũ", "exponent"], { a: "end", size: 14, c: "g3", bold: true }); }
    }
    if (st.end) { g.text("res", W / 2, 180, st.ok ? ["✓ là số hợp lệ", "✓ a valid number"] : ["✗ không phải là số", "✗ not a number"], { size: 26, c: st.ok ? "g2" : "red", bold: true }); return; }
    if (!st.run) return;
    // Three flags.
    const fw = Math.min(200, W / 3), fy = 156, flags = [["seen_digit", st.digit], ["seen_dot", st.dot], ["seen_exp", st.exp]];
    flags.forEach(([name, on], k) => {
      const x = W / 2 + (k - 1) * fw, hot = st.changed?.includes(k) || st.final && k === 0;
      g.box("fl" + k, x, fy, fw - 10, 34, { c: hot ? "red" : on ? "g2" : "line", fill: on ? "tint" : "none", on: hot || on });
      g.text("ft" + k, x - fw / 2 + 12, fy, name, { a: "start", size: 14, c: "ink", bold: on });
      g.text("fv" + k, x + fw / 2 - 12, fy, on ? "✓" : "✗", { a: "end", size: 16, c: on ? "g2" : "soft", bold: true });
    });
    if (!st.gates) return;
    // Gates: what may stand at the current position, before it is read.
    const gw = Math.min(150, (W - 14) / 5), gy = 240, names = ["0–9", "+ −", ".", "e E", ["khác", "other"]];
    g.text("gt", W / 2, 198, st.at < 0 ? ["Ký tự đầu tiên có thể là gì?", "What may the first character be?"] : [`Ngay trước khi đọc vị trí ${st.at}`, `Just before reading position ${st.at}`], { size: 15, c: "ink", bold: true });
    st.gates.forEach(({ open, why }, k) => {
      const x = W / 2 + (k - 2) * gw, hit = st.kind === k;
      g.box("g" + k, x, gy, gw - 8, 44, { t: names[k], size: 18, c: hit && st.fail ? "red" : open ? "g2" : "line", fill: open || hit ? "tint" : "none", dash: !open, on: open || hit, pop: hit, ink: open || hit ? "ink" : "soft" });
      g.text("gs" + k, x, gy + 38, open ? ["✓ mở", "✓ open"] : ["✗ đóng", "✗ shut"], { size: 14, c: open ? "g2" : hit ? "red" : "soft", bold: true });
      g.text("gw" + k, x, gy + 56, why, { size: 13, c: hit && !open ? "red" : "soft" });
    });
  },
};
