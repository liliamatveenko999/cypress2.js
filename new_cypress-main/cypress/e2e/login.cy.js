describe('Проверка авторизации', function () {                 
    it('Верный логин и верный пароль', function () {  
         cy.visit('https://login.qa.studio/');  //Зашли на сайт                         
         cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин
         cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
         cy.get('#loginButton').click(); // Нажал войти
         cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible');// Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден пользователю
     })
 })

  it('Верный логин и неверный пароль', function () {  
         cy.visit('https://login.qa.studio/');  //Зашли на сайт                         
         cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин
         cy.get('#pass').type('qa_one_love9'); // Ввели неверный пароль
         cy.get('#loginButton').click(); // Нажал войти
         cy.get('#messageHeader').contains('Такого логина или пароля нет'); // Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible');// Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден пользователю
     })
  it('Восстановление пароля', function () {
    cy.visit('https://login.qa.studio/');
    cy.get('#forgotEmailButton').click();
    cy.get('#mailForgot').type('german@dolnikov.ru');
    cy.get('#restoreEmailButton').click();
    cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');
    cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })
   it('Неверный логин и верный пароль', function () {  
         cy.visit('https://login.qa.studio/');  //Зашли на сайт                         
         cy.get('#mail').type('germana@dolnikov.ru'); // Ввели неверный логин
         cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
         cy.get('#loginButton').click(); // Нажал войти
         cy.get('#messageHeader').contains('Такого логина или пароля нет'); // Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible');// Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден пользователю
     })
 it('Логин без @ и верный пароль', function () {  
         cy.visit('https://login.qa.studio/');  //Зашли на сайт                         
         cy.get('#mail').type('germandolnikov.ru'); // Ввели логин без @
         cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
         cy.get('#loginButton').click(); // Нажал войти
         cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); // Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible');// Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден пользователю
     })
 it('Проверка приведения логина к строчным буквам, тест должен упасть', function () {  
         cy.visit('https://login.qa.studio/');  //Зашли на сайт                         
         cy.get('#mail').type('GerMan@Dolnikov.ru'); // Ввели верный логин со строчными буквами
         cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
         cy.get('#loginButton').click(); // Нажала войти
         cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверяю, что после авторизации вижу текст
         cy.get('#messageHeader').should('be.visible');// Текст виден пользователю
         cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть крестик и он виден пользователю
     })
    