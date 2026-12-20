public class Solution
{
    public bool IsHappy(int n)
    {
        // Floyd's cycle detection: the sequence either reaches 1 or loops forever.
        int slow = n, fast = Step(n);
        while (fast != 1 && slow != fast)
        {
            slow = Step(slow);
            fast = Step(Step(fast));
        }
        return fast == 1;
    }

    private static int Step(int x)
    {
        int total = 0;
        while (x > 0)
        {
            int d = x % 10;
            total += d * d;
            x /= 10;
        }
        return total;
    }
}
