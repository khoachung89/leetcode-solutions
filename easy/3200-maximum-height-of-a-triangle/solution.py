class Solution:
    def maxHeightOfTriangle(self, red: int, blue: int) -> int:
        def build(first: int, second: int) -> int:
            have = [first, second]  # balls for odd rows, balls for even rows
            h = 0
            while have[h % 2] >= h + 1:
                have[h % 2] -= h + 1
                h += 1
            return h

        return max(build(red, blue), build(blue, red))
