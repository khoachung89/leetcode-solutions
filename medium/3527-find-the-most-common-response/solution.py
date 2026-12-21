from typing import List


class Solution:
    def findCommonResponse(self, responses: List[List[str]]) -> str:
        count = {}
        for day in responses:
            for word in set(day):  # a response counts once per day
                count[word] = count.get(word, 0) + 1
        best = ""
        for word, c in count.items():
            if not best or c > count[best] or (c == count[best] and word < best):
                best = word
        return best
