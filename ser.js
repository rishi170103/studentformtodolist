function savedata(event)
{
    event.preventDefault();
    let name=document.getElementById("name").value.trim()
    let age=document.getElementById("age").value.trim()
    let course=document.getElementById("course").value.trim()
    let email=document.getElementById("email").value.trim()
    let gender=document.querySelector('input[name="Gender"]:checked')
    if(!name||!age||!course||!email||!gender)
    {
       alert("please enter your  detail")
       return
    }
    var genderinput=gender.value
    //var table=document.getElementById("table-form")
    var table = document.getElementById("table-body")

    var newitem=document.createElement("tr")
    function createcell(value)
    {
        var td=document.createElement("td")
        td.append(value)
        return td
    }
    newitem.append(
        createcell(name),
        createcell(age),
        createcell(genderinput),
        createcell(course),
        createcell(email)

    )
    var actionTd=document.createElement("td")
    var dtnbtn=document.createElement("button")
    dtnbtn.append("Delete")
    dtnbtn.onclick=function(){
        newitem.remove()
    }
    actionTd.append(dtnbtn)
    newitem.append(actionTd)
    table.append(newitem)


    
}