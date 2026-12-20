public class Solution
{
    public int MaximizeWin(int[] prizePositions, int k)
    {
        int n = prizePositions.Length;
        int[] best = new int[n + 1];
        int ans = 0, left = 0;
        for (int right = 0; right < n; right++)
        {
            while (prizePositions[right] - prizePositions[left] > k) left++;
            int window = right - left + 1;
            ans = Math.Max(ans, window + best[left]);
            best[right + 1] = Math.Max(best[right], window);
        }
        return ans;
    }
}
