import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';


@Module({
  imports: [TypeOrmModule.forRoot({
    type:"postgres",
    username:"postgres",
    host:"localhost",
    port:5000,
    password:"dinor",
    database:"microservice",
    synchronize:true,
    autoLoadEntities:true
  }),ProductModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
