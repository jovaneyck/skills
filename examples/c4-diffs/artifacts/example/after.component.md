# Component Diagram (after)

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

  Rel(orderController, orderService, "calls", "placeOrder(order)")
  Rel(orderService, inventoryService, "reserves via", "reserve(order)")
  Rel(orderService, paymentGateway, "charges via", "charge(order)")
  Rel(orderService, orderRepository, "persists via", "save(order)")
```

## Evidence
- `OrderController` — `example/src/orderController.ts`; injects `OrderService`, calls `this.service.placeOrder(order)`.
- `OrderService` — `example/src/orderService.ts`; constructor injects `OrderRepository`, `PaymentGateway`, `InventoryService`.
- `OrderRepository` — `example/src/orderRepository.ts`; `save(order)` persistence.
- `PaymentGateway` — `example/src/paymentGateway.ts`; `charge(order)`.
- `InventoryService` — `example/src/inventoryService.ts`; `reserve(order)`, invoked from `OrderService.placeOrder`.
- `Order` excluded — pure data interface (`example/src/order.ts`), no behavior.

## Summary
At `03363a5`, `OrderService` reserves stock via `InventoryService` before charging (`PaymentGateway`) and persisting (`OrderRepository`); notifications are gone.
