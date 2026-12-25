const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 929, Unique Email Addresses. Clean the part before the at sign, leave the domain alone and count what lands in a set. Viewers play, pause, step or scrub, switch language, change speed and try random addresses. It reads like a string and hash set visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["test.email+alex@leetcode.com", "test.e.mail+bob.cathy@leetcode.com", "testemail+david@lee.tcode.com"]] },
    one: { name: ["Cùng một hộp thư", "One mailbox"], input: [["ab@x.com", "a.b@x.com", "ab+tag@x.com", "a.b+c.d@x.com"]] },
    dots: { name: ["Dấu chấm ở tên miền", "Dots in the domain"], input: [["x.y.z@d.e.f", "xyz@d.e.f", "xyz@def"]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), L = ["ann.lee", "annlee", "a.nnlee", "bo.b", "bob"], T = ["", "", "+work", "+a.b"], D = ["mail.com", "mail.com", "ma.il.com"]; return [Array.from({ length: 3 + f(2) }, () => L[f(5)] + T[f(4)] + "@" + D[f(3)])]; },
  code: [
    "seen = set()",
    "for email in emails:",
    "    local, domain = email.split(\"@\", 1)",
    "    local = local.split(\"+\", 1)[0].replace(\".\", \"\")",
    "    seen.add(local + \"@\" + domain)",
    "return len(seen)",
  ],

  record([emails]) {
    // Reference answer: walk the letters one at a time.
    const slow = (e) => { let out = "", skip = false, dom = false; for (const c of e) { if (c === "@") { dom = true; skip = false; } if (!dom && c === "+") skip = true; if (!skip && (dom || c !== ".")) out += c; } return out; };
    const plain = new Set(emails.map(slow)).size, steps = [], seen = [];
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: seen.map((x) => [...x]), done, ...extra });

    push(0, ["Có bao nhiêu hộp thư khác nhau?", "How many different mailboxes?"], ["Trước @: <b>dấu chấm bị bỏ qua</b>, và mọi thứ <b>từ dấu + trở đi cũng bị bỏ</b>. Sau @ thì giữ nguyên.", "Before the @: <b>dots are ignored</b>, and everything <b>from the + on is dropped</b>. After the @ nothing changes."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Phần màu đỏ bị bỏ đi.", "The red parts are dropped."], { mark: true });
    push(1, ["Xóa hết dấu chấm trong cả địa chỉ?", "Remove every dot in the address?"], ["Sai: ở tên miền, dấu chấm <b>có nghĩa</b>. lee.tcode.com khác leetcode.com.", "Wrong: in the domain a dot <b>matters</b>. lee.tcode.com is not leetcode.com."]);
    push(1, ["Đưa về dạng chuẩn rồi bỏ vào tập hợp", "Normalise, then put in a set"], ["Tách ở @, dọn phần trước, ghép lại. Hai địa chỉ cùng hộp thư sẽ cho <b>cùng một chuỗi</b>, và tập hợp tự bỏ cái trùng.", "Split at the @, clean the front, join again. The same mailbox gives <b>the same string</b>, and the set drops repeats."]);

    push(2, ["Tập hợp còn trống", "The set is empty"], ["Dọn từng địa chỉ.", "Clean the addresses one by one."], { lines: [0] });
    emails.forEach((e, k) => {
      const [l, d] = e.split("@"), clean = l.split("+")[0].replaceAll(".", "") + "@" + d, had = seen.find((x) => x[0] === clean), cut = l !== clean.split("@")[0];
      if (!had) seen.push([clean, k]);
      done = k + 1;
      push(2, [`Địa chỉ ${k + 1} thành ${clean}`, `Address ${k + 1} becomes ${clean}`], had ? ["<b>Đã có</b> trong tập hợp.", "<b>Already</b> in the set."] : [`${cut ? "" : "Không có gì để bỏ. "}<b>Mới</b>, thêm vào.`, `${cut ? "" : "Nothing to drop. "}<b>New</b>, so add it.`], { now: k, hit: clean, lines: [1, 2, 3, 4] });
    });
    const answer = seen.length;
    if (answer !== plain) throw new Error("recorded run differs from walking the letters");

    push(3, ["Xong", "Done"], [`Tập hợp có <b>${answer}</b> địa chỉ. Trả về <b>${answer}</b>.`, `The set holds <b>${answer}</b>. Return <b>${answer}</b>.`], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ký tự đọc vài lần: thời gian và bộ nhớ đều <b>O(tổng độ dài)</b>.", "Each character is read a few times: time and memory are both <b>O(total length)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn đếm “khác nhau theo một quy tắc”: <b>đưa về dạng chuẩn</b> rồi dùng tập hợp. Bài 49 cũng vậy.", "To count things that differ “under some rule”: <b>normalise</b>, then use a set. 49 (Group Anagrams) does it too."]);
    return { emails, answer, steps };
  },

  draw(st, g, { emails }) {
    const { W } = g, wt = (c) => "mw@".includes(c) ? 1.55 : "iljtfr.".includes(c) ? .75 : 1.05, wide = (t) => [...t].reduce((a, c) => a + wt(c), 0), cw = Math.min(14, (W - 10) / Math.max(...emails.map(wide))), rh = 34, Y = (k) => 18 + k * rh, low = 18 + emails.length * rh + 22, size = Math.min(20, cw * 1.55);
    emails.forEach((e, k) => { const now = st.now === k, at = e.indexOf("@"), plus = e.indexOf("+"), show = st.mark || now; [...e].forEach((c, i) => { const out = i < at && (c === "." || plus >= 0 && plus < at && i >= plus); g.text(`c${k}_${i}`, W / 2 + (wide(e.slice(0, i)) + wt(c) / 2 - wide(e) / 2) * cw, Y(k), c, { size, bold: now, c: show && out ? "red" : i > at ? "g1" : i === at ? "soft" : "g0", dim: st.part === 2 && !now && k < st.done && .4 }); }); if (now) g.box("row", W / 2, Y(k), Math.min(W - 4, wide(e) * cw + 14), rh - 4, { t: "", c: "g3", fill: "none", r: 8, layer: 0 }); });
    if (st.part > 1) g.line("sep", W * .2, low - 14, W * .8, low - 14, { c: "line", w: 2 });
    st.seen.forEach(([t, k], i) => { const hit = st.hit === t, w = Math.min(W - 12, t.length * 10.5 + 24); g.box("s" + t, W / 2, low + 14 + i * 40, w, 32, { t, size: Math.min(17, (w - 14) / t.length * 1.75), c: "g2", fill: hit ? "tint" : "pane", on: hit, from: [W / 2, Y(k)] }); });
    g.text("floor", 0, low + emails.length * 40 - 2, "");
  },
};
