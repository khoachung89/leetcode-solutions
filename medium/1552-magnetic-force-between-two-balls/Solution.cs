public class Solution
{
    public int MaxDistance(int[] position, int m)
    {
        var pos = (int[])position.Clone();
        Array.Sort(pos);

        bool Fits(int gap)
        {
            // greedily place balls as far left as allowed
            int placed = 1, last = pos[0];
            for (int i = 1; i < pos.Length; i++)
            {
                if (pos[i] - last >= gap)
                {
                    placed++;
                    last = pos[i];
                    if (placed == m) return true;
                }
            }
            return placed >= m;
        }

        int lo = 1, hi = (pos[^1] - pos[0]) / (m - 1);
        while (lo < hi)
        {
            int mid = lo + (hi - lo + 1) / 2;
            if (Fits(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
}
