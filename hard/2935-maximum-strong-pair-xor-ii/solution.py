from typing import List


class Solution:
    def maximumStrongPairXor(self, nums: List[int]) -> int:
        HIGH = 19  # values are below 2^20
        # Binary trie stored in flat arrays; cnt counts how many window values pass through a node.
        child = [[0, 0]]
        cnt = [0]

        def update(v: int, d: int) -> None:
            node = 0
            for b in range(HIGH, -1, -1):
                bit = (v >> b) & 1
                if child[node][bit] == 0:
                    child[node][bit] = len(child)
                    child.append([0, 0])
                    cnt.append(0)
                node = child[node][bit]
                cnt[node] += d

        def best_xor(v: int) -> int:
            node, res = 0, 0
            for b in range(HIGH, -1, -1):
                bit = (v >> b) & 1
                want = child[node][bit ^ 1]
                if want and cnt[want] > 0:
                    res |= 1 << b
                    node = want
                else:
                    node = child[node][bit]
            return res

        nums = sorted(nums)
        best, left = 0, 0
        for y in nums:
            update(y, 1)
            # x pairs strongly with a larger y exactly when 2 * x >= y.
            while 2 * nums[left] < y:
                update(nums[left], -1)
                left += 1
            best = max(best, best_xor(y))
        return best
