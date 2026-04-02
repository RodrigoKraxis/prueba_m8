import { Model, DataTypes } from 'sequelize'

export class User extends Model { }

export const initUser = (dbConfig) => {
    User.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'El correo electronico no puede ser un campo vacio' },
                    isEmail: { msg: 'El correo electronico ingresado no es valido' }
                }
            },
            username: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: { msg: 'El nombre de usuario ingresado ya esta en uso' },
                validate: {
                    notEmpty: { msg: 'El nombre de usuario no puede estar vacío' },
                    len: {
                        args: [6, 50],
                        msg: 'El nombre de usuario debe tener entre 6 y 50 caracteres',
                    },
                    is: {
                        args: /^[a-zA-Z0-9]+$/i,
                        msg: 'El nombre de usuario solo puede contener letras y números'
                    }
                }
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'la contraseña no puede estar vacía' },
                    len: {
                        args: [6, 100],
                        msg: 'La contraseña debe tener entre 6 a 100 caracteres'
                    }
                }
            }
        },
        {
            sequelize: dbConfig,
            modelName: 'User',
            tableName: 'users',
            timestamps: true,
            paranoid: true
        }
    )
}