# Example codebase

A tiny order-processing app used as a "poor man's eval" for the `c4-diff` skill.

- Initial commit: `OrderController → OrderService → { OrderRepository, PaymentGateway, NotificationService }`
- Follow-up commit exercises all three diff states: adds `InventoryService`, removes `NotificationService`, and changes `OrderService`'s dependency set.
