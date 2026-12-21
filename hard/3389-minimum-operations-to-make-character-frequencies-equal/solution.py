class Solution:
    def makeStringGood(self, s: str) -> int:
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        INF = float("inf")
        best = len(s)  # delete everything
        for t in range(1, max(cnt) + 1):
            # two states for the previous letter: it became 0, or it became t.
            # each state keeps (cost so far, surplus of that letter that we deleted)
            zero_cost, zero_sur = 0, 0  # imaginary letter before 'a'
            t_cost, t_sur = INF, 0
            for c in cnt:
                new = []
                for goal in (0, t):
                    if c >= goal:
                        cost = min(zero_cost, t_cost) + c - goal
                    else:
                        need = goal - c
                        # a deleted surplus char of the previous letter can be changed into
                        # this letter instead: one change replaces a delete (already paid) + an insert
                        cost = min(zero_cost + need - min(zero_sur, need),
                                   t_cost + need - min(t_sur, need))
                    new.append((cost, c - goal if c > goal else 0))
                (zero_cost, zero_sur), (t_cost, t_sur) = new
            best = min(best, zero_cost, t_cost)
        return best
