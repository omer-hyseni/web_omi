function validation(){
    var name=document.getElementById("name").value  
    var valid_name_redex=/^[a-zA-Z]+$/

    var age=document.getElementById("age").value  
    var valid_age_redex=/^[0-9]+$/

    if(name.match(valid_name_regex)){
        return true;
    }else{
        document.getElementById("name_error").style.visibility="visible"
         document.getElementById("name").style.vborderColor="red"
         return false;
    }

    if(age.match(valid_age_regex)){
        return true;
    }else{
        document.getElementById("age_error").style.visibility="visible"
         document.getElementById("age").style.vborderColor="red"
         return false;
    }
}