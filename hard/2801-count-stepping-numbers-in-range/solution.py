MOD = 10**9 + 7


class Solution:
    def countSteppingNumbers(self, low: str, high: str) -> int:
        def count_up_to(s: str) -> int:
            # state index = prev * 4 + tight * 2 + started; prev 10 means "no digit yet"
            cur = [0] * 44
            cur[10 * 4 + 1 * 2 + 0] = 1
            for ch in s:
                limit_digit = ord(ch) - 48
                nxt = [0] * 44
                for state in range(44):
                    c = cur[state]
                    if c == 0:
                        continue
                    prev, tight, started = state // 4, (state // 2) % 2, state % 2
                    top = limit_digit if tight else 9
                    for d in range(top + 1):
                        nt = 1 if tight and d == top else 0
                        if not started and d == 0:
                            ns = 10 * 4 + nt * 2
                        elif started and abs(d - prev) != 1:
                            continue
                        else:
                            ns = d * 4 + nt * 2 + 1
                        nxt[ns] = (nxt[ns] + c) % MOD
                cur = nxt
            return sum(cur[s] for s in range(44) if s % 2 == 1) % MOD

        def is_stepping(s: str) -> int:
            for i in range(1, len(s)):
                if abs(ord(s[i]) - ord(s[i - 1])) != 1:
                    return 0
            return 1

        return (count_up_to(high) - count_up_to(low) + is_stepping(low)) % MOD
