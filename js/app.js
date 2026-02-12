let draggedItem=null;
// to initilize drag behaviour on current items 
function wireDraggable(item){
    item.addEventListener('dragStart',()=>{
       draggedItem=item;
       item.classList.add('dragging')
    })
    item.addEventListener('dragEnd',()=>{
        draggedItem=null;
       item.classList.remove('dragging')
    })

    //delete button 
    const del=item.querySelector(".delete-btn");
    if(del){
        del.addEventListener("click",(e)=>{
            e.stopPropagation();//avoid trigerring drag 
            item.remove()
        })
    }
}

//items wrapper 
document.querySelectorAll(".items").forEach(wrapper=>{
    wrapper.addEventListener('dragover',(e)=>{
        e.preventDefault();
        const afterElement=getDragAfterElement(wrapper,e.clientY)
        if(!draggedItem) return ;
        if(afterElement==null){
             wrapper.appendChild(draggedItem)
        }
        else{
            wrapper.insertBefore(draggedItem,afterElement)
        }
    })
})

function getDragAfterElement(container,y){
   const items=[...container.querySelectorAll('.item:not(.dragging)')]
   return items.reduce((closest,child)=>{
     
   })
}