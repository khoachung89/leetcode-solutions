public class Solution
{
    public long MinMoves(int[] balance)
    {
        int n = balance.Length;
        long sum = 0;
        int neg = -1;
        for (int i = 0; i < n; i++)
        {
            sum += balance[i];
            if (balance[i] < 0) neg = i;
        }
        if (sum < 0) return -1;
        if (neg < 0) return 0;
        long need = -(long)balance[neg];
        long moves = 0;
        for (int d = 1; need > 0; d++)
        {
            int left = ((neg - d) % n + n) % n;
            int right = (neg + d) % n;
            long avail = balance[right] + (left != right ? (long)balance[left] : 0);
            long take = Math.Min(need, avail);
            moves += take * d; // each unit travels d steps
            need -= take;
        }
        return moves;
    }
}
