public class Solution
{
    public char NextGreatestLetter(char[] letters, char target)
    {
        int lo = 0, hi = letters.Length; // first index with letters[i] > target
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (letters[mid] <= target) lo = mid + 1;
            else hi = mid;
        }
        return letters[lo % letters.Length];
    }
}
