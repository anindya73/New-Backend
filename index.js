import express from 'express'
import logger from "./logger.js";
import morgan from "morgan";
 const app=express()
 const port=process.env.PORT ||3000
app.use(express.json())
 const morganFormat = ":method :url :status :response-time ms";
app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  }),
);
const a=10
 app.get("/",(req,res)=>{
    res.send("Hello from  ani")
 })
 app.get("/ice-tea", (req, res) => {
   res.send("would you like to have ice tea");
 });

 app.get("/twitter", (req, res) => {
   res.send("Hey this is my x handle-ani73");
 });
//create tea
 app.use(express.json())
 let teaData=[]
 let nextId=1
 app.post('/teas',(req,res)=>{
    const {name,price}=req.body
    const newTea={id:nextId++,name,price}
    teaData.push(newTea)
    res.status(201).send(newTea)
 })
// respond all tea
 app.get('/teas',(req,res)=>{
    res.status(201).send(teaData)
 })
// respond specific tea by id
 app.get('/teas/:id',(req,res)=>{
    const tea =teaData.find(t=>t.id===parseInt(req.params.id))
    if(!tea){
      return  res.status(404).send("Tea not found")
    }
    res.status(201).send(tea)
 })
 //update
 app.put("/teas/:id", (req, res) => {
   const tea = teaData.find((t) => t.id === parseInt(req.params.id));
   if (!tea) {
    return res.status(404).send("Tea not found");
   }
   const{name,price}=req.body
   tea.name=name
   tea.price=price
   res.status(200).send(tea)
 });

 //delete
 app.delete("/teas/:id",(req,res)=>{
   const index=teaData.findIndex(t=>t.id===parseInt(req.params.id))
   if(index===-1){
    return  res.status(400).send("Tea not found")
   }
   teaData.splice(index,1);
   res.status(201).send("Tea deleted succussuflly")
 })
 app.listen(port,()=>{
    console.log(`server is listening to the port:${port}`)
 })