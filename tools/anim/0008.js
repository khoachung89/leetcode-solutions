const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 8, String to Integer (atoi). A reading head moves over the string once while a marker passes through four states: spaces, sign, digits, stop. The number grows digit by digit and is clamped to the 32-bit range. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["  -042abc7"] },
    big: { name: ["Quá lớn", "Too large"], input: ["-91283472332"] },
    early: { name: ["Hai dấu", "Two signs"], input: ["+-12"] },
  },
  random() {
    const r = (k) => Math.floor(Math.random() * k), pick = (a) => a[r(a.length)], digits = (k) => Array.from({ length: k }, () => r(10)).join("");
    return [" ".repeat(r(3)) + pick(["", "", "-", "+", "-"]) + digits(pick([0, 1, 2, 3, 4, 10])) + pick(["", "", " ", "a", "."])];
  },
  code: [
    "i, n = 0, len(s)",
    'while i < n and s[i] == " ": i += 1',
    "sign = 1",
    'if i < n and s[i] in "+-":',
    '    sign = -1 if s[i] == "-" else 1; i += 1',
    "result = 0",
    'while i < n and "0" <= s[i] <= "9":',
    "    digit = int(s[i])",
    "    if result > (INT_MAX - digit) // 10:",
    "        return INT_MAX if sign == 1 else INT_MIN",
    "    result = result * 10 + digit; i += 1",
    "return sign * result",
  ],

  record([s]) {
    const MAX = 2147483647, MIN = -2147483648, n = s.length, steps = [], show = (c) => c === " " ? "␣" : c;
    // A second way to get the answer, to verify the recorded run and to introduce the problem.
    const m = /^ *([+-]?)(\d+)/.exec(s), exact = m ? BigInt(m[1] + m[2]) : 0n, want = Number(exact > BigInt(MAX) ? BigInt(MAX) : exact < BigInt(MIN) ? BigInt(MIN) : exact);
    const clamped = m && exact !== BigInt(want), quote = `“${[...s].map(show).join("")}”`;
    let i = 0, sign = 1, result = 0, state = null;
    const kind = Array(n).fill(null);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, i, state, kind: [...kind], sign, result, ...extra });
    const final = [];
    { let k = 0; while (s[k] === " ") final[k++] = "space"; if (s[k] === "+" || s[k] === "-") final[k++] = "sign"; while (/\d/.test(s[k] ?? "")) final[k++] = "digit"; if (k < n) final[k] = "stop"; for (let q = k + 1; q < n; q++) final[q] = "never"; }

    push(0, ["Đọc một số ở đầu chuỗi", "Read a number at the start"], n ? [`Cho chuỗi ${quote}. Hãy đọc ra số nguyên nằm ở <b>đầu chuỗi</b>, giống hàm atoi của C.`, `Given the string ${quote}, read the integer at the <b>start</b> of it, just as C's atoi does.`] : ["Chuỗi này rỗng, nên không có số nào để đọc.", "This string is empty, so there is no number to read."], { plain: true });
    push(0, [`Đáp án: ${want}`, `The answer: ${want}`], !m ? ["Sau khoảng trắng và dấu phải là chữ số. Ở đây không có chữ số nào ở chỗ đó, nên kết quả là <b>0</b>.", "After spaces and a sign there must be digits. There are none in that place, so the result is <b>0</b>."] : clamped ? [`Số đọc được là ${exact}, vượt khỏi 32 bit. Khi đó phải <b>kẹp</b> về ${want}.`, `The number read is ${exact}, outside the 32-bit range. Then it must be <b>clamped</b> to ${want}.`] : ["Bỏ khoảng trắng ở đầu, nhận nhiều nhất một dấu, rồi đọc chữ số tới khi gặp thứ khác. Phần còn lại không tính.", "Skip leading spaces, accept at most one sign, then read digits until something else comes. The rest is ignored."], { kind: final, answer: want });

    const grabbed = (s.match(/\d/g) || []).join(""), same = grabbed && BigInt(grabbed) === (exact < 0n ? -exact : exact);
    push(1, ["Cách dễ nghĩ: gom mọi chữ số", "The obvious way: collect all digits"], !grabbed ? ["Lọc ra mọi chữ số trong chuỗi. Ở đây không có chữ số nào, nhưng với “3 abc 7” cách này ra 37 thay vì <b>3</b>.", "Keep only the digits of the string. There are none here, but for “3 abc 7” this gives 37 instead of <b>3</b>."] : same ? [`Lọc ra mọi chữ số được ${grabbed}. Ở đây may mắn đúng phần số, nhưng với “3 abc 7” cách này ra 37 thay vì <b>3</b>.`, `Keeping only the digits gives ${grabbed}. Luckily that is the right number here, but for “3 abc 7” this gives 37 instead of <b>3</b>.`] : [`Lọc ra mọi chữ số được <b>${grabbed}</b>, nhưng số đúng phải đọc là ${exact}. Vị trí của từng ký tự mới là điều quan trọng.`, `Keeping only the digits gives <b>${grabbed}</b>, but the number to read is ${exact}. What matters is where each character stands.`], { grab: true });
    const far = clamped ? exact : 91283472332n, wall = far > 0n ? MAX : MIN;
    push(1, ["Số có thể quá lớn", "The number may be too large"], [`Ví dụ ${far}. Biến 32 bit không chứa nổi, nên không thể đọc hết rồi mới kẹp. Phải biết <b>trước khi</b> số đó tràn.`, `Take ${far}. A 32-bit variable cannot hold it, so we cannot read it all and clamp afterwards. We must know <b>before</b> it overflows.`], { range: [String(far), wall] });

    push(2, ["Bốn trạng thái, chỉ đi tới", "Four states, only forward"], ["Đọc từ trái sang phải đúng một lần: <b>dấu cách → dấu ± → chữ số → dừng</b>. Đã qua trạng thái nào thì không quay lại.", "Read left to right exactly once: <b>spaces → sign → digits → stop</b>. A state that is behind us never comes back."], { state: null, plain: true, map: true, lines: [0] });
    state = 0;
    const spaces = final.filter((k) => k === "space").length;
    for (; i < spaces; i++) kind[i] = "space";
    push(2, spaces ? [`Bỏ qua ${spaces} dấu cách`, `Skip ${spaces} space${spaces > 1 ? "s" : ""}`] : ["Không có dấu cách ở đầu", "No leading spaces"], spaces ? ["Dấu cách ở đầu không có ý nghĩa. Đầu đọc i dừng ở ký tự khác dấu cách đầu tiên" + (i < n ? "." : ", nhưng chuỗi đã hết."), `Leading spaces mean nothing. The head i stops at the first other character` + (i < n ? "." : ", but the string has ended.")] : [n ? `Ký tự đầu tiên là “${s[0]}”, nên đi tiếp ngay.` : "Chuỗi rỗng, đi tiếp ngay.", n ? `The first character is “${s[0]}”, so we move on at once.` : "The string is empty, so we move on at once."], { lines: [1] });
    state = 1;
    if (s[i] === "+" || s[i] === "-") {
      const c = s[i];
      sign = c === "-" ? -1 : 1; kind[i] = "sign"; i++;
      push(2, [`Gặp dấu “${c}”`, `Found the sign “${c}”`], [`Ghi nhớ sign = <b>${sign}</b> rồi đi tiếp. Chỉ được nhận <b>một</b> dấu.`, `Remember sign = <b>${sign}</b> and move on. Only <b>one</b> sign is allowed.`], { lines: [2, 3, 4] });
    } else push(2, ["Không có dấu", "No sign"], [i < n ? `“${show(s[i])}” không phải + hay -, nên số coi như dương: sign = 1. Đầu đọc đứng yên.` : "Chuỗi đã hết, nên sign = 1.", i < n ? `“${show(s[i])}” is neither + nor -, so the number counts as positive: sign = 1. The head stays.` : "The string has ended, so sign = 1."], { lines: [2, 3] });
    state = 2;
    let out = null, read = 0;
    while (i < n && s[i] >= "0" && s[i] <= "9") {
      const digit = Number(s[i]), cap = Math.floor((MAX - digit) / 10), over = result > cap;
      kind[i] = "digit"; read++;
      const calc = [{ t: `${result} ${over ? "&gt;" : "≤"} (INT_MAX - ${digit}) // 10 = ${cap}`, c: over ? "red" : "g2" }];
      if (over) {
        out = sign === 1 ? MAX : MIN;
        push(2, [`Thêm ${digit} là tràn: kẹp lại`, `Adding ${digit} would overflow: clamp`], [`${result} × 10 + ${digit} sẽ vượt INT_MAX. Biết chắc như vậy nên trả về ngay <b>${sign === 1 ? "INT_MAX" : "INT_MIN"} = ${out}</b>, khỏi đọc phần còn lại.`, `${result} × 10 + ${digit} would pass INT_MAX. Knowing that, return <b>${sign === 1 ? "INT_MAX" : "INT_MIN"} = ${out}</b> right away and skip the rest.`], { calc, over: true, answer: out, lines: [6, 7, 8, 9] });
        break;
      }
      const was = result;
      result = result * 10 + digit; i++;
      push(2, [`Đọc chữ số ${digit}`, `Read the digit ${digit}`], [`Không tràn, nên ghép vào: ${was} × 10 + ${digit} = <b>${result}</b>.` + (result === 0 ? " Số 0 ở đầu không làm hỏng gì." : ""), `No overflow, so append it: ${was} × 10 + ${digit} = <b>${result}</b>.` + (result === 0 ? " A leading zero does no harm." : "")], { calc, at: i - 1, lines: [6, 7, 8, 10] });
    }
    if (out === null) {
      state = 3;
      if (i < n) { kind[i] = "stop"; for (let q = i + 1; q < n; q++) kind[q] = "never"; }
      out = sign * result;
      push(2, i < n ? [`“${show(s[i])}” không phải chữ số: dừng`, `“${show(s[i])}” is not a digit: stop`] : ["Hết chuỗi: dừng", "End of the string: stop"], read ? [`Trả về sign × result = ${sign} × ${result} = <b>${out}</b>.` + (i + 1 < n ? " Mọi thứ phía sau không được đọc tới." : ""), `Return sign × result = ${sign} × ${result} = <b>${out}</b>.` + (i + 1 < n ? " Nothing after this point is ever read." : "")] : ["Chưa đọc được chữ số nào, result vẫn là 0. Trả về <b>0</b>.", "No digit was read, so result is still 0. Return <b>0</b>."], { answer: out, lines: [6, 11] });
    } else for (let q = i + 1; q < n; q++) kind[q] = "never";
    if (out !== want && !(out === 0 && want === 0)) throw new Error("recorded run differs from the pattern match");
    const end = { answer: want, state: null };
    push(3, [`Đáp án: ${want}`, `Answer: ${want}`], [`${quote} đọc ra <b>${want}</b>.`, `${quote} reads as <b>${want}</b>.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự được đọc nhiều nhất một lần: thời gian <b>O(n)</b>. Chỉ giữ i, sign và result: bộ nhớ <b>O(1)</b>.", "Each character is read at most once: <b>O(n)</b> time. We keep only i, sign and result: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Với bài đọc chuỗi nhiều quy tắc, hãy chia thành <b>các trạng thái nối tiếp</b>, mỗi trạng thái một vòng lặp nhỏ. Và kiểm tra tràn <b>trước</b> khi nhân.", "When parsing has many rules, split it into <b>states in a row</b>, each with its own small loop. And check for overflow <b>before</b> multiplying."], end);
    return { s, n, answer: out, steps };
  },

  draw(st, g, { s, n }) {
    const { W } = g, show = (c) => c === " " ? "␣" : c, tone = { space: "g3", sign: "g1", digit: "g0", stop: "red", never: "line" };
    if (st.range) {
      // The 32-bit range as a road between two walls; the number lies outside.
      const [far, wall] = st.range, neg = wall < 0, w = Math.min(W, 760), l = (W - w) / 2, a = l + w * .28, b = l + w * .72, y = 110, x = neg ? l + w * .08 : l + w * .92, edge = neg ? a : b;
      g.line("road", l, y, l + w, y, { c: "line", w: 3 });
      g.box("ok", W / 2, y, b - a, 34, { t: ["32 bit", "32 bits"], c: "g2", fill: "tint", size: 16, r: 4 });
      for (const [k, v, xx] of [["lo", "-2147483648", a], ["hi", "2147483647", b]]) { g.line("w" + k, xx, y - 30, xx, y + 30, { c: "ink", w: 4 }); g.text("wt" + k, xx, y + 46, v, { c: "ink", size: 14 }); g.text("wn" + k, xx, y + 66, k === "lo" ? "INT_MIN" : "INT_MAX", { size: 14 }); }
      g.box("far", x, y, 18, 18, { r: 9, c: "red", fill: "solid" });
      const half = far.length * 4.6 + 2;
      g.text("fart", Math.max(half, Math.min(W - half, x)), y - 62, far, { c: "red", bold: true, size: 16 });
      g.line("farl", x, y - 50, x, y - 13, { c: "red" });
      g.line("clamp", x, y + 14, edge + (neg ? -5 : 5), y + 24, { c: "red", arrow: true, bend: neg ? -14 : 14 });
      g.text("ct", W / 2, y + 100, ["kẹp về bức tường gần nhất", "clamp to the nearest wall"], { c: "red", bold: true });
      return;
    }
    const cw = Math.min(58, (W - 6) / (n + .5)), x0 = (W - cw * n) / 2, h = Math.min(50, cw * 1.2), y = 12 + h / 2, X = (i) => x0 + (i + .5) * cw, low = y + h / 2;
    if (!n) g.box("empty", W / 2, y + 6, 180, 46, { t: ["chuỗi rỗng", "empty string"], dash: true, size: 16 });
    [...s].forEach((ch, i) => {
      const k = st.kind[i], hit = st.grab && ch >= "0" && ch <= "9", c = st.grab ? hit ? "red" : "line" : k ? tone[k] : "line", now = st.at === i || st.over && i === st.i || k === "stop";
      g.box("c" + i, X(i), y, cw - Math.min(6, cw * .14), h, { t: show(ch), size: Math.min(24, cw * .56), c, fill: hit || k && k !== "never" ? "tint" : "pane", on: now, pop: st.at === i, dash: k === "never", dim: k === "never" || st.grab && !hit ? .45 : false });
    });
    const running = st.part === 2 && !st.map;
    if (running && n) g.tag("i", Math.min(X(st.i), W - 5), low + 3, low + 27, st.i >= n ? ["i: hết chuỗi", "i: the end"] : `i = ${st.i}`, "red");
    if (st.grab) {
      const got = (s.match(/\d/g) || []).join("") || "0";
      g.line("ga", W / 2, low + 12, W / 2, low + 48, { arrow: true, c: "red" });
      g.box("gb", W / 2, low + 76, Math.max(80, got.length * 13 + 30), 42, { t: got, size: 21, c: "red", fill: "tint" });
      g.text("gt", W / 2, low + 116, ["mọi chữ số, bất kể đứng ở đâu", "every digit, wherever it stands"], { c: "red", size: 15 });
    }
    const sy = low + 78, w = Math.min(190, W / 4), sx = (k) => W / 2 + (k - 1.5) * w, names = [["dấu cách", "spaces"], ["dấu ±", "sign ±"], ["chữ số", "digits"], ["dừng", "stop"]], hues = ["g3", "g1", "g0", "red"];
    if (st.part === 2) for (let k = 0; k < 4; k++) {
      const on = st.state === k;
      g.box("s" + k, sx(k), sy, w - 18, 38, { t: names[k], size: 15, c: hues[k], fill: on || st.map ? "tint" : "pane", on, bold: on, dim: !st.map && st.state !== null && !on && .5, r: 19 });
      if (k) g.line("sa" + k, sx(k - 1) + w / 2 - 8, sy, sx(k) - w / 2 + 6, sy, { arrow: true, c: "soft" });
    }
    if (running && st.state !== null) g.box("dot", sx(st.state), sy - 26, 10, 10, { r: 5, c: "red", fill: "solid" });
    const ry = sy + 74;
    if (running) {
      const gap = 24, a = 62, b = 156, left = W / 2 - (a + b + gap) / 2;
      g.text("rl", left + a / 2, ry - 32, "sign", { c: "g1", bold: true, size: 14 });
      g.box("rs", left + a / 2, ry, a, 40, { t: st.state >= 1 ? String(st.sign) : "", size: 20, c: "g1", fill: st.state >= 1 ? "tint" : "none", on: st.state === 1, dash: st.state < 1 });
      g.text("rt", left + a + gap / 2, ry, "×", { c: "ink", size: 20 });
      g.text("rrl", left + a + gap + b / 2, ry - 32, "result", { c: "g0", bold: true, size: 14 });
      g.box("rr", left + a + gap + b / 2, ry, b, 40, { t: st.state >= 2 ? String(st.result) : "", size: 21, c: st.over ? "red" : "g0", fill: st.state >= 2 ? "tint" : "none", on: st.state === 2, dash: st.state < 2 });
    }
    if (st.answer !== undefined) {
      const ay = st.part === 2 ? ry + 56 : low + 86;
      if (st.part !== 2) {
        // Which part of the string was used.
        const used = st.kind.filter((k) => k === "sign" || k === "digit").length, from = st.kind.findIndex((k) => k === "sign" || k === "digit");
        if (used) { g.line("use", X(from) - cw / 2 + 4, low + 11, X(from + used - 1) + cw / 2 - 4, low + 11, { c: "g0", w: 4 }); g.line("usea", X(from + (used - 1) / 2), low + 18, W / 2, ay - 26, { c: "g0", arrow: true }); }
      }
      g.box("ans", W / 2, ay, Math.max(100, String(st.answer).length * 13 + 36), 40, { t: String(st.answer), size: 22, c: "g2", fill: "solid" });
      g.text("anst", W / 2, ay + 34, ["trả về", "returned"], { c: "g2", bold: true, size: 14 });
    }
    g.text("floor", 0, ry + 84, "");
  },
};
