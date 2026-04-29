import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import TodoPage from '../support/pages/todoMVC.js';

const todoPage = new TodoPage();

/* Abrir página de TodoMVC */
Given("I open the todo application", () => {
  cy.visit("http://todomvc-app-for-testing.surge.sh/");
});

/* Agregar tarea */
When("I add {string} to the list", (task) => {
  todoPage.addTodo(task);
});

/* Comprobar que tarea esta en lista */
Then("I should see {string} in the list", (task) => {
  todoPage.checkTask(task);
});

/* Comprobar que no hay tarea en lista */
Then("I should not see {string} in the list", (task) => {
  todoPage.checkNotExistTask(task);
});

/* Marcar tarea como completada */
When("I mark {string} as completed", (task) => {
  todoPage.markTask(task);
});

/* Comprobar que tarea esta completada */
Then("{string} should be marked as completed", (task) => {
  todoPage.checkCompleted(task);
});

/* Marcar tarea como Pendiente de hacer */
When("I unmark {string} as completed", (task) => {
  todoPage.unMarkTask(task);
});

/* Comprobar que tarea esta como Pendiente de hacer */
Then("{string} should not be marked as completed", (task) => {
  todoPage.checkActive(task);
});

/* Cambiar nombre de tarea */
When("I edit the task {string} to {string}", (oldTask, newTask) => {
  todoPage.editTask(oldTask, newTask);
});

/* Eliminar tarea */
When("I delete the task {string} from list", (task) => {
  todoPage.deleteTask(task);
});

/* Elegir filtro */
When("I select filter as {string}", (filter) => {
  todoPage.selectFilter(filter);
});