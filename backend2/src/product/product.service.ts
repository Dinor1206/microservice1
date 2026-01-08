import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(@InjectModel(Product.name)private productModel:Model<Product>){}

 async create(createProductDto: CreateProductDto) {
    return this.productModel.create(createProductDto);
  }

   async findAll() {
    return this.productModel.find();
  }

async  findOne(id: number) {
  const product=this.productModel.findById(id)
  if(!product) throw new NotFoundException()
    return product;
  }

 async update(id: number, updateProductDto: UpdateProductDto) {
   const product = this.productModel.findById(id);
   if (!product) throw new NotFoundException();
    return this.productModel.findByIdAndUpdate(id,updateProductDto);
  }

    async remove(id: number) {
       const product = this.productModel.findById(id);
       if (!product) throw new NotFoundException();
    return this.productModel.findByIdAndDelete(id);
  }
}
