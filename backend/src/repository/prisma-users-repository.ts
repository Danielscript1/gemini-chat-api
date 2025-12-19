import { User } from "@prisma/client"
import prisma from "../config/database"

export class PrismaUserRepository{
    private prisma = prisma
    
    async createUser(data: Omit<User, "id">) {
        
        const user = await this.prisma.user.create({
            data
        })
        return user
    }

    async findByEmail(email: string) {
        
        const userWithSameEmail = await this.prisma.user.findUnique({
            where:{
                email:email
            }
        })
        return userWithSameEmail
    }
} 