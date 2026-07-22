# Component Diagram (after)

**Base:** `08da9df` — feat: add example order-processing codebase and c4-diff skill (Jo Van Eyck, 2026-07-14)
**Head:** `03363a5` — feat: add inventory reservation, drop order notifications (Jo Van Eyck, 2026-07-14)

```mermaid
C4Component
  title Component (after) — 03363a5 feat: add inventory reservation, drop order notifications

  Container_Boundary(app, "Order Processing") {
    Component(orderController, "OrderController", "TS", "HTTP entry point")
    Component(orderService, "OrderService", "TS", "Orchestrates orders")
    Component(orderRepository, "OrderRepository", "TS", "Persistence")
    Component(paymentGateway, "PaymentGateway", "TS", "Charges cards")
    Component(inventoryService, "InventoryService", "TS", "Reserves stock")
  }

  Rel(orderController, orderService, "calls", "placeOrder")
  Rel(orderService, inventoryService, "reserves via", "reserve")
  Rel(orderService, paymentGateway, "charges via", "charge")
  Rel(orderService, orderRepository, "persists via", "save")
```

## Evidence
- `OrderController` — `example/src/orderController.ts`; injects `OrderService`, calls `this.service.placeOrder(order)`.
- `OrderService` — `example/src/orderService.ts`; constructor injects `OrderRepository`, `PaymentGateway`, `InventoryService`; `placeOrder` calls `inventory.reserve`, `payment.charge`, `repository.save`.
- `OrderRepository` — `example/src/orderRepository.ts`; persists orders.
- `PaymentGateway` — `example/src/paymentGateway.ts`; `charge(order)`.
- `InventoryService` — `example/src/inventoryService.ts`; `reserve(order)`.

The `Order` interface (`example/src/order.ts`) is a data/DTO type and is excluded from the component view.

## Summary
At `03363a5`, `OrderService` now reserves stock via a new `InventoryService` before charging and persisting; the `NotificationService` and its confirmation step are gone.
