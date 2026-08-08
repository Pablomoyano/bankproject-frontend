import type { Account } from "../models/Account";
import type { Transaction } from "../models/Transaction";

export interface TransferRequest {
    originId: string;
    destinationId: string;
    amount: number;
}

export interface TransferResponse {
    transaction: Transaction;
    message: string;
}

export class BankApiService {

    async getAccounts(accounts: Account[]): Promise<Account[]> {

        await this.simulateNetworkDelay();

        return accounts;
    }

    async getTransactions(
        transactions: Transaction[]
    ): Promise<Transaction[]> {

        await this.simulateNetworkDelay();

        return transactions;
    }

    async transfer(
        request: TransferRequest,
        accounts: Account[],
        transactionService: {
            transfer(
                origin: Account,
                destination: Account,
                amount: number
            ): Transaction;
        }
    ): Promise<TransferResponse> {

        await this.simulateNetworkDelay();

        const origin = accounts.find(
            account => account.id === request.originId
        );

        const destination = accounts.find(
            account => account.id === request.destinationId
        );

        if (origin === undefined) {
            throw new Error("La cuenta de origen no existe.");
        }

        if (destination === undefined) {
            throw new Error("La cuenta de destino no existe.");
        }

        const transaction = transactionService.transfer(
            origin,
            destination,
            request.amount
        );

        return {
            transaction,
            message: "Transferencia realizada correctamente."
        };
    }

    private async simulateNetworkDelay(): Promise<void> {

        await new Promise<void>((resolve) => {
            setTimeout(resolve, 500);
        });
    }
}