from bisect import bisect_left, bisect_right


class CountIntervals:
    def __init__(self):
        # disjoint intervals sorted by start; ends are then sorted too
        self.starts = []
        self.ends = []
        self.total = 0

    def add(self, left: int, right: int) -> None:
        i = bisect_left(self.ends, left)  # first interval that ends at or after left
        j = bisect_right(self.starts, right)  # first interval that starts after right
        if i < j:  # intervals i..j-1 overlap [left, right]: merge them
            left = min(left, self.starts[i])
            right = max(right, self.ends[j - 1])
            for k in range(i, j):
                self.total -= self.ends[k] - self.starts[k] + 1
        self.starts[i:j] = [left]
        self.ends[i:j] = [right]
        self.total += right - left + 1

    def count(self) -> int:
        return self.total
