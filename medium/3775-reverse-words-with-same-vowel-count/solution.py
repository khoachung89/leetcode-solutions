class Solution:
    def reverseWords(self, s: str) -> str:
        def vowels(w: str) -> int:
            return sum(c in "aeiou" for c in w)

        words = s.split(" ")
        target = vowels(words[0])
        for i in range(1, len(words)):
            if vowels(words[i]) == target:
                words[i] = words[i][::-1]
        return " ".join(words)
