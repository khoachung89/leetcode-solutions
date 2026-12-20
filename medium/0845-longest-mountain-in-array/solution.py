from typing import List


class Solution:
    def longestMountain(self, arr: List[int]) -> int:
        n = len(arr)
        best = 0
        base = 0  # possible left foot of a mountain
        while base < n:
            end = base
            # climb strictly up
            if end + 1 < n and arr[end] < arr[end + 1]:
                while end + 1 < n and arr[end] < arr[end + 1]:
                    end += 1
                # then strictly down, needs at least one step
                if end + 1 < n and arr[end] > arr[end + 1]:
                    while end + 1 < n and arr[end] > arr[end + 1]:
                        end += 1
                    best = max(best, end - base + 1)
            # the right foot can be the next left foot; a flat step moves past it
            base = max(end, base + 1)
        return best
