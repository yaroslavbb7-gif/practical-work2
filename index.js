const button = document.getElementById("js-button");

    button.addEventListener("click", (event) =>
    {
        button.textContent = "Застосунок JS - Працює";
        console.log("застосунок javascript працює успішно!")
        setTimeout(() =>{
            button.textContent = "Перевірити роботу JavaScript"
        }, 1000);
    }
);

function additionalButton(){
    document.getElementById("add-info").textContent = "Azure відповідає наступним стандартам: GDPR, ISO 27001, ISO 27017, ISO 27018, ISO 20000-1, ISO 22301, ISO 9001 та іншим.";
}