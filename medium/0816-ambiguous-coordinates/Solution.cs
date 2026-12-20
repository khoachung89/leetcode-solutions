public class Solution
{
    public IList<string> AmbiguousCoordinates(string s)
    {
        string digits = s.Substring(1, s.Length - 2);
        var result = new List<string>();
        for (int cut = 1; cut < digits.Length; cut++)
        {
            var lefts = Numbers(digits.Substring(0, cut));
            var rights = Numbers(digits.Substring(cut));
            foreach (var x in lefts)
                foreach (var y in rights)
                    result.Add($"({x}, {y})");
        }
        return result;
    }

    // Every way to write the digit string `part` as a valid number.
    private static List<string> Numbers(string part)
    {
        if (part.Length == 1) return new List<string> { part };
        if (part[0] == '0' && part[^1] == '0') return new List<string>(); // "00", "010"
        if (part[0] == '0') return new List<string> { "0." + part.Substring(1) }; // only "0.xyz"
        if (part[^1] == '0') return new List<string> { part }; // a decimal would end in 0
        var output = new List<string> { part };
        for (int i = 1; i < part.Length; i++) output.Add(part.Substring(0, i) + "." + part.Substring(i));
        return output;
    }
}
