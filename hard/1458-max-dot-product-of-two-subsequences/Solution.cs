public class Solution
{
    public int MaxDotProduct(int[] nums1, int[] nums2)
    {
        int m = nums2.Length;
        const int NegInf = int.MinValue / 2; // safe "no pair yet" marker (real values stay far above it)
        // prev[j] = best product using nums1[0..i) and nums2[0..j) with at least one pair.
        var prev = new int[m + 1];
        Array.Fill(prev, NegInf);
        foreach (int a in nums1)
        {
            var cur = new int[m + 1];
            cur[0] = NegInf;
            for (int j = 1; j <= m; j++)
            {
                int pair = a * nums2[j - 1];
                int take = pair + Math.Max(prev[j - 1], 0); // pair a with nums2[j-1]
                cur[j] = Math.Max(take, Math.Max(prev[j], cur[j - 1])); // or skip one side
            }
            prev = cur;
        }
        return prev[m];
    }
}
