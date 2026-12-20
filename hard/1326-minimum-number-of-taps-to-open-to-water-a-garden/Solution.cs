public class Solution
{
    public int MinTaps(int n, int[] ranges)
    {
        // reach[l] = furthest right end of any tap whose watered interval starts at l.
        var reach = new int[n + 1];
        for (int i = 0; i <= n; i++)
        {
            int left = Math.Max(0, i - ranges[i]), right = Math.Min(n, i + ranges[i]);
            reach[left] = Math.Max(reach[left], right);
        }
        // Jump Game II: each tap opened extends the watered prefix [0, end].
        int taps = 0, end = 0, far = 0;
        for (int i = 0; i < n; i++)
        {
            far = Math.Max(far, reach[i]);
            if (i == end)
            {
                // the current prefix is used up; open the best tap seen
                if (far <= i) return -1; // nothing covers the stretch just after i
                taps++;
                end = far;
            }
        }
        return taps;
    }
}
