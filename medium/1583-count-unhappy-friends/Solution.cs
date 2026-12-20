public class Solution
{
    public int UnhappyFriends(int n, int[][] preferences, int[][] pairs)
    {
        // rank[x, y]: position of y in x's preference list (lower = preferred)
        var rank = new int[n, n];
        for (int x = 0; x < n; x++)
            for (int pos = 0; pos < preferences[x].Length; pos++)
                rank[x, preferences[x][pos]] = pos;
        var partner = new int[n];
        foreach (var p in pairs)
        {
            partner[p[0]] = p[1];
            partner[p[1]] = p[0];
        }

        int unhappy = 0;
        for (int x = 0; x < n; x++)
        {
            int limit = rank[x, partner[x]];
            // Only friends x likes more than its partner can make x unhappy.
            for (int k = 0; k < limit; k++)
            {
                int u = preferences[x][k];
                if (rank[u, x] < rank[u, partner[u]])
                {
                    unhappy++;
                    break;
                }
            }
        }
        return unhappy;
    }
}
