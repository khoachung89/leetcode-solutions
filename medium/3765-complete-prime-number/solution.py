class Solution:
    def completePrime(self, num: int) -> bool:
        s = str(num)
        for k in range(1, len(s) + 1):
            if not _is_prime(int(s[:k])) or not _is_prime(int(s[-k:])):
                return False
        return True


def _is_prime(x: int) -> bool:
    if x < 2:
        return False
    if x % 2 == 0:
        return x == 2
    i = 3
    while i * i <= x:
        if x % i == 0:
            return False
        i += 2
    return True
