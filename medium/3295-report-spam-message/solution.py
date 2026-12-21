from typing import List


class Solution:
    def reportSpam(self, message: List[str], bannedWords: List[str]) -> bool:
        banned = set(bannedWords)
        hits = 0
        for w in message:
            if w in banned:
                hits += 1
                if hits == 2:
                    return True
        return False
