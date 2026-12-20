public class Solution
{
    public IList<int> ReplaceNonCoprimes(int[] nums)
    {
        static long Gcd(long a, long b)
        {
            while (b != 0) (a, b) = (b, a % b);
            return a;
        }

        var stack = new List<int>();
        foreach (int value in nums)
        {
            long x = value;
            // Merge x with the top while they share a factor; the merged value
            // may now clash with the element below, so keep checking.
            while (stack.Count > 0)
            {
                long top = stack[^1];
                long g = Gcd(top, x);
                if (g == 1) break;
                stack.RemoveAt(stack.Count - 1);
                x = top / g * x; // lcm (the final values fit in int, as LeetCode guarantees)
            }
            stack.Add((int)x);
        }
        return stack;
    }
}
