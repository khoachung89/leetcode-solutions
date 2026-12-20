public class Solution
{
    public int NumberOfBeams(string[] bank)
    {
        int total = 0;
        int prev = 0; // devices on the last row that had any
        foreach (var row in bank)
        {
            int cur = 0;
            foreach (char ch in row) if (ch == '1') cur++;
            if (cur > 0)
            {
                total += prev * cur; // every pair between consecutive non-empty rows
                prev = cur;
            }
        }
        return total;
    }
}
