
import type { CustomerRepository } from "../../../domain/repositories/customer.respository";
import type { Customer } from "../../../domain/entities/customer.entity";

export class CreateCustomerUseCase {
    constructor(private repository: CustomerRepository) {}

    async execute(customer: Customer) {
        // 🧠 lógica de negocio básica
        if (!customer.name) {
            throw new Error("Customer name is required");
        }

        if (!customer.email) {
            throw new Error("Customer email is required");
        }

        // podrías validar formato emil aquí

        return this.repository.create(customer);
    }
}