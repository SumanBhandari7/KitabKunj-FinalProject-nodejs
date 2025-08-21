import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'testimonials',
  timestamps: true,
})
class Testimonial extends Model {
  @Column(DataType.STRING)
  declare fullName: string;

  @Column(DataType.STRING)
  declare email: string;

  @Column(DataType.STRING)
  declare phoneNumber: string;

  @Column(DataType.TEXT)
  declare message: string;

 
}

export default Testimonial;
