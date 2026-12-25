const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1328, Break a Palindrome. Lower the first letter of the left half that is not a; its mirror image stays, so the symmetry breaks. The middle letter mirrors itself and is useless. If the half is all a, raise the last letter to b. Viewers play, pause, step or scrub, switch language, change speed and try random short palindromes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabaa"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abccba"] },
    ex1: { name: ["Phải đi sâu hơn", "Further inside"], input: ["aaczcaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const h = arr(r(0, 4), () => "aaabz"[r(0, 4)]), mid = r(0, 1) || !h.length ? "abc"[r(0, 2)] : ""; return [h.join("") + mid + [...h].reverse().join("")];
  },
  code: [
    ["chuỗi chỉ có 1 chữ     →     trả về rỗng          (đổi gì vẫn đối xứng)", "a single letter     →     return empty          (always a palindrome)"],
    ["với i ở nửa trái          (bỏ qua chữ chính giữa):", "for i in the left half          (skip the middle letter):"],
    ["    chữ ở i khác a:     đổi thành a,     trả về", "    letter i is not a:     change it to a,     return"],
    ["nửa trái toàn a:     đổi chữ cuối thành b,     trả về", "left half all a:     change the last letter to b,     return"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, h = Math.floor(n / 2); let at = -1; for (let i = 0; i < h; i++) if (s[i] !== "a") { at = i; break; } const last = at < 0, p = last ? n - 1 : at, nc = last ? "b" : "a", answer = n < 2 ? "" : s.slice(0, p) + nc + s.slice(p + 1), sm = n <= 13, sh = (x) => (n <= 24 ? `<b>${x}</b>` : ""), md = n % 2 && n > 1 ? s.slice(0, h) + (s[h] === "a" ? "b" : "a") + s.slice(h + 1) : "";
    push(0, ["Đổi đúng một chữ để hết đối xứng", "Change exactly one letter to break the symmetry"], [`Chuỗi ${sh(s)} đọc xuôi ngược như nhau. Đổi một chữ cho nó không còn như vậy, và kết quả phải <b>nhỏ nhất theo thứ tự từ điển</b>.`, `The string ${sh(s)} reads the same both ways. Change one letter so it no longer does, giving the <b>smallest result in dictionary order</b>.`], { S: s, ar: 1 });
    push(0, n < 2 ? ["Không làm được", "Impossible"] : [n <= 24 ? `Kết quả: ${answer}` : "Có kết quả", n <= 24 ? `Result: ${answer}` : "There is a result"], n < 2 ? ["Một chữ thì đổi gì cũng vẫn đối xứng.", "One letter stays a palindrome whatever it is."] : [`Đổi chữ ở vị trí ${num(p)} thành ${nc}.`, `Letter ${numE(p)} becomes ${nc}.`], { S: answer || s, hit: n < 2 ? -1 : p });
    push(1, md ? ["Đổi chữ chính giữa?", "Change the middle letter?"] : ["Cứ đổi chữ đầu tiên khác a là xong?", "Just change the first letter that is not a?"], md ? [`Được ${sh(md)}: <b>vẫn đối xứng</b>. Chữ ở giữa là ảnh gương của chính nó.`, `That gives ${sh(md)}: <b>still a palindrome</b>. The middle letter is its own mirror image.`] : ["Đúng, miễn là nó ở <b>nửa trái</b>. Chuỗi lẻ có chữ chính giữa thì đổi nó vẫn đối xứng; còn nếu toàn a thì không có gì để hạ.", "Yes, as long as it is in the <b>left half</b>. In an odd string changing the middle letter keeps the symmetry; and if all are a there is nothing to lower."], md ? { S: md, md: h, ar: 1 } : { S: s, ar: 1 });
    push(2, ["Hạ một chữ xuống a, càng sớm càng tốt", "Lower a letter to a, as early as possible"], ["Thứ tự từ điển do <b>chỗ khác nhau đầu tiên</b> quyết định. Đổi ở nửa trái thì chữ đối xứng bên phải vẫn như cũ, nên <b>chắc chắn hết đối xứng</b>.", "Dictionary order is decided by the <b>first difference</b>. After a change in the left half its mirror letter stays, so the symmetry <b>surely breaks</b>."], { S: s, hf: 1, lines: n < 2 ? [0] : [1] });
    if (n > 1 && sm) { for (let i = 0; i < h; i++) { if (i === at) { push(2, [`Vị trí ${i}: ${s[i]} thành a`, `Place ${i}: ${s[i]} becomes a`], [`Chữ đối xứng của nó vẫn là ${s[i]}. Xong.`, `Its mirror letter is still ${s[i]}. Done.`], { S: answer, hit: i, pr: 1, hf: 1, lines: [2] }); break; } push(2, [`Vị trí ${i}: đã là a`, `Place ${i}: already a`], ["Không thể nhỏ hơn nữa, đi tiếp.", "It cannot get smaller, move on."], { S: s, cu: i, hf: 1, lines: [1, 2] }); } if (last) push(2, ["Nửa trái toàn a", "The left half is all a"], ["Không thể làm nhỏ đi. Buộc phải tăng, và <b>tăng ít nhất</b> là đổi chữ cuối thành b.", "It cannot get smaller. We must go up, and the <b>smallest rise</b> is turning the last letter into b."], { S: answer, hit: n - 1, pr: 1, lines: [3] }); } else if (n > 1) push(2, ["Quét nửa trái", "Scan the left half"], ["Dừng ở chữ đầu tiên khác a.", "Stop at the first letter that is not a."], { S: "", lines: [1, 2, 3] });
    end(n < 2 ? ["Chuỗi rỗng.", "The empty string."] : [n <= 24 ? `${sh(answer)}.` : `Đổi vị trí ${num(p)} thành ${nc}.`, n <= 24 ? `${sh(answer)}.` : `Place ${numE(p)} becomes ${nc}.`], ["Quét nửa chuỗi một lần: <b>O(n)</b>.", "Half the string, once: <b>O(n)</b>."], ["Muốn nhỏ nhất theo từ điển? Sửa <b>càng sớm càng tốt</b>; buộc phải tăng thì sửa <b>càng muộn càng tốt</b>.", "Smallest in dictionary order? Lower <b>as early as possible</b>; if you must raise, do it <b>as late as possible</b>."], { S: answer || s, hit: n < 2 ? -1 : p, pr: 1, lines: n < 2 ? [0] : last ? [3] : [2] });
    return { answer, steps, n, h, sm, s, tx: n < 2 ? "\"\"" : n <= 24 ? answer : "✓", answer };
  },

  draw(st, g, { n, h, sm, s, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(48, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 22, sz = Math.min(18, u * 0.6); [...st.S].forEach((c, i) => { const hit = st.hit === i, md = st.md === i, mi = st.pr && st.hit === n - 1 - i && n > 1; g.box("c" + i, X(i), y0, u - 5, 38, { t: c, size: sz, bold: true, r: 7, c: hit ? "g2" : md ? "red" : mi ? "g1" : st.cu === i ? "g1" : st.hf && i < h ? "g0" : "soft", fill: st.hf && i >= h && !hit && !mi ? "pane" : "tint", on: hit || md || st.cu === i || !!mi }); if (n < 12) g.text("i" + i, X(i), y0 + 29, String(i), { size: 12, c: "soft" }); }); y = y0 + 40; if (st.hf || st.ar || st.pr) { for (let i = 0; i < h; i++) { const on = st.pr && (st.hit === i || st.hit === n - 1 - i); if (st.pr && !on) continue; g.line("m" + i, X(i), y, X(n - 1 - i), y, { c: on ? "red" : "soft", w: on ? 2.6 : 1.5, bend: -(12 + ((h - i) * 34) / h) * (n < 3 ? 0.6 : 1) }); } y += 54; } if (st.md != null) note("mm", ["vẫn đối xứng", "still a palindrome"], { c: "red", bold: true, size: 14.5 }); }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
