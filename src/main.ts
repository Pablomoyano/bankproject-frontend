import "./style.css";

import { TransactionService } from "./services/TransactionService";
import type { Account } from "./models/Account";
import type { Customer } from "./models/Customer";

import { AccountService } from "./services/AccountService";
import { renderDashboard } from "./views/DashboardView";

const accountService = new AccountService();
const transactionService = new TransactionService();

const customer1: Customer = {
    id: "C001",
    name: "Incognito",
    email: "incognito@email.com"
};

const customer2: Customer = {
    id: "C002",
    name: "Cliente Demo",
    email: "cliente@email.com"
};

const account1: Account = {
    id: "ACC001",
    owner: customer1,
    balance: 1000,
    active: true
};

const account2: Account = {
    id: "ACC002",
    owner: customer2,
    balance: 2500,
    active: true
};

accountService.addAccount(account1);
accountService.addAccount(account2);


function renderApp(): void {

    const appElement =
        document.querySelector<HTMLDivElement>("#app");

    if (appElement === null) {
        throw new Error(
            "No se encontró el contenedor principal de la aplicación."
        );
    }

    appElement.innerHTML = `
        <main class="app">

            <header class="header">

                <h1>BankProject</h1>

                <p>
                    Sistema de gestión bancaria
                </p>

            </header>

            ${renderDashboard(
                accountService.getAccounts(),
                transactionService.getTransactions()
            )}

        </main>
    `;

    setupTransferForm();
}


function setupTransferForm(): void {

    const transferForm =
        document.querySelector<HTMLFormElement>(
            "#transfer-form"
        );

    if (transferForm === null) {
        throw new Error(
            "No se encontró el formulario de transferencia."
        );
    }

    transferForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const originElement =
                document.querySelector<HTMLSelectElement>(
                    "#origin"
                );

            const destinationElement =
                document.querySelector<HTMLSelectElement>(
                    "#destination"
                );

            const amountElement =
                document.querySelector<HTMLInputElement>(
                    "#amount"
                );

            const messageElement =
                document.querySelector<HTMLParagraphElement>(
                    "#transfer-message"
                );

            if (
                originElement === null ||
                destinationElement === null ||
                amountElement === null ||
                messageElement === null
            ) {
                throw new Error(
                    "No se encontraron todos los elementos del formulario."
                );
            }

            const origin =
                accountService.findAccountById(
                    originElement.value
                );

            const destination =
                accountService.findAccountById(
                    destinationElement.value
                );

            const amount =
                Number(amountElement.value);

            if (
                origin === undefined ||
                destination === undefined
            ) {

                messageElement.textContent =
                    "No se encontraron las cuentas seleccionadas.";

                return;
            }

            try {

                transactionService.transfer(
                    origin,
                    destination,
                    amount
                );

                renderApp();

            } catch (error) {

                messageElement.textContent =
                    error instanceof Error
                        ? error.message
                        : "No fue posible realizar la transferencia.";

            }

        }
    );
}


renderApp();