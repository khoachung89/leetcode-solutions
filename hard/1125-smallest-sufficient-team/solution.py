from typing import List


class Solution:
    def smallestSufficientTeam(self, req_skills: List[str], people: List[List[str]]) -> List[int]:
        bit = {s: i for i, s in enumerate(req_skills)}
        masks = [sum(1 << bit[s] for s in p if s in bit) for p in people]
        full = (1 << len(req_skills)) - 1
        INF = float("inf")
        size = [INF] * (full + 1)  # size[m] = fewest people covering exactly skill set m
        prev = [-1] * (full + 1)  # mask we came from
        who = [-1] * (full + 1)  # person added on that step
        size[0] = 0
        # Adding a person never removes skills, so new masks are >= old ones:
        # increasing order finishes each mask before it is extended.
        for m in range(full + 1):
            if size[m] == INF:
                continue
            for i, pm in enumerate(masks):
                nm = m | pm
                if nm != m and size[m] + 1 < size[nm]:
                    size[nm] = size[m] + 1
                    prev[nm] = m
                    who[nm] = i
        team = []
        m = full
        while m:
            team.append(who[m])
            m = prev[m]
        return team
