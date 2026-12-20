public class Solution
{
    public int SumSubarrayMins(int[] arr)
    {
        const long MOD = 1_000_000_007;
        int n = arr.Length;
        var left = new long[n];  // choices for the start: back to the previous smaller element
        var right = new long[n]; // choices for the end: up to the next smaller-or-equal element
        var stack = new Stack<int>();
        for (int i = 0; i < n; i++)
        {
            while (stack.Count > 0 && arr[stack.Peek()] > arr[i]) stack.Pop();
            left[i] = i - (stack.Count > 0 ? stack.Peek() : -1);
            stack.Push(i);
        }
        stack.Clear();
        for (int i = n - 1; i >= 0; i--)
        {
            while (stack.Count > 0 && arr[stack.Peek()] >= arr[i]) stack.Pop();
            right[i] = (stack.Count > 0 ? stack.Peek() : n) - i;
            stack.Push(i);
        }
        long total = 0;
        for (int i = 0; i < n; i++)
            total = (total + arr[i] * (left[i] * right[i] % MOD)) % MOD;
        return (int)total;
    }
}
