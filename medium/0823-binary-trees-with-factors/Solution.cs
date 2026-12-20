public class Solution
{
    private const long Mod = 1_000_000_007;

    public int NumFactoredBinaryTrees(int[] arr)
    {
        var sorted = (int[])arr.Clone();
        Array.Sort(sorted);
        var ways = new Dictionary<int, long>(); // value -> number of trees rooted at that value
        long answer = 0;
        for (int i = 0; i < sorted.Length; i++)
        {
            int root = sorted[i];
            long total = 1; // the single-node tree
            for (int j = 0; j < i; j++)
            {
                int left = sorted[j];
                if (root % left != 0) continue;
                if (ways.TryGetValue(root / left, out long rightWays))
                    total = (total + ways[left] * rightWays) % Mod;
            }
            ways[root] = total;
            answer = (answer + total) % Mod;
        }
        return (int)answer;
    }
}
