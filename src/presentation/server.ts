import { checkService } from "../domain/use-cases/checks/checkservice";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { LogRepositoryImpl } from "../infrastructure/datasources/repositories/log.repository.impl";
import { cronService } from "./cron/cron-service";


const fileSystemLogRepository =  new LogRepositoryImpl(
    new FileSystemDataSource(),
);




export class Server {

    public static start(){

        console.log("Servidor iniciado");

        cronService.createJob( "*/5 * * * * *", () => {
            new checkService(
                fileSystemLogRepository,
               () => console.log(`Succes`),
             (error) => console.log(error)
            ).execute("https://www.google.com");
        } );


    }

}
