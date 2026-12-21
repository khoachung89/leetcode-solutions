public class RideSharingSystem
{
    private readonly Queue<int> riders = new(); // may hold cancelled riders, skipped lazily
    private readonly Queue<int> drivers = new();
    private readonly HashSet<int> waiting = new(); // riders still waiting for a match

    public RideSharingSystem() { }

    public void AddRider(int riderId)
    {
        riders.Enqueue(riderId);
        waiting.Add(riderId);
    }

    public void AddDriver(int driverId)
    {
        drivers.Enqueue(driverId);
    }

    public int[] MatchDriverWithRider()
    {
        while (riders.Count > 0 && !waiting.Contains(riders.Peek())) riders.Dequeue();
        if (riders.Count == 0 || drivers.Count == 0) return new[] { -1, -1 };
        int rider = riders.Dequeue();
        waiting.Remove(rider);
        return new[] { drivers.Dequeue(), rider };
    }

    public void CancelRider(int riderId)
    {
        waiting.Remove(riderId);
    }
}
