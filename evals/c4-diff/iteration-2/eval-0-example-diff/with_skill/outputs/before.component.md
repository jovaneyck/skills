# Component Diagram (before)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component Diagram (before) — feat: add example order-processing codebase and c4-diff skill (08da9df)

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(notificationService, "NotificationService", "TS", "Sends order notifications")
  }

  Rel(orderController, orderService, "calls", "placeOrder(order)")
  Rel(orderService, paymentGateway, "charges via", "charge(order)")
  Rel(orderService, orderRepository, "persists via", "save(order)")
  Rel(orderService, notificationService, "notifies via", "notify(order)")
```

## Evidence
- `OrderController` — `example/src/orderController.ts`; injects `OrderService`, calls `this.service.placeOrder(order)`.
- `OrderService` — `example/src/orderService.ts`; constructor injects `OrderRepository`, `PaymentGateway`, `NotificationService`.
- `OrderRepository` — `example/src/orderRepository.ts`; `save(order)` persistence.
- `PaymentGateway` — `example/src/paymentGateway.ts`; `charge(order)`.
- `NotificationService` — `example/src/notificationService.ts`; `notify(order)`, invoked from `OrderService.placeOrder`.
- `Order` excluded — pure data interface (`example/src/order.ts`), no behavior.

## Summary
At `08da9df`, `OrderController` delegates to `OrderService`, which orchestrates payment (`PaymentGateway`), persistence (`OrderRepository`), and notification (`NotificationService`).
