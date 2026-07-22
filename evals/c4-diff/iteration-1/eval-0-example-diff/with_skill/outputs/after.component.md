# Component Diagram (after)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)
**Head:** `03363a5` — feat: add inventory reservation, drop order notifications (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component Diagram (after) — feat: add inventory reservation, drop order notifications (03363a5)

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(inventoryService, "InventoryService", "TS", "Reserves stock")
  }

  Rel(orderController, orderService, "calls")
  Rel(orderService, inventoryService, "reserves via")
  Rel(orderService, paymentGateway, "charges via")
  Rel(orderService, orderRepository, "persists via")
```

## Legend
🟢 added  🔴 removed  🟠 changed  ⚪ unchanged (context)

## Evidence
- `OrderController` — `example/src/orderController.ts`; injects `OrderService`, calls `this.service.placeOrder(order)`.
- `OrderService` — `example/src/orderService.ts`; constructor injects `OrderRepository`, `PaymentGateway`, `InventoryService`.
- `OrderService → InventoryService` — `this.inventory.reserve(order)` in `example/src/orderService.ts`.
- `OrderService → PaymentGateway` — `this.payment.charge(order)` in `example/src/orderService.ts`.
- `OrderService → OrderRepository` — `this.repository.save(order)` in `example/src/orderService.ts`.

## Summary
At `03363a5`, `OrderService` now reserves stock through the new `InventoryService` before charging payment and persisting, and no longer sends notifications. `OrderController`, `PaymentGateway`, and `OrderRepository` are unchanged.
