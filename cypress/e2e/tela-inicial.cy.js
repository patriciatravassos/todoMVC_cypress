

import telaInicial from '../support/pageObjects/tela-inicial.pageObjects.js'


describe('pag todomvc', () => {
  it('open site todo', () => {
    cy.visit('https://todomvc.com/examples/javascript-es5/dist/')
    telaInicial.inputText('abrir site')
  })
})