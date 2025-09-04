/** the referance to the cypress object, adds IntelliSense  */
/// <reference types="cypress" />

const { includes } = require("cypress/types/lodash");

/**
 * cypress Test file starts with 
 * either describe() or context()
 */
describe('My First suite', () => {
    it('firstTest', () => {
        // oprnt he url
        cy.visit('/');
        cy.contains('Forms').click();
        cy.contains('Form Layouts').click();

        //How to find locater by tag name
        cy.get('input')
        //how to find locater by id use # to define id
        cy.get('#inputEmail')
        //how to find locater by class use . to define class
        cy.get('.input-full-width')
        //how to find locater by attribute and value use [ti define attribute]
        cy.get('[placeholder="Email"]')
        //how to find the locator by entire class value
        cy.get('[class = "input-full-width size-medium shape-rectangle"]')
        //how to find locater by two attribute and value use [ti define attribute
        cy.get('[placeholder="Email"][fullWidth]')
        //how to find locater by tag, attribute id and class
        cy.get('input[placeholder="Email"]#inputEmail.input-full-width')
    })

    it('secondTest', () => {
        cy.visit('/');
        cy.contains('Forms').click();
        cy.contains('Form Layouts').click();
        /**
         * get() - finds the element by its tag name, id, class, or attribute on the page by locator globally
         * find() - finds the child element by its locator
         * contains() - find HTML Text and by text and loator
         */
        cy.contains('Sign in')
        cy.contains('[status = "warning"]', 'Sign in')
        cy.contains('nb-card', 'Horizontal form').find('button')
        cy.contains('nb-card', 'Horizontal form').contains('Sign in')

        // cypress chains and dom  - remeber performing an action on a DOM element will loose the state of the element

        cy.get('#inputEmail3')
            .parents('form')
            .find('button')
            .should('contain', 'Sign in')
            .parents('form')
            .find('nb-checkbox')
            .click()
    })
    it('Save subject of command', () => {

        cy.visit('/');
        cy.contains('Forms').click();
        cy.contains('Form Layouts').click();
        cy.contains('nb-card', 'Using the Grid').find('[for="inputEmail1"]').should('contain', 'Email')
        cy.contains('nb-card', 'Using the Grid').find('[for="inputPassword2"]').should('contain', 'Password')

        //Cypress Alis 
        cy.contains('nb-card', 'Using the Grid').as('UsingTheGrid')
        cy.get('@UsingTheGrid').find('[for="inputEmail1"]').should('contain', 'Email')
        cy.get('@UsingTheGrid').find('[for="inputPassword2"]').should('contain', 'Password')
        //Then methid

        cy.contains('nb-card', 'Using the Grid').then(usingthegrid => {

            cy.wrap(usingthegrid).find('[for="inputEmail1"]').should('contain', 'Email')
            cy.wrap(usingthegrid).find('[for="inputPassword2"]').should('contain', 'Password')
        })
        // cy.wrap(UsingTheGrid).find('[for="inputPassword2"]').should('contain', 'Password')

    })
    it('Extract the Text Value', () => {
        cy.visit('/');
        cy.contains('Forms').click();
        cy.contains('Form Layouts').click();
        //Example 1
        cy.get('[ for ="exampleInputEmail1"]').should('contain', 'Email address')
        //Example 2 using the Jqury mathod
        cy.get('[ for ="exampleInputEmail1"]').then(label => {
            const labletext = label.text();
            expect(labletext).to.equal('Email address');
            cy.wrap(label).should('contain', 'Email address')
            //enter the email into the field
            cy.get('#exampleInputEmail1').type('test@example.com')
            cy.get(' #exampleInputEmail1').invoke('prop', 'value').should('contain', 'test@example.com').then(property => {
                expect(property).to.equal('test@example.com')
            })
        })

    })
    it('radio button', () => {

        cy.visit('/');
        cy.contains('Forms').click();
        cy.contains('Form Layouts').click();
        cy.contains('nb-card', 'Using the Grid').find('[type ="radio"]').then(radioButtons => {
            cy.wrap(radioButtons).eq(0).check({ force: true }).should('be.checked')
            cy.wrap(radioButtons).eq(1).check({ force: true })
            cy.wrap(radioButtons).eq(0).should('not.be.checked')
            cy.wrap(radioButtons).eq(2).should('be.disabled')
        })
    })
    it('checkboxes', () => {
        cy.visit('/');
        cy.contains('Modal & Overlays').click();
        cy.contains('Toastr').click();
        cy.get('[type ="checkbox"]').eq(0).click({ force: true })
        cy.get('[type ="checkbox"]').eq(1).click({ force: true })
    })
})


