import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { NewsModule } from './news/news.module';
import { CarouselsModule } from './carousels/carousels.module';
import { ApplicationsModule } from './applications/applications.module';
import { MessagesModule } from './messages/messages.module';
import { CompanyInfoModule } from './company-info/company-info.module';
import { UploadModule } from './upload/upload.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    PrismaModule,
    AuthModule,
    ProductsModule,
    NewsModule,
    CarouselsModule,
    ApplicationsModule,
    MessagesModule,
    CompanyInfoModule,
    UploadModule,
    CommonModule,
  ],
})
export class AppModule {}
