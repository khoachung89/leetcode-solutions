public class Solution
{
    public int IntegerReplacement(int n)
    {
        long x = n; // n + 1 can overflow int when n = int.MaxValue
        int steps = 0;
        while (x != 1)
        {
            if (x % 2 == 0) x /= 2;
            else if (x == 3 || x % 4 == 1) x--; // ...01: subtracting leaves more trailing zeros
            else x++; // ...11: adding clears a run of ones
            steps++;
        }
        return steps;
    }
}
