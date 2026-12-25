[Learning index](../../README.md) / Module 03

# Database management

## What prevents an order line from losing its parent?

A primary key identifies an order. Each line stores the order ID as a foreign key. With enforcement enabled, inserting a line for a missing order fails. A transaction groups related writes so a failed line can trigger a rollback of the order.

### Order desk scenario

An order has two products and two payments. Joining both child tables directly to the order can produce four rows.

**How can a report avoid duplicating the amount paid?**

<details>
<summary>Check your reasoning</summary>

Group each child table by order ID first. Join those two summaries to the order.

</details>

[Practice interview questions](../../interview-preparation/README.md)

---

[← Operating systems](../02-operating-systems/README.md) · [All topics](../../README.md) · [Computer networks →](../04-networks/README.md)
