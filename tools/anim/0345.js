const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 345, Reverse Vowels of a String. Two pointers skip consonants and swap whenever both stand on a vowel. Viewers play, pause, step or scrub, switch language, change speed and try random words. It reads like a two pointers visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["leetcode"] },
    caps: { name: ["Chữ hoa và chữ thường", "Upper and lower case"], input: ["IceCreAm"] },
    none: { name: ["Không có nguyên âm", "No vowels"], input: ["bcdfg"] },
  },
  random() { const w = ["animate", "banana", "computer", "elephant", "music", "orange", "holiday", "triangle", "guitar", "sequoia"]; return [w[Math.floor(Math.random() * w.length)]]; },
  code: [
    "chars, i, j = list(s), 0, len(s) - 1",
    "while i < j:",
    "    if chars[i] not in vowels:",
    "        i += 1",
    "    elif chars[j] not in vowels:",
    "        j -= 1",
    "    else:",
    "        chars[i], chars[j] = chars[j], chars[i]",
    "        i += 1",
    "        j -= 1",
    "return \"\".join(chars)",
  ],

  record([s]) {
    const n = s.length, isV = (c) => "aeiouAEIOU".includes(c), order = [...s].map((_, k) => k), steps = [], done = [], sh = (c) => c === " " ? "␣" : c.replace("&", "&amp;").replace("<", "&lt;"), word = (o) => o.map((k) => sh(s[k])).join(""), vs = [...s].map((_, k) => k).filter((k) => isV(s[k])), back = [...vs].reverse(), goal = [...s].map((_, k) => isV(s[k]) ? back[vs.indexOf(k)] : k), plain = goal.map((k) => s[k]).join("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: [...order], done: [...done], ...extra });

    push(0, ["Chỉ đảo ngược các nguyên âm", "Reverse only the vowels"], ["Nguyên âm là a, e, i, o, u, cả hoa lẫn thường. Các chữ khác <b>đứng yên</b>.", "Vowels are a, e, i, o, u in either case. All other letters <b>stay put</b>."], { mark: true });
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${word(goal)}</b>.`, `<b>${word(goal)}</b>.`], { order: goal, mark: true });
    push(1, ["Gom nguyên âm ra rồi đặt lại?", "Collect the vowels and put them back?"], ["Đúng, nhưng phải đi hai lượt và cất chúng ở <b>một danh sách riêng</b>.", "Correct, but it takes two passes and <b>a list of its own</b> to hold them."], { mark: true });
    push(1, ["Hai con trỏ, bỏ qua phụ âm", "Two pointers that skip consonants"], ["Giống đảo ngược chuỗi (344), nhưng mỗi con trỏ <b>chỉ dừng ở nguyên âm</b>. Cả hai dừng thì đổi chỗ.", "Like reversing a string (344), but each pointer <b>only stops at vowels</b>. When both have stopped, swap."], { mark: true });

    let i = 0, j = n - 1, swaps = 0;
    push(2, ["Hai con trỏ ở hai đầu", "A pointer at each end"], ["i đi sang phải, j đi sang trái.", "i walks right, j walks left."], { i, j, lines: [0] });
    while (i < j) {
      const a = s[order[i]], b = s[order[j]], pi = i, pj = j;
      if (!isV(a)) {
        // Skipping a run of consonants is one step on screen.
        while (i < j && !isV(s[order[i]])) i++;
        const cnt = i - pi;
        push(2, cnt > 1 ? [`i bỏ qua ${cnt} chữ`, `i skips ${cnt} letters`] : [`i bỏ qua ${a === " " ? "␣" : a}`, `i skips ${a === " " ? "␣" : a}`], i < j ? [`Không phải nguyên âm. i dừng ở <b>${sh(s[order[i]])}</b>.`, `Not a vowel. i stops at <b>${sh(s[order[i]])}</b>.`] : ["Không phải nguyên âm, và i <b>đã gặp j</b>.", "Not a vowel, and i <b>has met j</b>."], { i, j, skip: [pi, i - 1], lines: [1, 2, 3] });
      } else if (!isV(b)) {
        while (i < j && !isV(s[order[j]])) j--;
        const cnt = pj - j;
        push(2, cnt > 1 ? [`j bỏ qua ${cnt} chữ`, `j skips ${cnt} letters`] : [`j bỏ qua ${b === " " ? "␣" : b}`, `j skips ${b === " " ? "␣" : b}`], i < j ? [`Không phải nguyên âm. j dừng ở <b>${sh(s[order[j]])}</b>.`, `Not a vowel. j stops at <b>${sh(s[order[j]])}</b>.`] : ["Không phải nguyên âm, và j <b>đã gặp i</b>.", "Not a vowel, and j <b>has met i</b>."], { i, j, skip: [j + 1, pj], lines: [1, 4, 5] });
      } else {
        [order[i], order[j]] = [order[j], order[i]];
        done.push(i, j);
        swaps++;
        push(2, [`Đổi ${a} và ${b}`, `Swap ${a} and ${b}`], a === b ? ["Hai chữ giống nhau, đổi cũng như không. Cả hai tiến vào trong.", "They are the same letter, so nothing changes. Both step inwards."] : ["Cả hai đều là nguyên âm. Đổi chỗ, rồi <b>cả hai tiến vào trong</b>.", "Both are vowels. Swap them, then <b>both step inwards</b>."], { i, j, swap: true, lines: [1, 6, 7, 8, 9] });
        i++;
        j--;
      }
    }
    push(2, ["Hai con trỏ đã gặp nhau", "The pointers have met"], ["Không còn cặp nào nữa. Vòng lặp <b>dừng</b>.", "No pair is left. The loop <b>stops</b>."], { lines: [1] });
    const answer = order.map((k) => s[k]).join("");
    if (answer !== plain) throw new Error("recorded run differs from reversing the list of vowels");

    push(3, ["Xong", "Done"], [`Trả về <b>${word(order)}</b>, sau ${swaps} lần đổi.`, `Return <b>${word(order)}</b>, after ${swaps} swap${swaps === 1 ? "" : "s"}.`], { mark: true, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Hai con trỏ đi tổng cộng n bước: thời gian <b>O(n)</b>. Chuỗi không sửa được nên cần một mảng: bộ nhớ <b>O(n)</b>.", "Together the pointers take n steps: <b>O(n)</b> time. Strings cannot be changed, so an array is needed: <b>O(n)</b> memory."], { mark: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai con trỏ có thể <b>bỏ qua</b> những gì không liên quan, rồi chỉ làm việc khi <b>cả hai cùng sẵn sàng</b>.", "Two pointers can <b>skip</b> what does not matter and act only when <b>both are ready</b>."], { mark: true });
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, pitch = Math.min(70, (W - 8) / Math.max(4, n)), c = Math.min(52, pitch - Math.min(5, pitch * .12)), y = 92, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, isV = (ch) => "aeiouAEIOU".includes(ch);
    st.order.forEach((id, k) => {
      const v = isV(s[id]), now = st.i === k || st.j === k, ok = st.done.includes(k), skip = st.skip && k >= st.skip[0] && k <= st.skip[1];
      g.box("l" + id, X(k), y, c, c, { t: s[id] === " " ? "␣" : s[id], size: c * .5, c: skip ? "red" : v && (ok || st.part === 3) ? "g2" : v ? "g1" : "line", fill: v || skip ? "tint" : "pane", on: now, dim: !v && !now && !skip && .55 });
    });
    if (st.swap) g.line("sw", X(st.i), y - c / 2 - 8, X(st.j), y - c / 2 - 8, { bend: Math.min(40, 14 + (st.j - st.i) * 6), c: "g2", w: 3 });
    if (st.i !== undefined) {
      const same = st.i === st.j;
      g.tag("i", X(st.i), y + c / 2 + 8, y + c / 2 + 42, same ? "i = j" : "i", "g0");
      if (!same) g.tag("j", X(st.j), y + c / 2 + 8, y + c / 2 + 42, "j", "g3");
    }
    g.text("floor", 0, y + c / 2 + 56, "");
  },
};
