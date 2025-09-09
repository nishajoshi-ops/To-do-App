
  const todoList =JSON.parse(localStorage.getItem('todoList'))|| [{                         //we can also const todoList = []  & when loading load from local storage//
      name:'make dinner',
      dueDate:'2022-12-22'
      },{
      name:'wash dishes',
      dueDate:'2022-12-12'
  }
  ]; //create array/

  renderTodoList();                            //we want display this to-do list on page so we call this function//

  function renderTodoList ()  {

        let todoListHTML = '';

        for(let i = 0; i < todoList.length; i++)  {

        const todoobject = todoList[i];

        //const name = todoobject.name;
        //const dueDate = todoobject.dueDate;

        const {name,dueDate} = todoobject;    //destructering is shortcut above instruction & it can also used for multiple property.// 
        const html = `

        <div>${name}</div>
        <div>${dueDate}</div> 
        
        <button onclick="
          todoList.splice(${i},1);
          renderTodoList();  
          saveToStorage();
        " class = "delete-todo-button"> Delete </button> 
        `;
        todoListHTML += html ;
        }
        //console.log (todoListHTML);
        document.querySelector('.js-todo-list') .innerHTML = todoListHTML;
        }

    function addTodo( ){
        const inputElement = document.querySelector('.js-name-input');

        const name =inputElement.value;

        const dateInputElement = document.querySelector('.js-date-input')
        const dueDate = dateInputElement.value;

        todoList.push({  
                      //lets add name & due date together//
        //name:name,
        //dueDate:dueDate,
        name,                       //short-hand property//
        dueDate});


        inputElement.value = '';

         renderTodoList();       //everytime we add to list we are also going to display thid again//

        // Whenever we update the todo list, save in localStorage.
         saveToStorage();
       }

    function saveToStorage() {
          localStorage.setItem('todoList', JSON.stringify(todoList));
         }