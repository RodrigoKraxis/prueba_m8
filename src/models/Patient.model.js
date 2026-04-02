import { Model, DataTypes } from  'sequelize'

export class Patient extends Model{}

export const initPatient = (dbConfig) => {
    Patient.init(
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
            age: {
                type: DataTypes.INTEGER,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'La edad no puede estar vacía'},
                    isInt: { msg: 'La edad debe ser un número entero' }
                }
            },
            diagnosis: {
                type: DataTypes.STRING,
                allowNull: true,
                validate: {
                    len: {
                        args: [10, 255],
                        msg: 'El diagnóstico debe tener entre 10 y 255 caracteres'
                    }
                }
            },
        }, 
        {
            sequelize: dbConfig,
            modelName: 'Patient',
            tableName: 'patients',
            timestamps: true,
            paranoid: true
        }
    )
}