from typing import List


class Solution:
    def buildArray(self, target: List[int], n: int) -> List[str]:
        ops = []
        cur = 1  # next number the stream will offer
        for t in target:
            # Numbers we do not want are pushed and popped right away.
            while cur < t:
                ops += ["Push", "Pop"]
                cur += 1
            ops.append("Push")
            cur += 1
        return ops
