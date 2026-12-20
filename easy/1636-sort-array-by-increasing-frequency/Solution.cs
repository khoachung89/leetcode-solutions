public class Solution
{
    public int[] FrequencySort(int[] nums)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
        // Rarer values first; among equally frequent values, the larger value first.
        return nums.OrderBy(x => freq[x]).ThenByDescending(x => x).ToArray();
    }
}
