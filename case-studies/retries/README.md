[Home](../../README.md) / System design

# The receipt that never arrived

A clerk submits order A7. The service saves it as order 108, but the connection closes before the clerk sees a receipt. The clerk retries.

```mermaid
sequenceDiagram
    participant C as Clerk
    participant S as Service
    participant D as Database
    C->>S: Submit A7
    S->>D: Save order and unique request reference
    D-->>S: Order 108 committed
    S--xC: Response lost
    C->>S: Retry A7
    S->>D: Read saved request and compare content
    D-->>S: Same request, order 108
    S-->>C: Existing receipt 108
```

## Acceptance checks

| Scenario | Expected result |
| --- | --- |
| Identical request repeated | One order and the same receipt |
| Same reference, different items | Reject the conflict and retain the original |
| Two concurrent requests | One committed order, with the other request resolving the duplicate |
| First transaction rolls back | A retry can create the order |

Store the request reference with the order under a uniqueness constraint scoped to the caller. A preliminary lookup alone can race. A separate dispatch worker also needs to handle duplicate work safely.

[Review the network lesson](../../modules/04-networks/README.md) · [Review system design](../../modules/11-system-design/README.md)
