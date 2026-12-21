export function reverseWords(s: string): string {
  const vowels = (w: string): number => {
    let c = 0;
    for (const ch of w) if ("aeiou".includes(ch)) c++;
    return c;
  };
  const words = s.split(" ");
  const target = vowels(words[0]);
  for (let i = 1; i < words.length; i++) {
    if (vowels(words[i]) === target) words[i] = words[i].split("").reverse().join("");
  }
  return words.join(" ");
}
