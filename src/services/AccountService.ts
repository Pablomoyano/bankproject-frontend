import type { Account } from "../models/Account";

export class AccountService {

    private accounts: Account[] = [];

    public getAccounts(): Account[] {
        return this.accounts;
    }

    public addAccount(account: Account): void {
        this.accounts.push(account);
    }

    public findAccountById(id: string): Account | undefined {
        return this.accounts.find(account => account.id === id);
    }
}