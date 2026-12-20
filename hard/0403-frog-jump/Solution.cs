public class Solution
{
    public bool CanCross(int[] stones)
    {
        var jumps = new Dictionary<int, HashSet<int>>(); // stone -> jump sizes that landed there
        foreach (int s in stones) jumps[s] = new HashSet<int>();
        jumps[stones[0]].Add(0);
        int last = stones[^1];
        foreach (int s in stones)
        {
            foreach (int k in jumps[s])
            {
                for (int step = k - 1; step <= k + 1; step++)
                {
                    if (step > 0 && jumps.TryGetValue(s + step, out var next))
                    {
                        if (s + step == last) return true;
                        next.Add(step);
                    }
                }
            }
        }
        return stones.Length == 1;
    }
}
