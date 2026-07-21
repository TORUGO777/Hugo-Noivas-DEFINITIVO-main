document.getElementById("contatoForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const dataInput = document.getElementById("data").value;
    const horario = document.getElementById("hora").value; // id correto: "hora"
    const mensagemEl = document.getElementById("mensagem"); // referência ao elemento, não .value

    const [ano, mes, dia] = dataInput.split("-").map(Number);
    const dataEscolhida = new Date(ano, mes - 1, dia); // nome diferente, sem conflito
    const diaSemana = dataEscolhida.getDay();

    const [horas, minutos] = horario.split(":").map(Number);
    const minutosEscolhidos = horas * 60 + minutos;

    let horarioValido = false;
    let mensagemErro = "";

    if (diaSemana === 0) {
        mensagemErro = 'Não atendemos aos domingos. Escolha de segunda a sábado.';
    } else if (diaSemana >= 1 && diaSemana <= 5) {
        const abertura = 9 * 60;
        const fechamento = 18 * 60;
        horarioValido = minutosEscolhidos >= abertura && minutosEscolhidos <= fechamento;
        if (!horarioValido) {
            mensagemErro = 'De segunda a sexta, atendemos das 09:00 às 18:00.';
        }
    } else if (diaSemana === 6) {
        const abertura = 8 * 60 + 30;
        const fechamento = 12 * 60 + 30;
        horarioValido = minutosEscolhidos >= abertura && minutosEscolhidos <= fechamento;
        if (!horarioValido) {
            mensagemErro = 'Aos sábados, atendemos das 08:30 às 12:30.';
        }
    }

    if (!horarioValido) {
        mensagemEl.textContent = mensagemErro;
        mensagemEl.style.color = 'red';
        return;
    }

    mensagemEl.textContent = `Agendamento confirmado para ${nome} no dia ${dataEscolhida.toLocaleDateString()} às ${horario}.`;
    mensagemEl.style.color = 'green';
});