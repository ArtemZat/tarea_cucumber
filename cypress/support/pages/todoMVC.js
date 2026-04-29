class TodoPage {
  // Selectores
  elements = {
    inputNewTodo: () => cy.get('input.new-todo'),
    listTasks: () => cy.get(".todo-list li"),
    deleteText: () => cy.get(".edit").clear(),
    findFooter: () => cy.get(".footer"),
  };

  // Métodos
  addTodo(taskName) {
    this.elements.inputNewTodo().type(`${taskName}{enter}`);
  }

  checkTask(taskName) {
    this.elements.listTasks().contains(taskName).should("be.visible");
  }

  markTask(taskName) {
    this.elements.listTasks().contains(taskName).parents("li").find('input[type="checkbox"]').check();
  }

  unMarkTask(taskName) {
    this.elements.listTasks().contains(taskName).parents("li").find('input[type="checkbox"]').uncheck();
  }

  checkCompleted(taskName) {
    this.elements.listTasks().contains(taskName).parents("li").should("have.class", "completed");
  }

  checkActive(taskName) {
    this.elements.listTasks().contains(taskName).parents("li").should("not.have.class", "completed");
  }

  editTask(taskName, newTaskName) {
    this.elements.listTasks().contains(taskName).dblclick();
    this.elements.deleteText().type(`${newTaskName}{enter}`);
  }

  deleteTask(taskName) {
    this.elements.listTasks().contains(taskName).parents("li").find(".destroy").click({ force: true });
  }

  checkNotExistTask(taskName) {
    cy.contains('.todo-list li', taskName).should('not.exist');
  }

  selectFilter(filter) {
    this.elements.findFooter().contains(filter).click();
  }

}

export default TodoPage;