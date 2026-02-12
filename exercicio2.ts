type StatusRequisicao = "sucesso" | "erro" | "carregando";
const mostrarMensagemStatus = (status: StatusRequisicao)=>{
if (status === "sucesso") {
        return "Operação realizada";
    } else if (status === "erro") {
        return "Ocorreu um erro.";
    } else {
        return "Aguarde... carregando dados.";
    }
};

console.log(mostrarMensagemStatus("carregando"));