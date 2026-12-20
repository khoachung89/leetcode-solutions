public class Solution
{
    private int[][] requests = Array.Empty<int[]>();
    private int[] balance = Array.Empty<int>(); // net change of employees per building
    private int best;

    public int MaximumRequests(int n, int[][] requests)
    {
        this.requests = requests;
        balance = new int[n];
        best = 0;
        Dfs(0, 0);
        return best;
    }

    private void Dfs(int i, int taken)
    {
        int m = requests.Length;
        if (taken + (m - i) <= best) return; // even taking every remaining request cannot beat best
        if (i == m)
        {
            if (balance.All(b => b == 0)) best = taken;
            return;
        }
        int from = requests[i][0], to = requests[i][1];
        balance[from]--;
        balance[to]++;
        Dfs(i + 1, taken + 1); // take request i
        balance[from]++;
        balance[to]--;
        Dfs(i + 1, taken); // skip request i
    }
}
