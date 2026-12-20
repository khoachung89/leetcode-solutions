class Solution:
    def numberOfWays(self, corridor: str) -> int:
        MOD = 10**9 + 7
        seats = 0
        plants = 0  # plants since the last seat
        ways = 1
        for ch in corridor:
            if ch == 'S':
                seats += 1
                # Seat 2k+1 opens a new section: the divider before it can go in
                # any of the (plants + 1) gaps after seat 2k.
                if seats >= 3 and seats % 2 == 1:
                    ways = ways * (plants + 1) % MOD
                plants = 0
            elif seats > 0 and seats % 2 == 0:
                plants += 1
        return ways if seats > 0 and seats % 2 == 0 else 0
