import express from 'express'
const app=express()
import authRoute from "./route/globals/auth/authRoute"
import bookRoute from "./route/Books/bookRoute"
import oldBookRoute from "./route/Books/oldBookRoute"

// import cartRoute from './route/Cart/cartRoute';
import testimonialRoute from './route/Testimonial/testimonialRoute';
import userRoute from "./route/Users/userRoute";


import cors from 'cors';

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174']
     

})); 

app.use(express.json())
app.use("/api",authRoute)
app.use("/api/users",userRoute)
app.use("/api/book",bookRoute)
app.use("/api/oldbook",oldBookRoute)
// app.use("/api/cart",cartRoute)
app.use("/api/testimonial",testimonialRoute)

export default app