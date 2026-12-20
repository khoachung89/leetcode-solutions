public class Solution
{
    public int LastRemaining(int n)
    {
        int head = 1, step = 1, remaining = n;
        bool fromLeft = true;
        while (remaining > 1)
        {
            // The head moves when sweeping from the left, or from the right
            // with an odd count (then the first number is removed too).
            if (fromLeft || remaining % 2 == 1) head += step;
            remaining /= 2;
            step *= 2;
            fromLeft = !fromLeft;
        }
        return head;
    }
}
