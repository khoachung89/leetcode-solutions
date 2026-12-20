class Solution:
    def knightDialer(self, n: int) -> int:
        MOD = 10**9 + 7
        # moves[d] = digits a knight can jump to from digit d on the phone pad
        moves = [[4, 6], [6, 8], [7, 9], [4, 8], [0, 3, 9], [], [0, 1, 7], [2, 6], [1, 3], [2, 4]]
        ways = [1] * 10  # numbers of length 1 ending at each digit
        for _ in range(n - 1):
            nxt = [0] * 10
            for d in range(10):
                for e in moves[d]:
                    nxt[e] = (nxt[e] + ways[d]) % MOD
            ways = nxt
        return sum(ways) % MOD
