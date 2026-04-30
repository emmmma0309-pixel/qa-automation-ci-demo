(function () {
  var STORAGE_KEY = 'qa_demo_tasks';

  try {
    if (sessionStorage.getItem('qa_demo_logged_in') !== '1') {
      window.location.href = 'login.html';
    }
  } catch (_) {
    window.location.href = 'login.html';
  }

  var form = document.getElementById('task-form');
  var taskInput = document.getElementById('task-name');
  var listEl = document.getElementById('task-list');
  var emptyEl = document.getElementById('task-empty');
  var messageEl = document.getElementById('task-message');
  var logoutBtn = document.getElementById('logout-btn');

  function loadTasks() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function showTaskMessage(text) {
    messageEl.textContent = text;
    messageEl.className = 'msg error';
    messageEl.hidden = !text;
  }

  function clearTaskMessage() {
    messageEl.textContent = '';
    messageEl.hidden = true;
  }

  function render() {
    var tasks = loadTasks();
    listEl.innerHTML = '';

    if (tasks.length === 0) {
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
    }

    tasks.forEach(function (task) {
      var li = document.createElement('li');
      li.className = 'task-item' + (task.completed ? ' completed' : '');
      li.dataset.id = task.id;

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!task.completed;
      cb.setAttribute('aria-label', 'Mark completed');
      cb.addEventListener('change', function () {
        toggleComplete(task.id, cb.checked);
      });

      var span = document.createElement('span');
      span.className = 'task-name';
      span.textContent = task.name;

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn-danger';
      del.textContent = 'Delete';
      del.addEventListener('click', function () {
        deleteTask(task.id);
      });

      li.appendChild(cb);
      li.appendChild(span);
      li.appendChild(del);
      listEl.appendChild(li);
    });
  }

  function addTask(name) {
    var tasks = loadTasks();
    var id = String(Date.now());
    tasks.push({ id: id, name: name, completed: false });
    saveTasks(tasks);
    render();
  }

  function toggleComplete(id, completed) {
    var tasks = loadTasks();
    var next = tasks.map(function (t) {
      return t.id === id ? { id: t.id, name: t.name, completed: completed } : t;
    });
    saveTasks(next);
    render();
  }

  function deleteTask(id) {
    var tasks = loadTasks().filter(function (t) {
      return t.id !== id;
    });
    saveTasks(tasks);
    render();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearTaskMessage();
    var name = (taskInput.value || '').trim();
    if (!name) {
      showTaskMessage('Task name is required');
      return;
    }
    addTask(name);
    taskInput.value = '';
  });

  logoutBtn.addEventListener('click', function () {
    try {
      sessionStorage.removeItem('qa_demo_logged_in');
    } catch (_) {}
    window.location.href = 'login.html';
  });

  render();
})();
