let responseApi1 = document.getElementById("response-1")
let btn1 = document.getElementById("btn-1")

async function fetchData1(){
    try {
        const response = await fetch("https://bored.api.lewagon.com/api/activity/")
        
        const data = await response.json()
        if (!data.activity) {
            throw new Error("Actividad no encontrada");
        }

        return data.activity
    } catch (error) {
        console.log(error);
        return "Algo salio mal"
    }
}
btn1.addEventListener("click", async()=>{
    responseApi1.innerHTML= "Cargando..."

    responseApi1.innerHTML= await fetchData1()
})

//Api2
let input = document.getElementById("search-anime");
let btn2 = document.getElementById("btn-2");
let responseApi2 = document.getElementById("response-2");

btn2.addEventListener("click", async () => {
    const value = input.value.trim();
    responseApi2.innerHTML = "Cargando...";

    try {
        const data = await fetchData2(value);  

        responseApi2.innerHTML = data.data.map(anime => {
            return `
                <div>
                    <h2>${anime.title}</h2>
                    <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
                </div>
            `;
        }).join(" "); 
    } catch (error) {
        responseApi2.innerHTML= "Algo salio mal"
    }

    ;
});

async function fetchData2(query) {
    const url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=5`;
        const response = await fetch(url);
        const data = await response.json();
        return data;
}

//Api3
let responseApi3 = document.getElementById("response-3")
let btn3 = document.getElementById("btn-3")

async function fetchData3(){
    try {
        const response = await fetch("https://catfact.ninja/fact")
        
        const data = await response.json()
        if (!data.fact) {
            throw new Error("Dato no encontrado");
        }
        console.log(data.fact);
        
        return data.fact
    } catch (error) {
        console.log(error);
        return "Algo salio mal"
    }
}

btn3.addEventListener("click", async ()=>{
    responseApi3.innerHTML= "Cargando..."
    responseApi3.innerHTML= await fetchData3()
})