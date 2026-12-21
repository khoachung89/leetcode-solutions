public class Solution
{
    public string MaximumOddBinaryNumber(string s)
    {
        int ones = s.Count(c => c == '1');
        // One '1' must stay in the last place (odd); the others go to the front.
        return new string('1', ones - 1) + new string('0', s.Length - ones) + "1";
    }
}
