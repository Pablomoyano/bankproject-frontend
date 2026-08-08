import type { Account } from "../models/Account";
import type { Transaction } from "../models/Transaction";

import { renderAccountList } from "../components/AccountList";
import { renderTransferForm } from "../components/TransferForm";
import { TransactionList } from "../components/TransactionList";

export function renderDashboard(
    accounts: Account[],
    transactions: Transaction[]
): string {

    const transactionList = new TransactionList(transactions);

    const transactionContainer = document.createElement("div");

    transactionContainer.appendChild(
        transactionList.render()
    );

    return `
        <section class="dashboard">

            <div class="dashboard-header">
                <h2>Panel principal</h2>
                <p>Gestión de cuentas bancarias</p>
            </div>

            <section class="accounts-section">
                <h3>Cuentas</h3>

                ${renderAccountList(accounts)}
            </section>

            <section class="transfer-section">
                ${renderTransferForm(accounts)}
            </section>

            <section class="transactions-section">

                ${transactionContainer.innerHTML}

            </section>

        </section>
    `;
}