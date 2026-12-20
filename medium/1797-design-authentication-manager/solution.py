from collections import OrderedDict


class AuthenticationManager:
    def __init__(self, timeToLive: int):
        self.ttl = timeToLive
        # tokenId -> expiry time; insertion order = order of expiry, because times only grow
        self.tokens = OrderedDict()

    def _evict(self, currentTime: int) -> None:
        # a token expiring at exactly currentTime counts as already expired
        while self.tokens:
            token, expiry = next(iter(self.tokens.items()))
            if expiry > currentTime:
                break
            self.tokens.popitem(last=False)

    def generate(self, tokenId: str, currentTime: int) -> None:
        self._evict(currentTime)
        self.tokens[tokenId] = currentTime + self.ttl
        self.tokens.move_to_end(tokenId)

    def renew(self, tokenId: str, currentTime: int) -> None:
        self._evict(currentTime)
        if tokenId in self.tokens:  # still alive after eviction
            self.tokens[tokenId] = currentTime + self.ttl
            self.tokens.move_to_end(tokenId)  # now the latest expiry

    def countUnexpiredTokens(self, currentTime: int) -> int:
        self._evict(currentTime)
        return len(self.tokens)
