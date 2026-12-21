from collections import defaultdict
from typing import List


class Solution:
    def findHighAccessEmployees(self, access_times: List[List[str]]) -> List[str]:
        times = defaultdict(list)  # name -> minutes since midnight
        for name, hhmm in access_times:
            times[name].append(int(hhmm[:2]) * 60 + int(hhmm[2:]))
        result = []
        for name, ts in times.items():
            ts.sort()
            # Three accesses fit in one hour exactly when some window of three
            # consecutive sorted times spans less than 60 minutes.
            if any(ts[i + 2] - ts[i] < 60 for i in range(len(ts) - 2)):
                result.append(name)
        return result
