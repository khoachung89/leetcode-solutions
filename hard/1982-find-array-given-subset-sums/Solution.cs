public class Solution
{
    public int[] RecoverArray(int n, int[] sums)
    {
        var cur = (int[])sums.Clone();
        Array.Sort(cur);
        var ans = new int[n];
        for (int round = 0; round < n; round++)
        {
            int d = cur[1] - cur[0]; // |x| for some element x: the gap between the two smallest sums
            var without = new List<int>(cur.Length / 2);
            var withX = new List<int>(cur.Length / 2);
            var pending = new Dictionary<int, int>();
            foreach (int s in cur)
            {
                // pair each sum s with s + d, smallest first
                if (pending.TryGetValue(s, out int p) && p > 0)
                {
                    pending[s] = p - 1;
                    withX.Add(s);
                }
                else
                {
                    without.Add(s);
                    pending[s + d] = pending.GetValueOrDefault(s + d) + 1;
                }
            }
            // the half holding 0 (the empty subset) is the subset sums of the other elements
            if (without.Contains(0))
            {
                ans[round] = d;
                cur = without.ToArray();
            }
            else
            {
                ans[round] = -d;
                cur = withX.ToArray();
            }
        }
        return ans;
    }
}
