[Learning index](../../README.md) / Module 06

# Algorithms

## Why must a binary search use sorted keys?

Each comparison eliminates the half that cannot contain the target. That inference depends on ordering. On a sorted array with constant-time indexing, binary search uses logarithmic comparisons. Sorting solely for one lookup may cost more than a scan.

### Order desk scenario

For IDs 101, 103, 108, 112, 115, 120, 125 the first midpoint is 112. Looking for 108 leaves the first three IDs.

**Which IDs are inspected next?**

<details>
<summary>Check your reasoning</summary>

103, then 108. Try a missing ID such as 124 in the search lab and watch the interval close.

</details>

[Open the lab instructions](../../labs/README.md)

---

[← Data structures](../05-data-structures/README.md) · [All topics](../../README.md) · [Software engineering →](../07-software-engineering/README.md)
