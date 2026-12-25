[Learning index](../../README.md) / Module 10

# Software testing

## Which inputs expose the wrong comparison?

Equivalence partitioning groups inputs with expected common behavior. Boundary analysis emphasizes values near transitions. For whole numbers from 1 through 10, try 0, 1, 2, 9, 10 and 11, plus a fraction.

### Order desk scenario

The implementation checks q < 10. A tester tries 5 and 12 and both outputs match the requirement.

**Which valid input still fails?**

<details>
<summary>Check your reasoning</summary>

10. Retest that defect after the fix, then run regression checks on the remaining boundaries and the fractional case.

</details>

[Open the lab instructions](../../labs/README.md)

---

[← Agile and Scrum](../09-agile-scrum/README.md) · [All topics](../../README.md) · [System design →](../11-system-design/README.md)
