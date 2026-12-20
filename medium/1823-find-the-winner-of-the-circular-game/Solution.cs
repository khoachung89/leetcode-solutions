public class Solution
{
    public int FindTheWinner(int n, int k)
    {
        // Josephus recurrence: winner of i players (0-based) = (winner of i-1 + k) mod i.
        int w = 0;
        for (int i = 2; i <= n; i++) w = (w + k) % i;
        return w + 1;
    }
}
