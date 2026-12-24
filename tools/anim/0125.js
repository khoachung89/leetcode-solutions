const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 125, Valid Palindrome. Two pointers walk in from both ends, step over spaces and punctuation, and compare letters. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two pointer algorithm visualizer.",
  limit: 34,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["No 'x' in Nixon"] },
    bad: { name: ["Không đối xứng", "Not a palindrome"], input: ["race a car"] },
    marks: { name: ["Toàn dấu câu", "Only punctuation"], input: [".,!"] },
  },
  random() {
    const pick = (s) => s[Math.floor(Math.random() * s.length)], half = Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => pick("abcde12"));
    let all = [...half, ...(Math.random() < .5 ? [pick("abcde12")] : []), ...[...half].reverse()];
    if (Math.random() < .4) all[Math.floor(Math.random() * all.length)] = pick("abcde12");
    all = all.map((c) => Math.random() < .3 ? c.toUpperCase() : c);
    for (let k = Math.floor(Math.random() * 4); k > 0; k--) all.splice(Math.floor(Math.random() * (all.length + 1)), 0, pick(" ,.:"));
    return [all.join("")];
  },
  code: [
    "i, j = 0, len(s) - 1",
    "while i < j:",
    "    if not s[i].isalnum():",
    "        i += 1",
    "    elif not s[j].isalnum():",
    "        j -= 1",
    "    elif s[i].lower() != s[j].lower():",
    "        return False",
    "    else:",
    "        i += 1; j -= 1",
    "return True",
  ],

  record([s]) {
    const chars = [...s], n = chars.length, steps = [], word = (c) => /[a-z0-9]/i.test(c), low = (c) => c.toLowerCase(), clean = chars.filter(word).map(low), sign = (c) => c === " " ? ["Dấu cách", "A space"] : [`“${c}”`, `“${c}”`];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const plain = clean.join("") === [...clean].reverse().join(""), shown = clean.join("");

    push(0, ["Đọc xuôi và đọc ngược có giống nhau?", "The same forwards and backwards?"], ["Chỉ tính <b>chữ cái và chữ số</b>, không phân biệt hoa thường. Dấu cách và dấu câu thì bỏ qua.", "Only <b>letters and digits</b> count, and case does not matter. Spaces and punctuation are ignored."]);
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], clean.length ? [`Phần cần xét là <b>${shown}</b>. Đọc ngược lại thành <b>${[...clean].reverse().join("")}</b>.`, `What counts is <b>${shown}</b>. Backwards it reads <b>${[...clean].reverse().join("")}</b>.`] : ["Không còn chữ nào để so. Chuỗi rỗng đọc xuôi hay ngược <b>đều như nhau</b>.", "Nothing is left to compare. An empty string reads <b>the same both ways</b>."], { clean: true });

    push(1, ["Lọc sạch, đảo ngược, rồi so?", "Clean it, reverse it, compare?"], ["Đúng, nhưng phải tạo thêm chuỗi mới: tốn <b>O(n) bộ nhớ</b>. Và dù sai ngay chữ đầu, ta vẫn phải làm hết.", "Correct, but it builds new strings: <b>O(n) memory</b>. And it does all that work even if the very first letter is wrong."], { clean: true });
    push(1, ["Chỉ cần so từng cặp đối xứng", "Just compare mirrored pairs"], ["Chữ đầu phải giống chữ cuối, chữ thứ hai giống chữ áp chót… Vậy hãy đi <b>từ hai đầu vào giữa</b>, ngay trên chuỗi gốc.", "The first letter must equal the last, the second the one before it… So walk <b>from both ends to the middle</b>, right on the original string."], { mirror: true });

    let i = 0, j = n - 1, answer = true;
    const same = [], skip = [], now = () => ({ i, j, same: [...same], skip: [...skip] });
    push(2, ["Hai con trỏ ở hai đầu", "Two pointers at the ends"], ["<b>i</b> đi từ trái sang, <b>j</b> đi từ phải về.", "<b>i</b> comes from the left, <b>j</b> from the right."], { ...now(), lines: [0] });
    while (i < j) {
      const a = chars[i], b = chars[j];
      if (!word(a)) {
        const w = sign(a);
        skip.push(i);
        push(2, ["Bên trái không phải chữ", "Not a letter on the left"], [`${w[0]} không tính. <b>i bước qua</b>.`, `${w[1]} does not count. <b>i steps over it</b>.`], { ...now(), hop: i, lines: [1, 2, 3] });
        i++;
      } else if (!word(b)) {
        const w = sign(b);
        skip.push(j);
        push(2, ["Bên phải không phải chữ", "Not a letter on the right"], [`${w[0]} không tính. <b>j bước qua</b>.`, `${w[1]} does not count. <b>j steps over it</b>.`], { ...now(), hop: j, lines: [1, 4, 5] });
        j--;
      } else if (low(a) !== low(b)) {
        answer = false;
        push(2, [`${low(a)} khác ${low(b)}`, `${low(a)} is not ${low(b)}`], ["Một cặp lệch là đủ để kết luận. <b>Dừng ngay.</b>", "One wrong pair settles it. <b>Stop here.</b>"], { ...now(), bad: true, lines: [1, 6, 7] });
        break;
      } else {
        push(2, [`${low(a)} bằng ${low(b)}`, `${low(a)} equals ${low(b)}`], a === b ? ["Cặp này khớp. <b>Cả hai bước vào trong.</b>", "This pair matches. <b>Both step inwards.</b>"] : [`${a} và ${b} chỉ khác hoa thường, vẫn khớp. <b>Cả hai bước vào trong.</b>`, `${a} and ${b} differ only in case, so they match. <b>Both step inwards.</b>`], { ...now(), good: true, lines: [1, 8, 9] });
        same.push(i++, j--);
      }
    }
    if (answer) push(2, ["Hai con trỏ đã gặp nhau", "The pointers have met"], ["Không còn cặp nào để so, và chưa cặp nào lệch. Chuỗi <b>đối xứng</b>.", "No pairs are left and none was wrong. The string <b>is a palindrome</b>."], { ...now(), met: true, lines: [1, 10] });
    if (answer !== plain) throw new Error("recorded run differs from reversing the cleaned string");

    const end = { ...now(), bad: !answer, met: answer };
    push(3, ["Xong", "Done"], [`Đáp án là <b>${answer}</b>.`, `The answer is <b>${answer}</b>.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự được ghé nhiều nhất một lần: thời gian <b>O(n)</b>. Chỉ có hai con trỏ: bộ nhớ <b>O(1)</b>.", "Each character is visited at most once: <b>O(n)</b> time. Only two pointers: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài có tính <b>đối xứng</b> thì cho hai con trỏ đi từ hai đầu. Mỗi vòng chỉ làm một việc: bỏ qua, so sánh, hoặc bước tiếp.", "When a problem is <b>symmetric</b>, send two pointers in from both ends. Each round does one thing: skip, compare, or step."], end);
    return { chars, answer, steps };
  },

  draw(st, g, { chars }) {
    const { W } = g, n = chars.length, pitch = Math.min(62, (W - 4) / Math.max(1, n)), c = Math.min(48, pitch - 3), y = 104, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, word = (ch) => /[a-z0-9]/i.test(ch);
    const over = st.i !== undefined && st.i >= st.j;
    chars.forEach((ch, k) => {
      const at = st.i !== undefined && !over && (k === st.i || k === st.j), hop = st.hop === k, same = st.same?.includes(k) || st.good && at, fade = !word(ch) && (st.clean || st.skip?.includes(k) && !hop);
      g.box("c" + k, X(k), y, c, c, { t: ch === " " ? "␣" : ch, size: c * .52, c: same ? "g2" : st.bad && at ? "red" : hop ? "g1" : at ? "g0" : st.met && word(ch) ? "g2" : "line", fill: same || at || st.met && word(ch) ? "tint" : "pane", on: at, pop: st.good && at || st.bad && at, dim: fade, ink: word(ch) ? undefined : "soft", r: 5 });
    });
    if (st.mirror) for (let a = 0; a < Math.floor(n / 2); a++) g.line("m" + a, X(a), y - c / 2 - 6, X(n - 1 - a), y - c / 2 - 6, { bend: Math.min(34, 4 + (n - 1 - 2 * a) * 2.4), c: a ? "soft" : "red", w: a ? 1 : 3 });
    if (at2(st) && !over) g.line("pair", X(st.i), y - c / 2 - 6, X(st.j), y - c / 2 - 6, { bend: Math.min(34, 6 + (st.j - st.i) * 2.4), c: st.good ? "g2" : "red", w: 3 });
    const low = y + c / 2 + 6;
    if (st.i !== undefined && !over) {
      g.tag("i", X(st.i), low, low + 38, "i", "g0");
      g.tag("j", X(st.j), low, low + 38, "j", "g0");
    }
    if (st.clean) {
      const kept = chars.map((ch, k) => [ch, k]).filter(([ch]) => word(ch)), Z = (k) => W / 2 + (k - (kept.length - 1) / 2) * pitch;
      kept.forEach(([ch, from], k) => g.box("k" + from, Z(k), low + 46, c, c, { t: ch.toLowerCase(), size: c * .52, c: "g0", fill: "tint", from: [X(from), y], r: 5 }));
    }
    g.text("floor", 0, low + 70, "");
    function at2(s) { return s.good || s.bad; }
  },
};
