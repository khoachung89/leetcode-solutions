public class Solution
{
    // exact times num/den with den > 0; null means never
    private static bool Le((long Num, long Den)? a, (long Num, long Den)? b)
    {
        if (b == null) return true;
        if (a == null) return false;
        return a.Value.Num * b.Value.Den <= b.Value.Num * a.Value.Den; // below 1e18, fits in long
    }

    public int CountGroups(int[] position, int[] speed, int distance)
    {
        int n = position.Length;
        var absorbed = new (long Num, long Den)?[n]; // time robot i joins the group ahead of it
        var stack = new List<int>(); // alive-chain to the right: top is nearest, absorb times increase downwards
        for (int i = n - 1; i >= 0; i--)
        {
            long p = position[i], v = speed[i];
            (long Num, long Den)? start = (0L, 1L);
            (long Num, long Den)? hit = null;
            while (stack.Count > 0)
            {
                int j = stack[stack.Count - 1];
                var end = absorbed[j]; // j leads the group ahead during [start, end]
                var s = start!.Value;
                long gap0 = position[j] - p - distance; // gap(t) - distance = gap0 + (speed[j] - v) * t
                if (gap0 * s.Den + (speed[j] - v) * s.Num <= 0)
                {
                    hit = s;
                }
                else if (v > speed[j])
                {
                    (long Num, long Den)? t = (gap0, v - speed[j]);
                    if (Le(t, end)) hit = t;
                }
                if (hit != null)
                {
                    if (end != null && Le(end, hit)) stack.RemoveAt(stack.Count - 1); // j disappears at the same moment
                    break;
                }
                stack.RemoveAt(stack.Count - 1); // j is gone before robot i reaches it
                start = end;
            }
            absorbed[i] = hit;
            if (hit == null) stack.Clear(); // robot i hides everyone further right
            stack.Add(i);
        }
        return absorbed.Count(t => t == null);
    }
}
