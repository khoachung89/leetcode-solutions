public class Solution
{
    public int[] DecompressRLElist(int[] nums)
    {
        // Pairs (freq, val): write val freq times.
        var output = new List<int>();
        for (int k = 0; k < nums.Length; k += 2)
        {
            for (int t = 0; t < nums[k]; t++) output.Add(nums[k + 1]);
        }
        return output.ToArray();
    }
}
