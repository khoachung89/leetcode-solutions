class Solution:
    def reverseWords(self, s: str) -> str:
        words = []
        i = len(s) - 1
        while i >= 0:
            while i >= 0 and s[i] == " ":
                i -= 1
            if i < 0:
                break
            j = i  # last character of the word
            while i >= 0 and s[i] != " ":
                i -= 1
            words.append(s[i + 1 : j + 1])
        return " ".join(words)
