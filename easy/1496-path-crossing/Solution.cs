public class Solution
{
    public bool IsPathCrossing(string path)
    {
        int x = 0, y = 0;
        var seen = new HashSet<(int, int)> { (0, 0) };
        foreach (char c in path)
        {
            switch (c)
            {
                case 'N': y++; break;
                case 'S': y--; break;
                case 'E': x++; break;
                default: x--; break;
            }
            if (!seen.Add((x, y))) return true;
        }
        return false;
    }
}
