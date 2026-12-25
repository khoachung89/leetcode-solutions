const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 58, Length of Last Word. Reading from the right end, it skips the trailing spaces and counts letters until the next space. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a string algorithm visualizer.",
  limit: 34,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["fly to moon  "] },
    clean: { name: ["Không có dấu cách cuối", "No trailing space"], input: ["Hello World"] },
    one: { name: ["Một từ", "One word"], input: ["  day "] },
  },
  random() {
    const word = () => Array.from({ length: 1 + Math.floor(Math.random() * 4) }, () => "abcdeghiklmnotuy"[Math.floor(Math.random() * 16)]).join(""), gap = (k) => " ".repeat(Math.floor(Math.random() * k));
    return [gap(2) + Array.from({ length: 1 + Math.floor(Math.random() * 3) }, word).join(" ") + gap(4)];
  },
  code: [
    "i = len(s) - 1",
    "while i >= 0 and s[i] == \" \":",
    "    i -= 1",
    "length = 0",
    "while i >= 0 and s[i] != \" \":",
    "    length += 1",
    "    i -= 1",
    "return length",
  ],

  record([s]) {
    const chars = [...s], n = chars.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const words = s.trim().split(/\s+/), last = words[words.length - 1], plain = last.length, from = s.lastIndexOf(last);
    const word = Array.from({ length: plain }, (_, k) => from + k), tail = n - from - plain;

    push(0, ["Từ cuối cùng dài bao nhiêu?", "How long is the last word?"], ["Chuỗi gồm các từ cách nhau bằng dấu cách. Có thể có <b>dấu cách thừa</b> ở đầu, ở giữa hay ở cuối.", "The string is made of words with spaces between them. There may be <b>extra spaces</b> at the start, in the middle or at the end."]);
    push(0, [`Ở đây là ${plain}`, `Here it is ${plain}`], [`Từ cuối là <b>${last}</b>, có ${plain} chữ.`, `The last word is <b>${last}</b>, with ${plain} letter${plain === 1 ? "" : "s"}.`], { word });
    push(1, ["Tách ra thành danh sách từ?", "Split it into words?"], [`Được, nhưng phải tạo ra ${words.length} từ chỉ để dùng một từ: tốn <b>O(n) bộ nhớ</b>.`, `It works, but builds ${words.length} word${words.length === 1 ? "" : "s"} just to use one: <b>O(n) memory</b>.`], { split: words });
    push(1, ["Đi từ bên phải", "Come from the right"], ["Từ cuối nằm ở <b>bên phải</b>, vậy hãy bắt đầu từ đó. Phần còn lại không cần xem.", "The last word is on <b>the right</b>, so start there. The rest never has to be read."], { arrow: true });

    let i = n - 1, length = 0;
    const got = [], skip = [], chip = () => [{ c: "g2", t: `length <strong>${length}</strong>` }];
    push(2, ["Đứng ở ký tự cuối", "Stand on the last character"], tail ? ["Đây là dấu cách, chưa phải chữ. <b>Bỏ qua các dấu cách ở cuối</b> trước đã.", "This is a space, not a letter. First <b>skip the trailing spaces</b>."] : ["Đây đã là chữ, nên <b>không có dấu cách nào</b> cần bỏ qua.", "This is already a letter, so there are <b>no spaces</b> to skip."], { i, got: [], skip: [], lines: [0] });
    while (i >= 0 && chars[i] === " ") {
      skip.push(i);
      push(2, ["Dấu cách ở cuối", "A trailing space"], ["Không thuộc từ nào. <b>Lùi sang trái.</b>", "It belongs to no word. <b>Step left.</b>"], { i, got: [], skip: [...skip], lines: [1, 2] });
      i--;
    }
    while (i >= 0 && chars[i] !== " ") {
      length++;
      got.push(i);
      push(2, [`Chữ ${chars[i]}: đếm ${length}`, `Letter ${chars[i]}: count ${length}`], length === 1 ? ["Đã chạm vào từ cuối. <b>Bắt đầu đếm.</b>", "We have reached the last word. <b>Start counting.</b>"] : [`Vẫn trong từ cuối. length = <b>${length}</b>.`, `Still inside the last word. length = <b>${length}</b>.`], { i, got: [...got], skip: [...skip], calc: chip(), lines: length === 1 ? [3, 4, 5, 6] : [4, 5, 6] });
      i--;
    }
    push(2, i < 0 ? ["Hết chuỗi", "Out of characters"] : ["Gặp dấu cách", "A space"], i < 0 ? ["Đã qua ký tự đầu tiên, nên từ cuối cũng <b>kết thúc</b>.", "We passed the first character, so the word <b>ends</b> here."] : ["Dấu cách này đứng trước từ cuối, nên <b>dừng đếm</b>.", "This space stands before the last word, so <b>stop counting</b>."], { i: i < 0 ? undefined : i, stop: true, got: [...got], skip: [...skip], calc: chip(), lines: [4] });
    if (length !== plain) throw new Error("recorded run differs from splitting");

    const end = { got: [...got], skip: [...skip], end: true };
    push(3, ["Xong", "Done"], [`Trả về <b>${length}</b>.`, `Return <b>${length}</b>.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất đi qua chuỗi một lần: thời gian <b>O(n)</b>, thường ít hơn nhiều. Bộ nhớ <b>O(1)</b>.", "At most one pass over the string: <b>O(n)</b> time, usually far less. <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi về <b>cái cuối cùng</b>? Hãy đi từ cuối lên. Thường sẽ dừng được sớm.", "A question about <b>the last one</b>? Walk from the end. You can often stop early."], end);
    return { chars, answer: length, steps };
  },

  draw(st, g, { chars }) {
    const { W } = g, n = chars.length, pitch = Math.min(62, (W - 4) / n), c = Math.min(50, pitch - 4), y = 76, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch;
    chars.forEach((ch, k) => {
      const got = st.got?.includes(k) || st.word?.includes(k), now = st.i === k, sp = ch === " ", skipped = st.skip?.includes(k);
      g.box("c" + k, X(k), y, c, c, { t: sp ? "␣" : ch, size: c * .5, c: now && (st.stop || sp) ? "red" : got ? "g2" : now ? "g0" : "line", fill: got ? "tint" : "pane", on: now || st.word?.includes(k) || st.end && got, pop: now && got, ink: sp ? "soft" : undefined, dim: skipped && !now ? .35 : st.end && !got && .45 });
      if (st.got?.includes(k)) g.text("q" + k, X(k), y + c / 2 + 18, String(st.got.indexOf(k) + 1), { size: Math.min(17, pitch * .5), c: "g2", bold: true });
    });
    if (st.arrow) g.line("way", X(n - 1), y + c / 2 + 26, X(0), y + c / 2 + 26, { arrow: true, c: "red", w: 3 });
    if (st.split) {
      const size = Math.min(110, (W - 4) / st.split.length);
      st.split.forEach((w, k) => g.box("w" + k, W / 2 + (k - (st.split.length - 1) / 2) * size, y + c / 2 + 40, size - 8, 38, { t: w, size: Math.min(18, (size - 12) / w.length * 1.6), c: k === st.split.length - 1 ? "g2" : "red", fill: "tint" }));
    }
    if (st.i !== undefined) g.tag("i", X(st.i), y - c / 2 - 6, y - c / 2 - 36, "i", st.stop ? "red" : "g0");
    g.text("floor", 0, y + c / 2 + 54, "");
  },
};
