from typing import List


class Solution:
    def getCollisionTimes(self, cars: List[List[int]]) -> List[float]:
        n = len(cars)
        answer = [-1.0] * n
        stack = []  # indexes of cars ahead that could still be the first one we hit
        for i in range(n - 1, -1, -1):
            pos, speed = cars[i]
            while stack:
                j = stack[-1]
                pj, sj = cars[j]
                if speed <= sj:
                    # never catches car j, and anything j merges into is no faster than j
                    stack.pop()
                    continue
                t = (pj - pos) / (speed - sj)
                if answer[j] != -1 and t > answer[j]:
                    # car j has merged into a slower fleet before we reach it
                    stack.pop()
                    continue
                answer[i] = t
                break
            stack.append(i)
        return answer
