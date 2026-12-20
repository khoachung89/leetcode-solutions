class Solution:
    def divisorSubstrings(self, num: int, k: int) -> int:
        s = str(num)
        count = 0
        # Slide a window of k digits over the decimal string.
        for i in range(len(s) - k + 1):
            part = int(s[i:i + k])
            if part != 0 and num % part == 0:
                count += 1
        return count
