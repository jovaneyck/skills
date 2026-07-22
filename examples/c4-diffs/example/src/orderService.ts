import { Order } from "./order";
import { OrderRepository } from "./orderRepository";
import { PaymentGateway } from "./paymentGateway";
import { InventoryService } from "./inventoryService";

export class OrderService {
    constructor(
        private readonly repository: OrderRepository,
        private readonly payment: PaymentGateway,
        private readonly inventory: InventoryService
    ) { }

    placeOrder(order: Order): boolean {
        if (!this.inventory.reserve(order)) {
            return false;
        }
        if (!this.payment.charge(order)) {
            return false;
        }
        this.repository.save(order);
        return true;
    }
}
