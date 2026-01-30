let container = document.querySelector("#activity-container");

let getActivity = async () => {

    let params = new URLSearchParams();
    
    //Filtrera baserat på participants

    let participants = document.querySelector("[name='participants']:checked")
    if(participants.value !== ""){
        params.append("participants", participants.value)
    }
    //Filtrera baserat på type

    let type = document.querySelector("select[name='type']");
    if(type.value !== ""){
        params.append("type", type.value)
    }

    //Filtrera baserat på pris

    let isFree = document.querySelector("#free").checked;
    if(isFree){
        params.append("price", "0");
    }

    let response = await fetch("https://bored.api.lewagon.com/api/activity?" + params.toString());                     
    let json = await response.json();
    console.log(json);
    container.innerHTML = `
    <p><strong>Aktivitet:</strong> ${json.activity}</p>
    <p><strong>Typ:</strong> ${json.type}</p>
    <p><strong>Deltagare:</strong> ${json.participants}</p>
    <p><strong>Pris:</strong> ${json.price}</p>
    `
}

let btn = document.querySelector("#getActivity");

btn.addEventListener("click", getActivity)