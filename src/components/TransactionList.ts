import type { Transaction } from "../models/Transaction";

export class TransactionList {

    private transactions: Transaction[];

    constructor(transactions: Transaction[]) {
        this.transactions = transactions;
    }

    render(): HTMLElement {

        const container = document.createElement("section");

        container.className = "transactions-section";

        container.innerHTML = `
            <h3>Últimas transacciones</h3>

            <ul class="transaction-list">

                ${this.transactions.map(transaction => `
                    <li class="transaction-item">

                        <strong>${transaction.id}</strong>

                        <span>
                            ${transaction.origin.id}
                            →
                            ${transaction.destination.id}
                        </span>

                        <span>
                            $${transaction.amount}
                        </span>

                    </li>
                `).join("")}

            </ul>
        `;

        return container;
    }
}