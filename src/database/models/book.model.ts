import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement } from "sequelize-typescript";

@Table({
    tableName: 'books',
    modelName: 'Book',
    timestamps: true   
})
class Book extends Model {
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
        allowNull: false
    })
    declare price: number;

    @Column({
        type: DataType.FLOAT,
        allowNull: false,
        field: 'original_price'
    })
    declare originalPrice: number;

    @Column({
        type: DataType.FLOAT,
        defaultValue: 0
    })
    declare rating: number;

    @Column(DataType.TEXT)
    declare description: string;

    @Column(DataType.STRING)
    declare image: string;

    @Column(DataType.STRING)
    declare category: string;

    @Column(DataType.STRING)
    declare discount: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        defaultValue: 0
    })
    declare stock: number;
}

export default Book;
