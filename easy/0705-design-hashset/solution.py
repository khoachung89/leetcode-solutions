from typing import List


class MyHashSet:
    SIZE = 1009  # a prime number of buckets spreads keys evenly

    def __init__(self):
        self.buckets: List[List[int]] = [[] for _ in range(self.SIZE)]

    def _bucket(self, key: int) -> List[int]:
        return self.buckets[key % self.SIZE]

    def add(self, key: int) -> None:
        bucket = self._bucket(key)
        if key not in bucket:
            bucket.append(key)

    def remove(self, key: int) -> None:
        bucket = self._bucket(key)
        if key in bucket:
            bucket.remove(key)

    def contains(self, key: int) -> bool:
        return key in self._bucket(key)
