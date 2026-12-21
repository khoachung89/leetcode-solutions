class Solution:
    def generateTag(self, caption: str) -> str:
        words = caption.split()
        parts = []
        for i, w in enumerate(words):
            w = "".join(ch for ch in w if ch.isascii() and ch.isalpha()).lower()
            if i > 0 and w:
                w = w[0].upper() + w[1:]
            parts.append(w)
        return ("#" + "".join(parts))[:100]
