import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
/* Abrir página de TodoMVC */
Given("I open the todo application", () => {
  cy.visit("http://todomvc-app-for-testing.surge.sh/");
});

/* Agregar tarea */
When("I add {string} to the list", (task) => {
  cy.get(".new-todo").type(task).type("{enter}");
});


/* Comprobar que tarea esta en lista */
Then("I should see {string} in the list", (task) => {
  cy.get(".todo-list").contains(task);
});

/* Comprobar que no hay tarea en lista */
Then("I should not see {string} in the list", (task) => {
  cy.get(".todo-list").should("not.contain", task);
});

/* Marcar tarea como completada */
When("I mark {string} as completed", (task) => {
  cy.get(".todo-list").contains(task).parents("li").find('input[type="checkbox"]').check({ force: true });
});

/* Comprobar que tarea esta completada */
Then("{string} should be marked as completed", (task) => {
  cy.get(".todo-list")
    .contains(task)
    .parents("li")
    .should("have.class", "completed");
});

/* Marcar tarea como Pendiente de hacer */
When("I unmark {string} as completed", (task) => {
  cy.get(".todo-list").contains(task).parents("li").find('input[type="checkbox"]').uncheck({ force: true });
});

/* Comprobar que tarea esta como Pendiente de hacer */
Then("{string} should not be marked as completed", (task) => {
  cy.get(".todo-list")
    .contains(task)
    .parents("li")
    .should("not.have.class", "completed");
});

/* Cambiar nombre de tarea */
When("I edit the task {string} to {string}", (oldTask, newTask) => {
  cy.get(".todo-list").contains(oldTask).dblclick();
  cy.get(".edit").clear().type(`${newTask}{enter}`);
});

/* Eliminar tarea */
When("I delete the task {string} from list", (task) => {
  cy.get(".todo-list").contains(task).parents("li").find('button.destroy').click({ force: true });
});

/* Elegir filtro All */
When("I select filter as {string}", (filter) => {
  cy.contains(filter).parents("li").click();
});


/* Elegir filtro Active */

/* Elegir filtro Completed */