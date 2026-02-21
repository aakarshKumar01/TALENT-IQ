import express from 'express';
import { ENV } from './lib/env.js';
import path from 'path';
import { connectDB } from './lib/db.js';
import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);


const app = express();

const __dirname = path.resolve()


app.get('/hello', (req, res) => {
    res.status(200).json({ message: 'Hello, World!' });
})

if(ENV.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, '../frontend/dist')))

    app.get('/{*any}', (req, res) => {
        res.sendFile(path.join(__dirname, '../frontend', 'dist', 'index.html'))
    })

}


const startServer = async () => {
    try{
        await connectDB()
        app.listen(ENV.PORT, () => console.log(`Server started at port ${ENV.PORT}`))
    }catch(err){
        console.error("Failed to start server:", err.message)
    }
}

startServer()

