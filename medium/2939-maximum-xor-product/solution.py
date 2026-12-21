class Solution:
    def maximumXorProduct(self, a: int, b: int, n: int) -> int:
        MOD = 10**9 + 7
        # Bits at position n and above cannot be changed by x.
        ax = (a >> n) << n
        bx = (b >> n) << n
        for i in range(n - 1, -1, -1):
            abit, bbit = (a >> i) & 1, (b >> i) & 1
            if abit == bbit:
                # x can make this bit 1 in both numbers.
                ax |= 1 << i
                bx |= 1 << i
            elif ax > bx:
                # Exactly one of them gets the bit; give it to the smaller one
                # to keep the two factors as close as possible.
                bx |= 1 << i
            else:
                ax |= 1 << i
        return (ax % MOD) * (bx % MOD) % MOD
