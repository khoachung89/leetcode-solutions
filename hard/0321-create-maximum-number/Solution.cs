public class Solution
{
    public int[] MaxNumber(int[] nums1, int[] nums2, int k)
    {
        int[] best = Array.Empty<int>();
        for (int i = Math.Max(0, k - nums2.Length); i <= Math.Min(k, nums1.Length); i++)
        {
            int[] cand = Merge(Pick(nums1, i), Pick(nums2, k - i));
            if (best.Length == 0 || Greater(cand, 0, best, 0)) best = cand;
        }
        return best;
    }

    // Largest subsequence of length t, keeping order (monotonic stack).
    private static int[] Pick(int[] nums, int t)
    {
        int drop = nums.Length - t;
        var stack = new List<int>();
        foreach (int x in nums)
        {
            while (drop > 0 && stack.Count > 0 && stack[^1] < x)
            {
                stack.RemoveAt(stack.Count - 1);
                drop--;
            }
            stack.Add(x);
        }
        return stack.Take(t).ToArray();
    }

    // True if suffix a[i..] is lexicographically larger than b[j..].
    private static bool Greater(int[] a, int i, int[] b, int j)
    {
        while (i < a.Length && j < b.Length && a[i] == b[j]) { i++; j++; }
        if (j == b.Length) return i < a.Length;
        if (i == a.Length) return false;
        return a[i] > b[j];
    }

    private static int[] Merge(int[] a, int[] b)
    {
        var res = new int[a.Length + b.Length];
        int i = 0, j = 0, r = 0;
        while (i < a.Length || j < b.Length)
            res[r++] = Greater(a, i, b, j) ? a[i++] : b[j++];
        return res;
    }
}
