import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductModule } from './product/product.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      "mongodb+srv://dinoraromonberganova_db_user:UFBixArwUqkwJvrp@cluster0.sqw9hlr.mongodb.net/?appName=Cluster0"
    ),ProductModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
