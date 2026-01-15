import { checkService } from "../domain/use-cases/checks/checkservice";
import { cronService } from "./cron/cron-service";


export class Server {

    public static start(){

        console.log("Servidor iniciado");

        cronService.createJob( "*/5 * * * * *", () => {
            new checkService(
               () => console.log(`Succes`),
             (error) => console.log(error)
            ).execute("https://www.google.com");
        } );


    }

}
