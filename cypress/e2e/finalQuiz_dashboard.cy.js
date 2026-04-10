import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'

describe('Final Quiz - Dashboard', () => {

  beforeEach(() => {
    LoginPage.visit()
    LoginPage.inputUsername('Admin')
    LoginPage.inputPassword('admin123')
    LoginPage.clickLogin()
  })

  it('Open Directory', () => {
    DashboardPage.openDirectory()
    cy.url().should('include', 'directory')
  })

  it('Search employee', () => {
    DashboardPage.openDirectory()

    cy.intercept('GET', '**/directory/employees*').as('searchAPI')

    DashboardPage.search('Linda')
    cy.wait('@searchAPI').its('response.statusCode').should('eq', 200)
  })
})