import { Express } from "express"
import express,{
    NextFunction ,
    Request,
    Response,
} from "express"



export const bootstrap =async ()=>{
    const app: Express = express();
    const PORT: number | string =3000;

    // call bootstrap
app.get("/",(req: Request,res:Response,next: NextFunction): Response => {
    return res.status(200).json({message: "welcome to Soial App"});

});
app.listen(PORT,() => {
console.log(`server is running on http:/127.0.0.1:${PORT}`);
});

};