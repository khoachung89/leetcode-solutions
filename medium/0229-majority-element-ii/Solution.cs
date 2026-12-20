public class Solution
{
    public IList<int> MajorityElement(int[] nums)
    {
        // Phase 1: Boyer-Moore voting with two candidates.
        int cand1 = 0, cand2 = 1, cnt1 = 0, cnt2 = 0;
        foreach (int x in nums)
        {
            if (x == cand1) cnt1++;
            else if (x == cand2) cnt2++;
            else if (cnt1 == 0) { cand1 = x; cnt1 = 1; }
            else if (cnt2 == 0) { cand2 = x; cnt2 = 1; }
            else { cnt1--; cnt2--; } // x cancels one vote of each candidate
        }
        // Phase 2: the candidates are only possibilities; count them for real.
        int limit = nums.Length / 3;
        var result = new List<int>();
        foreach (int c in new[] { cand1, cand2 })
        {
            int count = 0;
            foreach (int x in nums) if (x == c) count++;
            if (count > limit) result.Add(c);
        }
        return result;
    }
}
