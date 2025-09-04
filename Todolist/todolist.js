const todolist=[];

render();
function render(){
    let s='';
    for(let i=0;i<todolist.length;i++){
        const cobj=todolist[i]; 
        const {names,duedate}=cobj;
        const h=`
        <div>${names}</div> 
        <div>${duedate}</div>
        <button class="delete-todo-button" onclick="
            todolist.splice(${i},1);
            render();
            " class="delete-btn">Delete</button>
        `;
        s+=h;
    } 
    document.querySelector('.js-todo-list').innerHTML=s;
}
function addtodo(){
    const a=document.querySelector('.name-input');
    const names=a.value;
    const e=document.querySelector('.due-date-input');
    const duedate=e.value;
    todolist.push({names,duedate});
    a.value='';
    render(); 
}