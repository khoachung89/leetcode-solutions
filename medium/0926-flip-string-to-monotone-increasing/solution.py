class Solution:
    def minFlipsMonoIncr(self, s: str) -> int:
        ones = 0   # '1's seen so far
        flips = 0  # min flips to make the prefix seen so far monotone
        for ch in s:
            if ch == "1":
                ones += 1  # a '1' at the end never breaks a monotone prefix
            else:
                # either flip this '0' to '1', or flip every earlier '1' to '0'
                flips = min(flips + 1, ones)
        return flips
