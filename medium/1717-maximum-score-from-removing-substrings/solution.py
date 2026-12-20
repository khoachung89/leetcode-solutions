class Solution:
    def maximumGain(self, s: str, x: int, y: int) -> int:
        # Remove the more valuable pair first: hi = first + second scores `big`.
        first, second, big, small = ("a", "b", x, y) if x >= y else ("b", "a", y, x)
        total = 0
        cnt_first = cnt_second = 0  # unmatched letters in the current a/b segment
        for c in s + "#":
            if c == first:
                cnt_first += 1
            elif c == second:
                if cnt_first > 0:
                    cnt_first -= 1
                    total += big
                else:
                    cnt_second += 1
            else:
                # What is left looks like second...second first...first: pair them the other way.
                total += min(cnt_first, cnt_second) * small
                cnt_first = cnt_second = 0
        return total
