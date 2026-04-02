import { Model, DataTypes } from  'sequelize'

export class Doctor extends Model{}

export const initDoctor = (dbConfig) => {
    Doctor.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false, 
                validate: {
                    notEmpty: { msg: 'El nombre no puede estar vacío'},
                    len: {
                        args: [2, 50],
                        msg: 'El nombre debe tener entre 2 y 50 caracteres'
                    },
                    is: {
                        args: /^[a-zA-Z\s]+$/i,
                        msg: 'El nombre solo puede contener letras y espacios'
                    }
                }
            },
                        rut: {
                type: DataTypes.STRING,
                allowNull: false, 
                validate: {
                    notEmpty: { msg: 'El RUT no puede estar vacío'},
                    len: {
                        args: [2, 50],
                        msg: 'El RUT debe tener entre 2 y 50 caracteres'
                    },
                    is: {
                        args: /^(\d{1,3}(?:\.\d{3}){0,2}|\d{1,8})-([0-9Kk])$/,
                        msg: 'El RUT solo puede contener numeros, puntos, guion y un dígito verificador que puede ser un número o la letra K    '
                    }
                }
            },
            specialty: {
                type: DataTypes.STRING,
                allowNull: false, 
                validate: {
                    notEmpty: { msg: 'La especialidad no puede estar vacía'},
                    len: {
                        args: [2, 50],
                        msg: 'La especialidad debe tener entre 2 y 50 caracteres'
                    },
                    is: {
                        args: /^[a-zA-Z\s]+$/i,
                        msg: 'La especialidad solo puede contener letras y espacios'
                    }
                }
            },
        }, 
        {
            sequelize: dbConfig,
            modelName: 'Doctor',
            tableName: 'doctors',
            timestamps: true,
            paranoid: true
        }
    )
}