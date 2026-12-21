public class Solution
{
    public int CountGoodSubseq(int[] nums, int p, int[][] queries)
    {
        int n = nums.Length;
        nums = (int[])nums.Clone();
        int size = 1;
        while (size < n) size *= 2;
        // gcd segment tree over the multiples of p (other values count as 0, the gcd identity)
        var tree = new int[2 * size];
        int multiples = 0;
        for (int i = 0; i < n; i++)
        {
            if (nums[i] % p == 0)
            {
                tree[size + i] = nums[i];
                multiples++;
            }
        }
        for (int i = size - 1; i > 0; i--) tree[i] = Gcd(tree[2 * i], tree[2 * i + 1]);

        bool Good()
        {
            if (multiples == 0 || tree[1] != p) return false;
            if (multiples < n) return true; // take every multiple of p
            // all n values are multiples with gcd p; for n >= 8 leaving one out keeps gcd p
            // (otherwise n - 1 pairwise coprime factors > 1 would divide one value <= 5 * 10^4)
            if (n >= 8) return true;
            for (int skip = 0; skip < n; skip++)
            {
                int g = 0;
                for (int j = 0; j < n; j++) if (j != skip) g = Gcd(g, nums[j]);
                if (g == p) return true;
            }
            return false;
        }

        int answer = 0;
        foreach (var q in queries)
        {
            int ind = q[0], val = q[1];
            if (nums[ind] % p == 0) multiples--;
            nums[ind] = val;
            if (val % p == 0) multiples++;
            int i = size + ind;
            tree[i] = val % p == 0 ? val : 0;
            for (i /= 2; i > 0; i /= 2) tree[i] = Gcd(tree[2 * i], tree[2 * i + 1]);
            if (Good()) answer++;
        }
        return answer;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
