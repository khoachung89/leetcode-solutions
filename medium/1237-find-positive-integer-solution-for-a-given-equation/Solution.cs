/* This is the CustomFunction's API interface (the class CustomFunction in tools/cs/Structures.cs):
       int f(int x, int y);  // grows strictly in x and in y */
public class Solution
{
    public IList<IList<int>> FindSolution(CustomFunction customfunction, int z)
    {
        // Walk a staircase: x rises from 1 while y falls from 1000.
        var res = new List<IList<int>>();
        int x = 1, y = 1000;
        while (x <= 1000 && y >= 1)
        {
            int v = customfunction.f(x, y);
            if (v < z) x++; // too small: only a larger x can help for this y
            else if (v > z) y--; // too large: only a smaller y can help for this x
            else
            {
                res.Add(new List<int> { x, y });
                x++; // each x (and each y) has at most one partner
                y--;
            }
        }
        return res;
    }
}
