

import telaInicial from '../support/pageObjects/tela-inicial.pageObjects.js'


describe('Regressivo ToDo App', () => {

    context('Validar tela inicial', () => {
        beforeEach(() => {
            cy.visit('/')
        });
        it('Valiadar aria label de input de dados', () => {
            telaInicial.validarInput("What needs to be done?")

        })

    })

    context('Validar adição de itens', () => {
        beforeEach(() => {
            cy.visit('/')
        });
        it('Add mais de um item', () => {
            var todoItens = ["apple", "banana", "orange"]
            todoItens.forEach(function(item, indice, array) {
                telaInicial.inputText(item)   

            })

            telaInicial.validarContador(3)

    
        });  
})   

    context('Validar conclusão de itens', () => {
        beforeEach(() => {
            cy.visit('/')
            var todoItens = ["apple", "banana", "orange"]
    
            todoItens.forEach(function(item, indice, array) {
                telaInicial.inputText(item)  
               
            });
      

                telaInicial.validarContador(2)
                telaInicial.validarSizeToDo(2) 
        }) ;

})

    context('Validar o filtro da aplicação', () => {
        beforeEach(() => {
            cy.visit('/')
            var todoItens = ["apple", "banana", "orange"]
    
            todoItens.forEach(function(item, indice, array) {
                telaInicial.inputText(item)
                
            })
            telaInicial.concluirItem()
        })
        it('Validar a lista de itens ativos', () => {
            telaInicial.filtrarItem("Active")
            telaInicial.validarSizeToDo(2)

        })
        it('Validar a lista de itens concluidos', () => {
              telaInicial.filtrarItem("Completed")
              telaInicial.validarSizeToDo(1)

        })
}) 
    context('Validar remoção de itens', () => {
        beforeEach(() => {
            cy.visit('/')
            var todoItens = ["apple", "banana", "orange"]
    
            todoItens.forEach(function(item, indice, array) {
                telaInicial.inputText(item)
                
            })
         
        })   
    
        it('Deleção de um item da lista',() => {
            telaInicial.deletarItem()
            telaInicial.validarSizeToDo(2)
      });
    
}) 

})