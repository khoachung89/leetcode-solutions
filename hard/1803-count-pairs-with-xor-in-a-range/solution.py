from typing import List


class Solution:
    def countPairs(self, nums: List[int], low: int, high: int) -> int:
        BITS = 15  # values are below 2^15
        child = [[0, 0]]  # node 0 is the root; 0 also means "no child"
        cnt = [0]

        def insert(x: int) -> None:
            node = 0
            for b in range(BITS - 1, -1, -1):
                bit = (x >> b) & 1
                if child[node][bit] == 0:
                    child[node][bit] = len(child)
                    child.append([0, 0])
                    cnt.append(0)
                node = child[node][bit]
                cnt[node] += 1

        def less(x: int, limit: int) -> int:
            # how many inserted y have (x ^ y) < limit
            node, total = 0, 0
            for b in range(BITS - 1, -1, -1):
                bx = (x >> b) & 1
                if (limit >> b) & 1:
                    same = child[node][bx]  # this subtree makes the XOR bit 0 < 1
                    if same:
                        total += cnt[same]
                    node = child[node][bx ^ 1]
                else:
                    node = child[node][bx]
                if node == 0:
                    break
            return total

        ans = 0
        for x in nums:
            ans += less(x, high + 1) - less(x, low)
            insert(x)
        return ans
