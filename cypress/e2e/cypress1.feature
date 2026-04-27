Feature: Gestión de tareas

  Scenario: Crear tarea
    Given I open the todo application
    When I add "Tarea 1" to the list
    Then I should see "Tarea 1" in the list

  Scenario: Marcar tarea como completada
    Given I open the todo application
    When I add "Tarea 1" to the list
    When I mark "Tarea 1" as completed
    Then "Tarea 1" should be marked as completed

  Scenario: Desmarcar tarea completada
    Given I open the todo application
    When I add "Tarea 1" to the list
    When I mark "Tarea 1" as completed
    When I unmark "Tarea 1" as completed
    Then "Tarea 1" should not be marked as completed

  Scenario: Editar nombre de tarea
    Given I open the todo application
    When I add "Tarea 1" to the list
    When I edit the task "Tarea 1" to "Tarea 2"
    Then I should see "Tarea 2" in the list

  Scenario: Eliminar una tarea
    Given I open the todo application
    When I add "Tarea 1" to the list
    When I delete the task "Tarea 1" from list
    Then I should not see "Tarea 1" in the list

  Scenario: Filtrar tareas
    Given I open the todo application
    When I add "Tarea 1" to the list
    When I add "Tarea 2" to the list
    When I add "Tarea 3" to the list
    When I mark "Tarea 2" as completed
    When I select filter as "Completed"
    Then I should see "Tarea 2" in the list
    Then I should not see "Tarea 1" in the list
    Then I should not see "Tarea 3" in the list
    When I select filter as "Active"
    Then I should see "Tarea 1" in the list
    Then I should see "Tarea 3" in the list
    Then I should not see "Tarea 2" in the list
    When I select filter as "All"

