import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement } from "sequelize-typescript";

@Table({
    tableName: 'old_books',
    modelName: 'OldBook',
    timestamps: true
})
class OldBook extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    declare id: number;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare title: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare author: string;

    @Column({
        type: DataType.FLOAT,
        allowNull: false,
        field: 'original_price',
        validate: {
            isFloat: { msg: 'Price must be a valid number' },
            min: { args: [0], msg: 'Price cannot be negative' }
        }
    })
    declare originalPrice: number;

    @Column({
        type: DataType.TEXT,
        allowNull: false
    })
    declare description: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare imageUrl: string;
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        defaultValue: 0
    })
    declare stock: number;

    @Column({
        type: DataType.DATE,
        field: 'created_at',
        defaultValue: DataType.NOW
    })
    declare createdAt: Date;

    @Column({
        type: DataType.DATE,
        field: 'updated_at',
        defaultValue: DataType.NOW
    })
    declare updatedAt: Date;

 
}

export default OldBook;
