from typing import List


class Solution:
    def countMentions(self, numberOfUsers: int, events: List[List[str]]) -> List[int]:
        # Sort by time; at equal times status changes (OFFLINE) come before messages.
        order = sorted(events, key=lambda e: (int(e[1]), e[0] == "MESSAGE"))
        mentions = [0] * numberOfUsers
        online_at = [0] * numberOfUsers  # time from which each user is online again
        all_count = 0
        for kind, ts, data in order:
            t = int(ts)
            if kind == "OFFLINE":
                online_at[int(data)] = t + 60
            elif data == "ALL":
                all_count += 1
            elif data == "HERE":
                for u in range(numberOfUsers):
                    if online_at[u] <= t:
                        mentions[u] += 1
            else:
                for token in data.split():
                    mentions[int(token[2:])] += 1  # "id<number>", repeats count each time
        return [m + all_count for m in mentions]
