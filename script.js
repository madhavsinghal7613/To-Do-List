 const addtask = () => {
   let input = document.querySelector(".placeholder");
   let input2 = input.value;
   let container = document.querySelector(".container");

   if (input2 === "") {
     alert("Please Enter What You Want To Do");
    return;
  }
  else{
    let height = 40;
    let currentHeight = parseInt(window.getComputedStyle(container).height, 10);
    let newheight = currentHeight + height;
    container.style.height = newheight + 'px';
  }
  while(input2.length > 20){
    alert("Please Enter A Task With Less Than 20 Characters");
    return;
  }
  
  let li = document.createElement("li");
  li.textContent = input2;

  let button = document.createElement("button");
  button.textContent = "x"
  button.classList.add("delete-btn");
  button.onclick = function () {
    li.remove();
    let height = 40;
    let currentHeight = parseInt(window.getComputedStyle(container).height, 10);
    let newheight = currentHeight - height;
    container.style.height = newheight + 'px';
  }



  li.appendChild(button);

  document.querySelector(".tasklist").appendChild(li);

  input.value = "";
}


// const incrementValue = 20;
// const currentHeight = parseInt(window.getComputedStyle(container).height, 10);
// const newHeight = currentHeight + incrementValue;
// container.style.height = newHeight + 'px';


// The window.getComputedStyle() method in JavaScript returns a read-only object that contains the resolved values of all CSS properties of an element, as they are actually rendered by the browser