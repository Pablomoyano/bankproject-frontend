import type { Account } from "../models/Account";
import type { Transaction } from "../models/Transaction";

export class TransactionService {

    private transactions: Transaction[] = [];

    transfer(
        origin: Account,
        destination: Account,
        amount: number
    ): Transaction {

        if (amount <= 0) {
            throw new Error("El monto debe ser mayor que cero.");
        }

        if (!origin.active || !destination.active) {
            throw new Error("Las cuentas deben estar activas.");
        }

        if (origin.balance < amount) {
            throw new Error("Saldo insuficiente.");
        }

        origin.balance -= amount;
        destination.balance += amount;

        const transaction: Transaction = {
            id: `TX${String(this.transactions.length + 1).padStart(3, "0")}`,
            origin,
            destination,
            amount
        };

        this.transactions.push(transaction);

        return transaction;
    }

    getTransactions(): Transaction[] {
        return this.transactions;
    }
}