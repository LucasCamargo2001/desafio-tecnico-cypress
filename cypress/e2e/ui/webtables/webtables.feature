Feature: Web Tables - Bonus CRUD

  Background:
    Given que estou na tela de Web Tables

  Scenario Outline: Criar e deletar um registro na tabela
    When eu adiciono um novo registro com "<firstName>", "<lastName>", "<email>", <age>, <salary>, "<department>"
    Then devo ver o registro na tabela pelo email "<email>"
    When eu deleto todos os registros criados
    Then nao devo encontrar nenhum dos emails criados na tabela

    Examples:
      | firstName | lastName | email           | age | salary | department |
      | User01    | Test     | user01@test.com | 30  | 5000   | QA         |
      | User02    | Test     | user02@test.com | 31  | 5100   | QA         |
      | User03    | Test     | user03@test.com | 32  | 5200   | QA         |
      | User04    | Test     | user04@test.com | 33  | 5300   | QA         |
      | User05    | Test     | user05@test.com | 34  | 5400   | QA         |
      | User06    | Test     | user06@test.com | 35  | 5500   | QA         |
      | User07    | Test     | user07@test.com | 36  | 5600   | QA         |
      | User08    | Test     | user08@test.com | 37  | 5700   | QA         |
      | User09    | Test     | user09@test.com | 38  | 5800   | QA         |
      | User10    | Test     | user10@test.com | 39  | 5900   | QA         |
      | User11    | Test     | user11@test.com | 40  | 6000   | QA         |
      | User12    | Test     | user12@test.com | 41  | 6100   | QA         |