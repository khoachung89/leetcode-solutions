const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 820, Short Encoding of Words. A word is read up to the next #, so it can only hide at the END of another word. Drop every word that is a suffix of another one; the rest pay their length plus one #. Viewers play, pause, step or scrub, switch language, change speed and try random up to six short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["time", "me", "bell", "be", "ell"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["time", "me", "bell"]] },
    ex1: { name: ["Không ai giấu được trong ai", "Nobody hides anywhere"], input: [["abc", "bcd", "cde"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6), w = []; while (w.length < n) { if (w.length && r(0, 1)) { const b = w[r(0, w.length - 1)]; if (r(0, 2) && b.length > 1) w.push(b.slice(r(1, b.length - 1))); else w.push(("abc"[r(0, 2)] + b).slice(0, 6)); } else w.push(arr(r(1, 5), () => "abc"[r(0, 2)]).join("")); } return [w];
  },
  code: [
    ["giữ = tập các từ khác nhau", "keep = set of the different words"],
    ["với mỗi từ w:", "for each word w:"],
    ["    với mỗi đuôi thật sự của w:     xóa đuôi đó khỏi giữ", "for each proper ending of w:     remove it from keep"],
    ["trả về tổng (độ dài + 1)     của các từ còn trong giữ", "return the sum of (length + 1)     over the words still in keep"],
  ],

  record([W0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [...new Set(W0)], K = new Set(D); for (const w of D) for (let k = 1; k < w.length; k++) K.delete(w.slice(k)); const answer = [...K].reduce((a, w) => a + w.length + 1, 0), nv = W0.reduce((a, w) => a + w.length + 1, 0), n = D.length, sm = n <= 7 && Math.max(...D.map((w) => w.length)) <= 7 && answer <= 40, ho = D.map((w) => (K.has(w) ? -1 : D.findIndex((h) => K.has(h) && h !== w && h.endsWith(w)))), enc = sm ? [...K].map((w) => w + "#").join("") : "", at = D.map((w) => { if (!sm) return 0; for (let i = 0; i < enc.length; i++) if (enc.startsWith(w + "#", i)) return i; return -1; }), px = D.find((w) => D.some((h) => h !== w && h.startsWith(w)) && K.has(w)), dup = W0.length - n, id = D.map((_, i) => i); if (at.includes(-1)) throw new Error("not readable");
    push(0, ["Viết mọi từ vào một chuỗi ngắn nhất", "Write all words into one shortest string"], ["Mỗi từ phải đọc được bằng cách bắt đầu ở một chỗ nào đó và <b>đọc tới ngay trước dấu # kế tiếp</b>. Chuỗi ngắn nhất dài bao nhiêu?", "Each word must be readable by starting somewhere and <b>reading up to the next #</b>. How short can the string be?"], { k: 0 });
    push(0, [`Ngắn nhất là ${num(answer)}`, `The shortest has ${numE(answer)}`], [sm ? `<b>${enc}</b>` : `Giữ lại ${num(K.size)} từ.`, sm ? `<b>${enc}</b>` : `${numE(K.size)} words are kept.`], { k: n, e: 1 });
    push(1, ["Viết từng từ kèm một dấu #?", "Write every word with its own #?"], nv > answer ? [`Hết <b>${num(nv)}</b> ký tự. Có từ đã nằm sẵn trong từ khác.`, `That takes <b>${numE(nv)}</b> characters. Some words are already inside others.`] : [`Hết ${num(nv)} ký tự. Ở đây không tiết kiệm được, nhưng thường có từ nằm sẵn trong từ khác.`, `That takes ${numE(nv)} characters. Nothing to save here, but often a word is already inside another.`], { k: 0 });
    push(2, ["Chỉ giấu được ở đuôi", "Only an ending can hide"], [`Từ nào cũng phải <b>kết thúc ngay trước dấu #</b>. Vậy nó dùng chung được khi là <b>phần đuôi</b> của từ khác.${px ? ` <b>${px}</b> là phần đầu của một từ khác, nhưng sau nó không có # nên không giấu được.` : ""}`, `Every word must <b>end right before a #</b>. So it can share only if it is the <b>ending</b> of another word.${px ? ` <b>${px}</b> is the beginning of another one, but no # follows it, so it cannot hide.` : ""}`], { k: 0, lines: [0] });
    if (sm) D.forEach((w, i) => { const h = ho[i]; push(2, h >= 0 ? [`${w} là đuôi của ${D[h]}: miễn phí`, `${w} ends ${D[h]}: free`] : [`${w}: phải viết riêng`, `${w}: needs its own place`], h >= 0 ? [`Đọc từ giữa ${D[h]}# là ra ${w}.`, `Start inside ${D[h]}# and you read ${w}.`] : [`Không từ nào khác kết thúc bằng ${w}. Tốn ${w.length} + 1 ký tự.`, `No other word ends with ${w}. It costs ${w.length} + 1.`], { k: i + 1, cur: i, h, lines: h >= 0 ? [1, 2] : [1, 3] }); }); else push(2, ["Xóa mọi đuôi khỏi tập", "Remove every ending from the set"], [`Còn ${num(K.size)} trên ${num(n)} từ.`, `${numE(K.size)} of ${numE(n)} words remain.`], { k: 0, lines: [1, 2, 3] });
    end([`Dài <b>${num(answer)}</b>.${dup ? ` Từ lặp lại chỉ tính một lần.` : ""}`, `Length <b>${numE(answer)}</b>.${dup ? " Repeated words count once." : ""}`], ["Từ dài tối đa 7 chữ nên mỗi từ chỉ có vài đuôi: gần như <b>O(tổng độ dài)</b>.", "Words have at most 7 letters, so just a few endings each: about <b>O(total length)</b>."], ["Đọc kỹ điều kiện <b>dừng ở đâu</b>: nó quyết định dùng chung được đầu hay đuôi.", "Look closely at <b>where the reading stops</b>: it decides whether beginnings or endings can be shared."], { k: n, e: 1 });
    return { answer, steps, D: sm ? D : [], ho, enc, at, sm, answer };
  },

  draw(st, g, { D, ho, enc, at, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const mx = Math.max(...D.map((w) => w.length)), u = 27, rx = W / 2 + ((mx + 1) * u) / 2, y0 = y + 14; D.forEach((w, i) => { const cy = y0 + i * 29, on = i < st.k, free = ho[i] >= 0, cur = st.cur === i, hst = st.h != null && st.h === i; [...w].forEach((c, j) => { const x = rx - (w.length - j + 0.5) * u, tail = hst && w.length - j <= D[st.cur].length; g.box("w" + i + "_" + j, x, cy, u - 3, 25, { t: c, size: 15, bold: true, r: 5, c: tail ? "g1" : on ? (free ? "g3" : "g2") : "soft", fill: on || tail ? "tint" : "pane", on: cur || tail, dim: on && free && !cur && !st.e }); }); g.box("h" + i, rx - 0.5 * u, cy, u - 3, 25, { t: "#", size: 14, bold: true, r: 5, c: on && !free ? "g2" : "line", ink: on && !free ? undefined : "soft", fill: "pane" }); }); y = y0 + D.length * 29 + 2; note("el", ["chuỗi ngắn nhất", "the shortest string"], { size: 12.5, c: "soft" }); const n = enc.length, per = n <= 16 ? n : Math.ceil(n / Math.ceil(n / 16)), rows = Math.ceil(n / per), v = Math.min(24, (W - 10) / per), y1 = y + 14, st0 = new Map(); at.forEach((a, i) => { if (!st0.has(a)) st0.set(a, i); }); let ow = 0, col = []; [...enc].forEach((c, i) => { col.push(ow); if (c === "#") ow++; }); [...enc].forEach((c, i) => { const cx = W / 2 + ((i % per) - (per - 1) / 2) * v, cy = y1 + Math.floor(i / per) * 46; g.box("e" + i, cx, cy, v - 2, 27, { t: st.e ? c : "", size: Math.max(11, v * 0.62), bold: true, r: 4, c: st.e ? (c === "#" ? "soft" : ["g2", "g0"][col[i] % 2]) : "line", fill: st.e && c !== "#" ? "tint" : "pane" }); if (st.e && st0.has(i)) g.text("a" + i, cx, cy + 22, "▲", { size: 12, c: ho[st0.get(i)] >= 0 ? "g3" : "g2" }); }); y = y1 + rows * 46 - 4; }
    if (st.done) ans([`${answer} ký tự`, `${answer} characters`]);
    g.text("floor", 0, y, "");
  },
};
