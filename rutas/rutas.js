import {Router} from "express"

const router = Router()

router.get("/inicio",(req,res)=>{
    res.render("index")
})

router.get("/abc",(req,res)=>{
    res.send("Estás en abc") 
})

router.get("/contactanos",(req,res)=>{
    res.render("contactanos") 
})

export default router