const frm = document.querySelector("form")
const resp = document.querySelector("h2")

frm.addEventListener("submit", (e)=> {
    e.preventDefault()

    const peso = Number(frm.peso.value)
    const altura = Number(frm.altura.value)
    
    const regexAltura = /^(0\.[5-9]\d|1\.\d{2}|2\.[0-4]\d|2\.50)$/;
    if(!regexAltura.test(altura)){
        alert("Formato de peso incorreto, deve ser seguindo o exemplo: 1.78")
        return
    }

    const IMC = peso / Math.pow(altura , 2)

    resp.innerHTML = `Esse é seu IMC ${IMC}`
})

