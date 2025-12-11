
import telaInicial from '../support/pageObjects/tela-inicial.pageObjects.js'

describe ('Validar filtros após add item', () => {
    beforeEach(() => {
        cy.visit('/')
        var todoItems = ["apple", "banana", "orange"]

        todoItems.forEach(function(item, indice, array) {
            telaInicial.inputText(item)
            
        })
        telaInicial.concluirItem()
    })   

    it('Filtrar itens ativos',() => {
        telaInicial.filtrarItem("Active")
  });

    //it('Filtrar itens concluídos',() => {
   // telaInicial.filtrarItem("Active")
//});

});
