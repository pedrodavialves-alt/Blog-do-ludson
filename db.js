const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, 'blog.db'));

db.exec(`CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  resumo TEXT NOT NULL,
  categoria TEXT NOT NULL,
  autor TEXT NOT NULL,
  conteudo TEXT NOT NULL,
  criado_em TEXT NOT NULL DEFAULT (date('now'))
)`);

// Conteúdo inicial (só quando o banco está vazio)
if (db.prepare('SELECT COUNT(*) AS n FROM posts').get().n === 0) {
  const ins = db.prepare('INSERT INTO posts (titulo, resumo, categoria, autor, conteudo, criado_em) VALUES (?, ?, ?, ?, ?, ?)');
  ins.run('Seu primeiro mês de observação a olho nu', 'Sem telescópio, sem pressa: um roteiro para reconhecer o céu em quatro semanas.', 'Tutoriais', 'Rafael Nunes',
    'Escolha um lugar com o horizonte aberto e fique vinte minutos no escuro antes de olhar para cima. Seus olhos precisam desse tempo para se adaptar.\n\nSemana 1: encontre a Lua e acompanhe sua fase por quatro noites seguidas.\nSemana 2: localize os planetas brilhantes. Eles não piscam como as estrelas.\nSemana 3: aprenda duas constelações e use-as como mapa para achar as vizinhas.\nSemana 4: anote tudo em um caderno, com data, hora e direção.\n\nNo fim do mês você já vai se orientar sem aplicativo.', '2026-11-02');
  ins.run('Binóculo ou telescópio: o que comprar primeiro?', 'Um binóculo 10x50 costuma render mais noites boas do que um telescópio barato.', 'Dicas', 'Rafael Nunes',
    'Telescópios baratos têm montagens instáveis e imagem difícil de ajustar, o que desanima quem está começando.\n\nUm binóculo 10x50 é leve, fácil de apontar e mostra as luas de Júpiter, aglomerados de estrelas e as crateras da Lua.\n\nQuando você já conhecer o céu, aí sim vale juntar para um refletor com montagem firme.', '2026-11-16');
  ins.run('Chuva de meteoros em dezembro: como observar', 'Quando olhar, para onde olhar e por que a Lua pode atrapalhar.', 'Notícias', 'Rafael Nunes',
    'As Geminídeas costumam ter o pico em meados de dezembro e estão entre as chuvas de meteoros mais ativas do ano.\n\nDeite em uma espreguiçadeira, olhe para o céu inteiro e não para um ponto só. Leve água e uma blusa, porque a madrugada esfria.\n\nUma Lua brilhante apaga os meteoros mais fracos, então confira a fase antes de sair de casa.', '2026-12-01');
  ins.run('Por que as estrelas piscam e os planetas não?', 'A resposta está na atmosfera e no tamanho aparente de cada astro.', 'Artigos', 'Rafael Nunes',
    'Uma estrela é um ponto de luz tão pequeno que a turbulência do ar o desvia a todo instante, e vemos isso como cintilação.\n\nOs planetas são discos minúsculos, mas maiores que um ponto. A luz dos vários pontos do disco se compensa, e o brilho parece mais firme.\n\nIsso ajuda na prática: um astro brilhante que não pisca quase sempre é um planeta.', '2026-12-08');
}
module.exports = db;
