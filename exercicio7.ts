interface respostaAPI<T>{
    dados: T
    sucesso: boolean
}

const obj1: respostaAPI<string>={
    dados:"OK",
    sucesso: true,
}

const obj2: respostaAPI<number[]>={
    dados:[1,2,3],
    sucesso:false,
}

console.log("Resposta 1:", obj1.dados);
console.log("Resposta 2 (primeiro número):", obj2.dados[0]);