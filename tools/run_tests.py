#!/usr/bin/env python3
"""Run every solution (Python, JavaScript, TypeScript, C#) against its tests.json.

Usage:
  python3 tools/run_tests.py                      # all problems, all languages
  python3 tools/run_tests.py easy/0001-two-sum    # one or more problem folders
  python3 tools/run_tests.py medium --lang py,ts  # a difficulty folder, some languages

tests.json format
-----------------
{
  "function": "twoSum",                       # method name (C# matches it case-insensitively)
  "types": {"args": ["ListNode", null], "return": "ListNode"},   # optional, see TYPES below
  "judge": {"mode": "exact"},                 # optional, see TYPES (arguments and return values; anything else is plain JSON)
  ListNode, TreeNode, ListNode[], TreeNode[]   LeetCode's array forms
  TreeLinkNode     in: level-order array; out: levels read through next, each ended by "#"
  RandomListNode   in/out: [[val, randomIndex or null], ...]; the result must be a deep copy
  GraphNode        in/out: adjacency list, node i+1 has neighbours adj[i]; [] = null; deep copy
  CycleList        argument only: [values, pos], tail linked to node pos (-1 = no cycle)
  ListNodeIndex    return only: index of the returned node in the CycleList argument, null -> -1

JUDGE MODES below
  "cases": [{"input": [[2, 7, 11, 15], 9], "output": [0, 1]}]
}
A case may carry "accept": [...] to list every acceptable answer instead of "output".
Design problems use {"design": true, "cases": [{"ops": [...], "args": [[...], ...], "output": [...]}]}.

TYPES (arguments and return values; anything else is plain JSON)
  ListNode, TreeNode, ListNode[], TreeNode[]   LeetCode's array forms
  TreeLinkNode     in: level-order array; out: levels read through next, each ended by "#"
  RandomListNode   in/out: [[val, randomIndex or null], ...]; the result must be a deep copy
  GraphNode        in/out: adjacency list, node i+1 has neighbours adj[i]; [] = null; deep copy
  CycleList        argument only: [values, pos], tail linked to node pos (-1 = no cycle)
  ListNodeIndex    return only: index of the returned node in the CycleList argument, null -> -1
  IntersectLists   whole input ("types": {"input": "IntersectLists"}): [intersectVal, listA, listB,
                   skipA, skipB] -> two ListNode heads sharing listA's tail from skipA by identity
  IntersectNode    return only: value of the returned node, which must be that shared node; null -> null
  TreeNodeRef      argument: a node value, resolved (after the other arguments) to the first node with
                   that value, in level order, of the first TreeNode argument of the call (in a design
                   case: the first TreeNode argument of the case); null -> null.
                   return: the returned node's value; it must be a node of that tree by identity; null -> null
  ClonedTree       whole input ("types": {"input": "ClonedTree"}, LeetCode 1379): [tree, target] -> builds
                   two separate trees from the same level-order array and calls the function with
                   (original, cloned, node), node being the first node (level order) of original whose
                   value is target. A target not in the tree (or null) fails the case
  ClonedNode       return only, with a ClonedTree input: the returned node's value; it must be the cloned
                   tree's node at node's level-order position, by identity, else the case fails saying
                   whether it is a node of the original, another node of the clone, or neither
  ListAndNode      whole input ("types": {"input": "ListAndNode"}, LeetCode 237): [values, nodeValue] ->
                   builds the list and passes only its first node holding nodeValue; with "inplace",
                   argument 0 reads back as the whole list from the original head
  BadVersion       whole input ("types": {"input": "BadVersion"}, LeetCode 278): [n, bad] -> calls the
                   function with n and supplies isBadVersion(v) = v >= bad the LeetCode way: a module
                   global in Python, the factory solution(isBadVersion) in JS/TS (or else a global
                   isBadVersion for an exported function), the base class VersionControl in C#.
                   More than 2 * bits(n) + 2 calls fail the case (the call over the limit throws at once).
  GuessGame        whole input ("types": {"input": "GuessGame"}, LeetCode 374): [n, pick] -> calls the
                   function with n and supplies guess(num) (-1: num > pick, 1: num < pick, 0: equal) the
                   LeetCode way: a module global in Python and JS/TS (or a factory solution(guess) if the
                   module exports one), the base class GuessGame in C# (guess, alias Guess). Same call limit.
  NestedInteger    LeetCode's NestedInteger (341, 385), in/out as plain nested JSON (an int, or a list of
                   ints and lists); tools/structures provide the class in every language
                   (isInteger/getInteger/getList/setInteger/add; C# IsInteger/GetInteger/GetList/SetInteger/Add).
                   As a return type (or any returned NestedInteger) it reads back as nested JSON.
  NestedInteger[]  argument: a JSON list, each item built as a NestedInteger (C#: IList<NestedInteger>)
  Iterator         argument (LeetCode 284): an int array wrapped as LeetCode's iterator: an Iterator with
                   hasNext()/next() (tools/structures) in py/js/ts, an IEnumerator<int> in C# that is
                   already moved to the first element (MoveNext called once), as on LeetCode
  Ignored          return only: the value is not checked (reads back as null)
  QuadNode         LeetCode's quad-tree Node (427, 558): in/out as LeetCode's level order of [isLeaf, val]
                   pairs (1/0), null for a missing child; every node (a leaf too) is followed in the queue
                   by its four children (topLeft, topRight, bottomLeft, bottomRight), so a leaf takes four
                   nulls; trailing nulls dropped. An internal node's val is free on LeetCode, so it always
                   reads back as [0, 1]: write internal nodes as [0, 1] in "output".
  NaryNode         LeetCode's N-ary tree Node (429, 559, 589, 590): in/out as LeetCode's form, the root
                   value, null, then each node's children in level order, each group ended by null
                   ([1, null, 3, 2, 4, null, 5, 6]); [] = null
  MultilevelNode   LeetCode 430's Node (val, prev, next, child). in: LeetCode's form, the first level's
                   values and a null, then for each child level k nulls (it hangs off node k of the level
                   read before it), its values and a null; prev links each level, a level's first node has
                   prev null. out (return or any returned MultilevelNode): the list must be flat; it reads
                   back as its values through next, and fails if a node's prev is not the node before it
                   (null for the head) or a child pointer is not null
  Employee[]       argument (LeetCode 690): [[id, importance, [subordinate ids]], ...] -> a list of
                   LeetCode's Employee (fields id, importance, subordinates; tools/structures provide
                   the class in every language, C#: IList<Employee>); an Employee reads back as
                   [id, importance, [subordinate ids]]
  Rand7            whole input ("types": {"input": "Rand7"}, LeetCode 470): [n] -> one Solution object, its
                   method called n times; rand7() (uniform 1..7) is supplied the LeetCode way: a module
                   global in Python and JS/TS (or a factory solution(rand7) if the module exports one), the
                   base class SolBase in C# (Rand7, alias rand7). The result is a histogram [[value, times],
                   ...] like a $sample op (judge it with $uniformOver). The case fails if rand7 is called
                   fewer than n times in all (the answer must come from rand7) or more than 100 * n + 100
                   times (the call over the limit throws at once, so an endless loop fails fast).
  Master           whole input ("types": {"input": "Master"}, LeetCode 843): [words, secret,
                   allowedGuesses] -> calls the function with (words, master), where master is LeetCode's
                   Master (tools/structures in every language; C# Guess, alias guess): guess(word) returns
                   the number of positions where word matches secret, -1 for a word not in words (the
                   call still counts). The function returns nothing; the result is LeetCode's verdict,
                   "You guessed the secret word correctly." when secret was guessed, else "Either you took
                   too many guesses, or you did not find the secret word." A call past allowedGuesses
                   throws at once (the case fails fast). Bad input (secret not in words, repeated words,
                   unequal lengths, allowedGuesses < 1) fails the case.
  MountainArray    whole input ("types": {"input": "MountainArray"}, LeetCode 1095): [target, arr] ->
                   calls the function with (target, mountainArr), where mountainArr is LeetCode's
                   MountainArray (tools/structures in every language; C# Get/Length, aliases get/length)
                   over arr: get(index) returns arr[index], length() its length. arr must be a mountain
                   (at least 3 integers, strictly rising to a peak inside it, then strictly falling), else
                   the case fails. get calls are counted: the 101st (LeetCode's limit is 100) throws at
                   once, and so does an index outside arr; length() is free. The result is the return
                   value, judged as usual.
  CustomFunction   whole input ("types": {"input": "CustomFunction"}, LeetCode 1237): [function_id, z] ->
                   calls the function with (customfunction, z), where customfunction is LeetCode's
                   CustomFunction (tools/structures in every language; C# f, alias F): f(x, y) evaluates
                   LeetCode's hidden function number function_id (1: x + y, 2: x * y, 3: x^2 + y, 4: x + y^2,
                   5: x^2 + y^2, 6: (x + y)^2, 7: x^3 + y^3, 8: x^2 * y, 9: x * y^2). x or y outside
                   1..1000 (LeetCode's range) throws. function_id outside 1..9 or z < 1 fails the case.
                   The result is the return value; judge the pairs with "unordered".

DESIGN TYPES ("design": true)
  "types": {"ctor": [type, ...], "methods": {"name": {"args": [type, ...], "return": type}}}
  converts constructor and method arguments / return values with the TYPES above (all optional)
  {"$ret": i}      as a method argument: the raw (unconverted) value that op i of the same case returned,
                   e.g. deserialize(serialize(root)) for codec problems (297)
  class name again a later op equal to ops[0] builds a fresh object; the ops after it call the new one
  JS/TS functions  if the class is not exported but every method op is an exported function (LeetCode's
                   JS/TS form of 297), the ops call those functions
  "$drain" op      args [] (or [hasNextName, nextName]): call hasNext()/next() until hasNext() is false, the
                   way LeetCode drives iterator problems (341); its output is the list of next() values
                   (converted with the "next" method's return type)
  "$sample" op     args [method, count, ...methodArgs]: call the method count times (at most 10^6); its
                   output is a histogram [[value, times], ...] of the converted results, judged with the
                   distribution checks below. With method "$seq", args ["$seq", count, [method, ...args],
                   ...]: each of the count rounds runs those calls as one $seq, and the histogram counts
                   the resulting lists (count * number of calls at most 10^6), e.g. every order of four
                   flips followed by a reset (LeetCode 519), judged with $uniformPermutations
  "$seq" op        args [[method, ...args], ...]: call the methods in order on the current object; its
                   output is the list of their converted results, leaving out the calls whose method's
                   return type is "Ignored" (such as reset). Judge it as one value, e.g. with
                   $permutationOf to require distinct results (LeetCode 519's flips)

CHECKS (randomized problems; any expected value, at any depth of "output" or "accept", may be one of
these objects instead of a plain value; a dict with exactly one of these keys, plus optional "sigmas")
  {"$oneOf": [v, ...]}             the result equals one of the values
  {"$permutationOf": [v, ...]}     the result is a list holding exactly these items in any order
  {"$uniformOver": [v, ...]}       ($sample result) every listed value equally likely, nothing else
  {"$distribution": [[v, w], ...]} ($sample result) value v with probability w / sum of weights
  {"$uniformPermutations": [v,..]} ($sample result) every ordering of the items' positions equally
                                   likely (at most 8 items; equal-looking orderings are merged)
  {"$inCircle": [r, x, y]}         the result is a point [px, py] inside or on the circle of radius r
                                   around (x, y) (LeetCode 478; tolerance scales with the coordinates)
  {"$inRects": [[a, b, x, y], ...]}  the result is an integer point [px, py] inside one of the rectangles
                                   (corners (a, b) and (x, y) inclusive; LeetCode 497)
  {"$uniformInCircle": [r, x, y]}  ($sample result) every point inside the circle (else it fails as never
                                   valid) and spread uniformly by area: 4 rings of equal area (radius
                                   r * sqrt(k / 4)) times 4 quadrants make 16 cells of probability 1/16
  {"$uniformInRects": [[a, b, x, y], ...]}  ($sample result) every point an integer point inside a
                                   rectangle, and every integer point equally likely: a rectangle weighs
                                   its lattice points (x - a + 1) * (y - b + 1), not its area. With at most
                                   100 lattice points in all, every point is its own cell; otherwise each
                                   rectangle is split at its middle into up to 2 x 2 boxes weighted by
                                   their own lattice points
  {"$check": [name, *params]}       a named validator judges the result by a property, for problems with
                                   many valid answers (optional "sigmas" for the distribution ones). A
                                   failure names the validator and says what is wrong; a malformed check
                                   fails the case as "bad check in tests.json". Validators (VALIDATORS):
      ["deBruijn", n, k]           a string of length k^n + n - 1 over digits 0..k-1 whose n-digit
                                   windows are all distinct, i.e. holds every n-digit code once (753)
      ["noAdjacentEqual", s]       a rearrangement of s with no two equal neighbours; "" exactly when
                                   none exists (a character fills more than ceil(len(s) / 2)) (767)
      ["respectsOrder", order, s]  a rearrangement of s in which the characters of order keep order's
                                   relative order; other characters may stand anywhere (791)
      ["uniformInts", lo, hi, excluded]  ($sample result) every value an integer in lo..hi not in
                                   excluded, all such integers equally likely: each is its own cell when
                                   there are at most 100, else 16 equal-width buckets of lo..hi are
                                   weighted by their allowed integers (710, huge ranges)
      ["fibonacciSplit", num]      a list of >= 3 integers in 0..2^31 - 1, each the sum of the two before
                                   it, whose decimal forms joined give num (no leading zeros but "0");
                                   [] only when no such split exists (the validator searches) (842)
      ["maxAdvantage", nums1, nums2]  a permutation of nums1 with the most indexes i where it beats
                                   nums2[i] (the optimum is computed greedily from sorted copies) (870)
      ["treeOrders", pre, post]    (TreeNode return, read back in level order) a binary tree whose
                                   preorder and postorder traversals are pre and post (889)
      ["parityFirst", nums]        a permutation of nums with every even value before every odd one (905)
      ["parityByIndex", nums]      a permutation of nums with even values at even indexes and odd values
                                   at odd indexes (922)
      ["beautifulArray", n]        a permutation of 1..n with no i < k < j where 2 * a[k] = a[i] + a[j]
                                   (O(n^2) check) (932)
      ["stampSequence", stamp, target]  at most 10 * len(target) positions in 0..len(target) -
                                   len(stamp) whose stamps, replayed in order on len(target) '?', give
                                   target; [] only when impossible (decided by a backwards greedy) (936)
      ["diStringMatch", s]         a permutation of 0..len(s) rising at each 'I', falling at each 'D' (942)
      ["shortestSuperstring", words]  a string containing every word whose length is the minimum,
                                   computed by a bitmask DP over the words (943)
      ["pancakeFlips", arr]        at most 10 * len(arr) flip sizes, each in 1..len(arr), whose prefix
                                   reversals, replayed in order, sort arr (969)
      ["flipMatchVoyage", root, voyage]  (root in level order) the values of the fewest nodes whose
                                   children, swapped, make the preorder equal voyage, in any order;
                                   [-1] only when impossible (971)
      ["noTripleRun", a, b]        a string of exactly a 'a's and b 'b's without "aaa" or "bbb" (984)
      ["cellsByDistance", rows, cols, rCenter, cCenter]  every cell [r, c] of the grid exactly once,
                                   Manhattan distances to (rCenter, cCenter) never decreasing (1030)
      ["gardenColors", n, paths]   n values, each in 1..4, the two (1-based) ends of every path
                                   different (1042)
      ["noAdjacentEqualList", nums]  a permutation of the integer list nums with no two equal
                                   neighbours (1054; for strings use noAdjacentEqual)
      ["shortestSupersequence", a, b]  a string with a and b as subsequences and length
                                   len(a) + len(b) - LCS(a, b) (1092)
      ["splitParentheses", seq]    one 0/1 label per character of seq, the characters marked 0 and those
                                   marked 1 each a valid parentheses string, the larger of their depths
                                   ceil(depth(seq) / 2) (1111)
      ["alphabetBoardPath", target]  a string of U/D/L/R/! moves from 'a' on 1138's board (last row
                                   only 'z') that never leaves it, whose '!' marks spell target, of the
                                   shortest length: summed Manhattan distances + len(target) (1138)
      ["zeroSumRemoval", values]   (ListNode return, read back as values) a list left by removing
                                   consecutive zero-sum runs of values (values with gaps taken out,
                                   every gap summing to zero) that has no zero-sum run left (1171)
      ["groupedTopoOrder", n, m, group, beforeItems]  an order of the items 0..n-1 with each group's
                                   items (group[i] in 0..m-1, -1 = none) next to each other and every j
                                   in beforeItems[i] before i; [] exactly when none exists (the validator
                                   decides: the item graph and the graph between groups, each ungrouped
                                   item its own group, must both be acyclic) (1203)
      ["grayCycle", n, start]      a permutation of 0..2^n - 1 starting with start, every two neighbours
                                   (the last and the first too) differing in exactly one bit (1238)
      ["twoRowMatrix", upper, lower, colsum]  a 2 x len(colsum) 0/1 matrix with row sums upper and lower
                                   and column sums colsum; [] exactly when none exists (sums disagree, or
                                   more 2-columns than upper or lower) (1253)
      ["matrixWithSums", rowSum, colSum]  a len(rowSum) x len(colSum) matrix of non-negative integers
                                   whose row i sums to rowSum[i] and column j to colSum[j] (1605)
      ["sizedGroups", groupSizes]  a list of groups holding every person 0..n-1 exactly once, each group
                                   as large as groupSizes[p] of each of its members p (1282)
      ["zeroSumDistinct", n]       a list of n distinct integers summing to 0 (1304)
      ["noZeroPair", n]            a pair [a, b] of positive integers, neither with a digit 0, a + b = n (1317)
      ["oddCounts", n]             a string of n lowercase letters in which every letter that occurs
                                   occurs an odd number of times (1374)
      ["balancedBST", values]      (TreeNode return, read back in level order; values: the input tree in
                                   level order, nulls allowed) a tree whose in-order values are values'
                                   non-null items sorted and in which every node's two subtrees differ in
                                   height by at most 1 (1382)
      ["happyString", a, b, c]     a string of at most a 'a's, b 'b's, c 'c's (no other characters),
                                   without "aaa", "bbb" or "ccc", of the largest possible length: with
                                   the counts sorted x >= y >= z, x + y + z if x <= 2 * (y + z + 1), else
                                   2 * (y + z + 1) + y + z (checked by exhaustive search) (1405)
      ["letterDigitAlternate", s]  a rearrangement of s in which letters and digits alternate; "" exactly
                                   when none exists (the counts differ by more than 1) (1417)
      ["floodPlan", rains]         one value per day: -1 on rain days (rains[i] > 0), a lake >= 1 on dry
                                   days, and replaying it never rains on a full lake (drying an empty
                                   lake does nothing); [] exactly when no plan exists, which the validator
                                   decides by an earliest-deadline-first sweep over the dry days (1488)
      ["fillQuestionMarks", s]     a string as long as s that keeps every character of s other than '?'
                                   in place, has a lowercase letter where s has '?', and has no two equal
                                   neighbours (1576)
      ["peakCell", mat]            a cell [i, j] whose value is strictly greater than each of its up to
                                   four neighbours (outside the grid counts as -1) (1901)
      ["noAverageNeighbor", nums]  a permutation of nums in which no inner element is the average of its
                                   two neighbours (2 * a[i] != a[i - 1] + a[i + 1]) (1968)
      ["missingBinaryString", nums]  a string of len(nums) characters '0'/'1' that is not in nums (1980)
      ["subsetSumsArray", n, sums]  an array of n integers whose multiset of 2^n subset sums (the empty
                                   subset's 0 included) equals sums, in any order (1982)
      ["missingRolls", rolls, mean, n]  n values in 1..6 that, added to rolls, make the mean exactly
                                   mean; [] exactly when none exist (the missing total is outside
                                   n..6n) (2028)
      ["validArrangement", pairs]  every pair of pairs exactly once, in an order where each pair's end
                                   equals the next pair's start (2097)
      ["maxSumSubsequence", nums, k]  a subsequence of nums (original order) of length k whose sum is
                                   the largest possible, that of the k largest values (2099)
      ["recoveredArray", nums]     an array arr of len(nums) / 2 integers for which some positive k makes
                                   {arr[i] - k} and {arr[i] + k} together equal nums as a multiset (k can
                                   only be min(arr) - min(nums)) (2122)
      ["maxEvenSplit", finalSum]   distinct positive even integers summing to finalSum, as many as
                                   possible (the largest m with 2 + 4 + ... + 2m <= finalSum); [] exactly
                                   when finalSum is odd (2178)
      ["archeryPlan", numArrows, aliceArrows]  12 non-negative counts summing to numArrows whose score
                                   (k summed over the sections k where got[k] > aliceArrows[k]) is the
                                   largest possible (the validator tries all 2^12 winning sets) (2212)
      ["conditionMatrix", k, rowConditions, colConditions]  a k x k matrix holding each of 1..k once
                                   and 0 elsewhere, every [above, below] pair in strictly higher / lower
                                   rows and every [left, right] pair in strictly lower / higher columns;
                                   [] exactly when the row or the column conditions hold a cycle (2392)
      ["distinctRows", nums]       rows of integers, none repeating a value, that together hold exactly
                                   the multiset nums, in the fewest rows: the top count of a value (2610)
      ["modifiedEdges", n, edges, source, destination, target]  every edge once (any order, either
                                   direction), positive weights unchanged, each -1 now in 1..2 * 10^9,
                                   the source -> destination distance exactly target; [] exactly when
                                   impossible (decided by two Dijkstras: -1 edges at 1 must not exceed
                                   target, the graph without them must not fall below it) (2699)
      ["goodSubset", grid]         a non-empty strictly increasing list of row indexes whose column sums
                                   are each at most floor(size / 2); [] exactly when none exists (for at
                                   most 5 columns: no all-zero row and no two rows with AND 0) (2732)
      ["unequalGroups", words, groups]  a subsequence of the distinct words (original order) whose
                                   neighbours have different groups, as long as possible: the number
                                   of runs of equal neighbouring groups (2900)
      ["hammingGroups", words, groups]  a subsequence of the distinct words (original order) whose
                                   neighbours have equal length, Hamming distance 1 and different
                                   groups, as long as possible (the validator's O(n^2) DP) (2901)
      ["indexValueGap", nums, indexDifference, valueDifference]  a pair [i, j] with |i - j| >=
                                   indexDifference and |nums[i] - nums[j]| >= valueDifference; [-1, -1]
                                   exactly when none exists (decided with a running min / max) (2903, 2905)
      ["tripleGroups", nums, k]    groups of 3 that together hold exactly the multiset nums, each with
                                   max - min <= k, in any order; [] exactly when none exists (decided by
                                   the sorted greedy, which is exact) (2966)
      ["gridPaths", m, n, k]       m strings of length n over '.' and '#' with exactly k right/down paths of
                                   '.' cells from the top-left to the bottom-right corner; [] exactly when
                                   no grid has k paths: a 1-wide grid allows only k = 1, otherwise k must be
                                   at most C(m+n-2, m-1) (exact for k <= 4) (3963, 3988)
      ["noPrefixSum", nums, k]     a rearrangement of nums with no prefix sum equal to k; [] exactly when
                                   none exists: sum(nums) == k, or every value equals x with k a multiple
                                   of x and k / x <= len(nums) (4132)
      ["roundRobinSchedule", n]    n*(n-1) matches [home, away], every ordered pair of different teams
                                   0..n-1 exactly once, no team on two consecutive days; [] exactly
                                   when n < 5, where no such schedule exists (3680)
  Distribution checks fail when a value outside the support appears, or when a value's (or cell's) count
  is more than "sigmas" (default 7) standard deviations from n * p. "sigmas": 0 demands the exact count
  n * p: a $sample of as many calls as there are values must then hit every value exactly once (all
  distinct, none missing), e.g. 100 flips of a 4 x 25 grid with {"$uniformInRects": [[0, 0, 3, 24]],
  "sigmas": 0} (each of the 100 points is its own cell). With n * p in the thousands, a correct
  solution fails with probability ~1e-11 per value (deterministic in practice), while biased solutions
  (naive shuffle, skipped elements, wrong weights) are far outside the bound.

JUDGE MODES
  exact             return value must equal output
  float             like exact, numbers compared with 1e-5 tolerance
  unordered         return is a list; order of its items does not matter
  unordered_nested  return is a list of lists; order inside and between them does not matter
  inplace           function mutates argument "arg"; compare that argument to output
  k_prefix          function returns k and keeps the answer in the first k items of argument "arg";
                    output is that prefix ("sorted": true if the prefix order does not matter)
"""
import argparse
import copy
import importlib.util
import json
import os
import random
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, "tools")
BUILD = os.path.join(ROOT, "build")
DIFFICULTIES = ("easy", "medium", "hard")
LANGS = ("py", "js", "ts", "cs")
FILES = {"py": "solution.py", "js": "solution.js", "ts": "solution.ts", "cs": "Solution.cs"}
REQUIRED = ["solution.py", "solution.js", "solution.ts", "Solution.cs", "solution.md", "tests.json", "meta.json"]
CHUNK = 40
PSEUDO_LIMIT = 1000000  # most items a $drain may produce / calls a $sample may make

sys.path.insert(0, TOOLS)


# ---------------------------------------------------------------- python worker
def _py_to_in(value, typ, ctx):
    import structures as S
    if typ == "ListNode":
        return S.build_list(value)
    if typ == "TreeNode":
        return S.build_tree(value)
    if typ == "ListNode[]":
        return [S.build_list(v) for v in value]
    if typ == "TreeNode[]":
        return [S.build_tree(v) for v in value]
    if typ == "TreeLinkNode":
        return S.build_tree(value, S.TreeLinkNode)
    if typ == "RandomListNode":
        head = S.build_random_list(value)
        ctx.setdefault("inputs", []).extend(S.random_list_nodes(head))
        return head
    if typ == "GraphNode":
        node = S.build_graph(value)
        ctx.setdefault("inputs", []).extend(S.graph_nodes(node))
        return node
    if typ == "CycleList":
        head, nodes = S.build_cycle_list(value)
        ctx.setdefault("cycle", nodes)
        return head
    if typ == "TreeNodeRef":
        return S.find_tree_node(ctx.get("tree"), value)
    if typ == "Iterator":
        return S.Iterator(value)
    if typ == "NestedInteger":
        return S.build_nested(value)
    if typ == "NestedInteger[]":
        return [S.build_nested(v) for v in value]
    if typ == "QuadNode":
        return S.build_quad(value)
    if typ == "NaryNode":
        return S.build_nary(value)
    if typ == "MultilevelNode":
        return S.build_multilevel(value)
    if typ == "Employee[]":
        return S.build_employees(value)
    return value


def _py_build_args(raw, types, ctx, results=None):
    """Convert one call's JSON arguments. TreeNodeRef arguments are resolved last, in the first
    TreeNode argument built for this call (or earlier in a design case). {"$ret": i} is replaced
    by the raw value op i returned (design cases only)."""
    args = [None] * len(raw)
    for j, v in enumerate(raw):
        t = types[j] if j < len(types) else None
        if isinstance(v, dict) and set(v) == {"$ret"} and results is not None:
            args[j] = results[v["$ret"]]
        elif t != "TreeNodeRef":
            args[j] = _py_to_in(v, t, ctx)
            if t == "TreeNode" and "tree" not in ctx:
                ctx["tree"] = args[j]
    for j, v in enumerate(raw):
        if j < len(types) and types[j] == "TreeNodeRef":
            args[j] = _py_to_in(v, "TreeNodeRef", ctx)
    return args


def _check_deep_copy(nodes, ctx):
    ids = {id(n) for n in ctx.get("inputs", [])}
    if any(id(n) in ids for n in nodes):
        raise RuntimeError("not a deep copy: the result reuses a node of the input")


def _py_to_out(value, typ=None, ctx=None):
    import structures as S
    ctx = ctx if ctx is not None else {}
    if typ == "CycleList":
        return S.cycle_list_to_array(ctx.get("cycle", []))
    if typ == "ListNodeIndex":
        if value is None:
            return -1
        for i, n in enumerate(ctx.get("cycle", [])):
            if n is value:
                return i
        raise RuntimeError("returned node is not a node of the input list")
    if typ == "IntersectNode":
        if value is None:
            return None
        if value is ctx.get("intersect"):
            return value.val
        raise RuntimeError("returned node is not the node shared by both input lists")
    if typ == "TreeNodeRef":
        if value is None:
            return None
        if not any(n is value for n in S.tree_nodes(ctx.get("tree"))):
            raise RuntimeError("returned node is not a node of the input tree")
        return value.val
    if typ == "ClonedNode":
        return _py_cloned_node(value, ctx)
    if typ == "ListAndNode":
        return S.list_to_array(ctx.get("list_head"))
    if typ == "Ignored":
        return None
    if typ == "NestedInteger" or isinstance(value, S.NestedInteger):
        return S.nested_to_json(value)
    if typ == "TreeLinkNode" or isinstance(value, S.TreeLinkNode):
        return S.link_tree_to_array(value)
    if typ == "QuadNode" or isinstance(value, S.QuadNode):
        return S.quad_to_array(value)
    if typ == "NaryNode" or isinstance(value, S.NaryNode):
        return S.nary_to_array(value)
    if typ == "MultilevelNode" or isinstance(value, S.MultilevelNode):
        return S.multilevel_to_array(value)
    if isinstance(value, S.Employee):
        return S.employee_to_array(value)
    if typ == "RandomListNode" or isinstance(value, S.RandomListNode):
        _check_deep_copy(S.random_list_nodes(value), ctx)
        return S.random_list_to_array(value)
    if typ == "GraphNode" or isinstance(value, S.GraphNode):
        _check_deep_copy(S.graph_nodes(value), ctx)
        return S.graph_to_array(value)
    if isinstance(value, S.ListNode) or (value is None and typ == "ListNode"):
        return S.list_to_array(value)
    if isinstance(value, S.TreeNode) or (value is None and typ == "TreeNode"):
        return S.tree_to_array(value)
    if isinstance(value, (list, tuple, set, frozenset)):
        sub = typ[:-2] if typ and typ.endswith("[]") else None
        return [_py_to_out(v, sub, ctx) for v in value]
    if isinstance(value, dict):
        return {str(k): _py_to_out(v, None, ctx) for k, v in value.items()}
    return value


def _py_cloned_node(value, ctx):
    """ClonedNode return (with a ClonedTree input): the node of the cloned tree at the target's
    position, read back as its value; any other node fails the case with a reason."""
    import structures as S
    if "clone_target" not in ctx:
        raise RuntimeError('ClonedNode: the return type needs "types": {"input": "ClonedTree"}')
    if value is None:
        return None
    want, k = ctx["clone_target"]
    if value is want:
        return value.val
    if any(n is value for n in S.tree_nodes(ctx.get("tree"))):
        raise RuntimeError("returned a node of the original tree, not of the cloned tree")
    for i, n in enumerate(S.tree_nodes(ctx.get("clone"))):
        if n is value:
            raise RuntimeError(f"returned the cloned tree's node at level-order position {i} (value {n.val}), "
                               f"want position {k}, where target is in the original")
    raise RuntimeError("returned node is not a node of the cloned tree")


def _py_seq(obj, calls, methods, ctx, results):
    """$seq: calls [[method, *args], ...] in order on the current object; returns the list of their
    converted results, leaving out calls whose method's return type is "Ignored" (such as reset)."""
    if not isinstance(calls, list) or not all(isinstance(c, list) and c and isinstance(c[0], str) for c in calls):
        raise ValueError("$seq: args must be a list of calls [method, ...args]")
    got = []
    for call in calls:
        mt = methods.get(call[0], {})
        args = _py_build_args(copy.deepcopy(call[1:]), mt.get("args", []), ctx, results)
        r = getattr(obj, call[0])(*args)
        if mt.get("return") != "Ignored":
            got.append(_py_to_out(r, mt.get("return"), ctx))
    return got


def _py_pseudo_op(obj, op, raw, methods, ctx, results):
    """$drain: call hasNext()/next() until hasNext() is false (LeetCode's driver for iterator problems)
    and return the produced list; args are optional method names [hasNext, next].
    $sample: args [method, count, *methodArgs]; call the method count times and return a histogram
    [[value, times], ...] of the converted results (judged with $distribution and friends).
    With method "$seq" the rest of the args are calls [method, *args]: each of the count rounds runs
    them all ($seq below) and the histogram counts the resulting lists.
    $seq: args [[method, *args], ...]; run the calls in order and return the list of their results."""
    if op == "$seq":
        return _py_seq(obj, raw, methods, ctx, results)
    if op == "$drain":
        has_name, next_name = (raw + ["hasNext", "next"][len(raw):])[:2]
        rt = methods.get(next_name, {}).get("return")
        got = []
        while getattr(obj, has_name)():
            got.append(_py_to_out(getattr(obj, next_name)(), rt, ctx))
            if len(got) > PSEUDO_LIMIT:
                raise RuntimeError("$drain: more than %d items (hasNext never false?)" % PSEUDO_LIMIT)
        return got
    name, count, margs = raw[0], raw[1], raw[2:]
    if not 0 < count <= PSEUDO_LIMIT:
        raise ValueError("$sample: count must be in 1..%d" % PSEUDO_LIMIT)
    if name == "$seq" and count * max(1, len(margs)) > PSEUDO_LIMIT:
        raise ValueError("$sample of $seq: count * calls must be at most %d" % PSEUDO_LIMIT)
    mt = methods.get(name, {})
    hist = {}
    for _ in range(count):
        if name == "$seq":
            v = _py_seq(obj, margs, methods, ctx, results)
        else:
            args = _py_build_args(copy.deepcopy(margs), mt.get("args", []), ctx, results)
            v = _py_to_out(getattr(obj, name)(*args), mt.get("return"), ctx)
        k = json.dumps(v, sort_keys=True)
        if k in hist:
            hist[k][1] += 1
        else:
            hist[k] = [v, 1]
    return list(hist.values())


def _py_run_case(mod, spec, tc):
    types = spec.get("types", {})
    if spec.get("design"):
        out, obj, ctx, results = [], None, {}, []
        ctor_types = types.get("ctor", [])
        methods = types.get("methods", {})
        cls = tc["ops"][0]
        for i, op in enumerate(tc["ops"]):
            raw = copy.deepcopy(tc["args"][i]) if i < len(tc["args"]) else []
            if op in ("$drain", "$sample", "$seq"):
                results.append(None)
                out.append(_py_pseudo_op(obj, op, raw, methods, ctx, results))
                continue
            is_ctor = i == 0 or op == cls  # the class name again builds a fresh object
            mt = {"args": ctor_types} if is_ctor else methods.get(op, {})
            args = _py_build_args(raw, mt.get("args", []), ctx, results)
            if is_ctor:
                obj = getattr(mod, op)(*args)
                results.append(None)
                out.append(None)
            else:
                r = getattr(obj, op)(*args)
                results.append(r)
                out.append(_py_to_out(r, mt.get("return"), ctx))
        return {"ret": out, "args": []}
    import structures as S
    arg_types = types.get("args", [])
    ctx = {}
    whole = types.get("input")
    calls = None
    if whole == "IntersectLists":
        head_a, head_b, ctx["intersect"] = S.build_intersect_lists(copy.deepcopy(tc["input"]))
        args, arg_types = [head_a, head_b], ["ListNode", "ListNode"]
    elif whole == "ClonedTree":
        original, cloned, node, want, k = S.build_cloned_tree(copy.deepcopy(tc["input"]))
        ctx["tree"], ctx["clone"], ctx["clone_target"] = original, cloned, (want, k)
        args, arg_types = [original, cloned, node], ["TreeNode", "TreeNode", "TreeNodeRef"]
    elif whole == "ListAndNode":
        ctx["list_head"], node = S.build_list_and_node(tc["input"])
        args, arg_types = [node], ["ListAndNode"]
    elif whole == "BadVersion":
        n, bad = S.check_bad_version(tc["input"])
        calls = [0, "isBadVersion"]
        limit = S.interactive_call_limit(n)

        def isBadVersion(version):  # LeetCode defines it as a global of the solution's module
            calls[0] += 1
            if calls[0] > limit:  # stop a linear scan at once instead of letting it run
                raise RuntimeError(f"isBadVersion called more than {limit} times")
            return version >= bad
        mod.isBadVersion = isBadVersion
        args, arg_types = [n], [None]
    elif whole == "GuessGame":
        n, pick = S.check_guess_game(tc["input"])
        calls = [0, "guess"]
        limit = S.interactive_call_limit(n)

        def guess(num):  # LeetCode defines it as a global of the solution's module
            calls[0] += 1
            if calls[0] > limit:  # stop a linear scan at once instead of letting it run
                raise RuntimeError(f"guess called more than {limit} times")
            return -1 if num > pick else 1 if num < pick else 0
        mod.guess = guess
        args, arg_types = [n], [None]
    elif whole == "Rand7":
        return _py_run_rand7(mod, spec, tc)
    elif whole == "Master":
        words, secret, allowed = copy.deepcopy(tc["input"])
        master = S.Master(list(words), secret, allowed)
        args, arg_types = [words, master], [None, "Ignored"]
    elif whole == "MountainArray":
        target, arr = copy.deepcopy(tc["input"])
        args, arg_types = [target, S.MountainArray(arr)], [None, "Ignored"]
    elif whole == "CustomFunction":
        fid, z = S.check_custom_function(copy.deepcopy(tc["input"]))
        args, arg_types = [S.CustomFunction(fid), z], ["Ignored", None]
    else:
        args = _py_build_args(copy.deepcopy(tc["input"]), arg_types, ctx)
    ret = getattr(mod.Solution(), spec["function"])(*args)
    if whole == "Master":  # findSecretWord returns nothing: the result is LeetCode's verdict
        return {"ret": master.verdict(), "args": [_py_to_out(words), None]}
    if calls is not None and calls[0] > S.interactive_call_limit(args[0]):
        raise RuntimeError(f"{calls[1]} called {calls[0]} times, limit {S.interactive_call_limit(args[0])}")
    ret_out = _py_to_out(ret, types.get("return"), ctx)
    # arguments are read back without the deep-copy check
    arg_ctx = {"cycle": ctx.get("cycle", []), "tree": ctx.get("tree"), "list_head": ctx.get("list_head")}
    return {"ret": ret_out,
            "args": [_py_to_out(a, arg_types[i] if i < len(arg_types) else None, arg_ctx) for i, a in enumerate(args)]}


def _py_run_rand7(mod, spec, tc):
    """LeetCode 470: rand7() is a global of the solution's module; one Solution object, its method is
    called n times. The result is a histogram [[value, times], ...] like a $sample op."""
    import structures as S
    n = tc["input"][0]
    if not 0 < n <= PSEUDO_LIMIT:
        raise ValueError("Rand7: n must be in 1..%d" % PSEUDO_LIMIT)
    limit = S.rand7_call_limit(n)
    calls = [0]

    def rand7():  # LeetCode defines it as a global of the solution's module
        calls[0] += 1
        if calls[0] > limit:  # stop an endless rejection loop at once
            raise RuntimeError(f"rand7 called more than {limit} times for {n} calls")
        return random.randint(1, 7)
    mod.rand7 = rand7
    method = getattr(mod.Solution(), spec["function"])
    hist = {}
    for _ in range(n):
        v = _py_to_out(method())
        k = json.dumps(v, sort_keys=True)
        if k in hist:
            hist[k][1] += 1
        else:
            hist[k] = [v, 1]
    if calls[0] < n:
        raise RuntimeError(f"rand7 called {calls[0]} times for {n} calls: the result must come from rand7")
    return {"ret": list(hist.values()), "args": []}


def py_worker(manifest_path):
    sys.setrecursionlimit(100000)
    report = {}
    for item in json.load(open(manifest_path)):
        try:
            spec = json.load(open(item["tests"]))
            name = "sol_" + re.sub(r"\W", "_", item["key"])
            mspec = importlib.util.spec_from_file_location(name, item["file"])
            mod = importlib.util.module_from_spec(mspec)
            mspec.loader.exec_module(mod)
            results = []
            for tc in spec["cases"]:
                try:
                    results.append(_py_run_case(mod, spec, tc))
                except Exception as e:  # noqa: BLE001
                    results.append({"error": f"{type(e).__name__}: {e}"})
            report[item["key"]] = {"results": results}
        except Exception as e:  # noqa: BLE001
            report[item["key"]] = {"error": f"{type(e).__name__}: {e}"}
    sys.stdout.write(json.dumps(report))


# ---------------------------------------------------------------- comparison
def _eq(a, b, tol=None):
    if isinstance(a, bool) or isinstance(b, bool):
        return isinstance(a, bool) and isinstance(b, bool) and a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return abs(a - b) <= tol if tol is not None else a == b
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(_eq(x, y, tol) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(_eq(a[k], b[k], tol) for k in a)
    return a == b


def _key(v):
    return json.dumps(v, sort_keys=True)


def _deep_sort(v):
    if isinstance(v, list):
        return sorted((_deep_sort(x) for x in v), key=_key)
    return v


CHECK_KEYS = ("$oneOf", "$permutationOf", "$distribution", "$uniformOver", "$uniformPermutations",
              "$inCircle", "$uniformInCircle", "$inRects", "$uniformInRects", "$check")
REGION_CHECKS = ("$uniformInCircle", "$uniformInRects")  # distribution checks over regions of the plane
RECT_POINT_CELLS = 100  # $uniformInRects: up to this many lattice points in all, every point is its own cell
DEFAULT_SIGMAS = 7  # two-sided normal tail ~2.6e-12 per value: a correct solution practically never fails


def _is_check(v):
    return (isinstance(v, dict) and sum(k in v for k in CHECK_KEYS) == 1
            and all(k in CHECK_KEYS or k == "sigmas" for k in v))


def _distribution(chk):
    """A distribution check -> list of (value, probability)."""
    if "$distribution" in chk:
        pairs = [(v, w) for v, w in chk["$distribution"]]
    elif "$uniformOver" in chk:
        pairs = [(v, 1) for v in chk["$uniformOver"]]
    else:  # $uniformPermutations: every ordering of the items' positions is equally likely
        items = chk["$uniformPermutations"]
        if len(items) > 8:
            raise ValueError("$uniformPermutations: at most 8 items")
        import itertools
        pairs = [(list(p), 1) for p in itertools.permutations(items)]
    merged = {}
    for v, w in pairs:
        k = _key(v)
        merged[k] = (v, merged.get(k, (v, 0))[1] + w)
    total = sum(w for _, w in merged.values())
    return {k: (v, w / total) for k, (v, w) in merged.items()}


def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


def _circle_offset(p, circle):
    """[x, y] inside (or on) the circle [radius, xCenter, yCenter] -> (dx, dy, distance); else None.
    The tolerance scales with the coordinates, so rounding near a large center does not fail a point."""
    r, xc, yc = circle
    if not (isinstance(p, list) and len(p) == 2 and all(_is_num(c) for c in p)):
        return None
    dx, dy = p[0] - xc, p[1] - yc
    d = (dx * dx + dy * dy) ** 0.5
    if d > r + 1e-9 * (r + abs(xc) + abs(yc)) + 1e-12:
        return None
    return dx, dy, d


def _rect_of(p, rects):
    """Index of the first rectangle [a, b, x, y] (corners inclusive) holding the integer point p, else None."""
    if not (isinstance(p, list) and len(p) == 2 and all(isinstance(c, int) and not isinstance(c, bool) for c in p)):
        return None
    for i, (a, b, x, y) in enumerate(rects):
        if a <= p[0] <= x and b <= p[1] <= y:
            return i
    return None


def _halves(lo, hi):
    """Split the integer range lo..hi into at most two ranges at its middle."""
    if lo >= hi:
        return [(lo, hi)]
    mid = (lo + hi) // 2
    return [(lo, mid), (mid + 1, hi)]


def _region_cells(chk):
    """A region check -> (cells {key: (label, p)}, cell_of(value) -> key or None).
    $uniformInCircle: 4 rings of equal area (radius r * sqrt(k / 4)) times 4 quadrants: 16 cells of
    probability 1/16. $uniformInRects: every integer point is equally likely, so a rectangle weighs its
    number of lattice points (x - a + 1) * (y - b + 1); with at most RECT_POINT_CELLS points in all, every
    point is a cell, otherwise each rectangle is split at its middle into up to 2 x 2 boxes, each weighted
    by its own lattice points."""
    if "$uniformInCircle" in chk:
        circle = chk["$uniformInCircle"]
        cells = {f"ring {ring} quadrant {q}": (f"ring {ring} quadrant {q}", 1 / 16)
                 for ring in range(4) for q in range(4)}

        def cell_of(v):
            off = _circle_offset(v, circle)
            if off is None:
                return None
            dx, dy, d = off
            ring = min(3, int(4 * (d / circle[0]) ** 2)) if circle[0] > 0 else 0
            return f"ring {ring} quadrant {(dx >= 0) + 2 * (dy >= 0)}"
        return cells, cell_of
    rects = chk["$uniformInRects"]
    total = sum((x - a + 1) * (y - b + 1) for a, b, x, y in rects)
    if total <= RECT_POINT_CELLS:
        weights = {}
        for a, b, x, y in rects:
            for px in range(a, x + 1):
                for py in range(b, y + 1):
                    weights[_key([px, py])] = ([px, py], 1)

        def cell_of(v):
            return _key(v) if _rect_of(v, rects) is not None else None
    else:
        weights, boxes = {}, []
        for i, (a, b, x, y) in enumerate(rects):
            for xs in _halves(a, x):
                for ys in _halves(b, y):
                    label = f"rect {i} box x {xs[0]}..{xs[1]} y {ys[0]}..{ys[1]}"
                    weights[label] = (label, (xs[1] - xs[0] + 1) * (ys[1] - ys[0] + 1))
                    boxes.append((i, xs, ys, label))

        def cell_of(v):
            i = _rect_of(v, rects)
            if i is None:
                return None
            return next(lab for j, xs, ys, lab in boxes
                        if j == i and xs[0] <= v[0] <= xs[1] and ys[0] <= v[1] <= ys[1])
    wsum = sum(w for _, w in weights.values())
    return {k: (lab, w / wsum) for k, (lab, w) in weights.items()}, cell_of


# ---------------------------------------------------------------- named validators ($check)
# {"$check": [name, *params]} (optional "sigmas") judges a result with VALIDATORS[name]. A validator
# is fn(got, params, sigmas) -> None when accepted, else a reason; it is registered with its number of
# params. Add a validator here (and to the CHECKS docstring / CONTRIBUTING.md) to judge a problem with
# many valid answers by a property instead of listing them all.
def _v_de_bruijn(got, params, sigmas):
    """[n, k]: a string of length k^n + n - 1 over the digits 0..k-1 whose n-digit windows are all
    distinct, so every n-digit code appears exactly once (a de Bruijn sequence written out)."""
    n, k = params
    want_len = k ** n + n - 1
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    if len(got) != want_len:
        return f"got a string of length {len(got)}, want k^n + n - 1 = {k}^{n} + {n} - 1 = {want_len}"
    digits = "0123456789"[:k]
    for i, ch in enumerate(got):
        if ch not in digits:
            return f"character {ch!r} at index {i} is not a digit in 0..{k - 1}"
    seen = {}
    for i in range(len(got) - n + 1):
        w = got[i:i + n]
        if w in seen:
            return (f"code {w!r} appears at index {seen[w]} and again at {i}, "
                    f"so some code never appears (got {_short(got)})")
        seen[w] = i
    return None


def _same_letters(got, s):
    """None when got is a rearrangement of s, else a reason."""
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    if sorted(got) == sorted(s):
        return None
    from collections import Counter
    extra = Counter(got) - Counter(s)
    missing = Counter(s) - Counter(got)
    parts = []
    if missing:
        parts.append("missing " + ", ".join(f"{c!r} x{m}" for c, m in sorted(missing.items())))
    if extra:
        parts.append("extra " + ", ".join(f"{c!r} x{m}" for c, m in sorted(extra.items())))
    return f"got {_short(got)}, not a rearrangement of {_short(s)} ({'; '.join(parts)})"


def _v_no_adjacent_equal(got, params, sigmas):
    """[s]: a rearrangement of s in which no two neighbours are equal; when no such rearrangement
    exists (some character fills more than half of s, rounded up), the result must be ""."""
    (s,) = params
    from collections import Counter
    if s and max(Counter(s).values()) > (len(s) + 1) // 2:
        return None if got == "" else f"got {_short(got)}, want \"\" (no rearrangement of {_short(s)} works)"
    why = _same_letters(got, s)
    if why:
        return why
    for i in range(1, len(got)):
        if got[i] == got[i - 1]:
            return f"got {_short(got)}: equal neighbours {got[i]!r} at index {i - 1} and {i}"
    return None


def _v_respects_order(got, params, sigmas):
    """[order, s]: a rearrangement of s in which the characters that occur in order keep order's
    relative order (all copies of an earlier one before any copy of a later one); characters not in
    order may stand anywhere."""
    order, s = params
    why = _same_letters(got, s)
    if why:
        return why
    rank = {c: i for i, c in enumerate(order)}
    last = None  # (index in got, character) of the last ranked character seen
    for i, c in enumerate(got):
        if c in rank:
            if last is not None and rank[c] < rank[last[1]]:
                return (f"got {_short(got)}: {c!r} at index {i} comes after {last[1]!r} at index {last[0]}, "
                        f"but {c!r} is before {last[1]!r} in order {_short(order)}")
            last = (i, c)
    return None


def _v_uniform_ints(got, params, sigmas):
    """[lo, hi, excluded] ($sample result): every sampled value an integer in lo..hi not in excluded,
    and every such allowed integer equally likely. With at most 100 allowed integers each is its own
    cell; otherwise lo..hi is cut into 16 equal-width buckets, each weighted by its allowed integers."""
    lo, hi, excluded = params
    if not (isinstance(got, list) and all(isinstance(p, list) and len(p) == 2 for p in got)):
        return f"uniformInts needs a $sample result, got {_short(got)}"
    banned = {x for x in excluded if lo <= x <= hi}
    allowed = hi - lo + 1 - len(banned)
    if allowed <= 0:
        raise ValueError("uniformInts: no allowed integer")
    if allowed <= RECT_POINT_CELLS:
        cells = {v: 1 for v in range(lo, hi + 1) if v not in banned}

        def cell_of(v):
            return v
    else:
        nb = 16
        width = (hi - lo + 1 + nb - 1) // nb
        cells = {}
        for b in range(nb):
            a, z = lo + b * width, min(hi, lo + (b + 1) * width - 1)
            if a > hi:
                break
            w = z - a + 1 - sum(1 for x in banned if a <= x <= z)
            if w:
                cells[b] = w

        def cell_of(v):
            return (v - lo) // width
    n = sum(c for _, c in got)
    counts = {}
    for v, c in got:
        if not _is_num(v) or v != int(v) or not lo <= v <= hi or int(v) in banned:
            return f"sampled {_short(v)} ({c} of {n} times), which is not an allowed integer in {lo}..{hi}"
        k = cell_of(int(v))
        counts[k] = counts.get(k, 0) + c
    for k, w in cells.items():
        p = w / allowed
        c = counts.get(k, 0)
        mean, sd = n * p, (n * p * (1 - p)) ** 0.5
        if abs(c - mean) > sigmas * sd + 1e-9:
            what = f"value {k}" if allowed <= RECT_POINT_CELLS else \
                f"bucket {lo + k * width}..{min(hi, lo + (k + 1) * width - 1)}"
            return (f"{what} came {c} of {n} times, expected about {mean:.0f} "
                    f"(more than {sigmas} standard deviations off: not uniform)")
    return None


def _int_list(got, what="a list of integers"):
    """None when got is a list of (non-bool) integers, else a reason."""
    if isinstance(got, list) and all(isinstance(x, int) and not isinstance(x, bool) for x in got):
        return None
    return f"got {_short(got)}, want {what}"


def _fib_split_exists(num):
    """Some split of the digit string num into a Fibonacci-like sequence (842), or None."""
    cap = 2 ** 31 - 1

    def parts(i):  # every valid number starting at index i: no leading zero (except "0"), < 2^31
        for j in range(i + 1, len(num) + 1):
            if num[i] == "0" and j > i + 1:
                break
            v = int(num[i:j])
            if v > cap:
                break
            yield v, j

    for a, i in parts(0):
        for b, j in parts(i):
            seq, k = [a, b], j
            while k < len(num):
                c = seq[-1] + seq[-2]
                t = str(c)
                if c > cap or not num.startswith(t, k):
                    break
                seq.append(c)
                k += len(t)
            if k == len(num) and len(seq) >= 3:
                return seq
    return None


def _v_fibonacci_split(got, params, sigmas):
    """[num]: a list of at least 3 integers in 0..2^31 - 1, each (from the third on) the sum of the
    two before it, whose decimal forms written one after another give num (so no piece has a leading
    zero, except "0" itself); [] only when num has no such split (842)."""
    (num,) = params
    why = _int_list(got)
    if why:
        return why
    if not got:
        seq = _fib_split_exists(num)
        return None if seq is None else f"got [], but {_short(num)} splits as {_short(seq)}"
    if len(got) < 3:
        return f"got {_short(got)}: a sequence needs at least 3 numbers"
    for i, x in enumerate(got):
        if not 0 <= x <= 2 ** 31 - 1:
            return f"got {_short(got)}: item {i} = {x} is outside 0..2^31 - 1"
    for i in range(2, len(got)):
        if got[i] != got[i - 1] + got[i - 2]:
            return f"got {_short(got)}: item {i} = {got[i]} is not {got[i - 2]} + {got[i - 1]}"
    joined = "".join(str(x) for x in got)
    if joined != num:
        return f"got {_short(got)}: its digits read {_short(joined)}, not {_short(num)}"
    return None


def _v_max_advantage(got, params, sigmas):
    """[nums1, nums2]: a permutation of nums1 whose advantage over nums2 (the number of indexes i
    with got[i] > nums2[i]) is the largest any permutation reaches (870). The optimum is computed
    greedily: sorted ascending, each value of nums1 beats the smallest unbeaten value of nums2 if it can."""
    a, b = params
    why = _int_list(got)
    if why:
        return why
    if len(got) != len(b) or sorted(got) != sorted(a):
        return f"got {_short(got)}, not a permutation of nums1 = {_short(a)}"
    best, j = 0, 0
    sb = sorted(b)
    for x in sorted(a):
        if x > sb[j]:
            best += 1
            j += 1
    have = sum(1 for x, y in zip(got, b) if x > y)
    if have != best:
        return f"got {_short(got)}: advantage {have} over nums2 = {_short(b)}, but {best} is possible"
    return None


def _v_tree_orders(got, params, sigmas):
    """[preorder, postorder] (return type TreeNode, read back in level order): a binary tree whose
    preorder and postorder traversals are exactly these lists (889, where several trees can fit)."""
    import structures as S
    pre, post = params
    if not isinstance(got, list):
        return f"got {_short(got)}, want a tree in level order"
    try:
        root = S.build_tree(got)
    except Exception as e:  # noqa: BLE001
        return f"got {_short(got)}, not a tree in level order ({e})"
    have_pre, have_post = [], []
    stack = [(root, False)] if root is not None else []
    while stack:  # iterative, so a deep chain does not hit the recursion limit
        n, done = stack.pop()
        if done:
            have_post.append(n.val)
            continue
        have_pre.append(n.val)
        stack.append((n, True))
        for c in (n.right, n.left):
            if c is not None:
                stack.append((c, False))
    if have_pre != pre:
        return f"got {_short(got)}: its preorder is {_short(have_pre)}, want {_short(pre)}"
    if have_post != post:
        return f"got {_short(got)}: its postorder is {_short(have_post)}, want {_short(post)}"
    return None


def _permutation_of(got, items, what):
    """None when got is a list of integers that is a permutation of items, else a reason."""
    why = _int_list(got)
    if why:
        return why
    if len(got) != len(items) or sorted(got) != sorted(items):
        return f"got {_short(got)}, not a permutation of {what}"
    return None


def _v_parity_first(got, params, sigmas):
    """[nums]: a permutation of nums with every even value before every odd value (905)."""
    (nums,) = params
    why = _permutation_of(got, nums, f"nums = {_short(nums)}")
    if why:
        return why
    for i in range(1, len(got)):
        if got[i - 1] % 2 == 1 and got[i] % 2 == 0:
            return f"got {_short(got)}: even {got[i]} at index {i} comes after odd {got[i - 1]}"
    return None


def _v_parity_by_index(got, params, sigmas):
    """[nums]: a permutation of nums in which every index has the parity of its value: even values
    at even indexes, odd values at odd indexes (922)."""
    (nums,) = params
    why = _permutation_of(got, nums, f"nums = {_short(nums)}")
    if why:
        return why
    for i, x in enumerate(got):
        if x % 2 != i % 2:
            return f"got {_short(got)}: {x} at index {i} has the wrong parity"
    return None


def _v_beautiful_array(got, params, sigmas):
    """[n]: a permutation of 1..n with no indexes i < k < j where 2 * got[k] == got[i] + got[j]
    (932). Checked in O(n^2): for each pair (i, j) the middle value must not sit between them."""
    (n,) = params
    why = _permutation_of(got, list(range(1, n + 1)), f"1..{n}")
    if why:
        return why
    pos = {x: i for i, x in enumerate(got)}
    for i in range(n):
        for j in range(i + 2, n):
            s = got[i] + got[j]
            if s % 2 == 0 and i < pos[s // 2] < j:
                k = pos[s // 2]
                return (f"got {_short(got)}: {got[k]} at index {k} is the average of {got[i]} at index {i} "
                        f"and {got[j]} at index {j}")
    return None


def _stamp_moves(stamp, target):
    """A list of stamp positions that builds target (LeetCode 936), or None when none exists.
    Works backwards: a window that matches target wherever it is not yet erased (with at least one
    letter left) can be the last stamp there; erase it and repeat. Erasing never hurts, so if this
    gets stuck before everything is erased, no sequence of stamps exists."""
    m, n = len(stamp), len(target)
    t = list(target)
    done = [False] * (n - m + 1)
    moves, erased = [], 0
    changed = True
    while changed and erased < n:
        changed = False
        for p in range(n - m + 1):
            if done[p]:
                continue
            fresh = 0
            for q in range(m):
                if t[p + q] == "?":
                    continue
                if t[p + q] != stamp[q]:
                    break
                fresh += 1
            else:
                if fresh:
                    for q in range(m):
                        if t[p + q] != "?":
                            t[p + q] = "?"
                            erased += 1
                    done[p] = True
                    moves.append(p)
                    changed = True
    return moves[::-1] if erased == n else None


def _v_stamp_sequence(got, params, sigmas):
    """[stamp, target]: a list of at most 10 * len(target) positions, each in 0..len(target) -
    len(stamp), such that stamping in that order onto len(target) question marks gives target;
    [] only when no such list exists (the validator decides with a backwards greedy) (936)."""
    stamp, target = params
    why = _int_list(got)
    if why:
        return why
    n, m = len(target), len(stamp)
    if not got:
        moves = _stamp_moves(stamp, target)
        return None if moves is None else f"got [], but {_short(target)} can be stamped, e.g. {_short(moves)}"
    if len(got) > 10 * n:
        return f"got {len(got)} moves, more than 10 * len(target) = {10 * n}"
    s = ["?"] * n
    for i, p in enumerate(got):
        if not 0 <= p <= n - m:
            return f"move {i} = {p} is outside 0..{n - m} (the stamp must fit inside the sequence)"
        s[p:p + m] = stamp
    have = "".join(s)
    if have != target:
        return f"got {_short(got)}: stamping in that order gives {_short(have)}, not {_short(target)}"
    return None


def _v_di_string_match(got, params, sigmas):
    """[s]: a permutation of 0..len(s) that rises at every 'I' of s and falls at every 'D' (942)."""
    (s,) = params
    why = _permutation_of(got, list(range(len(s) + 1)), f"0..{len(s)}")
    if why:
        return why
    for i, c in enumerate(s):
        if (c == "I") != (got[i] < got[i + 1]):
            return f"got {_short(got)}: {got[i]}, {got[i + 1]} at index {i} does not match {c!r}"
    return None


def _shortest_superstring_len(words):
    """Length of the shortest string holding every word (943): drop words inside other words, then
    a bitmask DP over (set of words used, last word) adding the non-overlapping tail of each word."""
    ws = []
    for i, w in enumerate(words):
        if not any((w in v and (w != v or j < i)) for j, v in enumerate(words) if j != i):
            ws.append(w)
    k = len(ws)
    if k == 0:
        return 0

    def overlap(a, b):
        for o in range(min(len(a), len(b)) - 1, 0, -1):
            if a.endswith(b[:o]):
                return o
        return 0

    ov = [[overlap(a, b) for b in ws] for a in ws]
    inf = float("inf")
    dp = [[inf] * k for _ in range(1 << k)]
    for i in range(k):
        dp[1 << i][i] = len(ws[i])
    for mask in range(1 << k):
        for i in range(k):
            cur = dp[mask][i]
            if cur == inf:
                continue
            for j in range(k):
                if not mask >> j & 1:
                    nxt = cur + len(ws[j]) - ov[i][j]
                    if nxt < dp[mask | 1 << j][j]:
                        dp[mask | 1 << j][j] = nxt
    return min(dp[(1 << k) - 1])


def _v_shortest_superstring(got, params, sigmas):
    """[words]: a string that contains every word as a substring and is as short as any such string
    (943); the minimum length is computed by a bitmask DP over the words."""
    (words,) = params
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    for w in words:
        if w not in got:
            return f"got {_short(got)}: it does not contain {_short(w)}"
    best = _shortest_superstring_len(words)
    if len(got) != best:
        return f"got {_short(got)} of length {len(got)}, but a superstring of length {best} exists"
    return None


def _v_pancake_flips(got, params, sigmas):
    """[arr]: a list of at most 10 * len(arr) flip sizes k, each in 1..len(arr), such that reversing
    the first k items for each k in turn sorts arr ascending (969)."""
    (arr,) = params
    why = _int_list(got)
    if why:
        return why
    n = len(arr)
    if len(got) > 10 * n:
        return f"got {len(got)} flips, more than 10 * len(arr) = {10 * n}"
    a = list(arr)
    for i, k in enumerate(got):
        if not 1 <= k <= n:
            return f"flip {i} = {k} is outside 1..{n}"
        a[:k] = a[:k][::-1]
    if a != sorted(arr):
        return f"got {_short(got)}: the flips leave {_short(a)}, not sorted"
    return None


def _v_flip_match_voyage(got, params, sigmas):
    """[root, voyage] (root in level order, distinct values): the values of a smallest set of nodes
    whose children, swapped, make the tree's preorder equal voyage, in any order; [-1] only when no
    set of swaps works (971). The answer as a set is unique: a node must be flipped exactly when it
    has two children and its right child's value comes next in voyage."""
    import structures as S
    tree, voyage = params
    why = _int_list(got)
    if why:
        return why
    root = S.build_tree(tree)
    # the forced flips: walk the tree in voyage order
    need, stack, i, possible = [], [root] if root else [], 0, True
    while stack:
        node = stack.pop()
        if i >= len(voyage) or node.val != voyage[i]:
            possible = False
            break
        i += 1
        if node.left and node.right and i < len(voyage) and node.right.val == voyage[i]:
            need.append(node.val)
            stack += [node.left, node.right]
        else:
            stack += [c for c in (node.right, node.left) if c]
    possible = possible and i == len(voyage)
    if got == [-1]:
        return None if not possible else f"got [-1], but flipping {_short(sorted(need))} matches voyage"
    if not possible:
        return f"got {_short(got)}, but no set of flips matches voyage (want [-1])"
    vals = {n.val for n in S.tree_nodes(root)}
    if len(set(got)) != len(got):
        return f"got {_short(got)}: a node is listed twice"
    flips = set(got)
    for v in got:
        if v not in vals:
            return f"got {_short(got)}: {v} is not a node of the tree"
    order, stack = [], [root]
    while stack:
        node = stack.pop()
        order.append(node.val)
        kids = (node.right, node.left) if node.val in flips else (node.left, node.right)
        stack += [c for c in reversed(kids) if c]
    if order != voyage:
        return f"got {_short(got)}: after those flips the preorder is {_short(order)}, not voyage"
    if len(got) != len(need):
        return f"got {len(got)} flips {_short(got)}, but {len(need)} are enough: {_short(sorted(need))}"
    return None


def _v_no_triple_run(got, params, sigmas):
    """[a, b]: a string of exactly a 'a's and b 'b's with no "aaa" and no "bbb" in it (984)."""
    a, b = params
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    if set(got) - {"a", "b"} or got.count("a") != a or got.count("b") != b:
        return f"got {_short(got)}: want exactly {a} 'a' and {b} 'b' and nothing else"
    for bad in ("aaa", "bbb"):
        if bad in got:
            return f"got {_short(got)}: {bad!r} at index {got.index(bad)}"
    return None


def _v_cells_by_distance(got, params, sigmas):
    """[rows, cols, rCenter, cCenter]: every cell [r, c] of a rows x cols grid exactly once, in an
    order whose Manhattan distances to (rCenter, cCenter) never decrease; ties in any order (1030)."""
    rows, cols, rc, cc = params
    if not (isinstance(got, list) and all(
            isinstance(p, list) and len(p) == 2 and all(isinstance(x, int) and not isinstance(x, bool) for x in p)
            for p in got)):
        return f"got {_short(got)}, want a list of cells [r, c]"
    if len(got) != rows * cols:
        return f"got {len(got)} cells, want {rows * cols} (every cell of the {rows} x {cols} grid once)"
    seen = set()
    for i, (r, c) in enumerate(got):
        if not (0 <= r < rows and 0 <= c < cols):
            return f"cell {[r, c]} at index {i} is outside the {rows} x {cols} grid"
        if (r, c) in seen:
            return f"cell {[r, c]} at index {i} appears twice"
        seen.add((r, c))
    prev = None
    for i, (r, c) in enumerate(got):
        d = abs(r - rc) + abs(c - cc)
        if prev is not None and d < prev:
            return (f"cell {[r, c]} at index {i} is at distance {d} from {[rc, cc]}, "
                    f"closer than the cell before it (distance {prev})")
        prev = d
    return None


def _v_garden_colors(got, params, sigmas):
    """[n, paths]: a list of n flower types, each in 1..4, in which the two gardens of every path
    (1-based [x, y]) get different types (1042)."""
    n, paths = params
    why = _int_list(got)
    if why:
        return why
    if len(got) != n:
        return f"got {len(got)} values, want one per garden ({n})"
    for i, x in enumerate(got):
        if not 1 <= x <= 4:
            return f"got {_short(got)}: garden {i + 1} has type {x}, want 1..4"
    for x, y in paths:
        if got[x - 1] == got[y - 1]:
            return f"got {_short(got)}: gardens {x} and {y} share a path and both have type {got[x - 1]}"
    return None


def _v_no_adjacent_equal_list(got, params, sigmas):
    """[nums]: a permutation of the integer list nums with no two equal neighbours (1054; the input
    always allows one, so there is no impossible case). For strings use noAdjacentEqual."""
    (nums,) = params
    why = _permutation_of(got, nums, f"nums = {_short(nums)}")
    if why:
        return why
    for i in range(1, len(got)):
        if got[i] == got[i - 1]:
            return f"got {_short(got)}: equal neighbours {got[i]} at index {i - 1} and {i}"
    return None


def _is_subsequence(a, s):
    it = iter(s)
    return all(ch in it for ch in a)


def _v_shortest_supersequence(got, params, sigmas):
    """[a, b]: a string that has both a and b as subsequences and whose length is
    len(a) + len(b) - LCS(a, b), the shortest possible (1092; LCS by the O(len(a) * len(b)) DP)."""
    a, b = params
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    for name, w in (("a", a), ("b", b)):
        if not _is_subsequence(w, got):
            return f"got {_short(got)}: {name} = {_short(w)} is not a subsequence of it"
    prev = [0] * (len(b) + 1)
    for x in a:
        cur = [0] * (len(b) + 1)
        for j, y in enumerate(b):
            cur[j + 1] = prev[j] + 1 if x == y else max(prev[j + 1], cur[j])
        prev = cur
    want = len(a) + len(b) - prev[-1]
    if len(got) != want:
        return f"got {_short(got)} of length {len(got)}, but the shortest common supersequence has length {want}"
    return None


def _paren_depth(s):
    """Nesting depth of a valid parentheses string, or None when s is not one."""
    depth = best = 0
    for ch in s:
        depth += 1 if ch == "(" else -1
        if depth < 0:
            return None
        best = max(best, depth)
    return best if depth == 0 else None


def _v_split_parentheses(got, params, sigmas):
    """[seq]: (seq a valid parentheses string) a list of len(seq) values, each 0 or 1, such that the
    characters marked 0 and those marked 1 each form a valid parentheses string and the larger of their
    two depths is ceil(depth(seq) / 2), the smallest possible (1111)."""
    (seq,) = params
    if _paren_depth(seq) is None:
        raise ValueError(f"seq = {_short(seq)} is not a valid parentheses string")
    if not (isinstance(got, list) and all(v in (0, 1) and not isinstance(v, bool) for v in got)):
        return f"got {_short(got)}, want a list of 0s and 1s"
    if len(got) != len(seq):
        return f"got {len(got)} labels, want one per character of seq ({len(seq)})"
    depths = []
    for part in (0, 1):
        sub = "".join(ch for ch, g in zip(seq, got) if g == part)
        d = _paren_depth(sub)
        if d is None:
            return f"got {_short(got)}: the characters marked {part} give {_short(sub)}, not a valid parentheses string"
        depths.append(d)
    want = (_paren_depth(seq) + 1) // 2
    if max(depths) != want:
        return (f"got {_short(got)}: depths {depths[0]} (marked 0) and {depths[1]} (marked 1), but the larger "
                f"can be {want} (half the depth {_paren_depth(seq)} of seq, rounded up)")
    return None


ALPHABET_BOARD = ["abcde", "fghij", "klmno", "pqrst", "uvwxy", "z"]


def _v_alphabet_board_path(got, params, sigmas):
    """[target]: a string over U, D, L, R and !, starting on 'a' at the top left of LeetCode 1138's board
    (rows "abcde", "fghij", "klmno", "pqrst", "uvwxy", "z"), that never leaves the board (the last row holds
    only 'z'), whose '!' marks spell target, and whose length is the sum of the Manhattan distances
    between consecutive letters (starting from 'a') plus len(target), the fewest moves possible (1138)."""
    (target,) = params
    pos = {ch: (r, c) for r, row in enumerate(ALPHABET_BOARD) for c, ch in enumerate(row)}
    if not (isinstance(target, str) and all(ch in pos for ch in target)):
        raise ValueError(f"target = {_short(target)} must be lowercase letters")
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    steps = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}
    r = c = 0
    spelled = []
    for i, mv in enumerate(got):
        if mv == "!":
            spelled.append(ALPHABET_BOARD[r][c])
            if "".join(spelled) != target[:len(spelled)]:
                return f"got {_short(got)}: the '!' at index {i} adds {ALPHABET_BOARD[r][c]!r}, spelling {_short(''.join(spelled))}, not a prefix of {_short(target)}"
            continue
        if mv not in steps:
            return f"got {_short(got)}: character {mv!r} at index {i} is not one of U, D, L, R, !"
        r, c = r + steps[mv][0], c + steps[mv][1]
        if not (0 <= r < len(ALPHABET_BOARD) and 0 <= c < len(ALPHABET_BOARD[r])):
            return f"got {_short(got)}: move {mv!r} at index {i} leaves the board (row {r}, column {c})"
    if "".join(spelled) != target:
        return f"got {_short(got)}: it spells {_short(''.join(spelled))}, want {_short(target)}"
    want = len(target)
    prev = (0, 0)
    for ch in target:
        want += abs(pos[ch][0] - prev[0]) + abs(pos[ch][1] - prev[1])
        prev = pos[ch]
    if len(got) != want:
        return f"got {_short(got)} of length {len(got)}, but the shortest path has length {want}"
    return None


def _v_zero_sum_removal(got, params, sigmas):
    """[values]: (a ListNode return, read back as its values) a list that removing consecutive
    zero-sum runs from values, again and again, can leave, and that has no consecutive run summing to
    zero left (1171). A result is reachable exactly when it is values with some gaps taken out, every
    gap (before the first kept item, between two, after the last) summing to zero: each removal lies
    inside one gap, and a zero-sum gap goes in one removal. The validator matches the items greedily
    at the earliest index whose prefix sum is the result's prefix sum so far."""
    (values,) = params
    why = _int_list(got)
    if why:
        return why
    seen = {0}
    run = 0
    for i, v in enumerate(got):
        run += v
        if run in seen:
            return f"got {_short(got)}: a consecutive run ending at index {i} sums to zero, so it should be removed too"
        seen.add(run)
    prefix = [0]
    for v in values:
        prefix.append(prefix[-1] + v)
    i = 0  # next index of values that may be kept
    want = 0  # prefix sum of got so far: the prefix sum of values just before the next kept item
    for t, v in enumerate(got):
        while i < len(values) and not (prefix[i] == want and values[i] == v):
            i += 1
        if i == len(values):
            return (f"got {_short(got)}: item {t} ({v}) cannot be kept with only zero-sum runs of "
                    f"{_short(values)} removed before it")
        want += v
        i += 1
    if prefix[-1] != want:
        return f"got {_short(got)}: what follows its last item in {_short(values)} does not sum to zero"
    return None


def _topo_order(nodes, edges):
    """A topological order of nodes under edges [(a, b): a before b], or None when there is a cycle."""
    indeg = {v: 0 for v in nodes}
    out = {v: [] for v in nodes}
    for a, b in edges:
        out[a].append(b)
        indeg[b] += 1
    queue = [v for v in nodes if indeg[v] == 0]
    for v in queue:
        for w in out[v]:
            indeg[w] -= 1
            if indeg[w] == 0:
                queue.append(w)
    return queue if len(queue) == len(nodes) else None


def _v_grouped_topo_order(got, params, sigmas):
    """[n, m, group, beforeItems]: an order of the items 0..n-1 in which the items of each group
    (group[i] in 0..m-1; -1 means no group) stand next to each other and every j in beforeItems[i]
    comes before i; [] exactly when no such order exists, which the validator decides itself: the item
    graph and the graph between groups (each ungrouped item its own group) must both be acyclic (1203)."""
    n, m, group, before = params
    if not (len(group) == n and len(before) == n):
        raise ValueError("group and beforeItems must each have n entries")
    gid = [g if g != -1 else m + i for i, g in enumerate(group)]
    item_edges = [(j, i) for i in range(n) for j in before[i]]
    group_edges = {(gid[j], gid[i]) for j, i in item_edges if gid[j] != gid[i]}
    possible = (_topo_order(range(n), item_edges) is not None
                and _topo_order(sorted(set(gid)), group_edges) is not None)
    if not possible:
        return None if got == [] else f"got {_short(got)}, want [] (the dependencies leave no valid order)"
    why = _permutation_of(got, list(range(n)), f"0..{n - 1}")
    if why:
        return why
    pos = {v: k for k, v in enumerate(got)}
    for i in range(n):
        for j in before[i]:
            if pos[j] > pos[i]:
                return (f"got {_short(got)}: item {j} must come before item {i}, but stands at index {pos[j]}, "
                        f"after item {i} at index {pos[i]}")
    first, last, size = {}, {}, {}
    for k, v in enumerate(got):
        g = group[v]
        if g == -1:
            continue
        first.setdefault(g, k)
        last[g] = k
        size[g] = size.get(g, 0) + 1
    for g in sorted(first):
        if last[g] - first[g] + 1 != size[g]:
            return (f"got {_short(got)}: the {size[g]} items of group {g} are spread over indexes "
                    f"{first[g]}..{last[g]} instead of standing together")
    return None


def _v_gray_cycle(got, params, sigmas):
    """[n, start]: a permutation of 0..2^n - 1 that starts with start and in which every two neighbours,
    the last and the first included, differ in exactly one bit (1238)."""
    n, start = params
    size = 1 << n
    if not 0 <= start < size:
        raise ValueError(f"start = {start} is outside 0..{size - 1}")
    why = _permutation_of(got, list(range(size)), f"0..{size - 1}")
    if why:
        return why
    if got[0] != start:
        return f"got {_short(got)}: it starts with {got[0]}, want start = {start}"
    for k in range(size):
        a, b = got[k], got[(k + 1) % size]
        if size > 1 and bin(a ^ b).count("1") != 1:
            return f"got {_short(got)}: neighbours {a} (index {k}) and {b} (index {(k + 1) % size}) differ in more than one bit"
    return None


def _v_two_row_matrix(got, params, sigmas):
    """[upper, lower, colsum]: a 2 x len(colsum) matrix of 0s and 1s whose first row sums to upper, second
    row to lower and column j to colsum[j]; [] exactly when none exists (the sums disagree, or more
    columns hold 2 than upper or lower allows) (1253)."""
    upper, lower, colsum = params
    twos = sum(1 for c in colsum if c == 2)
    if sum(colsum) != upper + lower or twos > min(upper, lower):
        return None if got == [] else f"got {_short(got)}, want [] (no matrix has these sums)"
    if not (isinstance(got, list) and len(got) == 2 and all(isinstance(r, list) and len(r) == len(colsum) for r in got)):
        return f"got {_short(got)}, want 2 rows of {len(colsum)} values"
    for r, row in enumerate(got):
        for j, v in enumerate(row):
            if v not in (0, 1) or isinstance(v, bool):
                return f"got {_short(got)}: row {r}, column {j} holds {v!r}, want 0 or 1"
    if sum(got[0]) != upper or sum(got[1]) != lower:
        return f"got {_short(got)}: row sums {sum(got[0])} and {sum(got[1])}, want upper = {upper} and lower = {lower}"
    for j, c in enumerate(colsum):
        if got[0][j] + got[1][j] != c:
            return f"got {_short(got)}: column {j} sums to {got[0][j] + got[1][j]}, want colsum[{j}] = {c}"
    return None


def _v_matrix_with_sums(got, params, sigmas):
    """[rowSum, colSum]: a len(rowSum) x len(colSum) matrix of non-negative integers whose row i sums to
    rowSum[i] and column j to colSum[j] (1605)."""
    row_sum, col_sum = params
    rows, cols = len(row_sum), len(col_sum)
    if not (isinstance(got, list) and len(got) == rows and all(isinstance(r, list) and len(r) == cols for r in got)):
        return f"got {_short(got)}, want {rows} rows of {cols} values"
    for r, row in enumerate(got):
        for j, v in enumerate(row):
            if not isinstance(v, int) or isinstance(v, bool) or v < 0:
                return f"got {_short(got)}: row {r}, column {j} holds {v!r}, want a non-negative integer"
    for r, want in enumerate(row_sum):
        if sum(got[r]) != want:
            return f"got {_short(got)}: row {r} sums to {sum(got[r])}, want rowSum[{r}] = {want}"
    for j, want in enumerate(col_sum):
        have = sum(got[r][j] for r in range(rows))
        if have != want:
            return f"got {_short(got)}: column {j} sums to {have}, want colSum[{j}] = {want}"
    return None


def _v_sized_groups(got, params, sigmas):
    """[groupSizes]: a list of groups (lists of people 0..n-1) holding every person exactly once, in
    which every group's size equals groupSizes[p] for each person p in it (1282)."""
    (sizes,) = params
    if not (isinstance(got, list) and all(_int_list(g) is None for g in got)):
        return f"got {_short(got)}, want a list of lists of integers"
    flat = [p for g in got for p in g]
    why = _permutation_of(flat, list(range(len(sizes))), f"the people 0..{len(sizes) - 1}")
    if why:
        return f"every person must be in exactly one group: {why}"
    for g in got:
        for p in g:
            if sizes[p] != len(g):
                return f"got {_short(got)}: person {p} is in the group {_short(g)} of size {len(g)}, want size {sizes[p]}"
    return None


def _v_zero_sum_distinct(got, params, sigmas):
    """[n]: a list of n distinct integers that sum to 0 (1304)."""
    (n,) = params
    why = _int_list(got)
    if why:
        return why
    if len(got) != n:
        return f"got {_short(got)}: {len(got)} values, want n = {n}"
    if len(set(got)) != len(got):
        dup = next(x for x in got if got.count(x) > 1)
        return f"got {_short(got)}: {dup} appears more than once, want distinct values"
    if sum(got) != 0:
        return f"got {_short(got)}: the values sum to {sum(got)}, want 0"
    return None


def _v_no_zero_pair(got, params, sigmas):
    """[n]: a pair [a, b] of positive integers, neither with a digit 0, with a + b = n (1317)."""
    (n,) = params
    why = _int_list(got, "a pair [a, b] of integers")
    if why or len(got) != 2:
        return why or f"got {_short(got)}, want a pair [a, b] of integers"
    for x in got:
        if x <= 0:
            return f"got {_short(got)}: {x} is not a positive integer"
        if "0" in str(x):
            return f"got {_short(got)}: {x} has a digit 0"
    if got[0] + got[1] != n:
        return f"got {_short(got)}: {got[0]} + {got[1]} = {got[0] + got[1]}, want n = {n}"
    return None


def _v_odd_counts(got, params, sigmas):
    """[n]: a string of n lowercase letters in which every letter that occurs occurs an odd number
    of times (1374)."""
    (n,) = params
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    if len(got) != n:
        return f"got {_short(got)}: length {len(got)}, want n = {n}"
    bad = sorted(set(c for c in got if not "a" <= c <= "z"))
    if bad:
        return f"got {_short(got)}: {bad[0]!r} is not a lowercase letter"
    for c in sorted(set(got)):
        if got.count(c) % 2 == 0:
            return f"got {_short(got)}: {c!r} occurs {got.count(c)} times, an even count"
    return None


def _v_balanced_bst(got, params, sigmas):
    """[values] (values: the input tree in level order, nulls allowed; TreeNode return, read back in
    level order): a height-balanced binary search tree holding exactly the input's values: its in-order
    values equal the input's values sorted, and at every node the heights of the two subtrees differ by
    at most 1 (1382)."""
    import structures as S
    (values,) = params
    want = sorted(v for v in values if v is not None)
    if not isinstance(got, list):
        return f"got {_short(got)}, want a tree in level order"
    try:
        root = S.build_tree(got)
    except Exception as e:  # noqa: BLE001
        return f"got {_short(got)}, not a tree in level order ({e})"
    inorder, stack, cur = [], [], root
    while stack or cur is not None:  # iterative, so a deep chain does not hit the recursion limit
        while cur is not None:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        inorder.append(cur.val)
        cur = cur.right
    if inorder != want:
        return f"got {_short(got)}: its in-order values are {_short(inorder)}, want the input's values sorted {_short(want)}"
    height = {None: 0}
    order = S.tree_nodes(root)
    for node in reversed(order):  # children come after their parent in level order
        hl, hr = height[node.left], height[node.right]
        if abs(hl - hr) > 1:
            return (f"got {_short(got)}: at the node {node.val} the left subtree has height {hl} and the right "
                    f"subtree height {hr}, want a difference of at most 1")
        height[node] = 1 + max(hl, hr)
    return None


def _happy_optimum(a, b, c):
    """Longest string over at most a 'a's, b 'b's, c 'c's with no three equal letters in a row: with
    the counts sorted x >= y >= z, everything fits unless x > 2 * (y + z + 1); then the other y + z
    letters split the x's into y + z + 1 gaps of at most 2 each (checked against an exhaustive search
    for every count up to 8)."""
    x, y, z = sorted((a, b, c), reverse=True)
    return x + y + z if x <= 2 * (y + z + 1) else 2 * (y + z + 1) + y + z


def _v_happy_string(got, params, sigmas):
    """[a, b, c]: a string with at most a 'a's, b 'b's and c 'c's and nothing else, with no "aaa",
    "bbb" or "ccc", whose length is the largest possible (1405)."""
    a, b, c = params
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    bad = sorted(set(got) - {"a", "b", "c"})
    if bad:
        return f"got {_short(got)}: {bad[0]!r} is not 'a', 'b' or 'c'"
    for ch, lim in (("a", a), ("b", b), ("c", c)):
        if got.count(ch) > lim:
            return f"got {_short(got)}: {got.count(ch)} {ch!r}, want at most {lim}"
    for run in ("aaa", "bbb", "ccc"):
        if run in got:
            return f"got {_short(got)}: {run!r} at index {got.index(run)}"
    want = _happy_optimum(a, b, c)
    if len(got) != want:
        return f"got {_short(got)} of length {len(got)}, but the longest such string has length {want}"
    return None


def _v_letter_digit_alternate(got, params, sigmas):
    """[s] (s: lowercase letters and digits): a rearrangement of s in which letters and digits
    alternate; "" exactly when none exists (the two counts differ by more than 1) (1417)."""
    (s,) = params
    digits = sum(ch.isdigit() for ch in s)
    if abs(digits - (len(s) - digits)) > 1:
        return None if got == "" else f"got {_short(got)}, want \"\" ({digits} digits and {len(s) - digits} letters cannot alternate)"
    why = _same_letters(got, s)
    if why:
        return why
    for i in range(1, len(got)):
        if got[i].isdigit() == got[i - 1].isdigit():
            kind = "digits" if got[i].isdigit() else "letters"
            return f"got {_short(got)}: two {kind} in a row at index {i - 1} and {i}"
    return None


def _flood_plan_exists(rains):
    """Whether every repeat rain on a lake can be met by drying that lake on some dry day strictly
    between its two rains, each dry day drying one lake. Decided by an earliest-deadline-first sweep
    (each dry day serves the waiting need whose next rain comes soonest), a different greedy from the
    usual earliest-free-dry-day solution; checked against an exhaustive search of all plans."""
    import heapq
    nxt_rain, seen = [None] * len(rains), {}
    for day in range(len(rains) - 1, -1, -1):
        lake = rains[day]
        if lake > 0:
            nxt_rain[day] = seen.get(lake)
            seen[lake] = day
    waiting, heap = set(), []  # deadlines (days of the next rain) of lakes that are full now
    for day, lake in enumerate(rains):
        if lake > 0:
            if day in waiting:
                return False  # the lake is still full and it rains on it again
            if nxt_rain[day] is not None:
                waiting.add(nxt_rain[day])
                heapq.heappush(heap, nxt_rain[day])
        elif heap:
            waiting.discard(heapq.heappop(heap))
    return True


def _v_flood_plan(got, params, sigmas):
    """[rains]: a plan of len(rains) integers, -1 on every rain day (rains[i] > 0) and a lake number
    >= 1 on every dry day (rains[i] == 0), such that no rain ever falls on a full lake when the plan is
    replayed (drying an empty lake does nothing); [] exactly when no plan exists, which the validator
    decides with an earliest-deadline-first sweep over the dry days (1488)."""
    (rains,) = params
    if not _flood_plan_exists(rains):
        return None if got == [] else f"got {_short(got)}, want [] (no plan avoids a flood)"
    why = _int_list(got)
    if why:
        return why
    if len(got) != len(rains):
        return f"got {_short(got)}: {len(got)} values, want one per day ({len(rains)})"
    full = set()
    for day, (lake, act) in enumerate(zip(rains, got)):
        if lake > 0:
            if act != -1:
                return f"got {_short(got)}: day {day} rains on lake {lake}, want -1 there, not {act}"
            if lake in full:
                return f"got {_short(got)}: lake {lake} is still full when it rains again on day {day}"
            full.add(lake)
        else:
            if act < 1:
                return f"got {_short(got)}: day {day} is dry, want a lake number >= 1 there, not {act}"
            full.discard(act)
    return None



def _v_fill_question_marks(got, params, sigmas):
    """[s] (s: lowercase letters and '?'): a string of len(s) characters that keeps every non-'?'
    character of s at its index, has a lowercase letter at every '?' of s, and has no two equal
    neighbours (1576)."""
    (s,) = params
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    if len(got) != len(s):
        return f"got {_short(got)}: length {len(got)}, want {len(s)} (the length of s)"
    for i, (want, ch) in enumerate(zip(s, got)):
        if want == "?":
            if not "a" <= ch <= "z":
                return f"got {_short(got)}: the '?' at index {i} became {ch!r}, not a lowercase letter"
        elif ch != want:
            return f"got {_short(got)}: index {i} holds {ch!r}, but s has {want!r} there, which must stay"
    for i in range(1, len(got)):
        if got[i] == got[i - 1]:
            return f"got {_short(got)}: equal neighbours {got[i]!r} at index {i - 1} and {i}"
    return None

def _v_peak_cell(got, params, sigmas):
    """[mat]: a cell [i, j] of mat whose value is strictly greater than each of its up to four
    neighbours (a neighbour outside the grid counts as -1) (1901)."""
    (mat,) = params
    why = _int_list(got, "a cell [i, j]")
    if why:
        return why
    if len(got) != 2:
        return f"got {_short(got)}, want a cell [i, j]"
    i, j = got
    if not (0 <= i < len(mat) and 0 <= j < len(mat[0])):
        return f"got {_short(got)}: outside the {len(mat)} x {len(mat[0])} grid"
    v = mat[i][j]
    for di, dj in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        r, c = i + di, j + dj
        w = mat[r][c] if 0 <= r < len(mat) and 0 <= c < len(mat[0]) else -1
        if w >= v:
            return f"got {_short(got)}: its value {v} is not greater than its neighbour {w} at [{r}, {c}]"
    return None


def _v_no_average_neighbor(got, params, sigmas):
    """[nums]: a permutation of nums in which no inner element equals the average of its two
    neighbours, i.e. 2 * a[i] != a[i - 1] + a[i + 1] for every 0 < i < len - 1 (1968)."""
    (nums,) = params
    why = _permutation_of(got, nums, "nums")
    if why:
        return why
    for i in range(1, len(got) - 1):
        if 2 * got[i] == got[i - 1] + got[i + 1]:
            return (f"got {_short(got)}: {got[i]} at index {i} is the average of its neighbours "
                    f"{got[i - 1]} and {got[i + 1]}")
    return None


def _v_missing_binary_string(got, params, sigmas):
    """[nums] (n binary strings of length n): a binary string of length n that is not in nums (1980)."""
    (nums,) = params
    n = len(nums)
    if not isinstance(got, str):
        return f"got {_short(got)}, want a string"
    if len(got) != n or any(ch not in "01" for ch in got):
        return f"got {_short(got)}, want a string of {n} characters '0' or '1'"
    if got in nums:
        return f"got {_short(got)}: it is in nums at index {nums.index(got)}"
    return None


def _v_subset_sums_array(got, params, sigmas):
    """[n, sums] (sums: the 2^n subset sums of some array, in any order): an array of n integers
    whose multiset of 2^n subset sums, the empty subset's 0 included, equals sums (1982)."""
    n, sums = params
    why = _int_list(got)
    if why:
        return why
    if len(got) != n:
        return f"got {_short(got)}: {len(got)} values, want n = {n}"
    have = [0]
    for x in got:
        have += [s + x for s in have]
    if sorted(have) != sorted(sums):
        from collections import Counter
        hc, sc = Counter(have), Counter(sums)
        v = min(k for k in set(hc) | set(sc) if hc[k] != sc[k])
        return (f"got {_short(got)}: its subset sums differ from sums: {v} is a subset sum "
                f"{hc[v]} time(s), but sums holds it {sc[v]} time(s)")
    return None


def _v_missing_rolls(got, params, sigmas):
    """[rolls, mean, n]: n values in 1..6 that, added to rolls, give a mean of exactly mean;
    [] exactly when no such values exist (the missing total is not in n..6n) (2028)."""
    rolls, mean, n = params
    need = mean * (len(rolls) + n) - sum(rolls)
    possible = n <= need <= 6 * n
    why = _int_list(got)
    if why:
        return why
    if not possible:
        return None if got == [] else (f"got {_short(got)}, want []: the missing rolls must total {need}, "
                                       f"outside {n}..{6 * n}")
    if got == []:
        return f"got [], but the missing rolls can total {need} (within {n}..{6 * n})"
    if len(got) != n:
        return f"got {_short(got)}: {len(got)} values, want n = {n}"
    bad = [x for x in got if not 1 <= x <= 6]
    if bad:
        return f"got {_short(got)}: {bad[0]} is not a die value 1..6"
    if sum(got) != need:
        return f"got {_short(got)}: they total {sum(got)}, want {need} for a mean of {mean}"
    return None


def _v_valid_arrangement(got, params, sigmas):
    """[pairs]: the pairs in an order where each pair's end equals the next pair's start, every
    given pair used exactly once (2097)."""
    (pairs,) = params
    if not (isinstance(got, list) and all(isinstance(p, list) and len(p) == 2 and
                                          all(isinstance(x, int) and not isinstance(x, bool) for x in p)
                                          for p in got)):
        return f"got {_short(got)}, want a list of [start, end] pairs"
    from collections import Counter
    if len(got) != len(pairs) or Counter(map(tuple, got)) != Counter(map(tuple, pairs)):
        return f"got {_short(got)}: not the given pairs, each used exactly once"
    for i in range(len(got) - 1):
        if got[i][1] != got[i + 1][0]:
            return (f"got {_short(got)}: pair {i} ends at {got[i][1]} but pair {i + 1} "
                    f"starts at {got[i + 1][0]}")
    return None


def _v_max_sum_subsequence(got, params, sigmas):
    """[nums, k]: a subsequence of nums (original order) of length k whose sum is the largest
    possible, the sum of the k largest values (2099)."""
    nums, k = params
    why = _int_list(got)
    if why:
        return why
    if len(got) != k:
        return f"got {_short(got)}: {len(got)} values, want k = {k}"
    if not _is_subsequence(got, nums):
        return f"got {_short(got)}: not a subsequence of nums (in order)"
    best = sum(sorted(nums)[len(nums) - k:]) if k else 0
    if sum(got) != best:
        return f"got {_short(got)}: sum {sum(got)}, want the largest possible {best}"
    return None


def _v_recovered_array(got, params, sigmas):
    """[nums]: an array arr of len(nums) / 2 integers for which some positive integer k makes the
    multiset {arr[i] - k} + {arr[i] + k} equal nums (2122). k can only be min(arr) - min(nums)."""
    (nums,) = params
    why = _int_list(got)
    if why:
        return why
    if len(got) * 2 != len(nums):
        return f"got {_short(got)}: {len(got)} values, want len(nums) / 2 = {len(nums) // 2}"
    if not got:
        return None
    from collections import Counter
    k = min(got) - min(nums)
    if k <= 0:
        return (f"got {_short(got)}: its smallest value {min(got)} is not above the smallest of nums "
                f"{min(nums)}, so no positive k works")
    have = Counter([x - k for x in got] + [x + k for x in got])
    want = Counter(nums)
    if have != want:
        v = min(x for x in set(have) | set(want) if have[x] != want[x])
        return (f"got {_short(got)}: with k = {k} (the only k that fits the smallest value) the values "
                f"arr[i] - k and arr[i] + k hold {v} {have[v]} time(s), but nums holds it {want[v]} time(s)")
    return None


def _v_max_even_split(got, params, sigmas):
    """[finalSum]: distinct positive even integers summing to finalSum, as many as possible: the
    largest m with m * (m + 1) <= finalSum (2 + 4 + ... + 2m); [] exactly when finalSum is odd (2178)."""
    (final_sum,) = params
    why = _int_list(got)
    if why:
        return why
    if final_sum % 2:
        return None if got == [] else f"got {_short(got)}, want []: {final_sum} is odd"
    m = int((final_sum) ** 0.5)
    while m * (m + 1) > final_sum:
        m -= 1
    while (m + 1) * (m + 2) <= final_sum:
        m += 1
    bad = [x for x in got if x <= 0 or x % 2]
    if bad:
        return f"got {_short(got)}: {bad[0]} is not a positive even integer"
    if len(set(got)) != len(got):
        dup = next(x for x in got if got.count(x) > 1)
        return f"got {_short(got)}: {dup} is used more than once"
    if sum(got) != final_sum:
        return f"got {_short(got)}: they sum to {sum(got)}, want {final_sum}"
    if len(got) != m:
        return f"got {_short(got)}: {len(got)} values, but {m} is possible (2 + 4 + ... + {2 * m} <= {final_sum})"
    return None


def _v_archery_plan(got, params, sigmas):
    """[numArrows, aliceArrows]: Bob's 12 non-negative arrow counts summing to exactly numArrows whose
    score (k summed over the sections k where Bob shot more arrows than Alice) is the largest possible;
    the validator finds that maximum by trying all 2^12 sets of sections to win (2212)."""
    num_arrows, alice = params
    if len(alice) != 12:
        raise ValueError(f"aliceArrows must hold 12 counts, got {len(alice)}")
    why = _int_list(got)
    if why:
        return why
    if len(got) != 12:
        return f"got {_short(got)}: {len(got)} counts, want 12 (one per section 0..11)"
    neg = [k for k, x in enumerate(got) if x < 0]
    if neg:
        return f"got {_short(got)}: section {neg[0]} has a negative count {got[neg[0]]}"
    if sum(got) != num_arrows:
        return f"got {_short(got)}: Bob shoots {sum(got)} arrows, want exactly numArrows = {num_arrows}"
    best = 0
    for mask in range(1 << 12):
        need = sum(alice[k] + 1 for k in range(12) if mask >> k & 1)
        if need <= num_arrows:
            best = max(best, sum(k for k in range(12) if mask >> k & 1))
    score = sum(k for k in range(12) if got[k] > alice[k])
    if score != best:
        return f"got {_short(got)}: Bob scores {score}, but {best} is possible"
    return None


def _v_condition_matrix(got, params, sigmas):
    """[k, rowConditions, colConditions]: a k x k matrix holding each of 1..k exactly once and 0
    everywhere else, in which every [above, below] of rowConditions has above in a strictly higher
    row than below and every [left, right] of colConditions has left in a strictly lower column than
    right; [] exactly when no such matrix exists, which the validator decides itself: the row graph and
    the column graph on 1..k must both be acyclic (2392)."""
    k, row_cond, col_cond = params
    nodes = range(1, k + 1)
    for what, conds in (("rowConditions", row_cond), ("colConditions", col_cond)):
        for pair in conds:
            if not (isinstance(pair, list) and len(pair) == 2 and all(1 <= v <= k for v in pair)):
                raise ValueError(f"{what} holds {pair!r}, want a pair of values in 1..{k}")
    cyclic = [what for what, conds in (("rowConditions", row_cond), ("colConditions", col_cond))
              if _topo_order(nodes, [tuple(c) for c in conds]) is None]
    if cyclic:
        return None if got == [] else f"got {_short(got)}, want [] ({' and '.join(cyclic)} hold a cycle)"
    if not (isinstance(got, list) and len(got) == k and all(_int_list(r) is None and len(r) == k for r in got)):
        return f"got {_short(got)}, want {k} rows of {k} integers"
    where = {}
    for r, row in enumerate(got):
        for c, v in enumerate(row):
            if v == 0:
                continue
            if not 1 <= v <= k:
                return f"got {_short(got)}: row {r}, column {c} holds {v}, want 0 or a value in 1..{k}"
            if v in where:
                return f"got {_short(got)}: {v} stands at {list(where[v])} and again at [{r}, {c}]"
            where[v] = (r, c)
    missing = [v for v in nodes if v not in where]
    if missing:
        return f"got {_short(got)}: {missing[0]} is missing"
    for a, b in row_cond:
        if where[a][0] >= where[b][0]:
            return (f"got {_short(got)}: {a} (row {where[a][0]}) must be in a row above {b} "
                    f"(row {where[b][0]})")
    for a, b in col_cond:
        if where[a][1] >= where[b][1]:
            return (f"got {_short(got)}: {a} (column {where[a][1]}) must be in a column left of {b} "
                    f"(column {where[b][1]})")
    return None


def _v_distinct_rows(got, params, sigmas):
    """[nums]: a list of rows of integers, each row free of repeated values, that together use exactly
    the multiset nums, in as few rows as possible: the highest count of any value (2610)."""
    (nums,) = params
    from collections import Counter
    if not (isinstance(got, list) and all(_int_list(r) is None for r in got)):
        return f"got {_short(got)}, want a list of rows of integers"
    for i, row in enumerate(got):
        if len(set(row)) != len(row):
            dup = next(x for x in row if row.count(x) > 1)
            return f"got {_short(got)}: row {i} holds {dup} more than once"
    used = Counter(x for row in got for x in row)
    want = Counter(nums)
    if used != want:
        missing = want - used
        extra = used - want
        parts = []
        if missing:
            parts.append("missing " + ", ".join(f"{v} x{m}" for v, m in sorted(missing.items())))
        if extra:
            parts.append("extra " + ", ".join(f"{v} x{m}" for v, m in sorted(extra.items())))
        return f"got {_short(got)}: the rows do not hold exactly nums ({'; '.join(parts)})"
    best = max(want.values()) if want else 0
    if len(got) != best:
        return f"got {_short(got)}: {len(got)} rows, but {best} (the highest count of a value) is the minimum"
    return None


def _shortest_dist(n, weighted, source, destination):
    """Dijkstra on an undirected graph given as [(a, b, w)]; the distance source -> destination,
    or None when destination cannot be reached."""
    import heapq
    adj = [[] for _ in range(n)]
    for a, b, w in weighted:
        adj[a].append((b, w))
        adj[b].append((a, w))
    dist = [None] * n
    dist[source] = 0
    heap = [(0, source)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        if u == destination:
            return d
        for v, w in adj[u]:
            nd = d + w
            if dist[v] is None or nd < dist[v]:
                dist[v] = nd
                heapq.heappush(heap, (nd, v))
    return None


def _v_modified_edges(got, params, sigmas):
    """[n, edges, source, destination, target]: every edge of edges exactly once (in any order, each
    as [a, b, w] or [b, a, w]), a positive weight unchanged, a weight -1 replaced by an integer in
    1..2 * 10^9, such that the shortest distance from source to destination is exactly target; []
    exactly when that is impossible, which the validator decides itself: it is possible if and only if
    the distance without the -1 edges is not below target (or there is no path) and the distance with
    every -1 edge set to 1 is not above target (2699)."""
    n, edges, source, destination, target = params
    cap = 2 * 10 ** 9
    fixed = [(a, b, w) for a, b, w in edges if w != -1]
    low = _shortest_dist(n, [(a, b, 1 if w == -1 else w) for a, b, w in edges], source, destination)
    high = _shortest_dist(n, fixed, source, destination)
    if low is None or low > target or (high is not None and high < target):
        why = (f"even with every -1 edge at 1 the distance is {low}" if low is None or low > target
               else f"the fixed edges alone already give distance {high}")
        return None if got == [] else f"got {_short(got)}, want []: no assignment reaches {target} ({why})"
    if got == []:
        return (f"got [], but an assignment exists (distance {low} with every -1 edge at 1, "
                f"{'no path' if high is None else high} without them; target {target})")
    if not (isinstance(got, list) and all(_int_list(e) is None and len(e) == 3 for e in got)):
        return f"got {_short(got)}, want a list of edges [a, b, w]"
    original = {frozenset((a, b)): w for a, b, w in edges}
    seen = set()
    for e in got:
        a, b, w = e
        key = frozenset((a, b))
        if key not in original:
            return f"got {_short(got)}: edge {e} is not an edge of the graph"
        if key in seen:
            return f"got {_short(got)}: the edge between {a} and {b} appears twice"
        seen.add(key)
        w0 = original[key]
        if w0 != -1 and w != w0:
            return f"got {_short(got)}: edge {e} had weight {w0}, which must not change"
        if w0 == -1 and not 1 <= w <= cap:
            return f"got {_short(got)}: edge {e} had weight -1, want a new weight in 1..{cap}"
    if len(seen) != len(original):
        a, b = next(tuple(k) for k in original if k not in seen)
        return f"got {_short(got)}: the edge between {a} and {b} is missing"
    d = _shortest_dist(n, [tuple(e) for e in got], source, destination)
    if d != target:
        return f"got {_short(got)}: the shortest distance from {source} to {destination} is {d}, want {target}"
    return None


def _v_good_subset(got, params, sigmas):
    """[grid]: a non-empty strictly increasing list of row indexes of the 0/1 grid whose column sums
    are each at most floor(size / 2); [] exactly when no such subset exists, which the validator
    decides with the fact that (for at most 5 columns) one exists if and only if some row is all
    zeros or two rows share no 1 (2732)."""
    (grid,) = params
    if not grid or len(grid[0]) > 5:
        raise ValueError("grid must have at least one row and at most 5 columns")
    masks = {sum(bit << j for j, bit in enumerate(row)) for row in grid}
    exists = 0 in masks or any(a & b == 0 for a in masks for b in masks if a != b)
    why = _int_list(got)
    if why:
        return why
    if not exists:
        return None if got == [] else f"got {_short(got)}, want []: no row is all zeros and every two rows share a 1"
    if not got:
        return "got [], but a good subset exists (an all-zero row or two rows sharing no 1)"
    for i, r in enumerate(got):
        if not 0 <= r < len(grid):
            return f"got {_short(got)}: {r} is not a row index (0..{len(grid) - 1})"
        if i and r <= got[i - 1]:
            return f"got {_short(got)}: indexes must be strictly increasing, but {r} follows {got[i - 1]}"
    half = len(got) // 2
    for j in range(len(grid[0])):
        s = sum(grid[r][j] for r in got)
        if s > half:
            return f"got {_short(got)}: column {j} sums to {s}, more than floor({len(got)} / 2) = {half}"
    return None


def _word_indices(got, words):
    """Indexes of the words of got in words (distinct strings), strictly increasing; (indexes, None)
    or (None, reason)."""
    if len(set(words)) != len(words):
        raise ValueError("words must be distinct strings")
    if not (isinstance(got, list) and all(isinstance(w, str) for w in got)):
        return None, f"got {_short(got)}, want a list of strings"
    pos = {w: i for i, w in enumerate(words)}
    idx = []
    for w in got:
        if w not in pos:
            return None, f"got {_short(got)}: {w!r} is not one of the words"
        if idx and pos[w] <= idx[-1]:
            return None, (f"got {_short(got)}: {w!r} (index {pos[w]}) does not come after "
                          f"{words[idx[-1]]!r} (index {idx[-1]}), so this is not a subsequence")
        idx.append(pos[w])
    return idx, None


def _v_unequal_groups(got, params, sigmas):
    """[words, groups]: a subsequence of the distinct words (original order) in which every two
    neighbours have different groups, as long as possible: the number of runs of equal neighbouring
    groups, since one word per run is the best any subsequence can do (2900)."""
    words, groups = params
    if len(words) != len(groups):
        raise ValueError("words and groups must have the same length")
    idx, why = _word_indices(got, words)
    if why:
        return why
    for a, b in zip(idx, idx[1:]):
        if groups[a] == groups[b]:
            return f"got {_short(got)}: {words[a]!r} and {words[b]!r} are neighbours but both in group {groups[a]}"
    best = sum(1 for i in range(len(groups)) if i == 0 or groups[i] != groups[i - 1])
    if len(idx) != best:
        return f"got {_short(got)}: {len(idx)} words, but the longest such subsequence has {best}"
    return None


def _hamming_one(a, b):
    return len(a) == len(b) and sum(x != y for x, y in zip(a, b)) == 1


def _v_hamming_groups(got, params, sigmas):
    """[words, groups]: a subsequence of the distinct words (original order) in which every two
    neighbours have equal length, Hamming distance exactly 1 and different groups, as long as
    possible; the maximum comes from an O(n^2) DP over the last word taken (2901)."""
    words, groups = params
    if len(words) != len(groups):
        raise ValueError("words and groups must have the same length")
    idx, why = _word_indices(got, words)
    if why:
        return why
    for a, b in zip(idx, idx[1:]):
        if groups[a] == groups[b]:
            return f"got {_short(got)}: {words[a]!r} and {words[b]!r} are neighbours but both in group {groups[a]}"
        if not _hamming_one(words[a], words[b]):
            return (f"got {_short(got)}: neighbours {words[a]!r} and {words[b]!r} do not have equal length "
                    f"and Hamming distance 1")
    n = len(words)
    dp = [1] * n
    for i in range(n):
        for j in range(i):
            if groups[i] != groups[j] and dp[j] + 1 > dp[i] and _hamming_one(words[i], words[j]):
                dp[i] = dp[j] + 1
    best = max(dp, default=0)
    if len(idx) != best:
        return f"got {_short(got)}: {len(idx)} words, but the longest such subsequence has {best}"
    return None


def _v_index_value_gap(got, params, sigmas):
    """[nums, indexDifference, valueDifference]: a pair [i, j] of indexes with |i - j| >=
    indexDifference and |nums[i] - nums[j]| >= valueDifference; [-1, -1] exactly when no such pair
    exists, which the validator decides in O(n) with the running min and max of nums[0..j - d]
    (2903, 2905)."""
    nums, d, v = params
    why = _int_list(got, "a pair [i, j] of integers")
    if why or len(got) != 2:
        return why or f"got {_short(got)}, want a pair [i, j]"
    exists = False
    lo = hi = None
    for j in range(d, len(nums)):
        x = nums[j - d]
        lo = x if lo is None else min(lo, x)
        hi = x if hi is None else max(hi, x)
        if abs(nums[j] - lo) >= v or abs(nums[j] - hi) >= v:
            exists = True
            break
    if got == [-1, -1]:
        return None if not exists else "got [-1, -1], but a valid pair of indexes exists"
    if not exists:
        return f"got {_short(got)}, want [-1, -1]: no pair of indexes meets both differences"
    i, j = got
    n = len(nums)
    if not (0 <= i < n and 0 <= j < n):
        return f"got {_short(got)}: indexes must be in 0..{n - 1}"
    if abs(i - j) < d:
        return f"got {_short(got)}: |i - j| = {abs(i - j)}, less than indexDifference {d}"
    if abs(nums[i] - nums[j]) < v:
        return (f"got {_short(got)}: |nums[i] - nums[j]| = |{nums[i]} - {nums[j]}| = "
                f"{abs(nums[i] - nums[j])}, less than valueDifference {v}")
    return None


def _v_triple_groups(got, params, sigmas):
    """[nums, k]: a list of groups of 3 integers that together hold exactly the multiset nums, every
    group's max - min at most k (groups and their inner order free); [] exactly when no such
    division exists, which the sorted greedy (consecutive triples of the sorted values) decides
    exactly (2966)."""
    nums, k = params
    if len(nums) % 3:
        raise ValueError("len(nums) must be a multiple of 3")
    s = sorted(nums)
    exists = all(s[i + 2] - s[i] <= k for i in range(0, len(s), 3))
    if not (isinstance(got, list) and all(_int_list(g) is None for g in got)):
        return f"got {_short(got)}, want a list of groups of integers"
    if got == [] and nums:
        return None if not exists else "got [], but a division into groups of 3 exists"
    if not exists:
        return f"got {_short(got)}, want []: the sorted triples already break the limit k = {k}"
    from collections import Counter
    for g in got:
        if len(g) != 3:
            return f"got {_short(got)}: group {_short(g)} does not hold exactly 3 values"
        if max(g) - min(g) > k:
            return f"got {_short(got)}: group {_short(g)} spans {max(g) - min(g)}, more than k = {k}"
    have, want = Counter(x for g in got for x in g), Counter(nums)
    if have != want:
        x = min(y for y in set(have) | set(want) if have[y] != want[y])
        return f"got {_short(got)}: the groups hold {x} {have[x]} time(s), but nums holds it {want[x]} time(s)"
    return None


def _v_round_robin(got, params, sigmas):
    """[n]: a list of n*(n-1) matches [home, away] holding every ordered pair of different teams
    in 0..n-1 exactly once, with no team playing on two consecutive days; [] exactly when n < 5
    (for n <= 4 two consecutive matches would need 4 distinct teams each time, which runs out of
    pairs; from n = 5 a schedule exists) (3680)."""
    (n,) = params
    if not (isinstance(got, list) and all(_int_list(g) is None for g in got)):
        return f"got {_short(got)}, want a list of [home, away] pairs"
    if n < 5:
        return None if got == [] else f"got {_short(got)}, want [] (no schedule exists for n = {n})"
    if len(got) != n * (n - 1):
        return f"got {len(got)} matches, want n*(n-1) = {n * (n - 1)}"
    seen = set()
    for d, g in enumerate(got):
        if len(g) != 2 or g[0] == g[1] or not all(0 <= t < n for t in g):
            return f"day {d}: {_short(g)} is not a match between two different teams in 0..{n - 1}"
        if tuple(g) in seen:
            return f"day {d}: match {_short(g)} is played twice"
        seen.add(tuple(g))
        if d and set(g) & set(got[d - 1]):
            return f"day {d}: {_short(g)} shares a team with day {d - 1}'s {_short(got[d - 1])}"
    return None


def _v_grid_paths(got, params, sigmas):
    """[m, n, k]: m strings of length n over '.' and '#' whose number of right/down paths of '.'
    cells from (0, 0) to (m-1, n-1) is exactly k; [] exactly when no grid has k paths. A 1-wide grid
    has at most one path; otherwise every k from 1 to C(m+n-2, m-1) is reachable for the small k
    these problems use (k <= 4, checked exhaustively up to 4 x 4) (3963, 3988)."""
    m, n, k = params
    from math import comb
    exists = k == 1 if min(m, n) == 1 else 1 <= k <= comb(m + n - 2, m - 1)
    if not (isinstance(got, list) and all(isinstance(r, str) for r in got)):
        return f"got {_short(got)}, want a list of strings"
    if got == []:
        return None if not exists else f"got [], but a {m} x {n} grid with {k} paths exists"
    if not exists:
        return f"got {_short(got)}, want []: no {m} x {n} grid has exactly {k} paths"
    if len(got) != m or any(len(r) != n or set(r) - {'.', '#'} for r in got):
        return f"got {_short(got)}, want {m} strings of length {n} over '.' and '#'"
    ways = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            if got[i][j] == '.':
                ways[i][j] = 1 if i == j == 0 else (ways[i - 1][j] if i else 0) + (ways[i][j - 1] if j else 0)
    if ways[m - 1][n - 1] != k:
        return f"got {_short(got)}: it has {ways[m - 1][n - 1]} paths, want {k}"
    return None


def _v_no_prefix_sum(got, params, sigmas):
    """[nums, k]: a permutation of nums in which no prefix sum equals k; [] exactly when none exists,
    which happens only when the full sum is k or all values are equal and k is reached on the way
    (checked by brute force on random small cases) (4132)."""
    nums, k = params
    from collections import Counter
    exists = sum(nums) != k
    if exists and nums and all(v == nums[0] for v in nums) and nums[0] and k % nums[0] == 0 \
            and 0 < k // nums[0] <= len(nums):
        exists = False
    if not isinstance(got, list):
        return f"got {_short(got)}, want a list"
    if got == [] and nums:
        return None if not exists else f"got [], but a rearrangement with no prefix sum {k} exists"
    if not exists:
        return f"got {_short(got)}, want []: every rearrangement reaches prefix sum {k}"
    if Counter(got) != Counter(nums):
        return f"got {_short(got)}, which is not a rearrangement of nums"
    s = 0
    for i, v in enumerate(got):
        s += v
        if s == k:
            return f"got {_short(got)}: the prefix ending at index {i} sums to {k}"
    return None


VALIDATORS = {  # name -> (function, number of params)
    "deBruijn": (_v_de_bruijn, 2),
    "noAdjacentEqual": (_v_no_adjacent_equal, 1),
    "respectsOrder": (_v_respects_order, 2),
    "uniformInts": (_v_uniform_ints, 3),
    "fibonacciSplit": (_v_fibonacci_split, 1),
    "maxAdvantage": (_v_max_advantage, 2),
    "treeOrders": (_v_tree_orders, 2),
    "parityFirst": (_v_parity_first, 1),
    "parityByIndex": (_v_parity_by_index, 1),
    "beautifulArray": (_v_beautiful_array, 1),
    "stampSequence": (_v_stamp_sequence, 2),
    "diStringMatch": (_v_di_string_match, 1),
    "shortestSuperstring": (_v_shortest_superstring, 1),
    "pancakeFlips": (_v_pancake_flips, 1),
    "flipMatchVoyage": (_v_flip_match_voyage, 2),
    "noTripleRun": (_v_no_triple_run, 2),
    "cellsByDistance": (_v_cells_by_distance, 4),
    "gardenColors": (_v_garden_colors, 2),
    "noAdjacentEqualList": (_v_no_adjacent_equal_list, 1),
    "shortestSupersequence": (_v_shortest_supersequence, 2),
    "splitParentheses": (_v_split_parentheses, 1),
    "alphabetBoardPath": (_v_alphabet_board_path, 1),
    "zeroSumRemoval": (_v_zero_sum_removal, 1),
    "groupedTopoOrder": (_v_grouped_topo_order, 4),
    "grayCycle": (_v_gray_cycle, 2),
    "twoRowMatrix": (_v_two_row_matrix, 3),
    "matrixWithSums": (_v_matrix_with_sums, 2),
    "sizedGroups": (_v_sized_groups, 1),
    "zeroSumDistinct": (_v_zero_sum_distinct, 1),
    "noZeroPair": (_v_no_zero_pair, 1),
    "oddCounts": (_v_odd_counts, 1),
    "balancedBST": (_v_balanced_bst, 1),
    "happyString": (_v_happy_string, 3),
    "letterDigitAlternate": (_v_letter_digit_alternate, 1),
    "floodPlan": (_v_flood_plan, 1),
    "fillQuestionMarks": (_v_fill_question_marks, 1),
    "peakCell": (_v_peak_cell, 1),
    "noAverageNeighbor": (_v_no_average_neighbor, 1),
    "missingBinaryString": (_v_missing_binary_string, 1),
    "subsetSumsArray": (_v_subset_sums_array, 2),
    "missingRolls": (_v_missing_rolls, 3),
    "validArrangement": (_v_valid_arrangement, 1),
    "maxSumSubsequence": (_v_max_sum_subsequence, 2),
    "recoveredArray": (_v_recovered_array, 1),
    "maxEvenSplit": (_v_max_even_split, 1),
    "archeryPlan": (_v_archery_plan, 2),
    "conditionMatrix": (_v_condition_matrix, 3),
    "distinctRows": (_v_distinct_rows, 1),
    "modifiedEdges": (_v_modified_edges, 5),
    "goodSubset": (_v_good_subset, 1),
    "unequalGroups": (_v_unequal_groups, 2),
    "hammingGroups": (_v_hamming_groups, 2),
    "indexValueGap": (_v_index_value_gap, 3),
    "tripleGroups": (_v_triple_groups, 2),
    "roundRobinSchedule": (_v_round_robin, 1),
    "gridPaths": (_v_grid_paths, 3),
    "noPrefixSum": (_v_no_prefix_sum, 2),
}


def _named_check(got, chk):
    """{"$check": [name, *params]}: a mistake in the check itself fails the case with a reason
    that says so (it never stops the run)."""
    spec = chk["$check"]
    if not (isinstance(spec, list) and spec and isinstance(spec[0], str)):
        return 'bad check in tests.json: write {"$check": [name, ...params]}'
    name, params = spec[0], spec[1:]
    if name not in VALIDATORS:
        return f"bad check in tests.json: unknown validator {name!r} (known: {', '.join(sorted(VALIDATORS))})"
    fn, arity = VALIDATORS[name]
    if len(params) != arity:
        return f"bad check in tests.json: {name} takes {arity} params, got {len(params)}"
    try:
        why = fn(got, params, chk.get("sigmas", DEFAULT_SIGMAS))
    except (ValueError, TypeError) as e:
        return f"bad check in tests.json: {name}: {e}"
    return None if why is None else f"$check {name}: {why}"


def _check(got, chk, tol):
    """Judge one value against a check object; None when accepted, else a reason."""
    if "$check" in chk:
        return _named_check(got, chk)
    if "$inCircle" in chk:
        if _circle_offset(got, chk["$inCircle"]) is not None:
            return None
        return f"got {_short(got)}, want a point [x, y] inside the circle [radius, x, y] = {_short(chk['$inCircle'])}"
    if "$inRects" in chk:
        if _rect_of(got, chk["$inRects"]) is not None:
            return None
        return f"got {_short(got)}, want an integer point [x, y] inside one of the rectangles {_short(chk['$inRects'])}"
    if "$oneOf" in chk:
        if any(_eq(got, e, tol) for e in chk["$oneOf"]):
            return None
        return f"got {_short(got)}, want one of {_short(chk['$oneOf'])}"
    if "$permutationOf" in chk:
        want = chk["$permutationOf"]
        if isinstance(got, list) and _eq(sorted(got, key=_key), sorted(want, key=_key)):
            return None
        return f"got {_short(got)}, want a permutation of {_short(want)}"
    # distribution checks judge the histogram [[value, times], ...] that a $sample op returns
    if not (isinstance(got, list) and all(isinstance(p, list) and len(p) == 2 for p in got)):
        return f"distribution checks need a $sample result, got {_short(got)}"
    if any(k in chk for k in REGION_CHECKS):
        dist, cell_of = _region_cells(chk)
    else:
        dist = _distribution(chk)

        def cell_of(v):
            return _key(v) if _key(v) in dist else None
    counts = {}
    n = sum(c for _, c in got)
    for v, c in got:
        k = cell_of(v)
        if k is None:
            return f"sampled {_short(v)} ({c} of {n} times), which is never a valid result"
        counts[k] = counts.get(k, 0) + c
    sigmas = chk.get("sigmas", DEFAULT_SIGMAS)
    for k, (v, p) in dist.items():
        c = counts.get(k, 0)
        mean = n * p
        sd = (n * p * (1 - p)) ** 0.5
        if abs(c - mean) > sigmas * sd + 1e-9:
            return (f"{k} came {c} of {n} times, expected about {mean:.0f} "
                    f"(more than {sigmas} standard deviations off: not the required distribution)")
    return None


def _why(got, exp, tol):
    """Compare got with an expected value that may contain check objects at any depth."""
    if _is_check(exp):
        return _check(got, exp, tol)
    if isinstance(exp, list) and isinstance(got, list) and len(exp) == len(got) and any(
            _is_check(e) or isinstance(e, list) for e in exp):
        for i, (g, e) in enumerate(zip(got, exp)):
            why = _why(g, e, tol)
            if why is not None:
                return f"item {i}: {why}" if why else ""  # "": plain mismatch, judge shows got/want
        return None
    return None if _eq(got, exp, tol) else ""


def _short(v):
    shown = json.dumps(v)
    return shown if len(shown) < 200 else shown[:200] + "..."


def judge(spec, tc, res):
    """Return None when the result is accepted, else a short reason."""
    if "error" in res:
        return res["error"]
    j = spec.get("judge") or {"mode": "exact"}
    mode = j.get("mode", "exact")
    expected = tc.get("accept", [tc.get("output")])
    tol = 1e-5 if mode == "float" else None
    if mode == "inplace":
        got = res["args"][j.get("arg", 0)]
    elif mode == "k_prefix":
        k = res["ret"]
        if not isinstance(k, int):
            return f"expected an int k, got {k!r}"
        got = res["args"][j.get("arg", 0)][:k]
        if j.get("sorted"):
            got = sorted(got, key=_key)
            expected = [sorted(e, key=_key) for e in expected]
    else:
        got = res["ret"]
    if mode == "unordered":
        if not isinstance(got, list):
            return f"expected a list, got {got!r}"
        got = sorted(got, key=_key)
        expected = [sorted(e, key=_key) for e in expected]
    elif mode == "unordered_nested":
        if not isinstance(got, list):
            return f"expected a list, got {got!r}"
        got = _deep_sort(got)
        expected = [_deep_sort(e) for e in expected]
    reasons = [_why(got, e, tol) for e in expected]
    if any(r is None for r in reasons):
        return None
    if len(expected) == 1 and reasons[0]:
        return reasons[0]
    shown = json.dumps(got)
    shown = shown if len(shown) < 200 else shown[:200] + "..."
    want = json.dumps(expected[0] if len(expected) == 1 else expected)
    want = want if len(want) < 200 else want[:200] + "..."
    return f"got {shown}, want {want}"


# ---------------------------------------------------------------- language drivers
def _run(cmd, timeout, cwd=ROOT):
    try:
        p = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout)
        return p.returncode, p.stdout, p.stderr
    except subprocess.TimeoutExpired:
        return -1, "", f"timed out after {timeout}s"


def _chunked_worker(items, cmd_prefix, timeout):
    report = {}
    for start in range(0, len(items), CHUNK):
        chunk = items[start:start + CHUNK]
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
            json.dump(chunk, f)
        code, out, err = _run(cmd_prefix + [f.name], timeout)
        os.unlink(f.name)
        try:
            report.update(json.loads(out))
        except ValueError:
            for it in chunk:
                report[it["key"]] = {"error": (err or out or f"exit {code}").strip()[-400:]}
    return report


def run_py(problems):
    items = [{"key": p, "file": os.path.join(ROOT, p, FILES["py"]), "tests": os.path.join(ROOT, p, "tests.json")}
             for p in problems]
    return _chunked_worker(items, [sys.executable, os.path.abspath(__file__), "--py-worker"], 300)


def run_js(problems):
    items = [{"key": p, "file": os.path.join(ROOT, p, FILES["js"]), "tests": os.path.join(ROOT, p, "tests.json")}
             for p in problems]
    return _chunked_worker(items, ["node", os.path.join(TOOLS, "js", "runner.js")], 300)


def run_ts(problems):
    out_dir = os.path.join(BUILD, "ts")
    shutil.rmtree(out_dir, ignore_errors=True)
    tsc = shutil.which("tsc") or "tsc"
    code, out, err = _run([tsc, "-p", os.path.join(TOOLS, "ts", "tsconfig.json")], 600)
    compile_errors = {}
    for line in (out + err).splitlines():
        m = re.match(r"^(?:\.\./\.\./)?((?:easy|medium|hard)/[^/]+)/solution\.ts\(\d+,\d+\): error (.*)$", line.strip())
        if m:
            compile_errors.setdefault(m.group(1), m.group(0))
        elif "error TS" in line and not compile_errors.get("_global"):
            compile_errors["_global"] = line.strip()
    report = {}
    runnable = []
    for p in problems:
        if p in compile_errors:
            report[p] = {"error": "tsc: " + compile_errors[p]}
        else:
            runnable.append({"key": p, "file": os.path.join(out_dir, p, "solution.js"),
                             "tests": os.path.join(ROOT, p, "tests.json")})
    report.update(_chunked_worker(runnable, ["node", os.path.join(TOOLS, "js", "runner.js")], 300))
    return report


USING_RE = re.compile(r"^\s*using\s+(static\s+)?[\w.]+\s*;\s*$")


def _cs_ns(problem):
    return "LC.P" + re.sub(r"\W", "_", os.path.basename(problem))


def run_cs(problems):
    gen = os.path.join(BUILD, "cs", "gen")
    shutil.rmtree(gen, ignore_errors=True)
    os.makedirs(gen, exist_ok=True)
    gen_files = {}
    for p in problems:
        src = open(os.path.join(ROOT, p, FILES["cs"]), encoding="utf-8").read().splitlines()
        usings = [l for l in src if USING_RE.match(l)]
        body = [l for l in src if not USING_RE.match(l)]
        name = re.sub(r"\W", "_", p) + ".cs"
        with open(os.path.join(gen, name), "w", encoding="utf-8") as f:
            f.write("\n".join(usings) + f"\nnamespace {_cs_ns(p)}\n{{\n" + "\n".join(body) + "\n}\n")
        gen_files[name] = p
    report = {}
    proj = os.path.join(TOOLS, "cs", "Harness.csproj")
    for _attempt in range(3):
        code, out, err = _run(["dotnet", "build", proj, "-c", "Release", "-nologo", "-v", "q", "-clp:NoSummary"], 900)
        if code == 0:
            break
        bad = set()
        for line in (out + err).splitlines():
            m = re.search(r"gen/([^/(]+\.cs)\(\d+,\d+\): error (.*?)(?: \[|$)", line)
            if m and m.group(1) in gen_files:
                p = gen_files[m.group(1)]
                bad.add(m.group(1))
                report.setdefault(p, {"error": "csc: " + m.group(2).strip()})
        if not bad:
            msg = (out + err).strip()[-600:]
            return {p: {"error": "C# build failed: " + msg} for p in problems if p not in report} | report
        for name in bad:
            os.unlink(os.path.join(gen, name))
            del gen_files[name]
    else:
        return {p: report.get(p, {"error": "C# build failed"}) for p in problems}
    dll = os.path.join(BUILD, "cs", "bin", "Release", "net8.0", "Harness.dll")
    items = [{"key": p, "ns": _cs_ns(p), "tests": os.path.join(ROOT, p, "tests.json")}
             for p in problems if p not in report]
    report.update(_chunked_worker(items, ["dotnet", dll], 300))
    return report


DRIVERS = {"py": run_py, "js": run_js, "ts": run_ts, "cs": run_cs}


# ---------------------------------------------------------------- main
def discover(paths):
    found = []
    targets = paths or list(DIFFICULTIES)
    for t in targets:
        t = os.path.relpath(os.path.abspath(t), ROOT)
        full = os.path.join(ROOT, t)
        if os.path.isfile(os.path.join(full, "tests.json")) or os.path.isfile(os.path.join(full, "meta.json")):
            found.append(t)
        elif os.path.isdir(full):
            for d in sorted(os.listdir(full)):
                if os.path.isdir(os.path.join(full, d)) and re.match(r"^\d{4}-", d):
                    found.append(os.path.join(t, d))
    return sorted(set(found), key=lambda p: os.path.basename(p))


def main():
    if len(sys.argv) == 3 and sys.argv[1] == "--py-worker":
        py_worker(sys.argv[2])
        return 0
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("paths", nargs="*", help="problem folders or difficulty folders (default: all)")
    ap.add_argument("--lang", default=",".join(LANGS), help="comma list of py,js,ts,cs")
    ap.add_argument("--quiet", action="store_true", help="only print failures and the summary")
    a = ap.parse_args()
    langs = [l for l in a.lang.split(",") if l]
    problems = discover(a.paths)
    if not problems:
        print("no problems found")
        return 1

    failures = {}
    ready = []
    for p in problems:
        missing = [f for f in REQUIRED if not os.path.isfile(os.path.join(ROOT, p, f))]
        if missing:
            failures.setdefault(p, []).append(f"missing files: {', '.join(missing)}")
        else:
            ready.append(p)

    specs = {}
    for p in list(ready):
        try:
            specs[p] = json.load(open(os.path.join(ROOT, p, "tests.json")))
            if not specs[p].get("cases"):
                raise ValueError("no cases")
        except Exception as e:  # noqa: BLE001
            failures.setdefault(p, []).append(f"bad tests.json: {e}")
            ready.remove(p)

    totals = {l: [0, 0] for l in langs}
    for lang in langs:
        report = DRIVERS[lang](ready)
        for p in ready:
            r = report.get(p, {"error": "no result"})
            totals[lang][1] += 1
            if "error" in r:
                failures.setdefault(p, []).append(f"[{lang}] {r['error']}")
                continue
            bad = []
            for i, (tc, res) in enumerate(zip(specs[p]["cases"], r["results"])):
                why = judge(specs[p], tc, res)
                if why:
                    bad.append(f"case {i + 1}: {why}")
            if len(r["results"]) != len(specs[p]["cases"]):
                bad.append("result count mismatch")
            if bad:
                failures.setdefault(p, []).append(f"[{lang}] " + "; ".join(bad[:3]))
            else:
                totals[lang][0] += 1

    for p in problems:
        if p in failures:
            print(f"FAIL {p}")
            for f in failures[p]:
                print(f"     {f}")
        elif not a.quiet:
            print(f"ok   {p} ({sum(len(specs[p]['cases']) for _ in [0])} cases)")
    print()
    print(f"{len(problems)} problems, {len(problems) - len(failures)} fully passing")
    for l in langs:
        print(f"  {l}: {totals[l][0]}/{totals[l][1]} passing")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
