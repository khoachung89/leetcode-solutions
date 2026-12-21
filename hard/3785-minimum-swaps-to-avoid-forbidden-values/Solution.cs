public class Solution
{
    public int MinSwaps(int[] nums, int[] forbidden)
    {
        int n = nums.Length;
        var count = new Dictionary<int, int>(); // value -> occurrences in nums plus in forbidden
        foreach (int v in nums) count[v] = count.GetValueOrDefault(v) + 1;
        foreach (int v in forbidden) count[v] = count.GetValueOrDefault(v) + 1;
        // a value placed k times needs k positions that do not forbid it
        foreach (int c in count.Values) if (c > n) return -1;
        var bad = new Dictionary<int, int>(); // value -> positions where nums[i] == forbidden[i] == value
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            if (nums[i] == forbidden[i])
            {
                bad[nums[i]] = bad.GetValueOrDefault(nums[i]) + 1;
                total++;
            }
        }
        int largest = bad.Count == 0 ? 0 : bad.Values.Max();
        return Math.Max((total + 1) / 2, largest);
    }
}
