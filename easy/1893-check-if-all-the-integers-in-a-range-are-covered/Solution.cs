public class Solution
{
    public bool IsCovered(int[][] ranges, int left, int right)
    {
        var diff = new int[52]; // values are in 1..50
        foreach (var r in ranges)
        {
            diff[r[0]]++;
            diff[r[1] + 1]--;
        }
        int cover = 0;
        for (int x = 1; x <= right; x++)
        {
            cover += diff[x];
            if (x >= left && cover == 0) return false;
        }
        return true;
    }
}
