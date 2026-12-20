class Solution:
    def countPrimeSetBits(self, left: int, right: int) -> int:
        # right <= 10^6 < 2^20, so a popcount is at most 20.
        # Bit p of PRIMES is set when p is prime: 2, 3, 5, 7, 11, 13, 17, 19.
        PRIMES = 0b10100010100010101100  # 665772
        return sum(PRIMES >> bin(x).count("1") & 1 for x in range(left, right + 1))
