import bisect


class RangeModule:
    def __init__(self):
        # Tracked numbers as sorted, disjoint, non-touching half-open intervals [starts[i], ends[i]).
        self.starts = []
        self.ends = []

    def addRange(self, left: int, right: int) -> None:
        # Intervals i .. j-1 overlap or touch [left, right): end >= left and start <= right.
        i = bisect.bisect_left(self.ends, left)
        j = bisect.bisect_right(self.starts, right)
        if i < j:
            left = min(left, self.starts[i])
            right = max(right, self.ends[j - 1])
        self.starts[i:j] = [left]
        self.ends[i:j] = [right]

    def queryRange(self, left: int, right: int) -> bool:
        # The only candidate is the last interval starting at or before left.
        i = bisect.bisect_right(self.starts, left) - 1
        return i >= 0 and self.ends[i] >= right

    def removeRange(self, left: int, right: int) -> None:
        # Intervals i .. j-1 really overlap [left, right): end > left and start < right.
        i = bisect.bisect_right(self.ends, left)
        j = bisect.bisect_left(self.starts, right)
        if i >= j:
            return
        new_starts, new_ends = [], []
        if self.starts[i] < left:  # keep the part sticking out on the left
            new_starts.append(self.starts[i])
            new_ends.append(left)
        if self.ends[j - 1] > right:  # keep the part sticking out on the right
            new_starts.append(right)
            new_ends.append(self.ends[j - 1])
        self.starts[i:j] = new_starts
        self.ends[i:j] = new_ends
