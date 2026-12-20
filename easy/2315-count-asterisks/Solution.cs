public class Solution
{
    public int CountAsterisks(string s)
    {
        bool inside = false; // true between the first and second bar of a pair
        int count = 0;
        foreach (char ch in s)
        {
            if (ch == '|') inside = !inside;
            else if (ch == '*' && !inside) count++;
        }
        return count;
    }
}
