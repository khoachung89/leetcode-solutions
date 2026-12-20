class Solution:
    def removeDigit(self, number: str, digit: str) -> str:
        last = -1
        for i, ch in enumerate(number):
            if ch == digit:
                last = i
                # Removing it lets a bigger digit move left: best possible gain, take it now.
                if i + 1 < len(number) and number[i + 1] > ch:
                    break
        return number[:last] + number[last + 1:]
