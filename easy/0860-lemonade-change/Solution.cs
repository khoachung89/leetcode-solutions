public class Solution
{
    public bool LemonadeChange(int[] bills)
    {
        int fives = 0, tens = 0; // twenties are never useful as change
        foreach (int bill in bills)
        {
            if (bill == 5)
            {
                fives++;
            }
            else if (bill == 10)
            {
                if (fives == 0) return false;
                fives--;
                tens++;
            }
            else if (tens > 0 && fives > 0)
            {
                // Pay 15 with a 10 and a 5: keep the more flexible 5s.
                tens--;
                fives--;
            }
            else if (fives >= 3)
            {
                fives -= 3;
            }
            else
            {
                return false;
            }
        }
        return true;
    }
}
