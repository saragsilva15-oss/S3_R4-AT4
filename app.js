const express =require("express");
const app = express();
const PORT =8081;
const fs =require("fs");


app.get("/usuarios", (req, res)=>{
    try {
        const data =fs.readFileSync("./usuarios.json", "utf-8");
        let usuarios = JSON.parse(data);

        const{nomeUsuarios}=req.query;
        if(nomeUsuarios){
            usuarios=usuarios.filter(usuario=>
                usuario.nome.toLowerCase()
                .includes(nomeUsuarios.toLowerCase())
            );
        }
        res.status(200).json(usuarios);
    } catch (error) {
        console.error("Error ao ler arquivos JSON", error);
        res.status(500).json({message:"Error interno do servidor"});
        
    }
})
app.listen(PORT, ()=> { 
    console.log(`Servidor rodando em http:\\localhost: ${PORT}`);
})