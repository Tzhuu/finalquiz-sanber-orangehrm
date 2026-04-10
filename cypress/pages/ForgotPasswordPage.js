class ForgotPasswordPage {
  forgotBtn = '.orangehrm-login-forgot'
  username = '[name="username"]'
  submitBtn = 'button[type="submit"]'

  clickForgot() {
    cy.get(this.forgotBtn).click()
  }

  inputUsername(user) {
    cy.get(this.username).type(user)
  }

  submit() {
    cy.get(this.submitBtn).click()
  }
}

export default new ForgotPasswordPage()