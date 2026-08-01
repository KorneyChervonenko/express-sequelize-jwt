# Todo App with Express, Sequelize, JWT, and Zod

This project idea came while I was watching chapter 3 of the video  
**Backend Full Course | NodeJS ExpressJS PostgreSQL Prisma & Docker**  
([link to the moment](https://youtu.be/9BD9eK9VqXA?t=5643)).

Instead of following the exact stack from the course, I decided to build it a bit differently:
I added **Zod validation** for strict request checking, used **Sequelize** for database interaction, separated **controllers** for cleaner architecture, and introduced a few
other improvements such as centralized constants and a global error handler.

The result is a small but complete backend project with:
- User registration and login using hashed passwords and JWT authentication
- CRUD operations for todos linked to users
- Validation of request bodies and parameters with Zod
- Sequelize models with associations between `User` and `Todo`
- Modular structure with controllers, routes, middleware, and schemas

The contents of the **`public`** folder I left untouched — it remains exactly as it looks in the original author’s project from the video.

This project is primarily a learning exercise, combining ideas from the course with my own
preferences for structure and tooling.
