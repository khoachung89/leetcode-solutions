public class Solution
{
    public int MaxDistance(string s, int k)
    {
        int north = 0, south = 0, east = 0, west = 0, best = 0;
        for (int i = 0; i < s.Length; i++)
        {
            char ch = s[i];
            if (ch == 'N') north++;
            else if (ch == 'S') south++;
            else if (ch == 'E') east++;
            else west++;
            int dist = Math.Abs(north - south) + Math.Abs(east - west);
            // each change adds 2, but the distance never exceeds the steps taken
            best = Math.Max(best, Math.Min(dist + 2 * k, i + 1));
        }
        return best;
    }
}
