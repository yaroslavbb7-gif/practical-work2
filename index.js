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