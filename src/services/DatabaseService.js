import SQLite from 'react-native-sqlite-storage';

class DatabaseService {
  constructor() {
    this.db = null;
  }

  async init() {
    try {
      this.db = await SQLite.openDatabase({
        name: 'ProductDB.db',
        location: 'default',
      });
      
      await this.createTables();
    } catch (error) {
      console.error('Database initialization failed:', error);
    }
  }

  async createTables() {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL,
        category TEXT,
        barcode TEXT,
        quantity INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          createTableQuery,
          [],
          () => {
            console.log('Products table created successfully');
            resolve();
          },
          (error) => {
            console.error('Error creating products table:', error);
            reject(error);
          }
        );
      });
    });
  }

  async addProduct(product) {
    const insertQuery = `
      INSERT INTO products (name, description, price, category, barcode, quantity)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          insertQuery,
          [
            product.name,
            product.description || '',
            product.price || 0,
            product.category || '',
            product.barcode || '',
            product.quantity || 0,
          ],
          (tx, results) => {
            resolve(results.insertId);
          },
          (error) => {
            console.error('Error adding product:', error);
            reject(error);
          }
        );
      });
    });
  }

  async getAllProducts() {
    const selectQuery = 'SELECT * FROM products ORDER BY created_at DESC';

    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          selectQuery,
          [],
          (tx, results) => {
            const products = [];
            for (let i = 0; i < results.rows.length; i++) {
              products.push(results.rows.item(i));
            }
            resolve(products);
          },
          (error) => {
            console.error('Error fetching products:', error);
            reject(error);
          }
        );
      });
    });
  }

  async updateProduct(id, product) {
    const updateQuery = `
      UPDATE products 
      SET name = ?, description = ?, price = ?, category = ?, barcode = ?, quantity = ?
      WHERE id = ?
    `;

    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          updateQuery,
          [
            product.name,
            product.description || '',
            product.price || 0,
            product.category || '',
            product.barcode || '',
            product.quantity || 0,
            id,
          ],
          () => {
            resolve();
          },
          (error) => {
            console.error('Error updating product:', error);
            reject(error);
          }
        );
      });
    });
  }

  async deleteProduct(id) {
    const deleteQuery = 'DELETE FROM products WHERE id = ?';

    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          deleteQuery,
          [id],
          () => {
            resolve();
          },
          (error) => {
            console.error('Error deleting product:', error);
            reject(error);
          }
        );
      });
    });
  }

  async getProductsByIds(ids) {
    const placeholders = ids.map(() => '?').join(',');
    const selectQuery = `SELECT * FROM products WHERE id IN (${placeholders})`;

    return new Promise((resolve, reject) => {
      this.db.transaction((tx) => {
        tx.executeSql(
          selectQuery,
          ids,
          (tx, results) => {
            const products = [];
            for (let i = 0; i < results.rows.length; i++) {
              products.push(results.rows.item(i));
            }
            resolve(products);
          },
          (error) => {
            console.error('Error fetching products by IDs:', error);
            reject(error);
          }
        );
      });
    });
  }
}

export default new DatabaseService();
