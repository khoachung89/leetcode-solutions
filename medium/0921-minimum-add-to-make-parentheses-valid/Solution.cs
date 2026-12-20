public class Solution
{
    public int MinAddToMakeValid(string s)
    {
        int open = 0;  // '(' still waiting for a match
        int added = 0; // '(' we had to insert for unmatched ')'
        foreach (char ch in s)
        {
            if (ch == '(') open++;
            else if (open > 0) open--;
            else added++;
        }
        return added + open;
    }
}
