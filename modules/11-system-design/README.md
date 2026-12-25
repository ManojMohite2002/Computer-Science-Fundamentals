[Learning index](../../README.md) / Module 11

# System design

## How can two workers avoid selling the last item twice?

A check followed by a separate update can race. A conditional write can combine both actions. For one item, decrement stock only if enough remains and inspect the affected row count. Keep the order and reservation in one transaction.

### Order desk scenario

Two orders each request the last unit. Both clients have seen stock equal to one.

**What should the second worker do if its conditional update affects zero rows?**

<details>
<summary>Check your reasoning</summary>

Stop and report that stock is unavailable. Do not confirm an order without a reservation. Treat a retry of an existing order separately.

</details>

[Practice interview questions](../../interview-preparation/README.md)

---

[← Software testing](../10-software-testing/README.md) · [All topics](../../README.md) · [Version control →](../12-version-control/README.md)
