public class Solution
{
    public int IsWinner(int[] player1, int[] player2)
    {
        int a = Score(player1), b = Score(player2);
        return a > b ? 1 : b > a ? 2 : 0;
    }

    private static int Score(int[] p)
    {
        int total = 0;
        for (int i = 0; i < p.Length; i++)
        {
            bool strike = (i >= 1 && p[i - 1] == 10) || (i >= 2 && p[i - 2] == 10);
            total += strike ? 2 * p[i] : p[i];
        }
        return total;
    }
}
