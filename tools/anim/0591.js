const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 591, Tag Validator. A code snippet is read piece by piece while the names of open tags go on and off a stack, and CDATA is jumped over. Viewers play, pause, step or scrub, switch language, change speed and try random snippets. It reads like a bracket matching and parser visualizer.",
  limit: 400,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["<DIV><B>Hi</B><![CDATA[<div>]]></DIV>"] },
    cross: { name: ["Thẻ bắt chéo", "Crossed tags"], input: ["<A>1<B>22</A>3</B>"] },
    two: { name: ["Hai thẻ ngoài", "Two outer tags"], input: ["<A>ok</A><B>no</B>"] },
  },
  random() {
    const R = (k) => Math.floor(Math.random() * k), pick = (x) => x[R(x.length)];
    const name = () => pick(["A", "B", "DIV", "UL", "P"]);
    const part = (d) => { const r = R(5); return r === 0 ? "<![CDATA[" + pick(["<a>", "]", "</B>"]) + "]]>" : r < 3 && d < 2 ? tag(d + 1) : pick(["hi", "7", "a b"]); };
    const tag = (d) => { const a = name(); return `<${a}>${part(d)}${R(3) ? "" : part(d)}</${R(9) ? a : name()}>`; };
    let s;
    do { s = tag(0); if (!R(6)) s = s.replace("</", "<"); } while (s.length > 44);
    return [s];
  },
  code: [
    "while i < n:",
    "    if i > 0 and not stack: return False",
    '    if code.startswith("<![CDATA[", i):',
    '        if not stack or "]]>" not in code[i+9:]: return False',
    '        i = code.find("]]>", i + 9) + 3',
    '    elif code.startswith("</", i):',
    ["        # tên phải trùng với đỉnh ngăn xếp", "        # the name must equal the top of the stack"],
    "        if not stack or name != stack.pop(): return False",
    '    elif code[i] == "<":',
    "        if not 1_to_9_capitals(name): return False",
    "        stack.append(name)",
    "    elif not stack: return False",
    "    else: i += 1",
    "return n > 0 and not stack",
  ],

  record([s]) {
    const n = s.length, steps = [], E = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;"), cut = (x) => x.length > 24 ? x.slice(0, 22) + "…" : x, B = (x) => `<b>${E(cut(x))}</b>`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, s, spans: [], ...extra });
    let i = 0, ids = 0, depth = 1, why = null, answer = false;
    const stack = [], spans = [], solve = [];
    const run = (title, text, extra = {}) => solve.push([title, text, { i, stack: stack.map((x) => ({ ...x })), spans: spans.map((x) => ({ ...x })), run: true, ...extra }]);
    const fail = (title, text, reason, extra) => { why = reason; run(title, text, { bad: true, ...extra }); };

    while (i < n) {
      if (i > 0 && !stack.length) {
        fail(["Còn thừa sau thẻ ngoài cùng", "Something follows the outer tag"], [`Ngăn xếp đã trống mà vẫn còn ${B(s.slice(i))}. Cả đoạn phải nằm trong <b>một</b> thẻ duy nhất, nên sai.`, `The stack is already empty, yet ${B(s.slice(i))} is left. Everything must sit inside <b>one</b> tag, so this is invalid.`], ["có phần nằm ngoài thẻ ngoài cùng", "something lies outside the outer tag"], { cur: [i, n], lines: [0, 1] });
        break;
      }
      if (s.startsWith("<![CDATA[", i)) {
        const j = s.indexOf("]]>", i + 9);
        run(["Đây là đầu một đoạn CDATA", "A CDATA section starts here"], ["Khớp ngay luật 1, luật cụ thể nhất. Không được đọc nó như một thẻ.", "It fits rule 1, the most specific one. It must not be read as a tag."], { rule: 0, cur: [i, i + 9], lines: [0, 2] });
        if (!stack.length || j < 0) {
          fail(j < 0 ? ["CDATA không có chỗ kết thúc", "The CDATA never ends"] : ["CDATA nằm ngoài mọi thẻ", "CDATA outside every tag"], j < 0 ? ["Không tìm thấy <b>]]></b> phía sau, nên sai.", "There is no <b>]]></b> after it, so this is invalid."] : ["Chưa có thẻ nào mở nên CDATA không có chỗ đứng. Sai.", "No tag is open, so CDATA has no place here. Invalid."], j < 0 ? ["CDATA không được đóng", "a CDATA section is not closed"] : ["CDATA nằm ngoài thẻ", "CDATA lies outside the tag"], { rule: 0, cur: [i, i + 9], lines: [3] });
          break;
        }
        const a = i, inside = s.slice(i + 9, j);
        i = j + 3; spans.push({ a, b: i, c: "g3" });
        run(["Nhảy thẳng qua ]]>", "Jump right past ]]>"], [inside ? `${B(inside)} bên trong chỉ là chữ thô, không kiểm tra gì cả. Ngăn xếp giữ nguyên.` : "Bên trong rỗng. Ngăn xếp giữ nguyên.", inside ? `${B(inside)} inside is only raw text, so nothing is checked. The stack stays the same.` : "There is nothing inside. The stack stays the same."], { rule: 0, cur: [a, i], lines: [3, 4] });
      } else if (s.startsWith("</", i)) {
        const j = s.indexOf(">", i + 2), name = j < 0 ? "" : s.slice(i + 2, j), top = stack[stack.length - 1], end = j < 0 ? n : j + 1;
        run(["Đây là thẻ đóng", "A closing tag"], j < 0 ? ["Khớp luật 2. Cần tìm dấu <b>></b> để biết tên.", "It fits rule 2. We need a <b>></b> to know its name."] : [`Khớp luật 2. Tên cần đóng là ${name ? B(name) : "rỗng"}. So nó với <b>đỉnh</b> ngăn xếp.`, `It fits rule 2. The name to close is ${name ? B(name) : "empty"}. Compare it with the <b>top</b> of the stack.`], { rule: 1, cur: [i, end], lines: [0, 5, 6], look: true });
        if (j < 0 || !top || top.name !== name) {
          fail(j < 0 ? ["Không có dấu >", "No > is found"] : top ? [`${cut(name) || "Rỗng"} khác ${top.name}`, `${cut(name) || "Empty"} is not ${top.name}`] : ["Không có thẻ nào để đóng", "No tag to close"], j < 0 ? ["Thẻ đóng bị cụt, nên sai.", "The closing tag is cut off, so this is invalid."] : top ? [`Thẻ mở gần nhất là <b>${top.name}</b> và nó phải được đóng trước. Thẻ đóng này mang tên khác, nên sai.`, `The latest open tag is <b>${top.name}</b> and must close first. This closing tag has another name, so the snippet is invalid.`] : ["Ngăn xếp trống, nên thẻ đóng này sai.", "The stack is empty, so this closing tag is wrong."], j < 0 ? ["thẻ đóng bị cụt", "a closing tag is cut off"] : ["thẻ đóng không khớp thẻ mở gần nhất", "a closing tag does not fit the latest open tag"], { rule: 1, cur: [i, end], lines: [5, 7], look: true });
          break;
        }
        const a = i;
        stack.pop(); i = j + 1; spans.push({ a, b: i, c: top.c });
        run([`${name} trùng với đỉnh: lấy ra`, `${name} equals the top: pop it`], [stack.length ? `Cặp <b>${name}</b> đã khép. Giờ thẻ đang mở trong cùng là <b>${stack[stack.length - 1].name}</b>.` : `Cặp <b>${name}</b> đã khép và ngăn xếp <b>trống</b>. Sau đây không được còn gì nữa.`, stack.length ? `The <b>${name}</b> pair is complete. The innermost open tag is now <b>${stack[stack.length - 1].name}</b>.` : `The <b>${name}</b> pair is complete and the stack is <b>empty</b>. Nothing may follow now.`], { rule: 1, cur: [a, i], lines: [5, 7] });
      } else if (s[i] === "<") {
        const j = s.indexOf(">", i + 1), name = j < 0 ? "" : s.slice(i + 1, j), end = j < 0 ? n : j + 1, good = /^[A-Z]{1,9}$/.test(name);
        run(["Đây là thẻ mở", "An opening tag"], j < 0 ? ["Không phải CDATA, không phải <b>&lt;/</b>, nên là luật 3. Cần tìm dấu <b>></b>.", "Not CDATA and not <b>&lt;/</b>, so rule 3 applies. We need a <b>></b>."] : [`Không phải CDATA, không phải <b>&lt;/</b>, nên là luật 3. Tên là ${name ? B(name) : "rỗng"}: có đúng 1 đến 9 chữ hoa không?`, `Not CDATA and not <b>&lt;/</b>, so rule 3 applies. The name is ${name ? B(name) : "empty"}: is it 1 to 9 capital letters?`], { rule: 2, cur: [i, end], lines: [0, 8] });
        if (!good) {
          const long = /^[A-Z]+$/.test(name);
          fail(j < 0 ? ["Không có dấu >", "No > is found"] : ["Tên thẻ không hợp lệ", "The name is not allowed"], j < 0 ? ["Dấu &lt; này không mở được thẻ nào, nên sai.", "This &lt; opens no tag, so the snippet is invalid."] : [`Tên phải gồm 1 đến 9 chữ cái từ A đến Z. ${name ? B(name) + (long ? ` dài ${name.length} chữ` : " có ký tự khác") : "Ở đây tên rỗng"}, nên sai.`, `A name needs 1 to 9 letters from A to Z. ${name ? B(name) + (long ? ` has ${name.length} letters` : " has other characters") : "Here it is empty"}, so this is invalid.`], j < 0 ? ["có dấu < không mở được thẻ", "a < opens no tag"] : ["tên thẻ không hợp lệ", "a tag name is not allowed"], { rule: 2, cur: [i, end], lines: [9] });
          break;
        }
        const a = i, c = "g" + [0, 1, 2, 4][ids % 4];
        stack.push({ name, id: ids++, c, at: a }); depth = Math.max(depth, stack.length); i = j + 1; spans.push({ a, b: i, c });
        run([`Đặt ${name} lên ngăn xếp`, `Push ${name} on the stack`], [`Tên hợp lệ. Nhớ <b>${name}</b> ở đỉnh: thẻ đóng tiếp theo phải mang đúng tên này, trừ khi có thẻ khác mở trước đó.`, `The name is fine. Keep <b>${name}</b> on top: the next closing tag must carry this name, unless another tag opens first.`], { rule: 2, cur: [a, i], lines: [9, 10] });
      } else {
        if (!stack.length) {
          fail(["Chữ nằm ngoài thẻ", "Text outside any tag"], [`Chưa có thẻ nào mở mà đã gặp ${B(s[i])}. Sai.`, `No tag is open, yet here is ${B(s[i])}. Invalid.`], ["có chữ nằm ngoài thẻ", "there is text outside the tag"], { rule: 3, cur: [i, i + 1], lines: [11] });
          break;
        }
        const a = i;
        while (i < n && s[i] !== "<") i++;
        const w = s.slice(a, i), top = stack[stack.length - 1].name;
        spans.push({ a, b: i, c: "soft" });
        run(["Chữ thường: đi qua", "Plain text: walk past"], [`${w.trim() ? B(w) : "Khoảng trắng"} nằm trong thẻ <b>${top}</b> đang mở nên hợp lệ.${w.length > 1 ? ` Gộp ${w.length} ký tự vào một bước.` : ""}`, `${w.trim() ? B(w) : "White space"} sits inside the open tag <b>${top}</b>, so it is fine.${w.length > 1 ? ` All ${w.length} characters in one step.` : ""}`], { rule: 3, cur: [a, i], lines: [11, 12] });
      }
    }
    if (!why) {
      answer = n > 0 && !stack.length;
      const left = stack.map((x) => x.name).join(", ");
      if (answer) run(["Hết đoạn code, ngăn xếp trống", "End of the code, empty stack"], ["Mọi thẻ đã mở đều được đóng đúng thứ tự: <b>hợp lệ</b>.", "Every opened tag was closed in the right order: <b>valid</b>."], { lines: [13] });
      else fail(["Hết code mà còn thẻ mở", "The code ends with open tags"], n ? [`Ngăn xếp còn <b>${left}</b> chưa đóng, nên sai.`, `Still on the stack and never closed: <b>${left}</b>. Invalid.`] : ["Đoạn code rỗng, không có thẻ nào. Sai.", "The snippet is empty and has no tag. Invalid."], ["còn thẻ chưa đóng", "a tag is never closed"], { lines: [13] });
    }

    // Independent check: hide CDATA, then strip innermost pairs until only the outer one is left.
    let r = s.replace(/<!\[CDATA\[.*?\]\]>/g, "~"), old;
    do { old = r; r = r.replace(/<([A-Z]{1,9})>[^<]*<\/\1>/g, (m, _, at, all) => at === 0 && m.length === all.length ? "@" : "~"); } while (r !== old);
    if ((r === "@") !== answer) throw new Error("recorded run differs from repeated stripping");

    push(0, ["Đoạn code này có hợp lệ không?", "Is this snippet valid?"], ["Cả đoạn phải là <b>một thẻ duy nhất</b>: mở đầu bằng &lt;TÊN>, kết thúc bằng &lt;/TÊN> cùng tên.", "The whole snippet must be <b>one single tag</b>: it starts with &lt;NAME> and ends with &lt;/NAME> of the same name."]);
    push(0, ["Bốn thứ có thể gặp", "Four things can appear"], ["Đoạn CDATA, thẻ đóng, thẻ mở, và chữ thường. Tên thẻ dài <b>1 đến 9 chữ hoa</b>.", "A CDATA section, a closing tag, an opening tag, and plain text. A tag name has <b>1 to 9 capital letters</b>."], { spans, rules: true });
    push(0, ["CDATA là vùng miễn kiểm tra", "CDATA is a free zone"], ["Mọi thứ giữa <b>&lt;![CDATA[</b> và <b>]]></b> chỉ là chữ thô, kể cả khi trông giống thẻ.", "Everything between <b>&lt;![CDATA[</b> and <b>]]></b> is raw text, even when it looks like a tag."], { spans, rules: true, rule: 0 });
    push(1, ["Chỉ đếm thẻ mở và thẻ đóng?", "Just count opens and closes?"], ["Thử đoạn này: A mở 1 đóng 1, B mở 1 đóng 1. Đếm thì đủ, nhưng hai cặp <b>bắt chéo nhau</b> nên vẫn sai.", "Try this one: A opens once and closes once, and so does B. The counts agree, yet the two pairs <b>cross</b>, so it is invalid."], { s: "<A><B></A></B>", spans: [{ a: 0, b: 3, c: "g0" }, { a: 3, b: 6, c: "g1" }, { a: 6, b: 10, c: "g0" }, { a: 10, b: 14, c: "g1" }], arcs: [[1, 8, "g0"], [4, 12, "g1"]], calc: [{ c: "g0", t: ["A: <strong>1</strong> mở, <strong>1</strong> đóng", "A: <strong>1</strong> open, <strong>1</strong> close"] }, { c: "g1", t: ["B: <strong>1</strong> mở, <strong>1</strong> đóng", "B: <strong>1</strong> open, <strong>1</strong> close"] }] });
    const cd = s.indexOf("<![CDATA["), real = cd >= 0 && s.indexOf(">", cd) > 0, T = real ? s : "<A><![CDATA[<b>]]></A>", ta = real ? cd : 3, tb = T.indexOf(">", ta) + 1;
    push(1, ["Thấy < là đọc thành thẻ?", "Read every < as a tag?"], [`Đọc từ dấu &lt; tới dấu > gần nhất thì tên thẻ sẽ là ${B(T.slice(ta + 1, tb - 1))}. Vô nghĩa! <b>Thứ tự kiểm tra</b> rất quan trọng.`, `From this &lt; to the nearest >, the tag name would be ${B(T.slice(ta + 1, tb - 1))}. Nonsense! The <b>order of the checks</b> matters.`], { s: T, cur: [ta, tb], bad: true });
    push(2, ["Mở sau thì phải đóng trước", "Last opened, first closed"], ["Khi các cặp lồng đúng, thẻ mở <b>gần nhất</b> luôn đóng trước. Đó chính là <b>ngăn xếp</b>: chỉ nhìn phần tử trên đỉnh.", "When pairs nest properly, the <b>latest</b> open tag always closes first. That is a <b>stack</b>: only its top matters."], { s: "<A><B></B></A>", spans: [{ a: 0, b: 3, c: "g0" }, { a: 3, b: 6, c: "g1" }, { a: 6, b: 10, c: "g1" }, { a: 10, b: 14, c: "g0" }], arcs: [[1, 12, "g0"], [4, 8, "g1"]] });
    push(2, ["Hỏi từ cụ thể đến chung", "Ask from specific to general"], ["Con trỏ i đi từ trái sang. Tại mỗi chỗ, thử lần lượt luật 1 đến 4. CDATA đứng đầu vì nó <b>cũng bắt đầu bằng &lt;</b>.", "Pointer i walks from the left. At each spot try rules 1 to 4 in order. CDATA comes first because it <b>also starts with &lt;</b>."], { i: 0, stack: [], run: true, lines: [0] });
    for (const [a, b, c] of solve) push(2, a, b, c);
    const last = solve[solve.length - 1][2], look = { ...last, rule: undefined, lines: [], end: true };
    push(3, answer ? ["Kết quả: hợp lệ", "Result: valid"] : ["Kết quả: không hợp lệ", "Result: invalid"], answer ? ["Trả về <b>true</b>. Mỗi thẻ mở có thẻ đóng cùng màu với nó.", "Return <b>true</b>. Each opening tag has a closing tag in its colour."] : [`Trả về <b>false</b>: ${E(why[0])}.`, `Return <b>false</b>: ${E(why[1])}.`], { ...look, lines: last.lines });
    push(3, ["Chi phí", "Cost"], ["Con trỏ i chỉ đi tới, không bao giờ quay lại: thời gian <b>O(n)</b>. Ngăn xếp tên thẻ tốn nhiều nhất <b>O(n)</b> bộ nhớ.", "Pointer i only moves forward, never back: <b>O(n)</b> time. The stack of names takes at most <b>O(n)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Lồng nhau thì nghĩ đến <b>ngăn xếp</b>. Khi nhiều mẫu bắt đầu giống nhau, thử <b>mẫu cụ thể nhất trước</b>.", "Nesting calls for a <b>stack</b>. When several patterns start alike, test <b>the most specific one first</b>."], look);
    return { n, depth, answer, steps };
  },

  draw(st, g, { n, depth }) {
    const { W } = g, phone = W < 560, place = (len) => {
      const c = Math.max(19, Math.min(34, (W - 6) / (len + 1))), cols = Math.min(len + 1, Math.floor((W - 4) / c)), x0 = (W - cols * c) / 2;
      return { c, X: (k) => x0 + (k % cols + .5) * c, Y: (k) => 52 + Math.floor(k / cols) * (c + 24) };
    };
    const { c, X, Y } = place(st.s.length), full = place(n);
    const inCur = (k) => st.cur && k >= st.cur[0] && k < st.cur[1];
    [...st.s].forEach((ch, k) => {
      const sp = st.spans.find((x) => k >= x.a && k < x.b), hot = inCur(k), col = hot && st.bad ? "red" : sp?.c;
      g.box("c" + k, X(k), Y(k), c - 2, c + 3, { t: ch, size: Math.min(20, c * .72), r: 3, c: col || (hot ? "red" : "line"), fill: col && col !== "soft" ? "tint" : "pane", on: hot && st.bad });
      if (hot) g.line("u" + k, X(k) - c / 2, Y(k) + c / 2 + 6, X(k) + c / 2, Y(k) + c / 2 + 6, { c: "red", w: 4 });
    });
    for (const [a, b, col] of st.arcs || []) g.line("arc" + col, X(a), Y(a) - c / 2 - 4, X(b), Y(b) - c / 2 - 4, { bend: b - a > 9 ? 24 : b - a > 6 ? 18 : 10, c: col, w: 3 });
    if (st.run && !st.end) {
      const k = Math.min(st.i, st.s.length);
      g.text("i", X(k), Y(k) + (inCur(k) ? c / 2 + 18 : c / 2 + 12), "▲i", { c: "red", bold: true, size: 14 });
    }
    // Under the code: the four rules, tried in order, and the stack of open names.
    const top = full.Y(n) + full.c / 2 + 50, rh = 33, lw = phone ? 156 : 170, sw = phone ? 142 : 200, all = phone ? W - 8 : Math.min(W - 8, 780), lx = (W - all) / 2, sx = lx + all - sw / 2, base = top + 24 + rh * 4;
    if (st.run || st.rules) {
      const names = [["1.  <![CDATA[", ["nhảy qua ]]>", "jump past ]]>"]], ["2.  </", ["so với đỉnh, rồi lấy ra", "compare with the top, pop"]], ["3.  <", ["kiểm tra tên, rồi đặt lên", "check the name, push"]], [["4.  chữ khác", "4.  other text"], ["đi tiếp, nếu có thẻ đang mở", "go on, if a tag is open"]]];
      g.text("lt", lx + lw / 2, top, ["Luật, thử lần lượt", "Rules, in this order"], { bold: true, c: "ink", size: 15 });
      names.forEach(([p, does], k) => {
        const on = st.rule === k, y = top + 24 + rh * (k + .5);
        g.box("r" + k, lx + lw / 2, y, lw, rh - 5, { t: p, size: 15, c: on ? "red" : "line", on, fill: on ? "tint" : "pane" });
        if (!phone) g.text("d" + k, lx + lw + 14, y, does, { a: "start", size: 15, c: on ? "red" : "soft", bold: on });
      });
    }
    if (st.run) {
      const ph = Math.min(rh, rh * 4 / Math.max(depth, 1));
      g.text("st", sx, top, ["Ngăn xếp thẻ mở", "Stack of open tags"], { bold: true, c: "ink", size: 15 });
      g.line("sl", sx - sw / 2, top + 24, sx - sw / 2, base, { c: "soft" });
      g.line("sb", sx - sw / 2, base, sx + sw / 2, base, { c: "soft" });
      g.line("sr", sx + sw / 2, base, sx + sw / 2, top + 24, { c: "soft" });
      if (!st.stack.length) g.text("se", sx, base - 18, ["trống", "empty"], { size: 14 });
      st.stack.forEach((x, k) => {
        const last = k === st.stack.length - 1;
        g.box("k" + x.id, sx, base - ph * (k + .5) - 1, sw - 10, Math.max(ph - 5, 4), { t: ph > 14 ? x.name : "", size: 16, c: st.look && last ? "red" : x.c, fill: "tint", on: last, from: [X(x.at), Y(x.at)] });
      });
    }
    g.text("floor", 0, base + 2, "");
  },
};
