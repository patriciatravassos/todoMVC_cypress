
import telaInicial from '../support/pageObjects/tela-inicial.pageObjects.js'

describe ('Complete items in todo list', () => {
    beforeEach(() => {
        cy.visit('/')
        var todoItems = ["apple", "banana", "orange"]

        todoItems.forEach(function(item, indice, array) {
            telaInicial.inputText(item)
            
        })
    })   

  it('Concluir um item da lista de todo',() => {
    telaInicial.concluirItem()
  });
});
