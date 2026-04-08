import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
export declare class ProjectController {
    private readonly projectService;
    constructor(projectService: ProjectService);
    create(userId: string, dto: CreateProjectDto): Promise<{
        description: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        userId: string;
        prefix: string;
    }>;
    findAll(userId: string): Promise<{
        description: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        userId: string;
        prefix: string;
    }[]>;
    findOne(userId: string, id: string): Promise<{
        description: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        userId: string;
        prefix: string;
    }>;
    update(userId: string, id: string, dto: UpdateProjectDto): Promise<{
        description: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        userId: string;
        prefix: string;
    }>;
    remove(userId: string, id: string): Promise<{
        description: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        userId: string;
        prefix: string;
    }>;
}
