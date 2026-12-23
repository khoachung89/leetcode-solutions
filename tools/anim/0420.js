const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 420, Strong Password Checker. Letters of a password are deleted, replaced or inserted one at a time, and cards for the repeated runs show how much every deletion saves. Viewers play, pause, step or scrub, switch language, change speed and try random passwords. It reads like a greedy algorithm visualizer.",
  samples: {
    main: { name: ["Quá dài", "Too long"], input: ["aaaaaak7777pqrcccccmnopq"] },
    mid: { name: ["Vừa độ dài", "Right length"], input: ["aaaaaabbb7"] },
    short: { name: ["Quá ngắn", "Too short"], input: ["aaab"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], n = pick([3 + Math.floor(Math.random() * 3), 6 + Math.floor(Math.random() * 15), 21 + Math.floor(Math.random() * 5)]);
    let s = "", long = 0;
    while (s.length < n) {
      const run = long < 4 && Math.random() < .35 ? 3 + Math.floor(Math.random() * 5) : 1, ch = pick("abcdefgXY123".replace(s.slice(-1) || "?", ""));
      if (run > 1) long++;
      s += ch.repeat(run);
    }
    return [s.slice(0, n)];
  },
  code: [
    ["missing = 3 - so_nhom_da_co   # chữ thường, chữ HOA, số", "missing = 3 - kinds_present   # lower, UPPER, digit"],
    ["for run in runs:              # đoạn lặp dài 3 trở lên", "for run in runs:              # equal characters, 3 or more"],
    "    replace += run // 3",
    "    mod0 += run % 3 == 0;  mod1 += run % 3 == 1",
    "if n < 6:   return max(missing, 6 - n)",
    "if n <= 20: return max(missing, replace)",
    "delete = n - 20",
    "replace -= min(delete, mod0)",
    "replace -= min(max(delete - mod0, 0), 2 * mod1) // 2",
    "replace -= max(delete - mod0 - 2 * mod1, 0) // 3",
    "return delete + max(missing, replace)",
  ],

  record([s]) {
    const n = s.length, steps = [], KIND = [/[a-z]/, /[A-Z]/, /[0-9]/], POOL = ["xyzw", "KMPR", "2468"], names = [["chữ thường", "a lowercase letter"], ["chữ hoa", "an uppercase letter"], ["chữ số", "a digit"]];
    const items = [...s].map((ch, i) => ({ id: "c" + i, ch, st: "" })), runs = [];
    for (let i = 0; i < n;) { let j = i; while (j < n && s[j] === s[i]) j++; if (j - i >= 3) { runs.push({ ch: s[i], ids: items.slice(i, j) }); for (let x = i; x < j; x++) items[x].run = runs.length - 1; } i = j; }
    const live = () => items.filter((x) => x.st !== "del"), size = (r) => r.ids.filter((x) => x.st !== "del").length, has = (list) => KIND.map((k) => list.some((x) => k.test(x.ch)));
    const longest = (list) => { let best = 0, c = 0; list.forEach((x, i) => { c = i && list[i - 1].ch === x.ch ? c + 1 : 1; best = Math.max(best, c); }); return best; };
    const lack = KIND.map((_, k) => k).filter((k) => !has(items)[k]), missing = lack.length, needs = () => runs.reduce((a, r) => a + Math.floor(size(r) / 3), 0);
    const replace0 = needs(), over = Math.max(0, n - 20), under = Math.max(0, 6 - n);
    // The formula of solution.py.
    const mod = (k) => runs.filter((r) => size(r) % 3 === k).length, m0 = mod(0), m1 = mod(1);
    let rep = replace0;
    if (n > 20) { rep -= Math.min(over, m0); rep -= Math.floor(Math.min(Math.max(over - m0, 0), 2 * m1) / 2); rep -= Math.floor(Math.max(over - m0 - 2 * m1, 0) / 3); }
    const answer = n < 6 ? Math.max(missing, under) : over + Math.max(missing, rep);

    let edits = 0;
    const show = (x) => x.map((r) => ({ ...r }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, items: show(items), n: live().length, has: has(live()), cards: runs.map((r) => ({ ch: r.ch, len: size(r), fixed: r.ids.some((x) => x.st === "rep") || r.split })), ...extra });
    const list = (x, k) => x.map((i) => names[i][k]).join(k ? " and " : " và ");
    const tally = (more = []) => ({ calc: [{ c: "g3", t: [`Còn thiếu: <strong>${has(live()).filter((x) => !x).length}</strong> nhóm`, `Missing kinds: <strong>${has(live()).filter((x) => !x).length}</strong>`] }, ...more, { c: "g0", t: [`Đã sửa: <strong>${edits}</strong> lần`, `Edits so far: <strong>${edits}</strong>`] }] });

    push(0, ["Mật khẩu này đã đủ mạnh chưa?", "Is this password strong enough?"], ["Ba luật: dài <b>6 đến 20</b> ký tự; có chữ thường, chữ HOA và chữ số; <b>không ký tự nào lặp 3 lần liền nhau</b>.", "Three rules: <b>6 to 20</b> characters long; a lowercase letter, an uppercase letter and a digit; <b>no character three times in a row</b>."], { plain: true });
    const flaws = [[], []];
    if (over) { flaws[0].push(`dài ${n}, thừa ${over}`); flaws[1].push(`${over} too long`); }
    if (under) { flaws[0].push(`dài ${n}, thiếu ${under}`); flaws[1].push(`${under} too short`); }
    if (missing) { flaws[0].push(`thiếu ${list(lack, 0)}`); flaws[1].push(`missing ${list(lack, 1)}`); }
    if (runs.length) { flaws[0].push(`có ${runs.length} đoạn lặp`); flaws[1].push(`${runs.length} long run${runs.length > 1 ? "s" : ""}`); }
    push(0, flaws[0].length ? ["Những chỗ còn yếu", "Where it is weak"] : ["Đã đạt cả ba luật", "All three rules hold"], flaws[0].length ? [`Mật khẩu này: <b>${flaws[0].join("; ")}</b>.`, `This password: <b>${flaws[1].join("; ")}</b>.`] : ["Mật khẩu này đã mạnh sẵn, không cần sửa gì.", "This password is strong already, nothing needs changing."]);
    push(0, ["Cần ít nhất bao nhiêu lần sửa?", "What is the fewest number of edits?"], ["Mỗi lần được <b>chèn, xóa hoặc thay</b> đúng một ký tự. Hãy tìm số lần sửa <b>ít nhất</b> để mật khẩu trở nên mạnh.", "One edit <b>inserts, deletes or replaces</b> a single character. Find the <b>fewest</b> edits that make the password strong."]);

    const naive = missing + replace0 + over + under;
    push(1, ["Cách dễ nghĩ: sửa từng lỗi", "The obvious way: one flaw at a time"], [`Thêm nhóm còn thiếu: ${missing}. Phá đoạn lặp: ${replace0}. Chỉnh độ dài: ${over + under}. Cộng lại là <b>${naive}</b> lần.`, `Add missing kinds: ${missing}. Break the runs: ${replace0}. Fix the length: ${over + under}. That adds up to <b>${naive}</b>.`]);
    push(1, naive > answer ? ["Cộng như vậy là quá nhiều", "That sum is too high"] : ["Cộng như vậy không phải lúc nào cũng đúng", "That sum is not always right"], naive > answer ? [`Thật ra chỉ cần <b>${answer}</b> lần chứ không phải ${naive}, vì <b>một lần sửa có thể chữa hai lỗi</b>. Thay một chữ trong “aaa” bằng “K” vừa phá đoạn lặp, vừa thêm chữ hoa.`, `The real answer is <b>${answer}</b>, not ${naive}, because <b>one edit can cure two flaws</b>. Changing a letter of “aaa” to “K” breaks the run and adds an uppercase letter.`] : [`Ở đây tổng tình cờ đúng. Nhưng thay một chữ trong “aaa” bằng “K” chữa <b>hai lỗi cùng lúc</b>, nên cộng riêng từng lỗi thường bị thừa.`, `Here the sum happens to be right. But changing a letter of “aaa” to “K” cures <b>two flaws at once</b>, so adding flaws separately often overcounts.`]);
    const ways = 62 * (n + 1) + n + 61 * n, power = Math.floor(answer * Math.log10(ways));
    push(1, ["Thử mọi cách thì không xuể", "Trying everything is hopeless"], [`Chỉ với chữ và số, một lần sửa đã có ${ways} lựa chọn.${answer > 1 ? ` Dãy ${answer} lần sửa có khoảng <b>10 mũ ${power}</b> cách.` : " Mỗi lần sửa thêm lại nhân số cách lên."} Phải <b>đếm khéo</b> thay vì thử.`, `With letters and digits only, one edit already has ${ways} choices.${answer > 1 ? ` A chain of ${answer} edits has about <b>10 to the ${power}</b>.` : " Each further edit multiplies that again."} We must <b>count cleverly</b> instead.`]);

    push(2, ["Ý chính: cho một lần sửa làm nhiều việc", "Key idea: let one edit do several jobs"], ["Đếm số <b>nhóm còn thiếu</b> và số lần thay để phá <b>đoạn lặp</b>. Hai việc này làm chung được, nên lấy <b>max</b>, không lấy tổng.", "Count the <b>missing kinds</b> and the replacements that break the <b>runs</b>. One edit can do both, so take the <b>max</b>, not the sum."], tally());
    push(2, missing ? [`Thiếu ${missing} nhóm ký tự`, `${missing} kind${missing > 1 ? "s" : ""} missing`] : ["Đã đủ ba nhóm ký tự", "All three kinds are present"], missing ? [`Chưa có ${list(lack, 0)}. Vậy missing = <b>${missing}</b>.`, `There is no ${list(lack, 1).replace(/\ban? /g, "")}. So missing = <b>${missing}</b>.`.replace(" and ", " and no ")] : ["Có chữ thường, chữ hoa và chữ số. Vậy missing = <b>0</b>.", "Lowercase, uppercase and digit are all there. So missing = <b>0</b>."], { ...tally(), look: "kinds", lines: [0] });
    const RS = (v) => [{ c: "g1", t: [`Cần thay: <strong>${v}</strong>`, `Replacements: <strong>${v}</strong>`] }];
    let sum = 0;
    runs.forEach((r, k) => {
      const L = size(r), q = Math.floor(L / 3); sum += q;
      push(2, [`Đoạn “${r.ch}” dài ${L}: thay ${q} chữ`, `Run of ${L} “${r.ch}”: replace ${q}`], [`Cứ ba chữ liền nhau phải thay một chữ: ${L} chia 3 được <b>${q}</b>, dư <b>${L % 3}</b>.${n > 20 ? " Số dư sẽ cho biết xóa ở đâu có lợi." : ""}`, `Every three in a row need one replacement: ${L} divided by 3 is <b>${q}</b>, remainder <b>${L % 3}</b>.${n > 20 ? " The remainder will tell where deleting pays off." : ""}`], { ...tally(RS(sum)), hot: r.ids.map((x) => x.id), card: k, lines: [1, 2, 3] });
    });
    if (!runs.length) push(2, ["Không có đoạn lặp nào", "There are no long runs"], ["Không ký tự nào lặp 3 lần liền nhau, nên replace = <b>0</b>.", "No character appears three times in a row, so replace = <b>0</b>."], { ...tally(RS(0)), lines: [1] });

    // A character of kind k (any kind if k is null) that fits between its neighbours.
    const fresh = (k, a, b) => [...(k === null ? POOL.join("") : POOL[k])].find((c) => c !== a?.ch && c !== b?.ch);
    const around = (x) => { const l = live(), i = l.indexOf(x); return [l[i - 1], l[i + 1]]; };
    const wanting = () => { const h = has(live()), k = h.indexOf(false); return k < 0 ? null : k; };
    if (n < 6) {
      push(2, ["Quá ngắn: chỉ cần chèn", "Too short: insertions only"], [`Dù sao cũng phải chèn ${under} ký tự. Chèn vào giữa đoạn lặp thì phá luôn đoạn đó, chọn đúng nhóm thì bù luôn nhóm thiếu: max(${missing}, ${under}) = <b>${answer}</b>.`, `We must insert ${under} anyway. Inside a run an insertion breaks it, and with the right kind it fills a gap: max(${missing}, ${under}) = <b>${answer}</b>.`], { ...tally(), look: "size", lines: [4] });
      for (let e = 0; e < answer; e++) {
        const l = live(); let at = l.length, broke = false;
        for (let i = 2; i < l.length; i++) if (l[i].ch === l[i - 1].ch && l[i].ch === l[i - 2].ch) { at = i; broke = true; if (l[i].run !== undefined) runs[l[i].run].split = true; break; }
        const k = wanting(), ch = fresh(k, l[at - 1], l[at]);
        items.splice(at, 0, { id: "n" + e, ch, st: "ins" }); edits++;
        const jobs = [[`thêm một ký tự${k === null ? "" : `, có ${names[k][0]}`}${broke ? ", phá đoạn lặp" : ""}`], [`one more character${k === null ? "" : `, ${names[k][1]}`}${broke ? ", a broken run" : ""}`]];
        push(2, [`Chèn ${ch}`, `Insert ${ch}`], [`Một lần chèn được: <b>${jobs[0][0]}</b>.`, `This one edit gives: <b>${jobs[1][0]}</b>.`], { ...tally(), hot: ["n" + e], lines: [4] });
      }
    } else {
      if (n > 20) {
        push(2, [`Quá dài: buộc phải xóa ${over}`, `Too long: ${over} must be deleted`], [`Xóa ở đâu cũng tốn như nhau, nên hãy xóa <b>trong đoạn lặp</b> để đỡ phải thay. Đoạn có số dư nhỏ nhất là rẻ nhất: dư 0 chỉ cần xóa <b>một</b> chữ là bớt được một lần thay.`, `Every deletion costs the same, so delete <b>inside runs</b> to save replacements. The smallest remainder is the cheapest: with remainder 0, <b>one</b> deletion saves a replacement.`], { ...tally(RS(needs())), look: "size", lines: [6] });
        for (let e = 0; e < over;) {
          const open = runs.filter((r) => size(r) >= 3).sort((a, b) => size(a) % 3 - size(b) % 3), r = open[0], before = needs();
          if (r) {
            const rest = size(r) % 3, L = size(r), take = Math.min(rest + 1, over - e), cut = r.ids.filter((x) => x.st !== "del").slice(-take);
            cut.forEach((x) => x.st = "del"); e += take; edits += take;
            const saved = before - needs();
            push(2, [`Xóa ${take} chữ ${r.ch}`, `Delete ${take} of the ${r.ch}`], saved ? [`Đoạn “${r.ch}” dài ${L}, dư ${rest}. Xóa ${take} chữ còn ${L - take}, nên chỉ cần thay ${Math.floor((L - take) / 3)}: <b>bớt được một lần thay</b>.`, `The run of “${r.ch}” had ${L}, remainder ${rest}. With ${take} gone it has ${L - take} and needs ${Math.floor((L - take) / 3)}: <b>one replacement saved</b>.`] : [`Chỉ còn phải xóa ${take} chữ, mà đoạn “${r.ch}” dư ${rest} thì cần xóa ${rest + 1} mới có lợi. Lần xóa này chỉ để <b>bớt độ dài</b>.`, `Only ${take} deletion${take > 1 ? "s are" : " is"} left, but this run has remainder ${rest} and needs ${rest + 1} to pay off. This one only <b>cuts the length</b>.`], { ...tally(RS(needs())), hot: cut.map((x) => x.id), card: runs.indexOf(r), lines: [7 + rest] });
          } else {
            // No long run is left: drop characters whose loss breaks nothing.
            const cut = [];
            while (e < over) {
              const l = live(), kinds = has(l).filter(Boolean).length, x = [...l].reverse().find((y) => { const rest = l.filter((z) => z !== y); return longest(rest) < 3 && has(rest).filter(Boolean).length === kinds; });
              x.st = "del"; cut.push(x.id); e++; edits++;
            }
            push(2, [`Xóa nốt ${cut.length} chữ bất kỳ`, `Delete ${cut.length} more, anywhere`], ["Không còn đoạn lặp nào để tận dụng. Chỉ cần tránh làm mất một nhóm ký tự hoặc tạo ra đoạn lặp mới.", "No long run is left to profit from. Just avoid losing a kind of character or creating a new run."], { ...tally(RS(0)), hot: cut, lines: [9] });
          }
        }
      }
      const need = needs(), more = Math.max(missing, need);
      push(2, [`Còn phải thay: max(${missing}, ${need}) = ${more}`, `Still to replace: max(${missing}, ${need}) = ${more}`], more ? [`Còn thiếu ${missing} nhóm và cần ${need} lần thay để phá đoạn lặp. Làm chung nên chỉ tốn số lớn hơn: <b>${more}</b>.`, `${missing} kind${missing === 1 ? " is" : "s are"} missing and the runs need ${need} replacement${need === 1 ? "" : "s"}. Done together, they cost the larger number: <b>${more}</b>.`] : ["Không thiếu nhóm nào, cũng không còn đoạn lặp nào.", "No kind is missing and no long run is left."], { ...tally(RS(need)), lines: [n > 20 ? 10 : 5] });
      for (let e = 0; e < more; e++) {
        const r = runs.find((q) => { let c = 0; return live().some((x, i, l) => { c = i && l[i - 1].ch === x.ch ? c + 1 : 1; return c === 3 && x.run === runs.indexOf(q); }); });
        const l = live(), k = wanting(); let x, broke = !!r;
        if (r) { let c = 0; x = l.find((y, i) => { c = i && l[i - 1].ch === y.ch ? c + 1 : 1; return c === 3; }); }
        else x = [...l].reverse().find((y) => { const rest = l.filter((z) => z !== y); return y.st !== "rep" && has(rest).filter(Boolean).length === has(l).filter(Boolean).length; });
        const old = x.ch; x.ch = fresh(k, ...around(x)); x.st = "rep"; edits++;
        push(2, [`Thay ${old} bằng ${x.ch}`, `Replace ${old} with ${x.ch}`], broke && k !== null ? [`Một lần thay, hai việc: <b>phá đoạn lặp</b> và <b>thêm ${names[k][0]}</b>.`, `One edit, two jobs: it <b>breaks the run</b> and <b>adds ${names[k][1]}</b>.`] : broke ? ["Đoạn lặp bị cắt ở chữ thứ ba. Các nhóm ký tự đã đủ, nên thay bằng chữ nào khác hai bên cũng được.", "The run is cut at its third character. No kind is missing, so any character unlike its neighbours will do."] : [`Không còn đoạn lặp, chỉ cần <b>thêm ${names[k][0]}</b>. Chọn chỗ không làm mất nhóm nào.`, `No run is left; we only need to <b>add ${names[k][1]}</b>, at a place that loses no other kind.`], { ...tally(RS(needs() - runs.reduce((a, q) => a + Math.min(Math.floor(size(q) / 3), q.ids.filter((y) => y.st === "rep").length), 0))), hot: [x.id], card: r ? runs.indexOf(r) : undefined, lines: [n > 20 ? 10 : 5] });
      }
    }
    const end = live();
    if (edits !== answer || longest(end) > 2 || has(end).includes(false) || end.length < 6 || end.length > 20) throw new Error("the edited password is not strong, or the count is off");
    for (let i = items.length - 1; i >= 0; i--) if (items[i].st === "del") items.splice(i, 1);
    const look = { ...tally(), end: true };
    push(3, answer ? [`Kết quả: ${answer} lần sửa`, `Result: ${answer} edit${answer > 1 ? "s" : ""}`] : ["Kết quả: 0, đã mạnh sẵn", "Result: 0, already strong"], answer ? [`Mật khẩu mới dài ${end.length}, đủ ba nhóm, không còn đoạn lặp. Chỉ <b>${answer}</b> lần sửa${naive > answer ? `, thay vì ${naive} nếu sửa riêng từng lỗi` : ""}.`, `The new password has ${end.length} characters, all three kinds and no long run. It took <b>${answer}</b> edit${answer > 1 ? "s" : ""}${naive > answer ? ` instead of ${naive}` : ""}.`] : ["Cả ba luật đều đạt nên không cần sửa.", "All three rules hold, so no edit is needed."], look);
    push(3, ["Chi phí", "Cost"], ["Chỉ cần <b>đếm</b>, không cần dựng mật khẩu mới: đi qua chuỗi một lượt là <b>O(n)</b>, thêm vài biến đếm là <b>O(1)</b> bộ nhớ.", "We only <b>count</b>; the new password need not be built. One pass over the string is <b>O(n)</b>, and a few counters are <b>O(1)</b> memory."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chia theo độ dài: ngắn thì chèn, vừa thì thay, dài thì xóa trước. Luôn hỏi: <b>việc bắt buộc này có thể làm luôn việc nào khác?</b>", "Split by length: short means insert, right means replace, long means delete first. Always ask: <b>which other job can this forced edit do?</b>"], look);
    return { answer, steps };
  },

  draw(st, g) {
    const { W } = g, phone = W < 500, chip = Math.min(150, (W - 20) / 3), names = [["a-z", "a-z"], ["A-Z", "A-Z"], ["0-9", "0-9"]];
    names.forEach((t, k) => {
      const x = W / 2 + (k - 1) * (chip + 8), ok = st.has[k];
      g.box("k" + k, x, 18, chip, 30, st.plain ? { t: t[0], size: 16 } : { t: `${t[0]}  ${ok ? "✓" : "✗"}`, size: 16, c: ok ? "g2" : "red", fill: "tint", on: !ok || st.look === "kinds", bold: true });
    });
    // Length ruler from 0 to 26 with the good zone 6..20.
    const rw = Math.min(W - 40, 640), rx = (v) => W / 2 - rw / 2 + rw * Math.min(v, 27) / 27, ry = 68, good = st.n >= 6 && st.n <= 20;
    g.box("ruler", W / 2, ry, rw, 10, { r: 5, layer: 0 });
    g.box("zone", (rx(6) + rx(20)) / 2, ry, rx(20) - rx(6), 10, { r: 0, c: "g2", fill: "tint", layer: 1 });
    g.text("z6", rx(6), ry + 19, "6", { size: 14, c: "g2", bold: true });
    g.text("z20", rx(20), ry + 19, "20", { size: 14, c: "g2", bold: true });
    g.text("zl", (rx(6) + rx(20)) / 2, ry + 19, ["độ dài cho phép", "allowed length"], { size: 14, c: "g2" });
    g.box("mark", rx(st.n), ry, 34, 24, { t: String(st.n), size: 15, c: good ? "g2" : "red", fill: "solid", r: 12, layer: 2, pop: st.look === "size" });

    const N = st.items.length, cols = Math.min(Math.max(N, 1), Math.max(10, Math.floor((W - 4) / 42)), phone ? 12 : 26), pitch = Math.min(46, (W - 4) / cols), c = pitch - 4, top = 124, rowH = c + 9, rows = phone ? 3 : 1;
    if (!N) g.text("empty", W / 2, top + 6, ["(chuỗi rỗng)", "(empty password)"], { size: 16 });
    const lines = Math.ceil(N / cols), y0 = top + (rows - Math.min(rows, lines)) * rowH / 2;
    st.items.forEach((x, i) => {
      const r = Math.floor(i / cols), inRow = Math.min(cols, N - r * cols), X = W / 2 + (i % cols - (inRow - 1) / 2) * pitch, Y = y0 + r * rowH, hot = st.hot?.includes(x.id), run = x.run !== undefined && !st.plain && !st.end;
      const del = x.st === "del", made = x.st === "rep" || x.st === "ins";
      g.box(x.id, X, Y, c, c, { t: x.ch, size: Math.min(21, c * .62), c: del ? "red" : made ? "g2" : run ? "g1" : "line", fill: made ? "solid" : run && !del ? "tint" : "pane", on: hot, pop: hot && !del && st.hot.length === 1, dim: del && !hot && .5, from: [X, Y + 30] });
      if (del) g.line("x" + x.id, X - c / 2 + 3, Y + c / 2 - 3, X + c / 2 - 3, Y - c / 2 + 3, { c: "red", w: 3, layer: 2 });
    });
    const cy = top + Math.max(rows, lines) * rowH + 22, m = st.cards.length;
    if (!st.plain && !st.end) {
      if (!m) g.text("none", W / 2, cy, ["Không có đoạn lặp dài 3 trở lên", "No run of three or more"], { size: 15 });
      const cw = Math.min(170, (W - 4) / Math.max(m, 1) - 6);
      st.cards.forEach((d, k) => {
        const x = W / 2 + (k - (m - 1) / 2) * (cw + 6), on = st.card === k, calm = d.len < 3 || d.fixed;
        g.box("card" + k, x, cy + 10, cw, 72, { c: on ? "red" : "g1", on, dash: calm, layer: 0 });
        g.text("ct" + k, x, cy - 10, `${d.ch} × ${d.len}`, { size: 17, bold: true, c: "ink" });
        g.text("cr" + k, x, cy + 11, d.len < 3 ? "✓" : [`dư ${d.len % 3}`, cw > 110 ? `remainder ${d.len % 3}` : `rem. ${d.len % 3}`], { size: 14, c: "soft" });
        g.text("cn" + k, x, cy + 31, d.fixed ? ["đã sửa", "edited"] : [`thay ${Math.floor(d.len / 3)}`, `replace ${Math.floor(d.len / 3)}`], { size: 14, c: "g1", bold: true });
      });
    }
    if (st.end) g.text("legend", W / 2, cy, ["Ô đặc: ký tự mới. Chữ bị xóa đã bỏ đi.", "Solid: new characters. Deleted ones are gone."], { size: 14 });
    g.text("floor", 0, cy + 38, "");
  },
};
