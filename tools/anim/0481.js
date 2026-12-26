const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 481, Magical String. The string describes itself: its digits are the lengths of its own groups. So read it with one finger while writing it with the other, and the reading finger never catches up. Viewers play, pause, step or scrub, switch language, change speed and try random the first 1 to 14 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6] },
    ex1: { name: ["Chỉ một chữ số", "Just one digit"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 14)];
  },
  code: [
    ["s = [1, 2, 2],     đọc = 2", "s = [1, 2, 2],     read = 2"],
    ["khi s chưa đủ n chữ số:", "while s has fewer than n digits:"],
    ["    viết thêm s[đọc] chữ số,     1 và 2 thay phiên nhau", "    write s[read] more digits,     1s and 2s taking turns"],
    ["    đọc += 1", "    read += 1"],
    ["trả về số chữ số 1 trong n chữ số đầu", "return the number of 1s in the first n digits"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = [1, 2, 2], S = []; let rd = 2; while (s.length < n) { const k = s[rd], d = 3 - s[s.length - 1], from = s.length; for (let i = 0; i < k; i++) s.push(d); if (n <= 24) S.push({ rd, k, d, from, len: s.length }); rd++; } let answer = 0; for (let i = 0; i < n; i++) if (s[i] === 1) answer++; const sm = n <= 24, fin = s.length;
    push(0, ["Chuỗi tự mô tả chính nó", "A string that describes itself"], ["Chỉ gồm 1 và 2, bắt đầu bằng 1. Ghi <b>độ dài từng nhóm</b> chữ số giống nhau liền nhau, ta lại được <b>đúng chuỗi đó</b>.", "Only 1s and 2s, starting with 1. Write down <b>the length of each group</b> of equal neighbours and you get <b>the same string</b> again."], { u: sm ? fin : 3, g: 1 });
    push(0, [`${num(n)} chữ số đầu có ${num(answer)} số 1`, `The first ${n === 1 ? "digit has" : numE(n) + " digits have"} ${numE(answer)} one${es(answer)}`], ["Hàng dưới là độ dài các nhóm: đọc lên giống hệt hàng trên.", "The lower row holds the group lengths: it reads just like the upper one."], { u: sm ? fin : 3, g: 1, ct: 1 });
    push(1, ["Có công thức cho chữ số thứ i không?", "Is there a formula for digit i?"], ["Không ai biết công thức nào. Ngay cả câu “số 1 có chiếm đúng một nửa không” <b>vẫn chưa ai chứng minh được</b>. Phải <b>viết chuỗi ra</b>, và viết cho nhanh.", "No simple one is known. Even whether the 1s make up exactly half is <b>still unproven</b>. So we must <b>write the string out</b>, and do it fast."], { u: 3 });
    push(2, ["Vừa đọc vừa viết", "Read while writing"], ["Gieo sẵn <b>1 2 2</b>. Chữ số đang đọc cho biết <b>nhóm kế tiếp dài bao nhiêu</b>; còn chữ số trong nhóm thì 1 và 2 thay phiên.", "Start with <b>1 2 2</b>. The digit being read tells <b>how long the next group is</b>; the digit inside the group switches between 1 and 2."], { u: 3, rd: 2, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Đọc ${t.k}: viết ${t.k === 1 ? "một" : "hai"} số ${t.d}`, `Read ${t.k}: write ${t.k === 1 ? "one" : "two"} ${t.d}${t.k === 1 ? "" : "s"}`], [`Nhóm trước là số ${3 - t.d}, nên nhóm này là số <b>${t.d}</b>. Đã có ${t.len} chữ số${t.len >= n ? ", <b>đủ rồi</b>" : ""}.`, `The last group was ${3 - t.d}s, so this one is <b>${t.d}</b>. Now ${t.len} digits${t.len >= n ? ", <b>enough</b>" : ""}.`], { u: t.len, rd: t.rd, from: t.from, lines: [1, 2, 3] })); else push(2, ["Cứ đọc một, viết một hoặc hai", "Read one, write one or two"], [`Tới khi đủ ${num(n)} chữ số.`, `Until there are ${numE(n)} digits.`], { u: 3, lines: [1, 2, 3] });
    push(2, [`Đếm số 1 trong ${num(n)} chữ số đầu`, `Count the 1s in the first ${numE(n)}`], [fin > n ? (n < 3 ? "Phần gieo sẵn dài hơn cần thiết, chỉ đếm phần đầu." : "Nhóm cuối viết <b>dư một chữ số</b>, không đếm nó.") : "Vừa đúng, không dư chữ số nào.", fin > n ? (n < 3 ? "The start is longer than needed; count only the front." : "The last group wrote <b>one digit too many</b>; leave it out.") : "Exactly enough, no digit too many."], { u: sm ? fin : 3, ct: 1, lines: [4] });
    end([`Có <b>${num(answer)}</b> số 1.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> one${es(answer)}.`], ["Mỗi chữ số viết một lần, đọc nhiều nhất một lần: <b>O(n)</b>.", "Each digit is written once and read at most once: <b>O(n)</b>."], ["Dãy tự sinh ra mình: <b>hai con trỏ</b> trên cùng một mảng, một đọc chậm, một viết nhanh.", "A sequence that feeds itself: <b>two pointers</b> on one array, a slow reader and a fast writer."], { u: sm ? fin : 3, ct: 1 });
    return { answer, steps, n, s: sm ? s : [1, 2, 2], sm, as: num(answer), answer };
  },

  draw(st, g, { n, s, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = Math.max(s.length, 3), cw = Math.min(42, (W - 6) / m), x0 = (W - m * cw) / 2, X = (i) => x0 + (i + 0.5) * cw; y += 20; const y1 = y + 18; s.forEach((d, i) => { const see = i < st.u, nw = st.from != null && i >= st.from && i < st.u, r1 = i === st.rd, cnt = st.ct && sm && d === 1 && i < n, out = st.ct && sm && i >= n; g.box("c" + i, X(i), y1, cw - 3, 34, { t: see ? String(d) : "", size: Math.max(11, Math.min(18, cw * 0.6)), bold: true, r: 5, c: !see ? "line" : cnt ? "g2" : r1 ? "g3" : nw ? "g1" : d === 1 ? "g0" : "soft", fill: !see ? "none" : cnt || r1 ? "solid" : "tint", on: nw, dim: out }); }); if (st.rd != null) g.text("rd", X(st.rd), y1 - 26, g.t(["đọc", "read"]), { size: 12.5, bold: true, c: "g3" });
    y = y1 + 30; if (st.g || st.rd != null) { let i = 0, k = 0; const lim = Math.min(st.u, s.length); while (i < lim) { let j = i; while (j < lim && s[j] === s[i]) j++; const xa = X(i) - cw / 2 + 4, xb = X(j - 1) + cw / 2 - 4; g.line("u" + k, xa, y, xb, y, { c: "g3", w: 2.4 }); g.text("l" + k, (xa + xb) / 2, y + 15, String(j - i), { size: 15, bold: true, c: k === st.rd ? "g3" : "soft" }); i = j; k++; } } y += 34; note("lg", st.g || st.rd != null ? ["dưới: độ dài mỗi nhóm", "below: the length of each group"] : [" ", " "], { size: 13, c: "soft" }); if (!sm) note("b", ["(chuỗi quá dài để vẽ hết)", "(string too long to draw in full)"]);
    if (st.done) ans([as + " số 1", as.replace(/\./g, ",") + (as === "1" ? " one" : " ones")]);
    g.text("floor", 0, y, "");
  },
};
