//selecting popupbox,popupoverlay,button

var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popupbox")
var addpopupbutton=document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})
//select cancel button

var cancelbutton=document.getElementById("cancel")
cancelbutton.addEventListener("click",function(event) {
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

//select container,addbook,booktittle,bookauthor,bookdescripton

var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktittleinput=document.getElementById("booktittleinput")
var bookauthorinput=document.getElementById("bookauthorinput")
var bookdescriptioninput=document.getElementById("bookdescription")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=` <h2>${booktittleinput.value}</h2>
            <h5>${bookauthorinput.value}</h5>
              <p>${bookdescriptioninput.value}</p>
              <button onclick="deletebook(event)">delete`
    container.append(div)
     popupoverlay.style.display="none"
    popupbox.style.display="none"
})

function deletebook(event){
  event.target.parentElement.remove() 
}

