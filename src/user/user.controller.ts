import { Controller, Get, Post, Query, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('api/users')
export class UserController {
    @Post()
    post() : string {
        return "Post user"
    }
    
    @Get()
    get(): string{
        return "Get user"
    }
    @Get('/profile')
    getProfile(@Query('name') name: string): string {
        return `Get user profile for ${name}`
    }

    @Get('/:id')
    getById(@Req() request: Request) : string{
        return `GET ${request.params.id}`
    }


}
