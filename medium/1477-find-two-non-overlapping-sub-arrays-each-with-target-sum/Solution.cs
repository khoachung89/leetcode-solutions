public class Solution
{
    public int MinSumOfLengths(int[] arr, int target)
    {
        const int INF = int.MaxValue / 2;
        int n = arr.Length;
        var best = new int[n]; // best[i]: shortest window with sum target ending at or before i
        int ans = INF, left = 0, total = 0;
        for (int right = 0; right < n; right++)
        {
            total += arr[right];
            while (total > target) total -= arr[left++]; // all values are positive, so shrinking only lowers the sum
            int cur = INF;
            if (total == target)
            {
                cur = right - left + 1;
                if (left > 0 && best[left - 1] < INF)
                    ans = Math.Min(ans, cur + best[left - 1]); // pair with the best window that ends before left
            }
            best[right] = Math.Min(right > 0 ? best[right - 1] : INF, cur);
        }
        return ans >= INF ? -1 : ans;
    }
}
