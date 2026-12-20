import heapq
from typing import List


class Solution:
    def findCrossingTime(self, n: int, k: int, time: List[List[int]]) -> int:
        # time[i] = [right, pick, left, put]. A worker is "less efficient" when right + left
        # is larger, ties broken by the larger index; the least efficient waiter goes first.
        # Waiting heaps are max-heaps on (right + left, i), stored negated.
        wait_left = [(-(t[0] + t[2]), -i) for i, t in enumerate(time)]
        heapq.heapify(wait_left)
        wait_right = []
        busy_left = []   # (time the worker finishes putting a box, i)
        busy_right = []  # (time the worker finishes picking a box, i)
        now = 0
        while True:
            # Workers who finished their task by now join the queue at the bridge.
            while busy_left and busy_left[0][0] <= now:
                _, i = heapq.heappop(busy_left)
                heapq.heappush(wait_left, (-(time[i][0] + time[i][2]), -i))
            while busy_right and busy_right[0][0] <= now:
                _, i = heapq.heappop(busy_right)
                heapq.heappush(wait_right, (-(time[i][0] + time[i][2]), -i))

            if wait_right:
                # Rule 1: someone on the right side always crosses first.
                i = -heapq.heappop(wait_right)[1]
                now += time[i][2]
                if n == 0 and not wait_right and not busy_right:
                    return now  # the last box has reached the left side
                heapq.heappush(busy_left, (now + time[i][3], i))
            elif n > 0 and wait_left:
                # Rule 2: send a worker right only while some box is still unclaimed.
                i = -heapq.heappop(wait_left)[1]
                now += time[i][0]
                n -= 1
                heapq.heappush(busy_right, (now + time[i][1], i))
            else:
                # Bridge idle: jump to the next moment a worker finishes a task.
                nxt = float("inf")
                if busy_left:
                    nxt = busy_left[0][0]
                if busy_right:
                    nxt = min(nxt, busy_right[0][0])
                now = nxt
