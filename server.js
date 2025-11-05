import express from 'express'
import publicRoutes from './routes/public.js'


const app = express()
app.use(express.json())

app.use('/usuarios/', publicRoutes)

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})

app.get('/', (req, res) => {
  res.send('Hello, World!')
})

