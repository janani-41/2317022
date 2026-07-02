const axios=require('axios');
require('dotenv').config({path:'../.env'});
async function Log(stack,level,pkg,message){
    try{
        await axios.post('http://4.244.186.213/evaluation-service/logs',{
            stack:stack.toLowerCase(),
            level:level.toLowerCase(),
            package:pkg.toLowerCase(),
            message:message
        },{
            headers:{'Authorization':`Bearer ${process.env.ACCESS_TOKEN}`}
        });
    }catch(err){
        console.log("Log Transmission Error");
    }
}
module.exports=Log;
