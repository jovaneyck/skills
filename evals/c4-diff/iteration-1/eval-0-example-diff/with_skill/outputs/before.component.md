# Component Diagram (before)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)
**Head:** `03363a5` — feat: add inventory reservation, drop order notifications (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component Diagram (before) — feat: add example order-processing codebase and c4-diff skill (08da9df)

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(notificationService, "NotificationService", "TS", "Sends confirmations")
  }

  Rel(orderController, orderService, "calls")
  Rel(orderService, orderRepository, "persists via")
  Rel(orderService, paymentGateway, "charges via")
  Rel(orderService, notificationService, "notifies via")
```

## Legend
🟢 added  🔴 removed  🟠 changed  ⚪ unchanged (context)

## Evidence
- `OrderController` — `example/src/orderController.ts`; injects `OrderService`, calls `this.service.placeOrder(order)`.
- `OrderService` — `example/src/orderService.ts`; constructor injects `OrderRepository`, `PaymentGateway`, `NotificationService`.
- `OrderService → OrderRepository` — `this.repository.save(order)` in `example/src/orderService.ts`.
- `OrderService → PaymentGateway` — `this.payment.charge(order)` in `example/src/orderService.ts`.
- `OrderService → NotificationService` — `this.notifications.notify(order)` in `example/src/orderService.ts`.

## Summary
At `08da9df`, `OrderController` drives `OrderService`, which orchestrates persistence (`OrderRepository`), payment (`PaymentGateway`), and confirmation notifications (`NotificationService`). There is no inventory concept yet.
