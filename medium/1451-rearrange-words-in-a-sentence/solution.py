class Solution:
    def arrangeWords(self, text: str) -> str:
        words = text.lower().split(" ")
        # sorted() is stable: words of equal length keep their original order.
        words.sort(key=len)
        result = " ".join(words)
        return result[0].upper() + result[1:]
