public class Solution
{
    public int[] SuccessfulPairs(int[] spells, int[] potions, long success)
    {
        var p = (int[])potions.Clone();
        Array.Sort(p);
        int m = p.Length;
        var result = new int[spells.Length];
        for (int i = 0; i < spells.Length; i++)
        {
            long s = spells[i];
            long need = (success + s - 1) / s; // smallest potion with s * potion >= success
            int lo = 0, hi = m; // first index with p[index] >= need
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (p[mid] < need) lo = mid + 1;
                else hi = mid;
            }
            result[i] = m - lo;
        }
        return result;
    }
}
