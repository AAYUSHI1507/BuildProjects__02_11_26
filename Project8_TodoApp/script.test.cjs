const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

class MockElement {
    constructor(id = '') {
        this.id = id;
        this.children = [];
        this.listeners = {};
        this.hidden = false;
        this.value = '';
        this.checked = false;
        this.dataset = {};
        this.className = '';
        this.textContent = '';
        this.attributes = {};
    }

    addEventListener(name, callback) {
        this.listeners[name] = callback;
    }

    append(...elements) {
        this.children.push(...elements);
    }

    replaceChildren(...elements) {
        this.children = [...elements];
    }

    setAttribute(name, value) {
        this.attributes[name] = value;
    }

    closest(selector) {
        return selector === '.task-delete' && this.className === 'task-delete' ? this : null;
    }

    focus() {}
}

test('tasks can be added, completed, filtered, persisted, and cleared', () => {
    const ids = [
        'TodoTaskForm', 'taskInput', 'listOfTasks', 'AllTasks', 'ActiveTasks',
        'completedTasks', 'ClearCompleted', 'noOfItemsLeft'
    ];
    const elements = Object.fromEntries(ids.map(id => [id, new MockElement(id)]));
    const document = {
        getElementById: id => elements[id],
        createElement: () => new MockElement()
    };
    const savedValues = {};
    const localStorage = {
        getItem: key => savedValues[key] ?? null,
        setItem: (key, value) => { savedValues[key] = value; }
    };
    const window = {
        location: { hash: '' },
        listeners: {},
        addEventListener(name, callback) {
            this.listeners[name] = callback;
        }
    };

    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8'),
        { document, window, localStorage, Math, Date, Object, JSON }
    );

    elements.taskInput.value = 'Write tests';
    elements.TodoTaskForm.listeners.submit({ preventDefault() {} });
    assert.equal(elements.AllTasks.children.length, 1);
    assert.equal(elements.ActiveTasks.children.length, 1);
    assert.equal(elements.completedTasks.children.length, 0);
    assert.notEqual(
        elements.AllTasks.children[0].children[0].id,
        elements.ActiveTasks.children[0].children[0].id
    );
    assert.equal(
        elements.ActiveTasks.children[0].children[1].htmlFor,
        elements.ActiveTasks.children[0].children[0].id
    );
    assert.equal(elements.ActiveTasks.children[0].children[2].attributes['aria-label'], 'Delete task');

    elements.taskInput.value = 'Delete this';
    elements.TodoTaskForm.listeners.submit({ preventDefault() {} });
    const deleteButton = elements.ActiveTasks.children[1].children[2];
    elements.listOfTasks.listeners.click({ target: deleteButton });
    assert.equal(elements.AllTasks.children.length, 1);
    assert.equal(elements.ActiveTasks.children.length, 1);
    assert.equal(JSON.parse(savedValues.taskList)[0].taskInput, 'Write tests');

    const checkbox = elements.ActiveTasks.children[0].children[0];
    checkbox.checked = true;
    elements.listOfTasks.listeners.change({ target: checkbox });
    assert.equal(elements.ActiveTasks.children.length, 0);
    assert.equal(elements.completedTasks.children.length, 1);
    assert.equal(elements.completedTasks.children[0].className, 'task-item completed');
    assert.equal(elements.completedTasks.children[0].children[1].textContent, 'Write tests');
    assert.equal(JSON.parse(savedValues.taskList)[0].completed, true);

    window.location.hash = '#completedTasks';
    window.listeners.hashchange();
    assert.equal(elements.completedTasks.hidden, false);
    assert.equal(elements.AllTasks.hidden, true);

    elements.ClearCompleted.listeners.click({ preventDefault() {} });
    assert.equal(JSON.parse(savedValues.taskList).length, 0);
});