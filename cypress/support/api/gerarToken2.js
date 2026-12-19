export function gerarToken2() {
    return cy.request({
        method: 'POST',
        url: 'login',
        body: {
            email: 'usuario@teste.com',
            password: 'user123'
        }
    }).then((response) => {
        expect(response.status).to.equal(200)
        return response.body.token
    })
}
