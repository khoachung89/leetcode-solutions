public class Solution
{
    private int[] cnt = Array.Empty<int>();
    private int top;
    private int bad;

    public int MaxSubarray(int[] nums)
    {
        top = nums.Max();
        cnt = new int[top + 1];
        bad = 0;
        int best = 0, left = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            Change(nums[right], 1);
            while (bad > 0) Change(nums[left++], -1);
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }

    // value pair a <= b with a + b <= top: can a + b == c be formed in the window?
    private bool Ok(int a, int b)
    {
        if (a == b) { if (cnt[a] < 2) return false; }
        else if (cnt[a] == 0 || cnt[b] == 0) return false;
        return cnt[a + b] > 0;
    }

    // bad value pairs that involve v as an addend or as the sum
    private int Touching(int v)
    {
        int total = 0;
        for (int a = 1; a <= top - v; a++)
            if (a < v ? Ok(a, v) : Ok(v, a)) total++;
        for (int a = 1; a <= v / 2; a++)
            if (Ok(a, v - a)) total++;
        return total;
    }

    private void Change(int v, int delta)
    {
        bad -= Touching(v);
        cnt[v] += delta;
        bad += Touching(v);
    }
}
