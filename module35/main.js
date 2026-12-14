function search(){
    var input, filter, ul, li, a, i, txtValue;
    input=document.getElementById("myInput")
    ul=document.getElementById("myList")
    li = ul.getElementsByTagName("li")
    filter= input.value.toUpperCase()

for(i=0; i<li.length; i++){
    a = li[i]
    txtValue = a.txtContent;
    if(txtValue.toUpperCase().indexOf(filter)>-1){
        li[i].style.display="block";
    }
    else{
         li[i].style.display="none";

    }
}

}