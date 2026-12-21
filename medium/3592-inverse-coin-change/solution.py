from typing import List


class Solution:
    def findCoins(self, numWays: List[int]) -> List[int]:
        n = len(numWays)
        ways = [1] + [0] * n  # ways[a]: ways to pay a with the coins chosen so far
        coins = []
        for i in range(1, n + 1):
            target = numWays[i - 1]
            if ways[i] == target:
                continue
            if ways[i] + 1 != target:
                return []  # a coin of value i adds exactly one way; nothing else can fix it
            coins.append(i)
            for a in range(i, n + 1):
                ways[a] += ways[a - i]
        return coins
