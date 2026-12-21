class Solution:
    def countOfSubstrings(self, word: str, k: int) -> int:
        # exactly k consonants = (at least k) - (at least k + 1)
        return self._at_least(word, k) - self._at_least(word, k + 1)

    @staticmethod
    def _at_least(word: str, k: int) -> int:
        """Substrings holding all five vowels and at least k consonants."""
        vowels = "aeiou"
        cnt = {}
        consonants = 0
        left = 0
        total = 0
        for ch in word:
            if ch in vowels:
                cnt[ch] = cnt.get(ch, 0) + 1
            else:
                consonants += 1
            # Shrink while the window is still valid; every start before `left` then works.
            while len(cnt) == 5 and consonants >= k:
                c = word[left]
                if c in vowels:
                    cnt[c] -= 1
                    if cnt[c] == 0:
                        del cnt[c]
                else:
                    consonants -= 1
                left += 1
            total += left
        return total
