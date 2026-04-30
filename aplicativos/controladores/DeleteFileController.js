const fs = require('fs');
const path = require('path');

class DeleteFileController {
    handle(req, res) {
        const { name } = req.params;
        const filePath = path.join(__dirname, '../../storage', name);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'Arquivo não encontrado.' });
        }

        fs.unlink(filePath, (err) => {
            if (err) {
                return res.status(500).json({ error: 'Erro ao deletar o arquivo.' });
            }
            return res.json({ message: `Arquivo ${name} deletado com sucesso!` });
        });
    }
}

module.exports = new DeleteFileController();