from typing import List


class MyHashMap:
    SIZE = 1009  # a prime number of buckets spreads keys evenly

    def __init__(self):
        # each bucket is a list of [key, value] pairs
        self.buckets: List[List[List[int]]] = [[] for _ in range(self.SIZE)]

    def put(self, key: int, value: int) -> None:
        bucket = self.buckets[key % self.SIZE]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value  # existing key: overwrite
                return
        bucket.append([key, value])

    def get(self, key: int) -> int:
        for k, v in self.buckets[key % self.SIZE]:
            if k == key:
                return v
        return -1

    def remove(self, key: int) -> None:
        bucket = self.buckets[key % self.SIZE]
        for i, pair in enumerate(bucket):
            if pair[0] == key:
                bucket[i] = bucket[-1]  # order inside a bucket does not matter
                bucket.pop()
                return
