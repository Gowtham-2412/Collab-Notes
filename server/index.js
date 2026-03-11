import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { Server } from 'socket.io';
import http from 'http';
import connectDb from './config/db.js';
import authRouter from './routes/authRoutes.js';
import noteRouter from './routes/noteRouter.js';

const app = express();
const server = http.createServer(app);

dotenv.config();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/notes', noteRouter);

const io = new Server(server, {
    cors:{
        origin:'*',
    }
})
io.on('connection', (socket)=> {
    console.log('New User connected: ', socket.id);

    socket.on('join-note', (noteId) =>{
        socket.join(noteId);
    });

    socket.on('send-changes', ({noteId, content})=>{
        socket.to(noteId).emit('receive-changes', content);
    })


})


server.listen(process.env.PORT, async ()=> {
    await connectDb();
    console.log(`Server is running on http://localhost:${process.env.PORT}`)
})
