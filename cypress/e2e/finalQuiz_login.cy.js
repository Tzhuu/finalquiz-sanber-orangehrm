import LoginPage from '../pages/LoginPage'

describe('Final Quiz - Login', () => {

  beforeEach(() => {
    LoginPage.visit()
  })

  it('Login sukses', () => {
    cy.intercept('POST', '**/auth/validate').as('loginAPI')

    LoginPage.inputUsername('Admin')
    LoginPage.inputPassword('admin123')
    LoginPage.clickLogin()

    cy.wait('@loginAPI').its('response.statusCode').should('eq', 302)
    cy.url().should('include', '/dashboard')
  })

})