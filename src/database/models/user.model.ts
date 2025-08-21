import {Table,Column,Model,DataType, PrimaryKey} from "sequelize-typescript"
import { UserRole } from "../UserRole";

@Table({
    tableName:'users',
    modelName:'User',
    timestamps:true   
})

class User extends Model{
    @Column({
        primaryKey: true,
        type:DataType.UUID,
        defaultValue:DataType.UUIDV4

    })

    @Column({
        type: DataType.STRING,
        allowNull: false,
      })
      declare firstname: string;
    
      @Column({
        type: DataType.STRING,
        allowNull: false,
      })
      declare lastname: string;

   

    @Column({
        type:DataType.STRING,
        unique:true
    })
    declare email:string;

    @Column({
        type:DataType.STRING
    })
    declare password:string;

    @Column({
        type:DataType.STRING
    })
    declare confirmpassword:string;
    @Column({ 
        type: DataType.ENUM(...Object.values(UserRole)), 
        allowNull: false, 
        defaultValue: UserRole.USER 
    })
    declare role: UserRole;

   
}

export default User;
