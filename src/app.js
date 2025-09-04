const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(bodyParser.json());

const uri = 'mongodb+srv://msownerbest_db_user:SarFraz-321@cluster0.rpl32ro.mongodb.net/';
const client = new MongoClient(uri);

const dbName = 'SMIT15';

async function main() {
  try {
    await client.connect();
    const db = client.db(dbName);
    const productsCollection = db.collection('products');

    console.log('✅ Connected successfully to Database!');

    


    app.post('/products', async (req, res) => {
      try {
        const newProduct = {name: "Sarfraz", age: 23, location: "Pakistan"};
        const result = await productsCollection.insertOne(newProduct);
        res.json({ message: 'Product added successfully!', result });
      } catch (error) {
        console.error('❌ Error inserting product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    });

    

    app.get('/products', async (req, res) => {
      try {
        const products = await productsCollection.find({}).toArray();
        res.json(products);
      } catch (error) {
        console.error('❌ Error fetching products:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    });

    


    app.get('/products/:id', async (req, res) => {
      try {
        const product = await productsCollection.findOne({ _id: new ObjectId(req.params.id) });
        res.json(product);
      } catch (error) {
        console.error('❌ Error fetching product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    });

    

    app.put('/products/:id', async (req, res) => {
      try {
        const result = await productsCollection.updateOne(
          { _id: new ObjectId(req.params.id) },
          { $set: { name: "Muhammad Sarfraz", age: 22, location: "Karachi" } }
        );
        res.json({ message: 'Product updated successfully!', result });
      } catch (error) {
        console.error('❌ Error updating product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    });



    app.delete('/products/:id', async (req, res) => {
      try {
        const result = await productsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
        res.json({ message: 'Product deleted successfully!', result });
      } catch (error) {
        console.error('❌ Error deleting product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    });



    // Start server
    app.listen(3000, () => {
      console.log('🚀 Server is running on http://localhost:3000');
    });

  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
}

main();
