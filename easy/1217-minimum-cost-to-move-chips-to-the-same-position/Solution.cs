public class Solution
{
    public int MinCostToMoveChips(int[] position)
    {
        int odd = 0;
        foreach (int p in position) odd += p & 1;
        return Math.Min(odd, position.Length - odd);
    }
}
