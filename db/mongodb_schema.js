// Esquema de colecciones y semillas para MongoDB / MongoDB Compass (mongosh)
// Base de datos: mezquital_conecta
use("mezquital_conecta");

db.createCollection("usuarios");
db.createCollection("productos");
db.createCollection("chats_privados");

db.usuarios.createIndex({ email: 1 }, { unique: true });
db.productos.createIndex({ qrCode: 1 }, { unique: true });
db.productos.createIndex({ category: 1 });
db.chats_privados.createIndex({ participants: 1 });
