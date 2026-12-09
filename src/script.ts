
const META: number = 600;
const META_PARCIAL: number = 100;

const botao = document.getElementById("btnCalcular")!;

botao.addEventListener("click", calcular);

function calcular(): void {

    const valores: number[] = [];

    // Pegar os valores das seis coletas
    for (let i = 1; i <= 6; i++) {

        const campo = document.getElementById(
            `c${i}`
        ) as HTMLInputElement;

        const valor = Number(campo.value);

        if (!Number.isFinite(valor) || valor < 0) {
            alert("Digite quantidades válidas!");
            return;
        }

        valores.push(valor);
    }

    // Calcular o total
    const total: number = valores.reduce(
        (soma, valor) => soma + valor, 0
    );

    // Calcular a média
    const media: number = total / 6;

    // Contar coletas acima da meta parcial
    const acima: number = valores.filter(
        valor => valor > META_PARCIAL
    ).length;

    // Classificar a campanha
    let classificacao: string;

    if (total < 200) {
        classificacao = "Baixa";
    } else if (total < META) {
        classificacao = "Média";
    } else {
        classificacao = "Alta";
    }

    // Calcular porcentagem da meta
    const percentual: number = Math.min(
        (total / META) * 100, 100
    );

    // Mostrar resultados na tela
    document.getElementById("total")!.textContent =
        total.toString();

    document.getElementById("media")!.textContent =
        media.toFixed(2);

    document.getElementById("acima")!.textContent =
        acima.toString();

    document.getElementById("classificacao")!.textContent =
        classificacao;

    document.getElementById("progresso")!.style.width =
        percentual + "%";

    document.getElementById("porcentagem")!.textContent =
        percentual.toFixed(1) + "% da meta alcançada";
}
