import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (app === null) {
    throw new Error("No se encontró el contenedor principal de la aplicación.");
}

app.innerHTML = `
    <main class="app">
        <header class="header">
            <h1>BankProject</h1>
            <p>Sistema de gestión bancaria</p>
        </header>

        <section class="dashboard">
            <h2>Panel principal</h2>
            <p>Bienvenido al sistema bancario.</p>
        </section>
    </main>
`;