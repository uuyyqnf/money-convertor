function addMsg(text,sender){
    
    let box = document.getElementById('result_area');
    let msg = document.createElement('div');
    msg.className = "msg";

    msg.innerText = `${sender}:  ${text}`;
    box.appendChild(msg);
    box.scrollTop = box.scrollHeight;
}

function convert(value,course){
    let res = value * course;
    console.log(res)
    addMsg(res,'CONVERTER')
}


function btn(){
    let input = document.getElementById("input_convert").value.trim().toLowerCase();
    let parts = input.split(" ");
    addMsg(input,'USER')
    
    let start_money = Number(parts[0])
    let start_course = parts[1]
    let finish_course = parts[3]

    if (start_course == 'usd' && finish_course == 'euro'){
        let cours = 0.84
        convert(start_money,cours)
    }else if (start_course == 'euro' && finish_course == 'usd'){
        let cours = 1.18
        convert(start_money,cours)
    }else{
        alert("Sorry , server is not found")
    }
}