public class Solution
{
    public int[] LongestObstacleCourseAtEachPosition(int[] obstacles)
    {
        // tails[L - 1] = smallest last height of a non-decreasing course of length L
        var tails = new int[obstacles.Length];
        int len = 0;
        var ans = new int[obstacles.Length];
        for (int k = 0; k < obstacles.Length; k++)
        {
            int h = obstacles[k];
            int lo = 0, hi = len; // first tail strictly greater than h
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (tails[mid] <= h) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = h;
            if (lo == len) len++;
            ans[k] = lo + 1;
        }
        return ans;
    }
}
