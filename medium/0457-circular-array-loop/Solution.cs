public class Solution
{
    public bool CircularArrayLoop(int[] nums)
    {
        int n = nums.Length;
        int Nxt(int i) => ((i + nums[i]) % n + n) % n; // C# % can be negative
        // Same direction as the start and not a zeroed (dead) slot.
        bool Ok(int i, bool forward) => nums[i] != 0 && (nums[i] > 0) == forward;

        for (int start = 0; start < n; start++)
        {
            if (nums[start] == 0) continue; // already proven not to reach a valid cycle
            bool forward = nums[start] > 0;
            int slow = start, fast = Nxt(start);
            // Floyd: advance while the next steps keep the same direction.
            while (Ok(fast, forward) && Ok(Nxt(fast), forward))
            {
                if (slow == fast)
                {
                    if (slow == Nxt(slow)) break; // a self-loop has length 1: not valid
                    return true;
                }
                slow = Nxt(slow);
                fast = Nxt(Nxt(fast));
            }
            // No valid cycle through this path: zero out the same-direction run starting here.
            int k = start;
            while (Ok(k, forward))
            {
                int j = Nxt(k);
                nums[k] = 0;
                k = j;
            }
        }
        return false;
    }
}
