public class Solution
{
    public bool Find132pattern(int[] nums)
    {
        // Scan from the right. `third` is the best "2" found so far: the largest value that has a
        // larger value (a "3") to its left. The stack keeps "3" candidates in decreasing order.
        long third = long.MinValue; // below every int, so "no 2 yet" never matches
        var stack = new Stack<int>();
        for (int i = nums.Length - 1; i >= 0; i--)
        {
            int x = nums[i];
            if (x < third) return true; // x is a "1" smaller than a valid "2"
            while (stack.Count > 0 && stack.Peek() < x) third = stack.Pop(); // x can be the "3"
            stack.Push(x);
        }
        return false;
    }
}
