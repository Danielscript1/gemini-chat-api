export class ResourceNotFoundError extends Error {
    constructor(){
        super("Usuario nao encontrado")
    }
}