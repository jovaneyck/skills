# Component Diagram (before)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)
**Head:** `03363a5` — feat: add inventory reservation, drop order notifications (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component (before) — 08da9df feat: add example order-processing codebase

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(notificationService, "NotificationService", "TS", "Sends order confirmations")
  }

  Rel(orderController, orderService, "calls", "placeOrder")
  Rel(orderService, paymentGateway, "charges via", "charge")
  Rel(orderService, orderRepository, "persists via", "save")
  Rel(orderService, notificationService, "notifies via", "notify")
```

## Evidence
- `OrderController` — `example/src/orderController.ts`; injects `OrderService`, calls `this.service.placeOrder(order)`.
- `OrderService` — `example/src/orderService.ts`; constructor injects `OrderRepository`, `PaymentGateway`, `NotificationService`; `placeOrder` calls `payment.charge`, `repository.save`, `notifications.notify`.
- `OrderRepository` — `example/src/orderRepository.ts`; persists orders.
- `PaymentGateway` — `example/src/paymentGateway.ts`; `charge(order)`.
- `NotificationService` — `example/src/notificationService.ts`; `notify(order)`.

The `Order` interface (`example/src/order.ts`) is a data/DTO type and is excluded from the component view.

## Summary
At `08da9df`, `OrderController` delegates to `OrderService`, which orchestrates payment (`PaymentGateway`), persistence (`OrderRepository`), and confirmation (`NotificationService`).
