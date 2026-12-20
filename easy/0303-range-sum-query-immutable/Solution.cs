public class NumArray
{
    // prefix[i] = sum of the first i numbers, so prefix[0] = 0
    private readonly int[] prefix;

    public NumArray(int[] nums)
    {
        prefix = new int[nums.Length + 1];
        for (int i = 0; i < nums.Length; i++) prefix[i + 1] = prefix[i] + nums[i];
    }

    public int SumRange(int left, int right) => prefix[right + 1] - prefix[left];
}
