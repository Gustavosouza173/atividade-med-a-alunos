const alunos = [
    { nome: "João", nota1: 8, nota2: 7 },
    { nome: "Maria", nota1: 9, nota2: 8 },
    { nome: "Pedro", nota1: 5, nota2: 6 }
];

// Função para calcular a média
function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}

// Percorrer os alunos
alunos.forEach(aluno => {

    // Verificar notas inválidas
    if (
        typeof aluno.nota1 !== "number" ||
        typeof aluno.nota2 !== "number" ||
        aluno.nota1 < 0 || aluno.nota1 > 10 ||
        aluno.nota2 < 0 || aluno.nota2 > 10
    ) {
        console.log(`Notas inválidas para ${aluno.nome}`);
    } else {

        const media = calcularMedia(aluno.nota1, aluno.nota2);

        // Verificar aprovação
        if (media >= 7) {
            console.log(`Aluno: ${aluno.nome}`);
            console.log(`Média: ${media}`);
            console.log("Situação: Aprovado");
        } else {
            console.log(`Aluno: ${aluno.nome}`);
            console.log(`Média: ${media}`);
            console.log("Situação: Reprovado");
        }

        console.log("--------------------");
    }
});
