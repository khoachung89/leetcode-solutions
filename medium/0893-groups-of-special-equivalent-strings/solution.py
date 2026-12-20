from typing import List


class Solution:
    def numSpecialEquivGroups(self, words: List[str]) -> int:
        # Swaps only move letters among even positions or among odd positions,
        # so a group is identified by the sorted even letters and the sorted odd letters.
        keys = {"".join(sorted(w[0::2])) + "|" + "".join(sorted(w[1::2])) for w in words}
        return len(keys)
