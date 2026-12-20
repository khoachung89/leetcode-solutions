public class AuthenticationManager
{
    private readonly int ttl;
    // tokens ordered by expiry (times only grow, so appending keeps the order) plus an index by id
    private readonly LinkedList<(string Id, int Expiry)> order = new();
    private readonly Dictionary<string, LinkedListNode<(string Id, int Expiry)>> byId = new();

    public AuthenticationManager(int timeToLive)
    {
        ttl = timeToLive;
    }

    private void Evict(int currentTime)
    {
        // a token expiring at exactly currentTime counts as already expired
        while (order.First != null && order.First.Value.Expiry <= currentTime)
        {
            byId.Remove(order.First.Value.Id);
            order.RemoveFirst();
        }
    }

    private void Put(string tokenId, int currentTime)
    {
        if (byId.TryGetValue(tokenId, out var old)) order.Remove(old);
        byId[tokenId] = order.AddLast((tokenId, currentTime + ttl));
    }

    public void Generate(string tokenId, int currentTime)
    {
        Evict(currentTime);
        Put(tokenId, currentTime);
    }

    public void Renew(string tokenId, int currentTime)
    {
        Evict(currentTime);
        if (byId.ContainsKey(tokenId)) Put(tokenId, currentTime); // moves to the end: latest expiry
    }

    public int CountUnexpiredTokens(int currentTime)
    {
        Evict(currentTime);
        return byId.Count;
    }
}
