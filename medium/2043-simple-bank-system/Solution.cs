public class Bank
{
    private readonly long[] balance; // account i + 1 lives at index i

    public Bank(long[] balance)
    {
        this.balance = balance;
    }

    private bool Valid(int account) => account >= 1 && account <= balance.Length;

    public bool Transfer(int account1, int account2, long money)
    {
        if (!Valid(account1) || !Valid(account2)) return false;
        if (balance[account1 - 1] < money) return false;
        balance[account1 - 1] -= money;
        balance[account2 - 1] += money;
        return true;
    }

    public bool Deposit(int account, long money)
    {
        if (!Valid(account)) return false;
        balance[account - 1] += money;
        return true;
    }

    public bool Withdraw(int account, long money)
    {
        if (!Valid(account) || balance[account - 1] < money) return false;
        balance[account - 1] -= money;
        return true;
    }
}
