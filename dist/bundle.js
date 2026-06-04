(function () {
  'use strict';

  class Task {
    constructor(message) {
      this.message = message;
    }

    run() {
      console.log(this.message);
    }
  }

  class User {
    constructor(task) {
      this.task = task;
    }

    do() {
      this.task.run();
    }
  }

  const task = new Task('Hello from Task!');
  const user = new User(task);

  user.do();

})();
