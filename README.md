# todoMVC_cypress
Web automation testing for TodoMVC website using Cypress
# TodoMVC Cypress Automation

End-to-end web automation tests for the [TodoMVC](http://todomvc.com/) website, built with the Cypress framework.

This project is the result of my learnings from the **3-day Web Automation Bootcamp** hosted by the Qualiters Club community.

## 🚀 Technologies Used

*   **Node.js**: v18.16.1
*   **Cypress**: For reliable end-to-end testing
*   **Yarn**: Package manager

## 📁 Project Structure

This project follows a **Page Object Model (POM)** structure to keep tests maintainable and readable.

## ⚙️ Project Setup

Follow these steps to set up the project locally:

1.  **Install Node.js**: Download and install from [nodejs.org](https://nodejs.org/).
2.  **Install Yarn** globally: `npm install -g yarn`
3.  **Clone this repository** and navigate to its folder.
4.  **Open the project** in Visual Studio Code (or your preferred editor).
5.  **Install project dependencies**:
    ```bash
    yarn install
    ```
6.  **Install Cypress** (if not done as a dev dependency):
    ```bash
    npm install -g cypress
    ```

## 🧪 How to Run Tests

You can run tests in interactive or headless mode.

### Open Cypress Test Runner (Interactive GUI)
To open the Cypress App and run tests visually:
```bash
yarn run cypress open
```
Then, select a test spec file (.spec.js) from the list to execute.

## Tests Created
The following automated test scenarios have been implemented:

. Add a new todo item

. Mark a todo item as complete

. Filter todo items (All, Active, Completed)

. Delete a todo item


## Reporting
https://docs.cypress.io/guides/cloud/recorded-runs#Run-Details https://antontelesh.github.io/testing/2019/02/04/mochawesome-merge.html https://talkingabouttesting.com/2021/02/14/como-rodar-testes-em-modo-headless-com-cypress/#:~:text=Para%20executar%20os%20testes%20em,cypress%20run%20(veja%20abaixo). https://vitormarinheiroautomation.medium.com/aprenda-a-gerar-reports-do-cypress-com-cucumber-4b31b21a46ab https://github.com/WasiqB/multiple-cucumber-html-reporter?source=post_page-----4b31b21a46ab--------------------------------

## Contact
email: travassos1985@gmail.com
Linkedin: www.linkedin.com/in/patricia-travassos-oliveira

