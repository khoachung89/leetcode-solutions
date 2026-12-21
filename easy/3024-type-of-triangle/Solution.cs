public class Solution
{
    public string TriangleType(int[] nums)
    {
        var s = (int[])nums.Clone();
        Array.Sort(s);
        int a = s[0], b = s[1], c = s[2];
        if (a + b <= c) return "none"; // the two short sides cannot reach around the long one
        if (a == c) return "equilateral";
        if (a == b || b == c) return "isosceles";
        return "scalene";
    }
}
