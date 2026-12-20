public class Solution
{
    public long MaximumImportance(int n, int[][] roads)
    {
        var deg = new long[n];
        foreach (var r in roads)
        {
            deg[r[0]]++;
            deg[r[1]]++;
        }
        Array.Sort(deg);
        // the k-th smallest degree gets value k (1-based)
        long total = 0;
        for (int k = 0; k < n; k++) total += deg[k] * (k + 1);
        return total;
    }
}
