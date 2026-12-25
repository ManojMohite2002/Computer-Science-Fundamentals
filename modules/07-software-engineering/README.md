[Learning index](../../README.md) / Module 07

# Software engineering

## Where should quantity validation live?

The UI can give fast feedback. The order service must enforce the business rule for every client. Keep one clearly documented rule and verify that both layers accept the same boundary cases.

### Order desk scenario

A web form allows quantities 1 through 10. A CSV importer also calls the service but skips the web form.

**Where should you test a quantity of 11?**

<details>
<summary>Check your reasoning</summary>

At the service boundary for every entry path, with a separate UI test for the feedback shown to a user.

</details>

[Practice interview questions](../../interview-preparation/README.md)

---

[← Algorithms](../06-algorithms/README.md) · [All topics](../../README.md) · [Software development life cycle →](../08-sdlc/README.md)
