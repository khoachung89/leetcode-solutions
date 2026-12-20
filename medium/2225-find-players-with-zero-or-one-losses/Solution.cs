public class Solution
{
    public IList<IList<int>> FindWinners(int[][] matches)
    {
        var losses = new Dictionary<int, int>(); // every player who appeared -> number of losses
        foreach (var m in matches)
        {
            losses.TryAdd(m[0], 0);
            losses[m[1]] = losses.GetValueOrDefault(m[1]) + 1;
        }
        var never = losses.Where(p => p.Value == 0).Select(p => p.Key).OrderBy(x => x).ToList();
        var once = losses.Where(p => p.Value == 1).Select(p => p.Key).OrderBy(x => x).ToList();
        return new List<IList<int>> { never, once };
    }
}
