from typing import List

MOD = 10**9 + 7


class Solution:
    def alternatingXOR(self, nums: List[int], target1: int, target2: int) -> int:
        # ways1[p]: ways to cut some prefix with xor p so that its last block has xor target1
        # ways2[p]: same, last block target2 (the empty prefix counts here: the next block is target1)
        ways1 = {}
        ways2 = {0: 1}
        prefix = 0
        end1 = end2 = 0
        for x in nums:
            prefix ^= x
            end1 = ways2.get(prefix ^ target1, 0)  # last block xor = prefix ^ earlier prefix
            end2 = ways1.get(prefix ^ target2, 0)
            ways1[prefix] = (ways1.get(prefix, 0) + end1) % MOD
            ways2[prefix] = (ways2.get(prefix, 0) + end2) % MOD
        return (end1 + end2) % MOD
