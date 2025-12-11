
import telaInicial from '../support/pageObjects/tela-inicial.pageObjects.js'

describe ('Add itens in todo list', () => {
    beforeEach(() => {
        cy.visit('/')
    }) 
    it('Add item', () => {
        telaInicial.inputText("dado1") 
        //telaInicial.inputText("dado2")  
    })
    it('Add mais de um item', () => {
        var todoItens = ["apple", "banana", "orange"]

        todoItens.forEach(function(item, indice, array) {
            telaInicial.inputText(item)
            
        })

    });    
});