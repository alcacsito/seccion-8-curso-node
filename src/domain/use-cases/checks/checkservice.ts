interface checkServiceUseCase {
    execute(url: string):Promise<boolean>;
}

type succesCallback = () => void;
type errorCallback = ( error: string ) => void;


export class checkService implements checkServiceUseCase {

   constructor(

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

            this.succesCallback();
            console.log(`checkService: ${url} is UP`);
            return true;
        } catch (error) {
            
            console.log(error);

            this.errorCallback(`${error}`);
            return false;
        }

        
    }      
}