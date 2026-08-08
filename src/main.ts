import "./style.css";

import type { Account } from "./models/Account";
import type { Customer } from "./models/Customer";

import { AccountService } from "./services/AccountService";
import { renderDashboard } from "./views/DashboardView";

const app = document.querySelector<HTMLDivElement>("#app");

if (app === null) {
    throw new Error("No se encontró el contenedor principal de la aplicación.");
}


const accountService = new AccountService();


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


const accounts = accountService.getAccounts();

app.innerHTML = `
    <main class="app">

        <header class="header">
            <h1>BankProject</h1>
            <p>Sistema de gestión bancaria</p>
        </header>

        ${renderDashboard(accounts)}

    </main>
`;