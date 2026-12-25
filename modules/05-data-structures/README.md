[Learning index](../../README.md) / Module 05

# Data structures

## Which collection should hold pending jobs?

A FIFO queue takes the oldest pending item first. A stack takes the newest item first. A map supports lookup by key, which is useful when an operator needs to retrieve order 108 without consuming it.

### Order desk scenario

Jobs A, B and C enter the queue. A worker removes one and then adds D.

**What remains, and what would a stack have removed?**

<details>
<summary>Check your reasoning</summary>

The queue contains B, C, D. A stack would have removed C. A queue alone does not guarantee that multiple workers finish in order.

</details>

[Practice interview questions](../../interview-preparation/README.md)

---

[← Computer networks](../04-networks/README.md) · [All topics](../../README.md) · [Algorithms →](../06-algorithms/README.md)
