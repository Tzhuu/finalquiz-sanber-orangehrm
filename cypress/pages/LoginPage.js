class LoginPage {
  username = '[name="username"]'
  password = '[name="password"]'
  loginBtn = 'button[type="submit"]'

  visit() {
    cy.visit('/auth/login')
  }

  inputUsername(user) {
    cy.get(this.username).type(user)
  }

  inputPassword(pass) {
    cy.get(this.password).type(pass)
  }

  clickLogin() {
    cy.get(this.loginBtn).click()
  }
}

export default new LoginPage()