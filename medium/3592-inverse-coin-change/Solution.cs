public class Solution
{
    public IList<int> FindCoins(int[] numWays)
    {
        int n = numWays.Length;
        var ways = new long[n + 1]; // ways[a]: ways to pay a with the coins chosen so far
        ways[0] = 1;
        var coins = new List<int>();
        for (int i = 1; i <= n; i++)
        {
            long target = numWays[i - 1];
            if (ways[i] == target) continue;
            if (ways[i] + 1 != target) return new List<int>(); // a coin of value i adds exactly one way
            coins.Add(i);
            for (int a = i; a <= n; a++) ways[a] += ways[a - i];
        }
        return coins;
    }
}
