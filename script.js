let todo = JSON.parse(localStorage.getItem("yavuzlar-todo")) || [];

function updateHTML(filterText = '') {
    const tableBody = document.getElementById('todo-body');
    tableBody.innerHTML = '';

    let displayList = [...todo].sort((a, b) => {
        if (a.status === 'tamamlandı' && b.status === 'beklemede') return 1;
        if (a.status === 'beklemede' && b.status === 'tamamlandı') return -1;
        return 0;
    });

    if (filterText) {
        displayList = displayList.filter(item => 
            item.name.toLowerCase().includes(filterText.toLowerCase())
        );
    }

    displayList.forEach(function(item) {
        const originalIndex = todo.indexOf(item);

        const tr = document.createElement('tr');

        const tdName = document.createElement('td');
        tdName.classList.add('todo-name');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.classList.add('check-box');

        if (item.status === 'tamamlandı') {
            checkbox.checked = true;
            tr.style.textDecoration = 'line-through';
            tr.style.opacity = '0.6';
        } else {
            checkbox.checked = false;
        }

        checkbox.onchange = function() {
            if (todo[originalIndex].status === 'beklemede') {
                todo[originalIndex].status = 'tamamlandı';
            } else {
                todo[originalIndex].status = 'beklemede';
            }
            
            localStorage.setItem('yavuzlar-todo', JSON.stringify(todo));
            updateHTML(document.getElementById('bar').value.trim());
        };

        const textNode = document.createTextNode(item.name);
        
        tdName.appendChild(checkbox);
        tdName.appendChild(textNode);

        const tdActions = document.createElement('td');
        tdActions.classList.add('actions-cell');
        
        const editButton = document.createElement('button');
        editButton.textContent = 'Düzenle';
        editButton.classList.add('btn-edit');
        editButton.onclick = function() {
            editTodo(originalIndex);
        };

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Sil';
        deleteButton.classList.add('btn-delete');
        deleteButton.onclick = function() {
            deleteTodo(originalIndex);
        };
        
        tdActions.appendChild(editButton);
        tdActions.appendChild(deleteButton);
        
        tr.appendChild(tdName);
        tr.appendChild(tdActions);
        
        tableBody.appendChild(tr);
    });
}

function addTodo() {
    const input = document.getElementById('bar').value.trim();
    
    if (input === '') {
        alert('Lütfen bir görev girin.');
        return;
    }

    const newTodo = {
        name: input,
        status: 'beklemede'
    };

    todo.push(newTodo);
    localStorage.setItem('yavuzlar-todo', JSON.stringify(todo));
    
    document.getElementById('bar').value = '';
    
    updateHTML();
}

function deleteTodo(index) {
    todo.splice(index, 1);
    localStorage.setItem('yavuzlar-todo', JSON.stringify(todo));
    updateHTML(document.getElementById('bar').value.trim());
}

function editTodo(index) {
    const newName = prompt('Görevi düzenleyin:', todo[index].name);
    if (newName !== null && newName.trim() !== '') {
        todo[index].name = newName.trim();
        localStorage.setItem('yavuzlar-todo', JSON.stringify(todo));
        updateHTML(document.getElementById('bar').value.trim());
    }
}

document.getElementById('search-button').onclick = function() {
    const searchText = document.getElementById('bar').value.trim();
    updateHTML(searchText);
};

document.getElementById('bar').onkeyup = function(e) {
    if (e.key === 'Enter') {
        const searchText = this.value.trim();
        updateHTML(searchText);
    }
};

updateHTML();