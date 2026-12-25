const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2182, Construct String With Repeat Limit. Always write the largest letter left, up to the limit. If copies remain, put exactly one of the next smaller letters in between and return to the large one at once. Viewers play, pause, step or scrub, switch language, change speed and try random short words and limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["dcddbdcd", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cczazcc", 3] },
    ex1: { name: ["Không có gì để chen", "Nothing to put in between"], input: ["aaaa", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 11), () => "abcd"[r(0, 3)]).join(""); return [a, r(1, Math.min(4, a.length))];
  },
  code: [
    ["đếm mỗi chữ;     i = chữ lớn nhất còn lại", "count every letter;     i = the largest letter left"],
    ["lặp:     viết chữ i,   min(số còn lại, giới hạn) lần", "repeat:     write letter i,   min(copies left, limit) times"],
    ["    chữ i đã hết:     chuyển sang chữ nhỏ hơn kế tiếp", "    letter i is used up:     move to the next smaller one"],
    ["    vẫn còn chữ i:     chen đúng 1 chữ lớn nhất trong các chữ nhỏ hơn;     không có thì dừng", "    copies remain:     insert exactly 1 of the largest smaller letters;     none left: stop"],
    ["trả về chuỗi đã viết", "return the written string"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const K = Array(26).fill(0); for (const c of s) K[c.charCodeAt(0) - 97]++; const ch = (i) => String.fromCharCode(97 + i), K0 = [...K], out = [], T = [], sm = s.length <= 14, L = K.map((v, i) => i).filter((i) => K[i]).reverse(), cp = () => L.map((i) => K[i]); let i = 25, ln = 0; const srt = L.map((x) => ch(x).repeat(K0[x])).join(""); let stopAt = null; while (i >= 0) { if (!K[i]) { i--; continue; } const tk = Math.min(K[i], k); out.push(ch(i).repeat(tk)); K[i] -= tk; ln += tk; if (sm) T.push({ c: ch(i), tk, left: K[i], S: out.join(""), nw: tk, R: cp(), w: 0 }); if (!K[i]) continue; let j = i - 1; while (j >= 0 && !K[j]) j--; if (j < 0) { stopAt = i; break; } out.push(ch(j)); K[j]--; ln++; if (sm) T.push({ c: ch(j), tk: 1, left: K[i], S: out.join(""), nw: 1, R: cp(), w: 1, b: ch(i) }); } const answer = out.join(""), bad2 = srt !== answer, full = L.map((x) => K0[x]);
    push(0, ["Ghép chuỗi lớn nhất", "Build the largest string"], [`Dùng các chữ của s, không chữ nào lặp liên tiếp quá <b>${num(k)}</b> lần. Không cần dùng hết.`, `Use the letters of s, none more than <b>${numE(k)}</b> time${es(k)} in a row. Not all must be used.`], { R: full, S: "" });
    push(0, sm ? [`Kết quả: ${answer}`, `Result: ${answer}`] : ["Kết quả", "The result"], ["Lớn nhất theo thứ tự từ điển.", "The largest in dictionary order."], { R: cp(), S: sm ? answer : "" });
    push(1, ["Xếp giảm dần là xong?", "Just sort in descending order?"], bad2 ? [`“${sm ? srt : "…"}” lặp quá ${num(k)} lần liên tiếp. Phải <b>chen chữ khác</b> vào giữa.`, `“${sm ? srt : "…"}” repeats more than ${numE(k)} in a row. Something must go <b>in between</b>.`] : ["Lần này đúng, vì không chữ nào vượt giới hạn.", "Right this time, since no letter exceeds the limit."], { R: L.map(() => 0), S: sm ? srt : "", bad: bad2 });
    push(2, ["Mỗi chỗ đặt chữ lớn nhất được phép", "The largest allowed letter everywhere"], ["So từ điển thì chỗ <b>đứng trước</b> quan trọng hơn. Nên cứ tham từ trái sang phải.", "In dictionary order <b>earlier places</b> matter more. So be greedy from left to right."], { R: full, S: "", lines: [0] });
    if (sm) T.slice(0, 12).forEach((t) => push(2, t.w ? [`Chen đúng một chữ ${t.c}`, `Insert exactly one ${t.c}`] : [`Viết ${t.c} × ${t.tk}`, `Write ${t.c} × ${t.tk}`], t.w ? [`Vẫn còn ${t.b} mà đã chạm giới hạn. Chen một thôi, để <b>quay lại ${t.b} sớm nhất</b>.`, `${t.b} is left but the limit is reached. Only one, to <b>return to ${t.b} as soon as possible</b>.`] : t.left ? [`Tối đa ${num(k)} lần liền. Còn ${t.left} chữ ${t.c}.`, `At most ${numE(k)} in a row. ${t.left} more ${t.c} left.`] : [`Hết chữ ${t.c}.`, `No ${t.c} left.`], { R: t.R, S: t.S, nw: t.nw, wd: t.w, lt: t.c, lines: t.w ? [1, 3] : [1, 2] })); else push(2, ["Viết lần lượt", "Write one after another"], ["Con trỏ đi từ z xuống a.", "A pointer moves from z to a."], { lines: [1, 2, 3] });
    if (stopAt !== null) push(2, [`Còn thừa ${ch(stopAt)}, đành dừng`, `${ch(stopAt)} is left over, stop`], ["Không còn chữ nhỏ hơn nào để chen. Đề cho phép không dùng hết.", "No smaller letter remains to put in between. Unused letters are allowed."], { R: cp(), S: sm ? answer : "", lines: [3] });
    end([`Chuỗi lớn nhất có <b>${num(answer.length)}</b> chữ.`, `The largest string has <b>${numE(answer.length)}</b> letter${es(answer.length)}.`], ["Mỗi chữ viết ra một lần, mỗi lần chen dò tối đa 26 chữ: <b>O(26·n)</b>.", "Each letter written once, each insertion scans up to 26: <b>O(26·n)</b>."], ["Lớn nhất theo từ điển? <b>Tham từ trái</b>, chen ít nhất có thể.", "Largest in dictionary order? <b>Greedy from the left</b>, insert as little as possible."], { R: cp(), S: sm ? answer : "", lines: [4] });
    return { answer, steps, L: sm ? L.map(ch) : [], F: full, k0: k, sm, answer };
  },

  draw(st, g, { L, F, k0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const m = L.length, cw = Math.min(52, (W - 20) / m), mx = Math.max(...F), h = Math.min(24, 150 / mx), yb = y + 8 + mx * h; L.forEach((c, i) => { const X = W / 2 + (i - (m - 1) / 2) * cw; for (let z = 0; z < F[i]; z++) { const on = z < st.R[i]; g.box(`t${i}_${z}`, X, yb - (z + 0.5) * h, cw - 10, h - 4, { t: "", r: 4, c: on ? "g" + (i % 5) : "line", fill: on ? "solid" : "none", dash: !on }); } g.text("c" + i, X, yb + 12, `${c}: ${st.R[i]}`, { size: 14, bold: true, c: st.lt === c ? "red" : "ink" }); }); y = yb + 32; const S = [...st.S], T0 = Math.max(S.length, 1), s = Math.min(34, (W - 10) / Math.max(answer.length, T0)); let run = 0, prev = ""; S.forEach((c, i) => { run = c === prev ? run + 1 : 1; prev = c; const nw = st.nw && i >= S.length - st.nw, bad = st.bad && run > k0; g.box("s" + i, W / 2 + (i - (S.length - 1) / 2) * s, y + 17, s - 4, 34, { t: c, size: Math.min(18, s * 0.6), bold: true, r: 5, c: bad ? "red" : "g" + (L.indexOf(c) % 5), fill: bad ? "solid" : "tint", on: !!nw }); }); y += 44; }
    if (st.done) ans(sm ? answer : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
