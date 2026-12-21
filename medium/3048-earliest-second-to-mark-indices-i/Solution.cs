public class Solution
{
    public int EarliestSecondToMarkIndices(int[] nums, int[] changeIndices)
    {
        int n = nums.Length, m = changeIndices.Length;
        bool Can(int t)
        {
            // mark each index at its last appearance within the first t seconds
            var last = new int[n];
            Array.Fill(last, -1);
            for (int s = 0; s < t; s++) last[changeIndices[s] - 1] = s;
            foreach (int v in last) if (v < 0) return false;
            long free = 0; // seconds so far not used for marking, available for decrements
            for (int s = 0; s < t; s++)
            {
                int i = changeIndices[s] - 1;
                if (last[i] == s)
                {
                    if (free < nums[i]) return false;
                    free -= nums[i];
                }
                else free++;
            }
            return true;
        }
        int lo = n, hi = m + 1; // answer in [n, m], m + 1 means impossible
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (Can(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo <= m ? lo : -1;
    }
}
