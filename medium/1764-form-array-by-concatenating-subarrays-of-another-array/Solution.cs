public class Solution
{
    public bool CanChoose(int[][] groups, int[] nums)
    {
        int pos = 0;
        foreach (var g in groups)
        {
            int k = g.Length;
            bool found = false;
            while (pos + k <= nums.Length)
            {
                bool ok = true;
                for (int j = 0; j < k; j++)
                {
                    if (nums[pos + j] != g[j]) { ok = false; break; }
                }
                if (ok) { found = true; break; }
                pos++;
            }
            if (!found) return false;
            pos += k;
        }
        return true;
    }
}
