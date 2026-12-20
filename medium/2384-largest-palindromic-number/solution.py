class Solution:
    def largestPalindromic(self, num: str) -> str:
        cnt = [0] * 10
        for c in num:
            cnt[ord(c) - 48] += 1
        # Left half: as many pairs as possible, biggest digits first.
        left = []
        for d in range(9, -1, -1):
            left.append(str(d) * (cnt[d] // 2))
        half = "".join(left)
        if half and half[0] == "0":
            half = ""  # only zero pairs: they would be leading zeros
        # Middle: the biggest digit with a copy left over.
        mid = ""
        for d in range(9, -1, -1):
            if cnt[d] % 2 == 1:
                mid = str(d)
                break
        result = half + mid + half[::-1]
        return result if result else "0"
