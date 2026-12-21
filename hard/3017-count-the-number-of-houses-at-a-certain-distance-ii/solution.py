from typing import List


class Solution:
    def countOfPairs(self, n: int, x: int, y: int) -> List[int]:
        if x > y:
            x, y = y, x
        if y - x <= 1:  # the extra road changes nothing: a plain line of houses
            return [2 * (n - k) for k in range(1, n + 1)]

        cycle = y - x + 1
        arm1, arm2 = cycle // 2, (cycle - 1) // 2  # the two ways around the cycle
        diff = [0] * (n + 2)

        def add(a: int, b: int) -> None:
            # one house at every distance a..b
            if a <= b:
                diff[a] += 1
                diff[b + 1] -= 1

        for i in range(1, n + 1):
            if i < x:  # on the left tail, t steps before the cycle
                t = x - i
                add(1, i - 1)  # houses further left
                add(1, t - 1)  # houses between i and x
                add(t, t)  # house x
                add(t + 1, t + arm1)
                add(t + 1, t + arm2)
                add(t + 2, t + 1 + n - y)  # right tail, reached through y
            elif i > y:  # on the right tail, t steps after the cycle
                t = i - y
                add(1, n - i)
                add(1, t - 1)
                add(t, t)
                add(t + 1, t + arm1)
                add(t + 1, t + arm2)
                add(t + 2, t + x)  # left tail, reached through x
            else:  # on the cycle
                add(1, arm1)
                add(1, arm2)
                dx = min(i - x, y - i + 1)  # distance to x
                dy = min(y - i, i - x + 1)  # distance to y
                add(dx + 1, dx + x - 1)
                add(dy + 1, dy + n - y)

        result = []
        running = 0
        for k in range(1, n + 1):
            running += diff[k]
            result.append(running)
        return result
