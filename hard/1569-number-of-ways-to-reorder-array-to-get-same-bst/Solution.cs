public class Solution
{
    private const long MOD = 1_000_000_007;
    private long[,] comb = null!;

    public int NumOfWays(int[] nums)
    {
        int n = nums.Length;
        // Pascal's triangle: comb[a, b] = C(a, b) mod MOD
        comb = new long[n + 1, n + 1];
        for (int a = 0; a <= n; a++)
        {
            comb[a, 0] = 1;
            for (int b = 1; b <= a; b++)
                comb[a, b] = (comb[a - 1, b - 1] + comb[a - 1, b]) % MOD;
        }
        return (int)((Ways(nums.ToList()) - 1 + MOD) % MOD);
    }

    // orders of arr (first element fixed as root) that build the same BST
    private long Ways(List<int> arr)
    {
        if (arr.Count <= 2) return 1;
        int root = arr[0];
        var left = arr.Where(x => x < root).ToList();
        var right = arr.Where(x => x > root).ToList();
        return comb[arr.Count - 1, left.Count] * Ways(left) % MOD * Ways(right) % MOD;
    }
}
