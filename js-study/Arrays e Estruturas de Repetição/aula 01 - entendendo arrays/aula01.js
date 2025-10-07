const alunos = ['João', 'Victor', 'Marina'];

// Adicionando pelo método 'push()'
alunos.push('Renan');

// Adicionando pelo próximo índice da lista
alunos[4] = 'Vinicius';

console.log(alunos);

// Substituindo índice já ocupado
alunos[3] = 'Isaac';

console.log(alunos);

// Removendo último elemento da lista
alunos.pop();

console.log(alunos);

// Removendo primeiro elementoda lista
alunos.shift();
console.log(alunos);