const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1432, Max Difference You Can Get From Changing an Integer. The two changes are independent, so make the largest number and the smallest number separately. For the largest, turn the first digit below 9 into 9; for the smallest, mind the rule about a leading zero. Viewers play, pause, step or scrub, switch language, change speed and try random whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [19514] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [123456] },
    ex1: { name: ["Mọi chữ số như nhau", "All digits alike"], input: [555] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, r(0, 1) ? 99999 : 1999)];
  },
  code: [
    ["lớn nhất:     chữ số đầu tiên khác 9,     đổi mọi bản của nó thành 9", "largest:     the first digit that is not 9,     turn all its copies into 9"],
    ["nhỏ nhất:", "smallest:"],
    ["    chữ số đứng đầu khác 1:     đổi mọi bản của nó thành 1          (không được là 0)", "    leading digit is not 1:     turn all its copies into 1          (0 is not allowed)"],
    ["    đứng đầu là 1:     chữ số đầu tiên khác 0 và 1,     đổi mọi bản thành 0", "    leading digit is 1:     the first digit other than 0 and 1,     turn all its copies into 0"],
    ["trả về lớn nhất − nhỏ nhất", "return largest − smallest"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = String(N), hx = [...s].findIndex((c) => c !== "9"), H = hx < 0 ? s : s.replaceAll(s[hx], "9"), one = s[0] === "1", lx = one ? [...s].findIndex((c) => c !== "0" && c !== "1") : 0, L = lx < 0 ? s : s.replaceAll(s[lx], one ? "0" : "1"), answer = Number(H) - Number(L), cnt = (c) => s.split(c).length - 1, tN = (v) => num(Number(v)), eN = (v) => numE(Number(v));
    push(0, ["Hai lần đổi chữ số, chênh nhau bao nhiêu?", "Change a digit twice, how far apart?"], ["Chọn một chữ số x, thay <b>mọi bản của x</b> bằng y. Từ số ban đầu làm hai lần <b>riêng rẽ</b>. Hai kết quả chênh nhau nhiều nhất bao nhiêu? Không được có số 0 đứng đầu.", "Pick a digit x and replace <b>all its copies</b> by y. Do this twice, <b>separately</b>, from the same number. How far apart can the results be? No leading zero."], {});
    push(0, [`Nhiều nhất ${num(answer)}`, `${numE(answer)} at most`], [`${tN(H)} − ${tN(L)}.`, `${eN(H)} − ${eN(L)}.`], { h: 1, l: 1 });
    push(1, ["Đổi chữ số đầu thành 0 cho nhỏ nhất?", "Turn the first digit into 0 for the smallest?"], [`Số ${tN(N)} sẽ có <b>0 đứng đầu</b>, không được phép. Chữ số đầu chỉ xuống được tới 1.`, `Then ${eN(N)} would have a <b>leading zero</b>, which is forbidden. The first digit can only go down to 1.`], { z: 1 });
    push(2, ["Tách thành hai việc", "Split into two jobs"], ["Hai lần đổi không dính tới nhau: làm một số <b>lớn nhất</b>, một số <b>nhỏ nhất</b>. Chữ số ở hàng cao đáng giá hơn mọi hàng thấp cộng lại, nên <b>nhìn từ trái sang</b>.", "The two changes do not interact: make one number <b>as large</b> and one <b>as small</b> as possible. A higher place outweighs all lower ones, so <b>look from the left</b>."], {});
    push(2, hx < 0 ? ["Lớn nhất: toàn số 9 rồi", "Largest: all 9s already"] : [`Lớn nhất: đổi ${s[hx]} thành 9`, `Largest: turn ${s[hx]} into 9`], hx < 0 ? ["Không tăng thêm được nữa.", "It cannot go any higher."] : [`${s[hx]} là chữ số đầu tiên khác 9.${cnt(s[hx]) > 1 ? ` Cả ${cnt(s[hx])} bản của nó đều đổi, càng tốt.` : ""} Được <b>${tN(H)}</b>.`, `${s[hx]} is the first digit that is not 9.${cnt(s[hx]) > 1 ? ` All ${cnt(s[hx])} copies change, which only helps.` : ""} This gives <b>${eN(H)}</b>.`], { h: 1, x: hx < 0 ? null : s[hx], lines: [0] });
    push(2, !one ? [`Nhỏ nhất: đổi ${s[0]} thành 1`, `Smallest: turn ${s[0]} into 1`] : lx < 0 ? ["Nhỏ nhất: không giảm được nữa", "Smallest: it cannot go lower"] : [`Nhỏ nhất: đổi ${s[lx]} thành 0`, `Smallest: turn ${s[lx]} into 0`], !one ? [`Chữ số đầu đáng giá nhất nhưng không được là 0, nên hạ xuống 1: <b>${tN(L)}</b>.`, `The first digit matters most but may not be 0, so lower it to 1: <b>${eN(L)}</b>.`] : lx < 0 ? ["Số chỉ gồm 1 đứng đầu với các số 0 và 1. Đổi 1 thành 0 sẽ làm hỏng chữ số đầu.", "It has only 0s and 1s with a leading 1. Turning 1 into 0 would ruin the first digit."] : [`Đứng đầu đã là 1, để yên. ${s[lx]} là chữ số đầu tiên khác 0 và 1, đổi thành 0 được <b>${tN(L)}</b>. Không đổi 1, vì chữ số đầu cũng sẽ thành 0.`, `The first digit is already 1, leave it. ${s[lx]} is the first digit other than 0 and 1; turning it into 0 gives <b>${eN(L)}</b>. Do not touch 1, or the first digit becomes 0 too.`], { h: 1, l: 1, w: lx < 0 ? null : s[lx], lines: one ? [1, 3] : [1, 2] });
    end([`${tN(H)} − ${tN(L)} = <b>${num(answer)}</b>`, `${eN(H)} − ${eN(L)} = <b>${numE(answer)}</b>`], ["Đi qua các chữ số vài lần: <b>O(số chữ số)</b>.", "A few passes over the digits: <b>O(number of digits)</b>."], ["Muốn một số lớn hay nhỏ nhất? Sửa <b>chữ số ở hàng cao nhất</b> còn sửa được.", "To make a number as large or small as possible, change the <b>highest digit</b> you still can."], { h: 1, l: 1, lines: [4] });
    return { answer, steps, s, H, L, lb: [num(answer), numE(answer)], answer };
  },

  draw(st, g, { s, H, L, lb }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = s.length, sw = 78, u = Math.min(44, (W - sw - 16) / n), x0 = (W + sw) / 2 - (n * u) / 2 - 4, X = (i) => x0 + (i + 0.5) * u, h = 48, row = (k, lb1, t, z, c, mk) => { const yy = y + 22 + z * h; g.text(k + "l", x0 - 12, yy, lb1, { size: 13.5, c: "soft", a: "end" }); [...t].forEach((d, i) => { const ch = d !== s[i]; g.box(k + i, X(i), yy, u - 7, 37, { t: d, size: 19, bold: true, r: 7, c: mk(i, ch), fill: ch || k === "s" ? "tint" : "pane", on: ch || (k === "s" && (s[i] === st.x || s[i] === st.w)) }); }); }; row("s", ["số ban đầu", "number"], s, 0, "g0", (i) => (st.z && i === 0 ? "red" : s[i] === st.x ? "g1" : s[i] === st.w ? "g3" : "g0")); if (st.h) row("h", ["lớn nhất", "largest"], H, 1, "g1", (i, ch) => (ch ? "g1" : "line")); if (st.l) row("w", ["nhỏ nhất", "smallest"], L, 2, "g3", (i, ch) => (ch ? "g3" : "line")); y += 3 * h;
    if (st.done) ans(lb);
    g.text("floor", 0, y, "");
  },
};
