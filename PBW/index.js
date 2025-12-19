const express = require('express')
const cors = require('cors')
const path = require('path') 

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})


let mahasiswa = []
let idCounter = 1


app.get('/api/mahasiswa', (req, res) => {
    res.json(mahasiswa)
})


app.post('/api/mahasiswa', (req, res) => {
    const dataBaru = {
        id: idCounter++,
        nama: req.body.nama
    }
    mahasiswa.push(dataBaru)
    res.json(dataBaru)
})


app.put('/api/mahasiswa/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const data = mahasiswa.find(m => m.id === id)

    if (data) {
        data.nama = req.body.nama
        res.json(data)
    } else {
        res.status(404).json({ message: "Data tidak ditemukan" })
    }
})


app.delete('/api/mahasiswa/:id', (req, res) => {
    mahasiswa = mahasiswa.filter(m => m.id !== parseInt(req.params.id))
    res.json({ message: "Data berhasil dihapus" })
})

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`)
})