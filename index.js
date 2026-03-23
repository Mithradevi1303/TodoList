
    function addtask(){
        const input=document.getElementById("input-task")
        const task=input.value
        if(task=="") return
        const li=document.createElement("li")
        li.innerText=task
        const delbutton=document.createElement("button")
        delbutton.innerText="delete"
        delbutton.onclick=() =>li.remove()
        li.appendChild(delbutton)
        document.getElementById("task-list").appendChild(li)
        input.value=""
    }
    
