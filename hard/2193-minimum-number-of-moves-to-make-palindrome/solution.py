class Solution:
    def minMovesToMakePalindrome(self, s: str) -> int:
        chars = list(s)
        left, right = 0, len(chars) - 1
        moves = 0
        while left < right:
            # Find the partner of chars[left], scanning in from the right end.
            k = right
            while chars[k] != chars[left]:
                k -= 1
            if k == left:
                # chars[left] has no partner: it is the middle letter. Nudge it one
                # step right and retry; it drifts toward the centre over time.
                chars[left], chars[left + 1] = chars[left + 1], chars[left]
                moves += 1
                continue
            # Bubble the partner out to position `right`.
            for j in range(k, right):
                chars[j], chars[j + 1] = chars[j + 1], chars[j]
            moves += right - k
            left += 1
            right -= 1
        return moves
