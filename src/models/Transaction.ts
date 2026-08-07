import type { Account } from "./Account";

export interface Transaction {
    id: string;
    origin: Account;
    destination: Account;
    amount: number;
}