public class Solution
{
    public int[] NumsSameConsecDiff(int n, int k)
    {
        // Grow all valid numbers one digit at a time (BFS by length).
        var level = new List<int> { 1, 2, 3, 4, 5, 6, 7, 8, 9 }; // no leading zero
        for (int step = 1; step < n; step++)
        {
            var next = new List<int>();
            foreach (int num in level)
            {
                int last = num % 10;
                int[] digits = k == 0 ? new[] { last } : new[] { last - k, last + k }; // k = 0 gives one child
                foreach (int d in digits)
                {
                    if (d >= 0 && d <= 9) next.Add(num * 10 + d);
                }
            }
            level = next;
        }
        return level.ToArray();
    }
}
