public class Solution
{
    public long MinimumSteps(string s)
    {
        long steps = 0;
        long ones = 0; // black balls seen so far
        foreach (char ch in s)
        {
            if (ch == '1') ones++;
            else steps += ones; // this white ball must hop over every black ball to its left
        }
        return steps;
    }
}
