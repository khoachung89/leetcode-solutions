from collections import Counter
from typing import List


class Encrypter:
    def __init__(self, keys: List[str], values: List[str], dictionary: List[str]):
        self.code = dict(zip(keys, values))
        # decrypting = counting dictionary words whose encryption is word2, so encrypt them all once
        self.counts = Counter()
        for word in dictionary:
            enc = self.encrypt(word)
            if enc:
                self.counts[enc] += 1

    def encrypt(self, word1: str) -> str:
        parts = []
        for ch in word1:
            if ch not in self.code:
                return ""
            parts.append(self.code[ch])
        return "".join(parts)

    def decrypt(self, word2: str) -> int:
        return self.counts.get(word2, 0)
