import LoginPage from '../pages/LoginPage'
import ForgotPasswordPage from '../pages/ForgotPasswordPage'

describe('Final Quiz - Forgot Password', () => {

  beforeEach(() => {
    LoginPage.visit()
  })

  it('Reset berhasil', () => {
    ForgotPasswordPage.clickForgot()

    cy.intercept('POST', '**/auth/requestPasswordResetCode').as('resetAPI')

    ForgotPasswordPage.inputUsername('Admin')
    ForgotPasswordPage.submit()

    cy.wait('@resetAPI').its('response.statusCode').should('eq', 200)
  })
})