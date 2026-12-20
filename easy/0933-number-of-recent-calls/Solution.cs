public class RecentCounter
{
    private readonly Queue<int> calls = new Queue<int>(); // times of pings inside the window, oldest first

    public RecentCounter() { }

    public int Ping(int t)
    {
        calls.Enqueue(t);
        while (calls.Peek() < t - 3000) calls.Dequeue(); // times arrive increasing, so stale ones sit at the front
        return calls.Count;
    }
}
