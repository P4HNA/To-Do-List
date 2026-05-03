let txtBox = document.getElementById("txtBox");
let backgroundBlur = document.querySelector(".background_blur");
const BoxList = document.getElementById("TheListUse");
const BoxTrashList = document.getElementById("TheListTrashbin");
let FlipTheBox = document.querySelector(".innerContainer");
let animation_inner2 = document.querySelector(".inner_Container")
let animation_inner = document.getElementById("innerContainer-animate");
function btnRemoveStyle(btn){
    btn.textContent = "Remove";
    btn.style.backgroundColor = "rgb(255, 0, 0)";
    btn.style.color = "white";
    btn.style.borderRadius = "5px";
    btn.style.border = "1px solid black";
    btn.style.height = "40px";
}
function listProperty(styleThem){
    styleThem.style.display ="flex";
    styleThem.style.justifyContent = "space-between";
    styleThem.style.alignItems = "center";
    styleThem.style.border = "1px solid black";
    styleThem.style.borderRadius = "5px";
    styleThem.style.padding = "10px";
    styleThem.style.width = "100%";
}
function TextArrangement(text){
    text.style.width = "50%";
    text.style.overflowWrap = "break-word";
    text.style.height = "auto";
}
function CompletedBtn(Complete){
    Complete.textContent = "Completed";
    Complete.style.backgroundColor = "#90EE90";
}
function BackgroundBlur(blur){
    blur.style.backdropFilter = "blur(5px)";
    blur.style.position = "fixed";
    blur.style.inset = "0";
}
txtBox.addEventListener('keypress', (event) => {
    if(event.key === "Enter"){
        if(txtBox.value !== ""){
            let createList = document.createElement("li");
            BoxList.append(createList);
            
            if(BoxList.children.length > 0){
                let btnRemove = document.createElement("button");
                let textValue = document.createElement("p");
                textValue.textContent = txtBox.value;
                
                btnRemoveStyle(btnRemove);
                createList.append(textValue, btnRemove);
                listProperty(createList);
                TextArrangement(textValue);
                
                btnRemove.addEventListener("mouseenter", () => {
                    btnRemove.style.opacity = "0.8";
                    btnRemove.style.cursor = "pointer";
                });
                
                btnRemove.addEventListener("mouseout", () => {
                    btnRemove.style.opacity = "1";
                    btnRemove.style.cursor = "pointer";
                });
                
                btnRemove.addEventListener("click", () => {
                    btnRemove.style.opacity = "1";
                    btnRemove.style.cursor = "progress";
                    createList.remove();
                    BoxTrashList.append(createList);
                    if(BoxTrashList.children.length > 0){
                        CompletedBtn(btnRemove);
                        textValue.style.textDecoration = "line-through";
                        btnRemove.addEventListener("mouseenter", () => {
                            btnRemove.style.cursor = "not-allowed";
                        });
                    }
                });
            }
        } else {
            alert("You must enter something");
        }
        txtBox.value = "";
    }
});
function ClearAllTrash(){
    backgroundBlur.style.display = "flex";
}

function ConfirmBtn(){
    if(BoxTrashList.children.length > 0){
        BoxTrashList.textContent = "";
        backgroundBlur.style.display = "none";
    }else{
        if(confirm("No value were found in the completed-list ")){
            backgroundBlur.style.display = "none";
        }
    }
}
function CancelBtn(){
    backgroundBlur.style.display = "none";
}
function FlipItBack(){
    FlipTheBox.style.transform = "rotateY(180deg)";   
}
function FlipItFront(){
    FlipTheBox.style.transform = "rotateY(0deg)";   
}
