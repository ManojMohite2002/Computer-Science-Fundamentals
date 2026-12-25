[Home](../../README.md) · [Study guide](../../GUIDE.md)

# ACID and indexes

Atomicity keeps related writes together. Consistency preserves rules. Isolation controls concurrent observations. Durability protects committed results.

## Worked example

A reservation updates stock and inserts a line in one transaction. An index helps the lookup but adds maintenance to writes.

## Try it

Will an index alone prevent overselling?

<details><summary>Solution and interview takeaway</summary>

No. The update must enforce available stock under concurrency.

</details>
