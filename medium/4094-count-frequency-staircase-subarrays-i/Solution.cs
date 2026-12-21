public class Solution
{
    public int CountStaircase(int[] nums)
    {
        int n = nums.Length;
        int ans = 0;
        var count = new Dictionary<int, int>(); // value -> occurrences in nums[left..right]
        var rank = new Dictionary<int, int>(); // value -> order of first appearance (1-based)
        for (int left = 0; left < n; left++)
        {
            count.Clear();
            rank.Clear();
            int good = 0; // distinct values whose count equals their rank
            for (int right = left; right < n; right++)
            {
                int v = nums[right];
                if (!rank.TryGetValue(v, out int r))
                {
                    r = rank.Count + 1;
                    rank[v] = r;
                    count[v] = 0;
                }
                int c = count[v];
                if (c == r) good--;
                c++;
                count[v] = c;
                if (c == r) good++;
                if (good == rank.Count) ans++;
            }
        }
        return ans;
    }
}
