public class Solution
{
    public int FindMaximumXOR(int[] nums)
    {
        int best = 0, mask = 0;
        var prefixes = new HashSet<int>();
        for (int bit = 30; bit >= 0; bit--)
        {
            mask |= 1 << bit;
            prefixes.Clear();
            foreach (int x in nums) prefixes.Add(x & mask);
            int candidate = best | (1 << bit); // try to also set this bit
            foreach (int p in prefixes)
            {
                // a ^ b == candidate  <=>  b == a ^ candidate
                if (prefixes.Contains(p ^ candidate))
                {
                    best = candidate;
                    break;
                }
            }
        }
        return best;
    }
}
