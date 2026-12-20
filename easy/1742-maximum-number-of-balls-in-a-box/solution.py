class Solution:
    def countBalls(self, lowLimit: int, highLimit: int) -> int:
        boxes = [0] * 46  # digit sums of numbers up to 99999 are at most 45
        for x in range(lowLimit, highLimit + 1):
            s = 0
            while x:
                s += x % 10
                x //= 10
            boxes[s] += 1
        return max(boxes)
