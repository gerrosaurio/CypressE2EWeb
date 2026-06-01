Feature: Este feature se encargará de probar el login de los Cientes de Soucedemo

  @loginHP1 @uat @smoke
  Scenario Outline: Ingreso exitoso al sistema
    Given Me encuentro el ambiente de "pruebas"
    When Ingreso el usuario "<username>" y la "<password>"
    Then Debo Visualizar los Productos

    Examples:
      | username      | password |
      | standard_user | secret_sauce |

  @loginNP1 @uat @regression
  Scenario Outline: Probamos los casos donde usuario y pass sean incorrectos y usuario bloqueado
    Given Me encuentro el ambiente de "pruebas"
    When Ingreso el usuario "<username>" y la "<password>"
    Then Debo Visualizar el "<mensaje_Error>"

    Examples:
      | username        | password            | mensaje_Error                                                             |
      | standard_user   | password_incorrecta | Epic sadface: Username and password do not match any user in this service |
      | locked_out_user | secret_sauce        | Epic sadface: Sorry, this user has been locked out.                       |
