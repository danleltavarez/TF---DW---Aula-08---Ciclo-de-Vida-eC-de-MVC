const fs = require('fs');
const path = require('path');

class CreateFileController {
    handle(req, res) {
        const { name, content } = req.body;

        if (!name || !content) {
            return res.status(400).json({ error: 'Nome e conteúdo são obrigatórios.' });
        }

        const filePath = path.join(__dirname, '../../storage', name);

        fs.writeFile(filePath, content, (err) => {
            if (err) {
                return res.status(500).json({ error: 'Erro ao criar o arquivo.' });
            }
            return res.status(201).json({ message: `Arquivo ${name} criado com sucesso!` });
        });
    }
}

module.exports = new CreateFileController();