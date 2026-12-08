export const validate =(schema , source='query')=>{


    return (req, res, next)=>{

       const {value , error}= schema.validate(req[source] ?? {} , {
            abortEarly:false ,
            convert:true 
        });

        if(error){
            return res.status(400).json({
                success:false , message :'Validation faile'
            })
        }

        req[source]=value;

        next()
    }
}

export default validate