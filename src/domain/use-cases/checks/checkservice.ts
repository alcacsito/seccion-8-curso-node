import { log } from "node:console";
import { LogRepository } from "../../repository/log.repository";
import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";

interface checkServiceUseCase {
    execute(url: string):Promise<boolean>;
}

type succesCallback = (() => void | undefined);
type errorCallback = (( error: string ) => void) | undefined;


export class checkService implements checkServiceUseCase {

   constructor(
        private readonly logRepository: LogRepository,
        private readonly succesCallback: succesCallback,
        private readonly errorCallback: errorCallback
   ) {


    
   }

    public async execute(url: string):Promise<boolean> {
    
        try {

            const req = await fetch(url);
            if( !req.ok ) {
                throw new Error(`error en checkService ${url}`);
            }

            const log = new LogEntity(`Service ${url} is UP`, LogSeverityLevel.low);
            this.logRepository.saveLog(log);
            this.succesCallback && this.succesCallback();
            console.log(`checkService: ${url} is UP`);
            return true;
        } catch (error) {
            const errroMessage = `${url} is not ok. ${error}`;
            const log = new LogEntity(`${errroMessage}`, LogSeverityLevel.high);
            this.logRepository.saveLog(log);
            this.errorCallback && this.errorCallback(`${errroMessage}`);
            return false;
        }

        
    }      
}