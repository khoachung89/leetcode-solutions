public class Solution
{
    public bool CanPartition(int[] nums)
    {
        int total = nums.Sum();
        if (total % 2 == 1) return false;
        int target = total / 2;
        var reachable = new bool[target + 1]; // reachable[s]: some subset sums to s
        reachable[0] = true;
        foreach (int x in nums)
        {
            for (int s = target; s >= x; s--) // downwards: each number used once
                if (reachable[s - x]) reachable[s] = true;
            if (reachable[target]) return true;
        }
        return reachable[target];
    }
}
