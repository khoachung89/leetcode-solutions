public class AuctionSystem
{
    // Higher amount first, then higher userId.
    private static readonly IComparer<(int Amount, int User)> MaxFirst =
        Comparer<(int Amount, int User)>.Create((a, b) =>
            a.Amount != b.Amount ? b.Amount.CompareTo(a.Amount) : b.User.CompareTo(a.User));

    private readonly Dictionary<(int, int), int> bids = new();  // (user, item) -> amount
    private readonly Dictionary<int, PriorityQueue<(int Amount, int User), (int Amount, int User)>> heaps = new();

    public AuctionSystem() { }

    public void AddBid(int userId, int itemId, int bidAmount)
    {
        bids[(userId, itemId)] = bidAmount;
        if (!heaps.TryGetValue(itemId, out var heap))
        {
            heap = new PriorityQueue<(int Amount, int User), (int Amount, int User)>(MaxFirst);
            heaps[itemId] = heap;
        }
        heap.Enqueue((bidAmount, userId), (bidAmount, userId));
    }

    public void UpdateBid(int userId, int itemId, int newAmount) => AddBid(userId, itemId, newAmount);

    public void RemoveBid(int userId, int itemId) => bids.Remove((userId, itemId));

    public int GetHighestBidder(int itemId)
    {
        if (!heaps.TryGetValue(itemId, out var heap)) return -1;
        while (heap.Count > 0)
        {
            var top = heap.Peek();
            if (bids.TryGetValue((top.User, itemId), out int amount) && amount == top.Amount) return top.User;
            heap.Dequeue(); // stale entry
        }
        return -1;
    }
}
