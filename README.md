<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

## Following learning video on youtube

- if you clonned this, first do:

```bash
echo "DATABASE_URL="file:./dev.db"" > .env
```

- then

```bash
npm install
npx prisma generate
```

- This is to accompany nice `nestjs` learning video on [youtube](https://www.youtube.com/watch?v=8_X0nSrzrCw&t=4724s)
- Was trying to follow...

## Create custom module:

- Custom `users` Module creation

```bash
nest g mo users
```

- put inside:

```
  @Module({
  controllers: [],
  providers: [],
  })
```

- Create custom `users` controller and service

```bash
nest g co users
nest g s users
```

- this will add to @Module controller & provider
- All route go in the `order` of routes
- import `ParseInt` transforms `string` numbers to numeric data and helps to display errors if not conforms
- Create DTO-s for every usage, e.g creating, updating `user`. Install `PartialType` to extend one DTO to another:

```bash
npm i @nestjs/mapped-types -D
```

- Validators and Transformators, put validation to DTO
- Adding Prisma (I'm doing with `SQlite`)
- ~Important~ to install specific `Prisma` version @6.19.0

```bash
# installs Prisma CLI as dev dependency
npm i prisma@6.19.0 -D
```

```bash
# initializes with SQlite, creates configs
npx prisma init --datasource-provider sqlite
```

- fill the `prisma.scheema`
- this should be inside:

```
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

- delete `prisma.config.ts` if created

```bash
npx prisma generate
```

```bash
# installs Prisma Client (actual runtime dependencies)
npm install @prisma/client@6.19.0
```

`prisma.config.ts`

- create first migration

```bash
npx prisma migrate dev --name init
```

- if made any changes to schema:

```bash
npx prisma generate
npx prisma migrate dev --name <input_proper_name>
npx prisma generate
```

- now create database `module` and `service`

```bash
nest g mo database
nest g s database
```

- add exports in module just created `  exports: [DatabaseService],`
- `important` current version of Prisma need to add PrismaClient in `DatabaseService` linke this:
  `import { PrismaClient } from 'generated/prisma';`
- create resource `employee`

```bash
nest g res employee
```

- `async` all methods in service

- confirm `REST API` and `CRUD` entry points
- rm `entities` and `dto` folders as we're using `Prisma`
- add imports for Prisma like that:
- in `EmployeesController` and `EmployeesService` - `import { Prisma, Role } from 'generated/prisma';`
- and in `EmployeesService` add `DatabaseService` import and constructor
