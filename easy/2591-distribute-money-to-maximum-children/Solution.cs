public class Solution
{
    public int DistMoney(int money, int children)
    {
        if (money < children) return -1;
        money -= children;
        int count = Math.Min(money / 7, children);
        money -= count * 7;
        if (count == children && money > 0) count--;
        else if (count == children - 1 && money == 3) count--;
        return count;
    }
}
