// Read and update
let h4=document.querySelectorAll("h4");
let parent = document.querySelector(".todos");
let input = document.querySelector("input");


// delete
function deletetodo(index){
    const element = document.querySelector(".todo-"+index);
    element.parentElement.removeChild(element);

}
// add
let nextid=1;
function addtodo() {
    const currentid=nextid;
    let div = document.createElement("div");
    let h4 = document.createElement("h4");
    let button = document.createElement("button");
    button.innerHTML="Delete";
    button.addEventListener("click",()=>deletetodo(currentid));
    button.className="delete";
    div.classList.add(`todo-${nextid}`);
    div.classList.add("flex");
    

    h4.textContent = `${nextid}. ${input.value}`;
    div.appendChild(h4);
    div.appendChild(button);
    parent.appendChild(div);
    nextid++;
    input.value="";
}