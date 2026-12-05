import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AlocacaoModule } from './alocacao/alocacao.module';
import { CursaModule } from './cursa/cursa.module';
import { CursoModule } from './curso/curso.module';
import { DepartamentoModule } from './departamento/departamento.module';
import { DisciplinaModule } from './disciplina/disciplina.module';
import { EstudanteModule } from './estudante/estudante.module';
import { HorarioModule } from './horario/horario.module';
import { LecionaModule } from './leciona/leciona.module';
import { PlanoModule } from './plano/plano.module';
import { ProfessorModule } from './professor/professor.module';
import { ProjetoModule } from './projeto/projeto.module';
import { SalaModule } from './sala/sala.module';
import { SemestreModule } from './semestre/semestre.module';
import { TurmaModule } from './turma/turma.module';
import { UsuarioModule } from './usuario/usuario.module';
import { VinculoModule } from './vinculo/vinculo.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'postgres.crg01h5ulebv.us-east-1.rds.amazonaws.com',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'Martinha1',
      database: process.env.DB_DATABASE || 'postgres',
      schema: 'universidade',
      ssl: {
        rejectUnauthorized: false,
      },
      autoLoadEntities: true,
      synchronize: false,
    }),
    MongooseModule.forRoot(
      process.env.MONGO_URI ||
      'mongodb://admin:suasenha@54.196.208.141:27017/meu_banco?authSource=admin',
      {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
      },
    ),
    AlocacaoModule,
    CursaModule,
    CursoModule,
    DepartamentoModule,
    DisciplinaModule,
    EstudanteModule,
    HorarioModule,
    LecionaModule,
    PlanoModule,
    ProfessorModule,
    ProjetoModule,
    SalaModule,
    SemestreModule,
    TurmaModule,
    UsuarioModule,
    VinculoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
