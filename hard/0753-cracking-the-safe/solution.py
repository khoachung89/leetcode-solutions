class Solution:
    def crackSafe(self, n: int, k: int) -> str:
        # De Bruijn graph: a node is the last n-1 digits typed (stored as a number in base k),
        # an edge "type digit d" leads to (node * k + d) mod k^(n-1) and stands for one n-digit code.
        # An Euler circuit uses every edge, so every code, exactly once (Hierholzer, iterative).
        nodes = k ** (n - 1)
        next_digit = [0] * nodes  # next unused out-edge of each node
        stack = [(0, -1)]  # (node, digit typed to reach it); start at "00..0"
        digits = []
        while stack:
            node, d = stack[-1]
            if next_digit[node] < k:
                e = next_digit[node]
                next_digit[node] += 1
                stack.append(((node * k + e) % nodes, e))
            else:
                stack.pop()
                if d >= 0:
                    digits.append(str(d))
        digits.reverse()
        return "0" * (n - 1) + "".join(digits)
