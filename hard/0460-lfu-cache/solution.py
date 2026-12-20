from collections import OrderedDict, defaultdict


class LFUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.values = {}  # key -> value
        self.freq = {}  # key -> use count
        # use count -> keys with that count, least recently used first
        self.groups = defaultdict(OrderedDict)
        self.min_freq = 0  # smallest use count present (valid whenever the cache is not empty)

    def _touch(self, key: int) -> None:
        # Move key from its count group to the next one, as the most recent entry there.
        f = self.freq[key]
        group = self.groups[f]
        del group[key]
        if not group:
            del self.groups[f]
            if self.min_freq == f:
                self.min_freq = f + 1
        self.freq[key] = f + 1
        self.groups[f + 1][key] = None

    def get(self, key: int) -> int:
        if key not in self.values:
            return -1
        self._touch(key)
        return self.values[key]

    def put(self, key: int, value: int) -> None:
        if self.capacity <= 0:
            return
        if key in self.values:
            self.values[key] = value
            self._touch(key)
            return
        if len(self.values) >= self.capacity:
            # Evict the least recently used key among those with the smallest count.
            group = self.groups[self.min_freq]
            old, _ = group.popitem(last=False)
            if not group:
                del self.groups[self.min_freq]
            del self.values[old]
            del self.freq[old]
        self.values[key] = value
        self.freq[key] = 1
        self.groups[1][key] = None
        self.min_freq = 1  # a new key always has the smallest count
