
import "server-only";

const API_URL=process.env.API_URL;

// const controller=new AbortController();

// fetch("url",
//     {
//         signal:controller.signal
//     }
// )

// controller.abort();

export class ApiError extends Error{
    constructor(public status:number){
        super(`Api request failed : ${status}`);
        this.name="ApiError";
    }
}

export async function apiGet<T>(
    endpoint:string
):Promise<T>{
    if(!API_URL){
        throw new Error("API_URL is not configured");
    }

    const response=await fetch(
        `${API_URL}${endpoint}`,
        {
            cache:"force-cache",
            headers:{
                Accept:"application/json"
            },
            next:{
                revalidate:60
            }
        }
    );

    if(!response.ok){
        throw new ApiError(response.status);
    }

    return response.json() as Promise<T>;
}