[Learning index](../../README.md) / Module 04

# Computer networks

## What does a request timeout tell the client?

DNS can resolve a service name to an address. An HTTP client sends a request and waits for a response. The application may commit the order before a network interruption prevents the response from arriving.

### Order desk scenario

The order service saves order 108. The browser times out before it gets a confirmation.

**Should the retry use a new order reference?**

<details>
<summary>Check your reasoning</summary>

Reuse the same request identifier with a service that enforces uniqueness and checks the payload. A fresh identifier could create a duplicate.

</details>

[Practice interview questions](../../interview-preparation/README.md)

---

[← Database management](../03-dbms/README.md) · [All topics](../../README.md) · [Data structures →](../05-data-structures/README.md)
