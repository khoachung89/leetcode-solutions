class Solution:
    def punishmentNumber(self, n: int) -> int:
        def can_split(num: int, target: int) -> bool:
            # Can the digits of num be cut into pieces that sum to target?
            if num == target:
                return True
            if target < 0 or num < target:
                return False
            p = 10
            while p <= num:
                # Last piece = num % p, the rest = num // p.
                if can_split(num // p, target - num % p):
                    return True
                p *= 10
            return False

        return sum(i * i for i in range(1, n + 1) if can_split(i * i, i))
