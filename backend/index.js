const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

// Importa Op para operadores de Sequelize, necesario para la búsqueda
const { Sequelize, DataTypes, Op } = require('sequelize');
const app = express();
const port = 3000; // Puerto para el backend
const JWT_SECRET = 'biblioteca-secret';

const adminUser = {
    id: 1,
    email: 'admin@biblioteca.com',
    password: '123456',
    name: 'Administrador'
};

// Middlewares
app.use(cors()); // Habilita CORS para que el frontend pueda comunicarse
app.use(express.json());

 // Permite a Express leer JSON en el cuerpo de las peticiones

// Configuración de Sequelize con SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './libros.sqlite' // Archivo de base de datos
});

// Definimos el modelo Libro
const Modelo = sequelize.define('Modelo', {
    IdModelo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    Titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Autor: {
        type: DataTypes.STRING,
        allowNull: false
    },
    AnioPublicacion: {
        type: DataTypes.INTEGER // Usamos INTEGER
        // allowNull por defecto es true, lo dejamos así
    }
}, {
    // Opciones adicionales del modelo
    // timestamps: false // Descomentar si no quieren createdAt y updatedAt
});

// Función para cargar 40 datos iniciales (Seeding)
async function seedDatabase() {
    try {
        const count = await Modelo.count();
        if (count === 0) {
            console.log('Base de datos de libros vacía. Insertando 40 datos iniciales...');
            const modelosIniciales = [
                { Titulo: 'Cien años de soledad', Autor: 'Gabriel García Márquez', AnioPublicacion: 1967 },
                { Titulo: 'Don Quijote de la Mancha', Autor: 'Miguel de Cervantes', AnioPublicacion: 1605 },
                { Titulo: '1984', Autor: 'George Orwell', AnioPublicacion: 1949 },
                { Titulo: 'Orgullo y prejuicio', Autor: 'Jane Austen', AnioPublicacion: 1813 },
                { Titulo: 'Matar a un ruiseñor', Autor: 'Harper Lee', AnioPublicacion: 1960 },
                { Titulo: 'El gran Gatsby', Autor: 'F. Scott Fitzgerald', AnioPublicacion: 1925 },
                { Titulo: 'Guerra y paz', Autor: 'León Tolstói', AnioPublicacion: 1869 },
                { Titulo: 'Crimen y castigo', Autor: 'Fiódor Dostoyevski', AnioPublicacion: 1866 },
                { Titulo: 'Un mundo feliz', Autor: 'Aldous Huxley', AnioPublicacion: 1932 },
                { Titulo: 'El principito', Autor: 'Antoine de Saint-Exupéry', AnioPublicacion: 1943 },
                { Titulo: 'El hobbit', Autor: 'J.R.R. Tolkien', AnioPublicacion: 1937 },
                { Titulo: 'Fahrenheit 451', Autor: 'Ray Bradbury', AnioPublicacion: 1953 },
                { Titulo: 'La Odisea', Autor: 'Homero', AnioPublicacion: -800 }, // Año aproximado
                { Titulo: 'Hamlet', Autor: 'William Shakespeare', AnioPublicacion: 1603 },
                { Titulo: 'En el camino', Autor: 'Jack Kerouac', AnioPublicacion: 1957 },
                { Titulo: 'Moby Dick', Autor: 'Herman Melville', AnioPublicacion: 1851 },
                { Titulo: 'Veinte mil leguas de viaje submarino', Autor: 'Julio Verne', AnioPublicacion: 1870 },
                { Titulo: 'La Divina Comedia', Autor: 'Dante Alighieri', AnioPublicacion: 1320 },
                { Titulo: 'Drácula', Autor: 'Bram Stoker', AnioPublicacion: 1897 },
                { Titulo: 'Frankenstein', Autor: 'Mary Shelley', AnioPublicacion: 1818 },
                { Titulo: 'Rebelión en la granja', Autor: 'George Orwell', AnioPublicacion: 1945 },
                { Titulo: 'Las aventuras de Tom Sawyer', Autor: 'Mark Twain', AnioPublicacion: 1876 },
                { Titulo: 'Alicia en el país de las maravillas', Autor: 'Lewis Carroll', AnioPublicacion: 1865 },
                { Titulo: 'El retrato de Dorian Gray', Autor: 'Oscar Wilde', AnioPublicacion: 1890 },
                { Titulo: 'Peter Pan', Autor: 'J.M. Barrie', AnioPublicacion: 1911 },
                { Titulo: 'Los miserables', Autor: 'Victor Hugo', AnioPublicacion: 1862 },
                { Titulo: 'La metamorfosis', Autor: 'Franz Kafka', AnioPublicacion: 1915 },
                { Titulo: 'Anna Karenina', Autor: 'León Tolstói', AnioPublicacion: 1877 },
                { Titulo: 'El guardián entre el centeno', Autor: 'J.D. Salinger', AnioPublicacion: 1951 },
                { Titulo: 'Un estudio en escarlata', Autor: 'Arthur Conan Doyle', AnioPublicacion: 1887 },
                { Titulo: 'La isla del tesoro', Autor: 'Robert Louis Stevenson', AnioPublicacion: 1883 },
                { Titulo: 'Orgullo y Prejuicio II', Autor: 'Jane Austen', AnioPublicacion: 1813 }, // Otro libro de Austen con titulo diferente
                { Titulo: 'El nombre de la rosa', Autor: 'Umberto Eco', AnioPublicacion: 1980 },
                { Titulo: 'Ensayo sobre la ceguera', Autor: 'José Saramago', AnioPublicacion: 1995 },
                { Titulo: 'Rayuela', Autor: 'Julio Cortázar', AnioPublicacion: 1963 },
                { Titulo: 'La ciudad y los perros', Autor: 'Mario Vargas Llosa', AnioPublicacion: 1963 },
                { Titulo: 'Cien años de soledad vol 2', Autor: 'Gabriel García Márquez', AnioPublicacion: 1967 }, // Similar a uno existente pero diferente título
                { Titulo: 'El amor en los tiempos del cólera', Autor: 'Gabriel García Márquez', AnioPublicacion: 1985 },
                { Titulo: 'Crónica de una muerte anunciada', Autor: 'Gabriel García Márquez', AnioPublicacion: 1981 },
                { Titulo: 'Noticia de un secuestro', Autor: 'Gabriel García Márquez', AnioPublicacion: 1996 } // Total 40
            ];
            await Modelo.bulkCreate(modelosIniciales);
            console.log('40 datos iniciales de modelos insertados correctamente.');
        } else {
            console.log('La base de datos ya contiene datos de modelos. Saltando inserción inicial.');
        }
    } catch (error) {
        console.error('Error al insertar datos iniciales:', error);
    }
}

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('¡Backend de Gestión de Modelos Funcionando!');
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: 'Email y contrasena son obligatorios.'
        });
    }

    if (email !== adminUser.email || password !== adminUser.password) {
        return res.status(401).json({
            error: 'Credenciales invalidas.'
        });
    }

    const token = jwt.sign(
        {
            id: adminUser.id,
            email: adminUser.email,
            name: adminUser.name
        },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    return res.json({
        token,
        user: {
            id: adminUser.id,
            email: adminUser.email,
            name: adminUser.name
        }
    });
});

// Rutas API para cualquier modelo

// GET /api/modelos - Obtener todos los modelos o filtrar por 'search' (solo en Titulo)
app.get('/api/modelos', async (req, res) => {
    const searchTerm = req.query.search; // Obtiene el parámetro search de la query string

    try {
        let modelos;
        if (searchTerm) {
            // Implementación de la lógica de búsqueda usando Sequelize Op.like para buscar SOLO en Titulo
            // Sequelize Op.iLike es para búsqueda case-insensitive, si dialect lo soporta (PostgreSQL),
            // si no, Op.like con toLowerCase() puede funcionar dependiendo de la BD y cómo se almacenen los datos.
            // Para SQLite simple, Op.like suele ser case-insensitive por defecto en WHERE para strings.
            modelos = await Modelo.findAll({
                where: {
                    // Buscar solo donde el Título contenga el término
                    Titulo: { [Op.like]: `%${searchTerm}%` }
                }
            });
        } else {
            // Si no hay término de búsqueda, obtener todos los libros
            modelos = await Modelo.findAll();
        }
        res.json(modelos);
    } catch (error) {
        console.error('Error al obtener modelos:', error);
        res.status(500).json({ error: 'Error interno del servidor al obtener modelos.' });
    }
});

// GET /api/libros/:id - Obtener un libro por ID
app.get('/api/modelos/:id', async (req, res) => {
    const modelosId = req.params.id;
    try {
        const modelo = await Modelo.findByPk(modelosId);
        if (modelo) {
            res.json(modelo);
        } else {
            res.status(404).json({ error: `No se encontró modelos con ese ID ${modelosId}.` });
        }
    } catch (error) {
        console.error(`Error al obtener libro con ID ${modelosId}:`, error);
        res.status(500).json({ error: 'Error interno del servidor al obtener el modelo.' });
    }
});


// POST /api/libros - Crear un nuevo libro
app.post('/api/modelos', async (req, res) => {
    try {
        const nuevoModelo = await Modelo.create(req.body); // Sequelize crea e inserta
        res.status(201).json(nuevoModelo); // 201 Created
    } catch (error) {
        console.error('Error al crear modelo:', error);
        // Basic validation error check (SequelizeUniqueConstraintError, ValidationError, etc.)
        if (error.name === 'SequelizeValidationError') {
             res.status(400).json({ error: error.errors.map(e => e.message) }); // Envía mensajes de validación
        } else {
             res.status(500).json({ error: 'Error interno del servidor al crear el modelo.' });
        }
    }
});

// PUT /api/libros/:id - Actualizar un libro por ID
app.put('/api/modelos/:id', async (req, res) => {
    const modeloId = req.params.id;
    try {
        const modelo = await Modelo.findByPk(modeloId);
        if (!modelo) {
            res.status(404).json({ error: `No se encontró libro con ID ${modeloId}.` });
            return;
        }

        // Actualiza el libro con los datos recibidos
        await modelo.update(req.body);

        res.status(200).json(modelo); // Retorna el libro actualizado

    } catch (error) {
        console.error(`Error al actualizar libro con ID ${modeloId}:`, error);
         if (error.name === 'SequelizeValidationError') {
             res.status(400).json({ error: error.errors.map(e => e.message) }); // Envía mensajes de validación
        } else {
            res.status(500).json({ error: 'Error interno del servidor al actualizar el libro.' });
        }
    }
});


// DELETE /api/libros/:id - Eliminar un libro por ID
app.delete('/api/modelos/:id', async (req, res) => {
    const modeloId = req.params.id;

    try {
        // Implementación de la lógica de eliminación usando Sequelize destroy
        const deletedRowCount = await Modelo.destroy({
            where: {
                IdModelo: modeloId // Elimina el libro con el ID especificado
            }
        });

        if (deletedRowCount > 0) {
            // Si se eliminó al menos una fila
            res.status(200).json({ message: `Libro con ID ${modeloId} eliminado correctamente.` });
        } else {
            // Si no se encontró el libro con ese ID
            res.status(404).json({ error: `No se encontró libro con ID ${modeloId}.` });
        }
    } catch (error) {
        console.error(`Error al eliminar libro con ID ${modeloId}:`, error);
        res.status(500).json({ error: 'Error interno del servidor al eliminar el libro.' });
    }
});

// Sincronizar el modelo con la base de datos y luego iniciar el servidor
// Usar { force: true } en desarrollo para recrear tablas cada vez - ¡Cuidado en producción!
sequelize.sync({ force: true })
    .then(() => {
        console.log('Base de datos sincronizada (tablas recreadas).');
        return seedDatabase(); // Cargar datos después de sincronizar
    })
    .then(() => {
        // Iniciar el servidor
        app.listen(port, () => {
            console.log(`Servidor de Backend para Gestión de Libros escuchando en http://localhost:${port}`);
        });
    })
    .catch(err => {
        console.error('Error al sincronizar la base de datos o sembrar datos:', err);
    });
