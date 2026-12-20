public class SORTracker
{
    // x before y in "best first" order: higher score, then smaller name (ordinal)
    private static int BestFirst((int Score, string Name) x, (int Score, string Name) y) =>
        x.Score != y.Score ? y.Score.CompareTo(x.Score) : string.CompareOrdinal(x.Name, y.Name);

    // the best `gets` locations; dequeues the WORST of them first
    private readonly PriorityQueue<string, (int Score, string Name)> shown =
        new(Comparer<(int Score, string Name)>.Create((x, y) => BestFirst(y, x)));

    // every other location; dequeues the BEST of them first
    private readonly PriorityQueue<string, (int Score, string Name)> rest =
        new(Comparer<(int Score, string Name)>.Create(BestFirst));

    public SORTracker() { }

    public void Add(string name, int score)
    {
        // the new location competes with the shown ones; whoever loses moves to `rest`
        shown.Enqueue(name, (score, name));
        shown.TryDequeue(out string loser, out var key);
        rest.Enqueue(loser, key);
    }

    public string Get()
    {
        // the i-th best is the best location not yet among the first i - 1
        rest.TryDequeue(out string name, out var key);
        shown.Enqueue(name, key);
        return name;
    }
}
