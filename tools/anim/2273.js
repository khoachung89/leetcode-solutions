const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2273, Find Resultant Array After Removing Anagrams. Anagrams have the same sorted letters. A run of neighbouring anagrams shrinks to its first word, so keep a word only when its sorted letters differ from those of the last kept word. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 6 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["abba", "baba", "bbaa", "cd", "cd", "aabb"]] },
    ex1: { name: ["Không xóa được từ nào", "Nothing can be removed"], input: [["ab", "cd", "ba", "dc"]] },
    ex2: { name: ["Cả dãy cùng một nhóm", "All one group"], input: [["ab", "ba", "ab", "ba"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const B = ["abc", "de", "xy"]; let k = r(0, 2); return [arr(r(4, 6), () => { if (!r(0, 2)) k = r(0, 2); return [...B[k]].sort(() => Math.random() - .5).join(""); })];
  },
  code: [
    "result = []",
    "prev_key = None",
    "for w in words:",
    "    key = \"\".join(sorted(w))",
    "    if key != prev_key:",
    "        result.append(w)",
    "        prev_key = key",
    "return result",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, key = A.map((w) => [...w].sort().join("")), P = [...A]; let cmp = 0; for (let i = 1; i < P.length;) { cmp++; if ([...P[i]].sort().join("") === [...P[i - 1]].sort().join("")) { P.splice(i, 1); i = 1; } else i++; }
    const keep = key.map((k, i) => !i || k !== key[i - 1]), nk = keep.filter(Boolean).length, groups = new Set(key).size, dl = n - nk;
    push(0, ["Xóa từ là đảo chữ của từ ngay trước", "Delete a word that is an anagram of the one before"], ["Hai từ là <b>đảo chữ</b> của nhau khi dùng đúng những chữ cái giống nhau. Xóa tới khi không còn cặp kề nhau nào như thế.", "Two words are <b>anagrams</b> when they use exactly the same letters. Delete until no such neighbours are left."], { i: -1 });
    push(0, [`Còn lại ${nk} từ`, `${nk} word${es(nk)} remain${nk === 1 ? "s" : ""}`], dl ? ["Từ tô xanh ngọc được giữ, từ đỏ bị xóa.", "Teal words stay, red words are deleted."] : ["Không cặp kề nhau nào là đảo chữ, nên giữ tất cả.", "No neighbours are anagrams, so everything stays."], { i: -1, show: true });
    push(1, ["Mỗi nhóm đảo chữ chỉ giữ một từ?", "Keep just one word from each anagram group?"], groups !== nk ? [`Thế thì chỉ còn <b>${groups}</b> từ, nhưng đáp án là <b>${nk}</b>. Hai từ đảo chữ mà <b>không đứng cạnh nhau</b> thì không được xóa.`, `That would leave <b>${groups}</b> word${es(groups)}, but the answer is <b>${nk}</b>. Anagrams that are <b>not neighbours</b> must stay.`] : ["Lần này kết quả giống nhau. Nhưng hai từ đảo chữ <b>không đứng cạnh nhau</b> thì không được xóa.", "It gives the same result this time. But anagrams that are <b>not neighbours</b> must stay."], { i: -1 });
    push(1, ["Một dãy đảo chữ co về từ đầu tiên", "A run of anagrams shrinks to its first word"], ["Xóa theo thứ tự nào cũng vậy. Nên chỉ cần so mỗi từ với <b>từ vừa giữ</b>. Để so nhanh: <b>xếp các chữ cái</b> của từ theo thứ tự.", "The order of deleting does not matter. So compare each word only with <b>the last kept word</b>. To compare quickly, <b>sort the letters</b> of each word."], { i: -1 });
    push(2, ["Chưa giữ từ nào", "No word kept yet"], ["Hàng dưới sẽ ghi “khóa”: các chữ cái đã xếp thứ tự.", "The lower row will hold the “key”: the letters in sorted order."], { i: -1, run: true, lines: [0, 1] });
    const answer = []; let prev = null;
    A.forEach((w, i) => { const same = key[i] === prev; push(2, same ? [`${w} → ${key[i]}: trùng khóa, xóa`, `${w} → ${key[i]}: same key, delete`] : [`${w} → ${key[i]}: khóa mới, giữ`, `${w} → ${key[i]}: a new key, keep`], same ? [`Khóa vừa giữ cũng là <b>${prev}</b>, vậy đây là đảo chữ của “${answer.at(-1)}”.`, `The last kept key is also <b>${prev}</b>, so this is an anagram of “${answer.at(-1)}”.`] : prev === null ? ["Từ đầu tiên luôn được giữ.", "The first word always stays."] : [`Khóa vừa giữ là <b>${prev}</b>, khác nhau.` + (key.indexOf(key[i]) < i ? " Khóa này từng gặp, nhưng không phải ngay trước." : ""), `The last kept key is <b>${prev}</b>, which is different.` + (key.indexOf(key[i]) < i ? " This key was seen earlier, but not just before." : "")], { i, run: true, lines: same ? [2, 3, 4] : [2, 3, 4, 5, 6] }); if (!same) { answer.push(w); prev = key[i]; } });
    if (answer.join() !== P.join()) throw new Error("recorded run differs from deleting one word at a time");
    end([`Giữ lại: <b>${answer.join(", ")}</b>.`, `What stays: <b>${answer.join(", ")}</b>.`], ["Một lượt qua n từ, mỗi từ xếp L chữ cái: <b>O(n · L log L)</b>.", "One pass over n words, sorting L letters in each: <b>O(n · L log L)</b>."], ["Muốn biết hai thứ có “cùng loại” không, hãy đổi chúng về một <b>khóa chung</b>. Đảo chữ thì khóa là chữ cái đã xếp, như bài 49.", "To tell whether two things are “the same kind”, turn both into a <b>common key</b>. For anagrams it is the sorted letters, as in problem 49."], { i: n, run: true });
    return { answer, steps, A, key, keep };
  },

  draw(st, g, { A, key, keep }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    y += 4; const n = A.length, o = { max: 74, h: 38, size: 18, idx: false }, last = (() => { let k = -1; for (let j = 0; j < Math.min(st.i, n); j++) if (keep[j]) k = j; return k; })(), hot = (i) => st.i >= 0 && st.i < n && (i === st.i || i === last);
    if (st.run) { note("t1", ["các từ", "words"], { size: 13 }); y -= 2; }
    cells("w", A, (v, i) => (st.show || i <= st.i ? (keep[i] ? "g2" + (i === st.i || st.show || st.done ? "#" : "") : "red~") : "g0"), o);
    if (st.run) { note("t2", ["khóa: chữ cái đã xếp", "key: sorted letters"], { size: 13 }); y -= 2; cells("k", A.map((_, i) => (i <= st.i ? key[i] : "")), (v, i) => (i > st.i ? "line-" : hot(i) ? "g1!" : "soft"), { ...o, h: 32 }); const R = A.filter((_, i) => keep[i] && i <= st.i); note("t3", ["được giữ", "kept"], { size: 13 }); y -= 2; if (R.length) cells("r", R, () => "g2#", { ...o, h: 34 }); else y += 44; }
    g.text("floor", 0, y, "");
  },
};
