public class Solution
{
    public int CountCompleteDayPairs(int[] hours)
    {
        var cnt = new int[24]; // how many earlier hours have each remainder mod 24
        int pairs = 0;
        foreach (int h in hours)
        {
            int r = h % 24;
            pairs += cnt[(24 - r) % 24];
            cnt[r]++;
        }
        return pairs;
    }
}
