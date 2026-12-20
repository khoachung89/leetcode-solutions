public class Solution
{
    public int MinimumRounds(int[] tasks)
    {
        var count = new Dictionary<int, int>();
        foreach (int t in tasks) count[t] = count.GetValueOrDefault(t) + 1;
        int rounds = 0;
        foreach (int c in count.Values)
        {
            if (c == 1) return -1;
            rounds += (c + 2) / 3;
        }
        return rounds;
    }
}
