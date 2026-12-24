import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true })

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
  category: { type: String, required: true, trim: true },
}, { timestamps: true })

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [{ foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true }, quantity: { type: Number, min: 1, required: true } }],
}, { timestamps: true })

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true }, quantity: { type: Number, min: 1, required: true }, price: { type: Number, min: 0, required: true } }],
  total: { type: Number, min: 0, required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'], default: 'pending' },
}, { timestamps: true })

export const User = mongoose.model('User', userSchema)
export const Food = mongoose.model('Food', foodSchema)
export const Cart = mongoose.model('Cart', cartSchema)
export const Order = mongoose.model('Order', orderSchema)

app.get('/api/health', (req, res) => {
  res.json({ ok: true, database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})

const startServer = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Copy .env.example to .env and add your Atlas URI.')
  }

  await mongoose.connect(process.env.MONGODB_URI)
  app.listen(port, () => console.log(`Backend listening on http://localhost:${port}`))
}

startServer().catch((error) => {
  console.error('Unable to start backend:', error.message)
  process.exit(1)
})
