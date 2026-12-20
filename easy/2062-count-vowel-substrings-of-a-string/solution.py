class Solution:
    def countVowelSubstrings(self, word: str) -> int:
        last = {v: -1 for v in "aeiou"}  # latest index of each vowel
        last_consonant = -1
        total = 0
        for i, ch in enumerate(word):
            if ch in last:
                last[ch] = i
                # starts in (last_consonant, min(last)] give substrings holding all five vowels
                total += max(0, min(last.values()) - last_consonant)
            else:
                last_consonant = i
        return total
