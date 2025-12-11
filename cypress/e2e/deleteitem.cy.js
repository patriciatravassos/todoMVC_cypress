import telaInicial from '../support/pageObjects/tela-inicial.pageObjects.js'

describe ('Deletar itens da lista', () => {
    beforeEach(() => {
        cy.visit('/')
        var todoItems = ["apple", "banana", "orange"]

        todoItems.forEach(function(item, indice, array) {
            telaInicial.inputText(item)
            
        })
     
    })   

    it('Deleção de um item da lista',() => {
        telaInicial.deletarItem()
  });


});
