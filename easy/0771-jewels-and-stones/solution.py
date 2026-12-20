class Solution:
    def numJewelsInStones(self, jewels: str, stones: str) -> int:
        kinds = set(jewels)  # O(1) membership test per stone
        return sum(1 for c in stones if c in kinds)
