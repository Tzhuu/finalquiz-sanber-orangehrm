class DashboardPage {
  directoryMenu = 'a[href*="viewDirectory"]'
  searchBox = 'input[placeholder="Search"]'

  openDirectory() {
    cy.get(this.directoryMenu).click()
  }

  search(name) {
    cy.get(this.searchBox).type(name)
  }
}

export default new DashboardPage()