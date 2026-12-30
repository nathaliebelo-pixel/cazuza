// Todo o conteúdo do site fica aqui. Edite à vontade.
const VIDA = [
  ['1958', 'Nasce Agenor, chamado Cazuza', 'Agenor de Miranda Araújo Neto nasce no Rio de Janeiro em 4 de abril, filho de Lucinha e João Araújo. O apelido veio antes do nome: o pai já o chamava de Cazuza durante a gravidez.'],
  ['1976', 'Emprego na Som Livre', 'O pai, presidente da gravadora, lhe arruma trabalho no departamento artístico. Cazuza faz a primeira triagem das fitas de cantores novos.'],
  ['1981', 'O Barão encontra a voz', 'Por indicação do cantor Léo Jaime, ele aparece no ensaio de uma banda de rock que procurava vocalista. Era o Barão Vermelho, onde começa a parceria com Roberto Frejat.'],
  ['1985', 'Rock in Rio e carreira solo', 'Em janeiro, canta com o Barão na primeira edição do Rock in Rio. No mesmo ano deixa a banda e lança o primeiro disco solo, com “Exagerado”.'],
  ['1987', 'Só Se For a Dois', 'Sai o segundo disco solo. É também o período em que Cazuza já enfrenta o diagnóstico de HIV, sobre o qual mais tarde falaria abertamente.'],
  ['1988', 'O ano de Ideologia', 'O disco “Ideologia” ganha o Prêmio Sharp. “Brasil”, na voz de Gal Costa, abre a novela “Vale Tudo”, e a turnê “O Tempo Não Para” é gravada ao vivo.'],
  ['1989', 'Burguesia', 'Já muito doente, grava “Burguesia”, o último disco lançado em vida.'],
  ['1990', 'A despedida', 'Cazuza morre no Rio em 7 de julho, aos 32 anos, em consequência da aids. Em outubro, Lucinha Araújo cria a Sociedade Viva Cazuza, de apoio a crianças e adolescentes com HIV.'],
  ['2004', 'A vida no cinema', 'Daniel de Oliveira interpreta o cantor em “Cazuza: O Tempo Não Para”, de Sandra Werneck e Walter Carvalho, baseado no livro de Lucinha Araújo.']
];

const DISCOS = [
  ['1982', 'Barão Vermelho', 'Com o Barão', 'A estreia da banda. O produtor Ezequiel Neves levou a fita demo à Som Livre. Traz “Todo Amor Que Houver Nessa Vida”, de Cazuza e Frejat.'],
  ['1983', 'Barão Vermelho 2', 'Com o Barão', 'O disco de “Pro Dia Nascer Feliz”, outra parceria de Cazuza e Frejat.'],
  ['1984', 'Maior Abandonado', 'Com o Barão', 'Último álbum de estúdio do Barão com Cazuza nos vocais. A faixa-título é dele e de Frejat.'],
  ['1985', 'Exagerado', 'Solo', 'O primeiro disco solo. A faixa-título é de Cazuza, Ezequiel Neves e Leoni. Também tem “Codinome Beija-Flor”.'],
  ['1987', 'Só Se For a Dois', 'Solo', 'O segundo disco da carreira solo.'],
  ['1988', 'Ideologia', 'Solo', 'Venceu o Prêmio Sharp de melhor álbum. Reúne “Ideologia”, “Brasil” e “Faz Parte do Meu Show”.'],
  ['1988', 'O Tempo Não Para', 'Solo, ao vivo', 'O registro ao vivo da turnê de 1988. Algumas fontes datam o lançamento de 1989.'],
  ['1989', 'Burguesia', 'Solo', 'O último disco lançado em vida.'],
  ['1991', 'Por Aí', 'Solo, póstumo', 'Lançado no ano seguinte à morte do cantor.']
];

// p: pergunta, o: opções (a primeira é a certa; o site embaralha), x: explicação
const FATOS = [
  {p: 'Qual era o nome de batismo de Cazuza?', o: ['Agenor de Miranda Araújo Neto', 'João Agenor de Araújo Filho', 'Roberto de Miranda Araújo', 'Ezequiel Araújo Neto'], x: 'O nome foi herdado, como indica o “Neto”.'},
  {p: 'Quando ele começou a ser chamado de Cazuza?', o: ['Antes mesmo de nascer', 'No primeiro dia de escola', 'Ao entrar no Barão Vermelho', 'Ao lançar o disco solo'], x: 'O pai, João Araújo, já usava o apelido durante a gravidez.'},
  {p: 'Que compositor, quase xará, fez Cazuza aceitar o próprio nome?', o: ['Cartola', 'Noel Rosa', 'Lupicínio Rodrigues', 'Pixinguinha'], x: 'Cartola era o compositor predileto dele e também se chamava Agenor (Angenor, no registro).'},
  {p: 'Que gravadora o pai de Cazuza presidia?', o: ['Som Livre', 'Philips', 'Odeon', 'Continental'], x: 'Cazuza chegou a trabalhar lá, ouvindo fitas de cantores novos.'},
  {p: 'Quem indicou Cazuza para o Barão Vermelho?', o: ['Léo Jaime', 'Lobão', 'Ney Matogrosso', 'Lulu Santos'], x: 'Léo Jaime mandou o amigo ao ensaio da banda, que buscava vocalista.'},
  {p: 'Em que festival de 1985 ele cantou com o Barão Vermelho?', o: ['Rock in Rio', 'Hollywood Rock', 'Festival de Águas Claras', 'Free Jazz Festival'], x: 'Foi a primeira edição do Rock in Rio. Ele saiu da banda no mesmo ano.'},
  {p: 'Que música deu nome ao primeiro disco solo?', o: ['Exagerado', 'Ideologia', 'Burguesia', 'Bete Balanço'], x: 'O disco é de 1985. A música é de Cazuza, Ezequiel Neves e Leoni.'},
  {p: 'Quem cantava “Brasil” na abertura da novela “Vale Tudo”?', o: ['Gal Costa', 'Maria Bethânia', 'Rita Lee', 'Marina Lima'], x: 'A gravação de Gal voltou à abertura no remake de 2025.'},
  {p: 'George Israel, um dos autores de “Brasil”, tocava em qual banda?', o: ['Kid Abelha', 'Paralamas do Sucesso', 'Titãs', 'Blitz'], x: 'Ele era o saxofonista do Kid Abelha. Nilo Romero é o terceiro autor.'},
  {p: 'Que disco de Cazuza saiu depois da morte dele?', o: ['Por Aí', 'Burguesia', 'Só Se For a Dois', 'Ideologia'], x: '“Por Aí” foi lançado em 1991.'},
  {p: 'Que ator viveu Cazuza no cinema em 2004?', o: ['Daniel de Oliveira', 'Wagner Moura', 'Selton Mello', 'Rodrigo Santoro'], x: 'O filme foi dirigido por Sandra Werneck e Walter Carvalho.'},
  {p: 'Quem criou a Sociedade Viva Cazuza, em 1990?', o: ['Lucinha Araújo, mãe dele', 'Roberto Frejat', 'Ezequiel Neves', 'Ney Matogrosso'], x: 'A instituição nasceu para apoiar crianças e adolescentes com HIV.'}
];

// v: verso com ___ no lugar da palavra, r: resposta
const LETRAS = [
  {v: 'Jogado aos teus ___', r: 'pés', m: 'Exagerado', a: 'Cazuza, Ezequiel Neves e Leoni'},
  {v: 'Ideologia, eu quero uma pra ___', r: 'viver', m: 'Ideologia', a: 'Cazuza e Frejat'},
  {v: 'Brasil, mostra tua ___', r: 'cara', m: 'Brasil', a: 'Cazuza, George Israel e Nilo Romero'},
  {v: 'Eu vejo o futuro repetir o ___', r: 'passado', m: 'O Tempo Não Para', a: 'Cazuza e Arnaldo Brandão'},
  {v: 'Pro dia nascer ___', r: 'feliz', m: 'Pro Dia Nascer Feliz', a: 'Cazuza e Frejat'},
  {v: 'Eu quero a sorte de um amor ___', r: 'tranquilo', m: 'Todo Amor Que Houver Nessa Vida', a: 'Cazuza e Frejat'},
  {v: 'Faz parte do meu ___', r: 'show', m: 'Faz Parte do Meu Show', a: 'Cazuza e Renato Ladeira'},
  {v: 'Protegi teu nome por ___', r: 'amor', m: 'Codinome Beija-Flor', a: 'Cazuza, Ezequiel Neves e Reinaldo Arias'},
  {v: 'Raspas e restos me ___', r: 'interessam', m: 'Maior Abandonado', a: 'Cazuza e Frejat'},
  {v: 'Senhoras e senhores, trago boas ___', r: 'novas', m: 'Boas Novas', a: 'Cazuza'}
];
