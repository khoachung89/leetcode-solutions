from typing import List


class Solution:
    def divisibilityArray(self, word: str, m: int) -> List[int]:
        rem = 0
        answer = []
        for ch in word:
            rem = (rem * 10 + ord(ch) - 48) % m
            answer.append(1 if rem == 0 else 0)
        return answer
