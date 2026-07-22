import { Order } from "./order";

export class PaymentGateway {
    charge(order: Order): boolean {
        return order.amount > 0;
    }
}
