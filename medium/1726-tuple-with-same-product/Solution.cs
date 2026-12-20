public class Solution
{
    public int TupleSameProduct(int[] nums)
    {
        var pairsByProduct = new Dictionary<int, int>();
        int result = 0;
        int n = nums.Length;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                int p = nums[i] * nums[j]; // at most 10^8, fits in int
                pairsByProduct.TryGetValue(p, out int seen);
                // every earlier pair with the same product forms 8 ordered tuples with this one
                result += 8 * seen;
                pairsByProduct[p] = seen + 1;
            }
        }
        return result;
    }
}
