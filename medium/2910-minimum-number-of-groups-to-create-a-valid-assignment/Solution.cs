public class Solution
{
    public int MinGroupsForValidAssignment(int[] balls)
    {
        var cnt = new Dictionary<int, int>();
        foreach (int x in balls) cnt[x] = cnt.GetValueOrDefault(x) + 1;
        var freqs = cnt.Values.ToList();
        for (int k = freqs.Min(); k >= 1; k--) // k = the smaller of the two allowed sizes
        {
            int total = 0;
            bool ok = true;
            foreach (int f in freqs)
            {
                int g = (f + k) / (k + 1); // fewest groups of size at most k + 1
                if ((long)g * k > f) { ok = false; break; } // f cannot be cut into g parts of size k or k + 1
                total += g;
            }
            if (ok) return total;
        }
        return balls.Length; // not reached: k = 1 always works
    }
}
