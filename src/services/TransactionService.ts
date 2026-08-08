import type { Transaction } from "../models/Transaction";

export class TransactionService {

    private transactions: Transaction[] = [];

    public getTransactions(): Transaction[] {
        return this.transactions;
    }

    public addTransaction(transaction: Transaction): void {
        this.transactions.push(transaction);
    }

    public findTransactionById(id: string): Transaction | undefined {
        return this.transactions.find(
            transaction => transaction.id === id
        );
    }
}