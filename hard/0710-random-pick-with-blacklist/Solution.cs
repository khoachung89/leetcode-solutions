public class Solution
{
    // Draw from the first `bound` numbers only; a blacklisted number below `bound`
    // is sent to an allowed number in the tail bound .. n-1.
    private readonly int bound;
    private readonly Dictionary<int, int> remap = new();

    public Solution(int n, int[] blacklist)
    {
        bound = n - blacklist.Length;
        var black = new HashSet<int>(blacklist);
        int tail = n - 1;
        foreach (int b in blacklist)
        {
            if (b < bound)
            {
                while (black.Contains(tail)) tail--;
                remap[b] = tail;
                tail--;
            }
        }
    }

    public int Pick()
    {
        int x = Random.Shared.Next(bound);
        return remap.TryGetValue(x, out int y) ? y : x;
    }
}
