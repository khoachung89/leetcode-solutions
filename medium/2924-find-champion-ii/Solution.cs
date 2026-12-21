public class Solution
{
    public int FindChampion(int n, int[][] edges)
    {
        // A team is beaten by someone exactly when it has an incoming edge.
        var beaten = new bool[n];
        foreach (var e in edges) beaten[e[1]] = true;
        int champion = -1;
        for (int i = 0; i < n; i++)
        {
            if (!beaten[i])
            {
                // The champion is unique only if exactly one team is unbeaten.
                if (champion != -1) return -1;
                champion = i;
            }
        }
        return champion;
    }
}
