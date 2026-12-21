public class Solution
{
    public int CountDays(int days, int[][] meetings)
    {
        Array.Sort(meetings, (a, b) => a[0] != b[0] ? a[0].CompareTo(b[0]) : a[1].CompareTo(b[1]));
        int covered = 0;
        int curStart = 0, curEnd = -1; // current merged block (empty at first)
        foreach (var m in meetings)
        {
            if (m[0] > curEnd)
            {
                covered += curEnd - curStart + 1; // close the previous block
                curStart = m[0];
                curEnd = m[1];
            }
            else
            {
                curEnd = Math.Max(curEnd, m[1]);
            }
        }
        covered += curEnd - curStart + 1;
        return days - covered;
    }
}
