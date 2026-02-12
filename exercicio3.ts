interface Livro{
    titulo:string
    autor:string
    anoPublicacao:number
}
function resumirLivro(item: Livro){
   return `O livro ${item.titulo} foi escrito por ${item.autor} em ${item.anoPublicacao}`
}
const novoLivro: Livro = {
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    anoPublicacao: 1889
};

console.log(resumirLivro(novoLivro));