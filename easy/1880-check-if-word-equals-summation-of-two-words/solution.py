class Solution:
    def isSumEqual(self, firstWord: str, secondWord: str, targetWord: str) -> bool:
        def value(word: str) -> int:
            v = 0
            for ch in word:
                v = v * 10 + (ord(ch) - ord("a"))  # 'a' -> 0, ..., 'j' -> 9
            return v

        return value(firstWord) + value(secondWord) == value(targetWord)
