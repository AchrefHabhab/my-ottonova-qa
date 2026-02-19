describe('PokeAPI tests', () => {
  const baseUrl = 'https://pokeapi.co/api/v2';

  it('should fetch pikachu and verify response', () => {
    cy.request(`${baseUrl}/pokemon/pikachu`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq('pikachu');
      expect(response.body.abilities).to.have.length.greaterThan(0);
      expect(response.body.abilities[0]).to.have.property('ability');
    });
  });

  it('should handle non-existent pokemon', () => {
    cy.request({
      url: `${baseUrl}/pokemon/nonexistentpokemon`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it('should fetch charmander and verify types', () => {
    cy.request(`${baseUrl}/pokemon/charmander`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq('charmander');
      expect(response.body.types).to.have.length.greaterThan(0);
      expect(response.body.types[0].type.name).to.eq('fire');
    });
  });

  it('should verify response time is acceptable', () => {
    const startTime = Date.now();
    cy.request(`${baseUrl}/pokemon/bulbasaur`).then((response) => {
      const duration = Date.now() - startTime;
      expect(response.status).to.eq(200);
      expect(duration).to.be.lessThan(3000);
    });
  });
});
