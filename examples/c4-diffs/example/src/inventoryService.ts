import { Order } from "./order";

export class InventoryService {
    reserve(order: Order): boolean {
        return order.amount > 0;
    }
}
