from typing import List


class Solution:
    def stringSequence(self, target: str) -> List[str]:
        res: List[str] = []
        cur = ""
        for ch in target:
            # Key 1 appends 'a'; key 2 then rolls the last letter forward until it matches.
            for code in range(ord("a"), ord(ch) + 1):
                res.append(cur + chr(code))
            cur += ch
        return res
