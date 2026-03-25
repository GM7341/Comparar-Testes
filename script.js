const qtdInput = document.getElementById("qtd") || document.querySelector("input");
const botoes = document.querySelectorAll(".botoes button");

const box = document.querySelector(".box");

const dadosBox = document.getElementById("dadosBox");
const comparacaoBox = document.getElementById("comparacaoBox");
const dtBox = document.getElementById("dtBox");

const modoSelect = document.getElementById("modo");
const dtInput = document.getElementById("dt");

const modSelect = document.getElementById("mod");
const bonusInput = document.getElementById("bonus");

const desvSelect = document.getElementById("desv");
const reducaoInput = document.getElementById("reducao");

if (modoSelect && document.getElementById("dtBox") && !document.getElementById("comparacaoBox")) {
    let opcaoDisputa = modoSelect.querySelector('option[value="disputa"]');
    if (opcaoDisputa) opcaoDisputa.remove();
}

let conjuntoA = [];
let conjuntoB = [];

function rolarDados(lados, quantidade) {
    let resultados = [];
    for (let i = 0; i < quantidade; i++) {
        resultados.push(Math.floor(Math.random() * lados) + 1);
    }
    return resultados;
}

function aplicarDesvantagem(qtd, desv, lados) {
    if (qtd > desv) {
        return rolarDados(lados, qtd - desv);
    } else {
        let rolagens = rolarDados(lados, 2);
        return [Math.min(...rolagens)];
    }
}

function calcularTotal(valor, mod, bonus, reducao) {
    return valor + mod + bonus - reducao;
}

function montarExpressao(valor, mod, bonus, reducao) {
    let texto = `${valor}`;
    if (mod > 0) texto += ` +${mod}`;
    if (bonus > 0) texto += ` +${bonus}`;
    if (reducao > 0) texto += ` -${reducao}`;
    return texto;
}

function formatarFinal(lista, mod, bonus, reducao) {
    return lista.map(v => {
        let total = calcularTotal(v, mod, bonus, reducao);
        let expr = montarExpressao(v, mod, bonus, reducao);
        return `${total} (${expr})`;
    }).join(", ");
}

function aplicarListaTotal(lista, mod, bonus, reducao) {
    return lista.map(v => calcularTotal(v, mod, bonus, reducao));
}

botoes.forEach(botao => {
    botao.addEventListener("click", () => {
        let lados = parseInt(botao.textContent.replace("D", ""));
        let qtd = parseInt(qtdInput.value);

        let mod = parseInt(modSelect.value);
        let bonus = parseInt(bonusInput.value) || 0;
        let desv = parseInt(desvSelect.value);
        let reducao = parseInt(reducaoInput.value) || 0;

        if (qtd < 1) return;

        if (comparacaoBox || dtBox) {
            conjuntoA = aplicarDesvantagem(qtd, desv, lados);
            conjuntoB = aplicarDesvantagem(qtd, desv, lados);
        } else {
            conjuntoA = aplicarDesvantagem(qtd, desv, lados);
        }

        let totalA = aplicarListaTotal(conjuntoA, mod, bonus, reducao);
        let totalB = aplicarListaTotal(conjuntoB, mod, bonus, reducao);

        if (box && !comparacaoBox && !dtBox) {
            box.innerHTML = `
                <h3>${qtd}x D${lados}</h3>
                <p>${formatarFinal(conjuntoA, mod, bonus, reducao)}</p>
            `;
        }

        if (dadosBox && comparacaoBox && !dtBox) {
            modoComparacao(totalA, totalB, mod, bonus, reducao);
        }

        if (dadosBox && dtBox) {
            modoDT(totalA, totalB, mod, bonus, reducao);
        }
    });
});

function modoComparacao(totalA, totalB, mod, bonus, reducao) {
    dadosBox.innerHTML = `
        <h3>Dados</h3>
        <p><strong>A:</strong> ${formatarFinal(conjuntoA, mod, bonus, reducao)}</p>
        <p><strong>B:</strong> ${formatarFinal(conjuntoB, mod, bonus, reducao)}</p>
    `;

    let modo = modoSelect.value;
    let compHTML = `<h3>Comparação</h3>`;

    if (modo === "maior") {
        let maxA = Math.max(...totalA);
        let maxB = Math.max(...totalB);
        compHTML += `<p>${maxA} vs ${maxB}</p>`;
    } else {
        for (let i = 0; i < totalA.length; i++) {
            compHTML += `<p>${totalA[i]} vs ${totalB[i]}</p>`;
        }
    }

    comparacaoBox.innerHTML = compHTML;
}

function modoDT(totalA, totalB, mod, bonus, reducao) {
    let dtValor = parseInt(dtInput.value);

    dadosBox.innerHTML = `
        <h3>Dados</h3>
        <p><strong>A:</strong> ${formatarFinal(conjuntoA, mod, bonus, reducao)}</p>
        <p><strong>B:</strong> ${formatarFinal(conjuntoB, mod, bonus, reducao)}</p>
        <p><strong>DT:</strong> ${dtValor}</p>
    `;

    let dtHTML = `<h3>DT</h3>`;

    totalA.forEach(v => {
        let diff = v - dtValor;
        dtHTML += `<p>${v} → ${diff >= 0 ? "+" : ""}${diff}</p>`;
    });

    totalB.forEach(v => {
        let diff = v - dtValor;
        dtHTML += `<p>${v} → ${diff >= 0 ? "+" : ""}${diff}</p>`;
    });

    dtBox.innerHTML = dtHTML;
}