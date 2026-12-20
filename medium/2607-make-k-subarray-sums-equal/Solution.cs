public class Solution
{
    public long MakeSubKSumEqual(int[] arr, int k)
    {
        int n = arr.Length;
        int g = Gcd(n, k);
        long total = 0;
        for (int start = 0; start < g; start++)
        {
            var group = new List<int>();
            for (int i = start; i < n; i += g) group.Add(arr[i]);
            group.Sort();
            int median = group[group.Count / 2];
            foreach (int x in group) total += Math.Abs((long)x - median);
        }
        return total;
    }

    private static int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);
}
