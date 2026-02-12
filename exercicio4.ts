interface Usuario{
nome: string
email: string
exibirInfo(): string
}

const novoUsuario: Usuario = {
    nome: 'João',
    email: 'joao@email.com',
    exibirInfo() {
        return `Nome ${this.nome} -  Email ${this.email}`;
    },

}
console.log(novoUsuario.exibirInfo());