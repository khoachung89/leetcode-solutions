class Solution:
    def lastInteger(self, n: int) -> int:
        # the remaining numbers always form start, start + step, ..., count terms
        start, step, count = 1, 1, n
        from_left = True
        while count > 1:
            if not from_left and count % 2 == 0:
                start += step  # from the right, the first term is deleted when count is even
            step *= 2
            count = (count + 1) // 2
            from_left = not from_left
        return start
