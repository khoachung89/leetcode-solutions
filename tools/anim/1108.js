const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1108, Defanging an IP Address. Copy each character, writing three in place of every dot. Viewers play, pause, step or scrub, switch language, change speed and try random addresses. It reads like a string building visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1.1.1.1"] },
    long: { name: ["Số dài hơn", "Longer numbers"], input: ["10.0.12.7"] },
    big: { name: ["Dài nhất", "The longest"], input: ["255.100.50.0"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 }, () => f(3) ? f(30) : f(256)).join(".")]; },
  code: [
    "parts = []",
    "for ch in address:",
    "    if ch == \".\": parts.append(\"[.]\")",
    "    else: parts.append(ch)",
    "return \"\".join(parts)",
  ],

  record([s]) {
    const steps = [], plain = s.split(".").join("[.]"), out = [];
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, done, ...extra });

    push(0, ["Bọc mỗi dấu chấm bằng ngoặc vuông", "Put brackets round every dot"], ["Mỗi <b>.</b> thành <b>[.]</b>. Làm vậy để địa chỉ không bị hiểu là đường dẫn bấm được.", "Each <b>.</b> becomes <b>[.]</b>, so that the address no longer turns into a link."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${plain}</b>`, `<b>${plain}</b>`], { done: s.length });
    push(1, ["Nối chuỗi từng chút một?", "Glue the string bit by bit?"], ["Ở nhiều ngôn ngữ, chuỗi <b>không sửa được</b>: mỗi lần nối là chép lại cả chuỗi, dễ thành O(n²).", "In many languages strings <b>cannot be changed</b>: each join copies it all, which can cost O(n²)."]);
    push(1, ["Gom vào danh sách, nối một lần", "Collect pieces, join once"], ["Chữ số thì <b>chép nguyên</b>. Dấu chấm thì thêm mảnh <b>[.]</b>.", "Copy digits <b>as they are</b>. For a dot, add the piece <b>[.]</b>."]);

    push(2, ["Danh sách còn trống", "The list is empty"], ["Đọc từ trái sang.", "Read from the left."], { lines: [0] });
    [...s].forEach((c, i) => { out.push(c === "." ? "[.]" : c); done = i + 1; push(2, c === "." ? ["Dấu chấm thành [.]", "A dot becomes [.]"] : [`Chép ${c}`, `Copy ${c}`], c === "." ? ["Một ký tự vào, <b>ba ký tự ra</b>.", "One character in, <b>three out</b>."] : ["Giữ nguyên.", "Unchanged."], { i, lines: c === "." ? [1, 2] : [1, 3] }); });
    const answer = out.join("");
    if (answer !== plain) throw new Error("recorded run differs from splitting at dots");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { lines: [4] });
    push(3, ["Chi phí", "Cost"], [`Mỗi ký tự một bước: thời gian và bộ nhớ đều <b>O(n)</b>.`, "One step per character: time and memory are both <b>O(n)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Python viết gọn: <b>address.replace(\".\", \"[.]\")</b>. Tự viết thì nhớ gom rồi nối một lần.", "In Python simply <b>address.replace(\".\", \"[.]\")</b>. By hand, collect and join once."]);
    return { s, answer, steps };
  },

  draw(st, g, { s, answer }) {
    const { W } = g, n = s.length, m = answer.length, p = Math.min(46, (W - 10) / Math.max(m, 5)), c = p - Math.min(6, p * .12), y1 = 16 + c / 2, y2 = y1 + c + 64, X = (k, len) => W / 2 + (k - (len - 1) / 2) * p, f = Math.min(24, c * .62);
    let k = 0;
    [...s].forEach((ch, i) => {
      const dot = ch === ".", now = st.i === i, w = dot ? 3 : 1, from = [X(i, n), y1], in2 = i < st.done, tone = dot ? "g1" : "g0";
      g.box("a" + i, X(i, n), y1, c, c, { t: ch, size: f, bold: dot, c: tone, fill: now || dot ? "tint" : "pane", on: now, dim: st.part === 2 && in2 && !now && .4 });
      if (in2) (dot ? ["[", ".", "]"] : [ch]).forEach((x, j) => g.box(`b${i}_${j}`, X(k + j, m), y2, c, c, { t: x, size: f, bold: dot, c: dot && j !== 1 ? "g2" : tone, fill: dot ? "tint" : "pane", on: now, from }));
      if (now) g.line("dn", X(i, n), y1 + c / 2 + 6, X(k + (w - 1) / 2, m), y2 - c / 2 - 8, { arrow: true, c: dot ? "g2" : "soft", w: 3 });
      k += w;
    });
    g.text("floor", 0, y2 + c / 2 + 10, "");
  },
};
