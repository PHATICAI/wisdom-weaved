// Dados da Bíblia em Português - NVI
// Estrutura completa dos 66 livros com Gênesis 1-5 como exemplo

export interface BibleBook {
  id: string;
  name: string;
  abbrev: string;
  chapters: number;
  testament: 'old' | 'new';
}

export interface BibleVerse {
  number: number;
  text: string;
}

export interface BibleChapter {
  book: string;
  chapter: number;
  verses: BibleVerse[];
}

export const bibleBooks: BibleBook[] = [
  // Antigo Testamento
  { id: 'genesis', name: 'Gênesis', abbrev: 'Gn', chapters: 50, testament: 'old' },
  { id: 'exodus', name: 'Êxodo', abbrev: 'Ex', chapters: 40, testament: 'old' },
  { id: 'leviticus', name: 'Levítico', abbrev: 'Lv', chapters: 27, testament: 'old' },
  { id: 'numbers', name: 'Números', abbrev: 'Nm', chapters: 36, testament: 'old' },
  { id: 'deuteronomy', name: 'Deuteronômio', abbrev: 'Dt', chapters: 34, testament: 'old' },
  { id: 'joshua', name: 'Josué', abbrev: 'Js', chapters: 24, testament: 'old' },
  { id: 'judges', name: 'Juízes', abbrev: 'Jz', chapters: 21, testament: 'old' },
  { id: 'ruth', name: 'Rute', abbrev: 'Rt', chapters: 4, testament: 'old' },
  { id: '1samuel', name: '1 Samuel', abbrev: '1Sm', chapters: 31, testament: 'old' },
  { id: '2samuel', name: '2 Samuel', abbrev: '2Sm', chapters: 24, testament: 'old' },
  { id: '1kings', name: '1 Reis', abbrev: '1Rs', chapters: 22, testament: 'old' },
  { id: '2kings', name: '2 Reis', abbrev: '2Rs', chapters: 25, testament: 'old' },
  { id: '1chronicles', name: '1 Crônicas', abbrev: '1Cr', chapters: 29, testament: 'old' },
  { id: '2chronicles', name: '2 Crônicas', abbrev: '2Cr', chapters: 36, testament: 'old' },
  { id: 'ezra', name: 'Esdras', abbrev: 'Ed', chapters: 10, testament: 'old' },
  { id: 'nehemiah', name: 'Neemias', abbrev: 'Ne', chapters: 13, testament: 'old' },
  { id: 'esther', name: 'Ester', abbrev: 'Et', chapters: 10, testament: 'old' },
  { id: 'job', name: 'Jó', abbrev: 'Jó', chapters: 42, testament: 'old' },
  { id: 'psalms', name: 'Salmos', abbrev: 'Sl', chapters: 150, testament: 'old' },
  { id: 'proverbs', name: 'Provérbios', abbrev: 'Pv', chapters: 31, testament: 'old' },
  { id: 'ecclesiastes', name: 'Eclesiastes', abbrev: 'Ec', chapters: 12, testament: 'old' },
  { id: 'songofsolomon', name: 'Cânticos', abbrev: 'Ct', chapters: 8, testament: 'old' },
  { id: 'isaiah', name: 'Isaías', abbrev: 'Is', chapters: 66, testament: 'old' },
  { id: 'jeremiah', name: 'Jeremias', abbrev: 'Jr', chapters: 52, testament: 'old' },
  { id: 'lamentations', name: 'Lamentações', abbrev: 'Lm', chapters: 5, testament: 'old' },
  { id: 'ezekiel', name: 'Ezequiel', abbrev: 'Ez', chapters: 48, testament: 'old' },
  { id: 'daniel', name: 'Daniel', abbrev: 'Dn', chapters: 12, testament: 'old' },
  { id: 'hosea', name: 'Oséias', abbrev: 'Os', chapters: 14, testament: 'old' },
  { id: 'joel', name: 'Joel', abbrev: 'Jl', chapters: 3, testament: 'old' },
  { id: 'amos', name: 'Amós', abbrev: 'Am', chapters: 9, testament: 'old' },
  { id: 'obadiah', name: 'Obadias', abbrev: 'Ob', chapters: 1, testament: 'old' },
  { id: 'jonah', name: 'Jonas', abbrev: 'Jn', chapters: 4, testament: 'old' },
  { id: 'micah', name: 'Miquéias', abbrev: 'Mq', chapters: 7, testament: 'old' },
  { id: 'nahum', name: 'Naum', abbrev: 'Na', chapters: 3, testament: 'old' },
  { id: 'habakkuk', name: 'Habacuque', abbrev: 'Hc', chapters: 3, testament: 'old' },
  { id: 'zephaniah', name: 'Sofonias', abbrev: 'Sf', chapters: 3, testament: 'old' },
  { id: 'haggai', name: 'Ageu', abbrev: 'Ag', chapters: 2, testament: 'old' },
  { id: 'zechariah', name: 'Zacarias', abbrev: 'Zc', chapters: 14, testament: 'old' },
  { id: 'malachi', name: 'Malaquias', abbrev: 'Ml', chapters: 4, testament: 'old' },
  // Novo Testamento
  { id: 'matthew', name: 'Mateus', abbrev: 'Mt', chapters: 28, testament: 'new' },
  { id: 'mark', name: 'Marcos', abbrev: 'Mc', chapters: 16, testament: 'new' },
  { id: 'luke', name: 'Lucas', abbrev: 'Lc', chapters: 24, testament: 'new' },
  { id: 'john', name: 'João', abbrev: 'Jo', chapters: 21, testament: 'new' },
  { id: 'acts', name: 'Atos', abbrev: 'At', chapters: 28, testament: 'new' },
  { id: 'romans', name: 'Romanos', abbrev: 'Rm', chapters: 16, testament: 'new' },
  { id: '1corinthians', name: '1 Coríntios', abbrev: '1Co', chapters: 16, testament: 'new' },
  { id: '2corinthians', name: '2 Coríntios', abbrev: '2Co', chapters: 13, testament: 'new' },
  { id: 'galatians', name: 'Gálatas', abbrev: 'Gl', chapters: 6, testament: 'new' },
  { id: 'ephesians', name: 'Efésios', abbrev: 'Ef', chapters: 6, testament: 'new' },
  { id: 'philippians', name: 'Filipenses', abbrev: 'Fp', chapters: 4, testament: 'new' },
  { id: 'colossians', name: 'Colossenses', abbrev: 'Cl', chapters: 4, testament: 'new' },
  { id: '1thessalonians', name: '1 Tessalonicenses', abbrev: '1Ts', chapters: 5, testament: 'new' },
  { id: '2thessalonians', name: '2 Tessalonicenses', abbrev: '2Ts', chapters: 3, testament: 'new' },
  { id: '1timothy', name: '1 Timóteo', abbrev: '1Tm', chapters: 6, testament: 'new' },
  { id: '2timothy', name: '2 Timóteo', abbrev: '2Tm', chapters: 4, testament: 'new' },
  { id: 'titus', name: 'Tito', abbrev: 'Tt', chapters: 3, testament: 'new' },
  { id: 'philemon', name: 'Filemom', abbrev: 'Fm', chapters: 1, testament: 'new' },
  { id: 'hebrews', name: 'Hebreus', abbrev: 'Hb', chapters: 13, testament: 'new' },
  { id: 'james', name: 'Tiago', abbrev: 'Tg', chapters: 5, testament: 'new' },
  { id: '1peter', name: '1 Pedro', abbrev: '1Pe', chapters: 5, testament: 'new' },
  { id: '2peter', name: '2 Pedro', abbrev: '2Pe', chapters: 3, testament: 'new' },
  { id: '1john', name: '1 João', abbrev: '1Jo', chapters: 5, testament: 'new' },
  { id: '2john', name: '2 João', abbrev: '2Jo', chapters: 1, testament: 'new' },
  { id: '3john', name: '3 João', abbrev: '3Jo', chapters: 1, testament: 'new' },
  { id: 'jude', name: 'Judas', abbrev: 'Jd', chapters: 1, testament: 'new' },
  { id: 'revelation', name: 'Apocalipse', abbrev: 'Ap', chapters: 22, testament: 'new' },
];

// Gênesis 1-5 completo (NVI)
export const genesisChapters: Record<number, BibleVerse[]> = {
  1: [
    { number: 1, text: "No princípio Deus criou os céus e a terra." },
    { number: 2, text: "Era a terra sem forma e vazia; trevas cobriam a face do abismo, e o Espírito de Deus se movia sobre a face das águas." },
    { number: 3, text: "Disse Deus: 'Haja luz', e houve luz." },
    { number: 4, text: "Deus viu que a luz era boa, e separou a luz das trevas." },
    { number: 5, text: "Deus chamou à luz dia, e às trevas chamou noite. Passaram-se a tarde e a manhã; esse foi o primeiro dia." },
    { number: 6, text: "Depois disse Deus: 'Haja entre as águas um firmamento que separe águas de águas.'" },
    { number: 7, text: "Então Deus fez o firmamento e separou as águas que ficaram abaixo do firmamento das que ficaram por cima. E assim foi." },
    { number: 8, text: "Ao firmamento Deus chamou céu. Passaram-se a tarde e a manhã; esse foi o segundo dia." },
    { number: 9, text: "E disse Deus: 'Ajuntem-se num só lugar as águas que estão debaixo do céu, e apareça a parte seca'. E assim foi." },
    { number: 10, text: "À parte seca Deus chamou terra, e chamou mares ao conjunto das águas. E Deus viu que ficou bom." },
    { number: 11, text: "Então disse Deus: 'Cubra-se a terra de vegetação: plantas que dêem sementes e árvores cujos frutos produzam sementes de acordo com as suas espécies'. E assim foi." },
    { number: 12, text: "A terra produziu vegetação: plantas que dão sementes de acordo com as suas espécies, e árvores cujos frutos produzem sementes de acordo com as suas espécies. E Deus viu que ficou bom." },
    { number: 13, text: "Passaram-se a tarde e a manhã; esse foi o terceiro dia." },
    { number: 14, text: "Disse Deus: 'Haja luminares no firmamento do céu para separar o dia da noite. Sirvam eles de sinais para marcar estações, dias e anos,'" },
    { number: 15, text: "'e sirvam de luminares no firmamento do céu para iluminar a terra'. E assim foi." },
    { number: 16, text: "Deus fez os dois grandes luminares: o maior para governar o dia e o menor para governar a noite; fez também as estrelas." },
    { number: 17, text: "Deus os colocou no firmamento do céu para iluminar a terra," },
    { number: 18, text: "governar o dia e a noite, e separar a luz das trevas. E Deus viu que ficou bom." },
    { number: 19, text: "Passaram-se a tarde e a manhã; esse foi o quarto dia." },
    { number: 20, text: "Disse Deus: 'Encham-se as águas de seres vivos, e sobre a terra voem aves sob o firmamento do céu.'" },
    { number: 21, text: "Assim Deus criou os grandes animais aquáticos e os demais seres vivos que povoam as águas, de acordo com as suas espécies; e todas as aves, de acordo com as suas espécies. E Deus viu que ficou bom." },
    { number: 22, text: "Então Deus os abençoou, dizendo: 'Sejam férteis e multipliquem-se! Encham as águas dos mares! E multipliquem-se as aves na terra.'" },
    { number: 23, text: "Passaram-se a tarde e a manhã; esse foi o quinto dia." },
    { number: 24, text: "Disse Deus: 'Produza a terra seres vivos de acordo com as suas espécies: rebanhos domésticos, animais selvagens e os demais seres vivos da terra, cada um de acordo com a sua espécie'. E assim foi." },
    { number: 25, text: "Deus fez os animais selvagens de acordo com as suas espécies, os rebanhos domésticos de acordo com as suas espécies, e os demais seres vivos da terra de acordo com as suas espécies. E Deus viu que ficou bom." },
    { number: 26, text: "Então disse Deus: 'Façamos o homem à nossa imagem, conforme a nossa semelhança. Domine ele sobre os peixes do mar, sobre as aves do céu, sobre os animais domésticos, sobre toda a terra e sobre todos os animais que rastejam pelo chão.'" },
    { number: 27, text: "Criou Deus o homem à sua imagem, à imagem de Deus o criou; homem e mulher os criou." },
    { number: 28, text: "Deus os abençoou e lhes disse: 'Sejam férteis e multipliquem-se! Encham e subjuguem a terra! Dominem sobre os peixes do mar, sobre as aves do céu e sobre todos os animais que se movem pela terra.'" },
    { number: 29, text: "Disse Deus: 'Eis que lhes dou todas as plantas que nascem em toda a terra e produzem sementes, e todas as árvores que dão frutos com sementes. Elas servirão de alimento para vocês.'" },
    { number: 30, text: "'E dou todos os vegetais como alimento a tudo o que tem em si fôlego de vida: a todos os grandes animais da terra, a todas as aves do céu e a todas as criaturas que se movem rente ao chão.' E assim foi." },
    { number: 31, text: "Deus viu tudo o que havia feito, e tudo havia ficado muito bom. Passaram-se a tarde e a manhã; esse foi o sexto dia." },
  ],
  2: [
    { number: 1, text: "Assim foram concluídos os céus e a terra, e tudo o que neles há." },
    { number: 2, text: "No sétimo dia Deus já havia concluído a obra que realizara, e nesse dia descansou de toda a sua obra." },
    { number: 3, text: "Abençoou Deus o sétimo dia e o santificou, porque nele descansou de toda a obra que realizara na criação." },
    { number: 4, text: "Este é o relato da criação dos céus e da terra: Quando o Senhor Deus fez a terra e os céus," },
    { number: 5, text: "ainda não tinha brotado nenhum arbusto no campo, e nenhuma planta havia germinado, porque o Senhor Deus ainda não tinha feito chover sobre a terra, e também não havia homem para cultivar o solo." },
    { number: 6, text: "Todavia brotava água da terra e irrigava toda a superfície do solo." },
    { number: 7, text: "Então o Senhor Deus formou o homem do pó da terra e soprou em suas narinas o fôlego de vida, e o homem se tornou um ser vivente." },
    { number: 8, text: "Ora, o Senhor Deus tinha plantado um jardim no Éden, na direção do leste, e ali colocou o homem que formara." },
    { number: 9, text: "O Senhor Deus fez crescer do solo todo tipo de árvore agradável aos olhos e boa para alimento. E no meio do jardim estavam a árvore da vida e a árvore do conhecimento do bem e do mal." },
    { number: 10, text: "Do Éden nascia um rio que irrigava o jardim, e depois se dividia em quatro rios." },
    { number: 11, text: "O primeiro chama-se Pisom; ele percorre toda a terra de Havilá, onde existe ouro." },
    { number: 12, text: "O ouro daquela terra é puro; lá também existem o bdélio e a pedra de ônix." },
    { number: 13, text: "O segundo rio chama-se Giom; ele percorre toda a terra de Cuxe." },
    { number: 14, text: "O terceiro rio chama-se Tigre; ele corre ao lado leste da Assíria. E o quarto rio é o Eufrates." },
    { number: 15, text: "O Senhor Deus colocou o homem no jardim do Éden para cuidar dele e cultivá-lo." },
    { number: 16, text: "E o Senhor Deus ordenou ao homem: 'Coma livremente de qualquer árvore do jardim,'" },
    { number: 17, text: "'mas não coma da árvore do conhecimento do bem e do mal, porque no dia em que dela comer, certamente você morrerá.'" },
    { number: 18, text: "Então o Senhor Deus declarou: 'Não é bom que o homem esteja só; farei para ele alguém que o auxilie e lhe corresponda.'" },
    { number: 19, text: "Depois que formou da terra todos os animais do campo e todas as aves do céu, o Senhor Deus os trouxe ao homem para ver como este lhes chamaria; e o nome que o homem desse a cada ser vivo, esse seria o seu nome." },
    { number: 20, text: "Assim o homem deu nomes a todos os rebanhos domésticos, às aves do céu e a todos os animais selvagens. Todavia não se encontrou para o homem alguém que o auxiliasse e lhe correspondesse." },
    { number: 21, text: "Então o Senhor Deus fez o homem cair em profundo sono e, enquanto este dormia, tirou-lhe uma das costelas, fechando o lugar com carne." },
    { number: 22, text: "Com a costela que havia tirado do homem, o Senhor Deus fez uma mulher e a levou até ele." },
    { number: 23, text: "Disse então o homem: 'Esta, sim, é osso dos meus ossos e carne da minha carne! Ela será chamada mulher, porque do homem foi tirada.'" },
    { number: 24, text: "Por essa razão, o homem deixará pai e mãe e se unirá à sua mulher, e eles se tornarão uma só carne." },
    { number: 25, text: "O homem e sua mulher viviam nus, e não sentiam vergonha." },
  ],
  3: [
    { number: 1, text: "Ora, a serpente era o mais astuto de todos os animais selvagens que o Senhor Deus tinha feito. Ela perguntou à mulher: 'Foi isso mesmo que Deus disse: Vocês não podem comer de nenhuma árvore do jardim?'" },
    { number: 2, text: "Respondeu a mulher à serpente: 'Podemos comer do fruto das árvores do jardim,'" },
    { number: 3, text: "'mas Deus disse: Não comam do fruto da árvore que está no meio do jardim, nem toquem nele; do contrário vocês morrerão.'" },
    { number: 4, text: "Disse a serpente à mulher: 'Certamente não morrerão!'" },
    { number: 5, text: "'Deus sabe que, no dia em que dele comerem, seus olhos se abrirão, e vocês serão como Deus, conhecendo o bem e o mal.'" },
    { number: 6, text: "Quando a mulher viu que a árvore parecia agradável ao paladar, era atraente aos olhos e, além disso, desejável para dela se obter discernimento, tomou do seu fruto, comeu-o e o deu a seu marido, que comeu também." },
    { number: 7, text: "Os olhos dos dois se abriram, e perceberam que estavam nus; então juntaram folhas de figueira para cobrir-se." },
    { number: 8, text: "Ouvindo o homem e sua mulher os passos do Senhor Deus que andava pelo jardim quando soprava a brisa do dia, esconderam-se da presença do Senhor Deus entre as árvores do jardim." },
    { number: 9, text: "Mas o Senhor Deus chamou o homem, perguntando: 'Onde está você?'" },
    { number: 10, text: "E ele respondeu: 'Ouvi teus passos no jardim e tive medo, porque estava nu; por isso me escondi.'" },
    { number: 11, text: "E Deus perguntou: 'Quem lhe disse que você estava nu? Você comeu do fruto da árvore da qual eu o proibi de comer?'" },
    { number: 12, text: "Disse o homem: 'Foi a mulher que me deste por companheira que me deu do fruto da árvore, e eu comi.'" },
    { number: 13, text: "O Senhor Deus perguntou então à mulher: 'O que foi que você fez?' Respondeu a mulher: 'A serpente me enganou, e eu comi.'" },
    { number: 14, text: "Então o Senhor Deus disse à serpente: 'Já que você fez isso, maldita é você entre todos os animais domésticos e entre todos os animais selvagens! Sobre o seu ventre você rastejará, e pó comerá todos os dias da sua vida.'" },
    { number: 15, text: "'Porei inimizade entre você e a mulher, entre a sua descendência e o descendente dela; este lhe ferirá a cabeça, e você lhe ferirá o calcanhar.'" },
    { number: 16, text: "À mulher, ele declarou: 'Multiplicarei grandemente o seu sofrimento na gravidez; com sofrimento você dará à luz filhos. Seu desejo será para o seu marido, e ele a dominará.'" },
    { number: 17, text: "E ao homem declarou: 'Visto que você deu ouvidos à sua mulher e comeu do fruto da árvore da qual eu lhe ordenara que não comesse, maldita é a terra por sua causa; com sofrimento você se alimentará dela todos os dias da sua vida.'" },
    { number: 18, text: "'Ela lhe dará espinhos e ervas daninhas, e você terá que alimentar-se das plantas do campo.'" },
    { number: 19, text: "'Com o suor do seu rosto você comerá o seu pão, até que volte à terra, visto que dela foi tirado; porque você é pó, e ao pó voltará.'" },
    { number: 20, text: "Adão deu à sua mulher o nome de Eva, pois ela seria mãe de toda a humanidade." },
    { number: 21, text: "O Senhor Deus fez roupas de pele e com elas vestiu Adão e sua mulher." },
    { number: 22, text: "Então disse o Senhor Deus: 'Agora o homem se tornou como um de nós, conhecendo o bem e o mal. Não se deve, pois, permitir que ele também tome do fruto da árvore da vida e o coma, e viva para sempre.'" },
    { number: 23, text: "Por isso o Senhor Deus o mandou embora do jardim do Éden para cultivar o solo do qual fora tirado." },
    { number: 24, text: "Depois de expulsar o homem, colocou a leste do jardim do Éden os querubins e uma espada flamejante que se movia, guardando o caminho para a árvore da vida." },
  ],
  4: [
    { number: 1, text: "Adão teve relações com Eva, sua mulher, e ela engravidou e deu à luz Caim. Disse ela: 'Com o auxílio do Senhor tive um filho homem.'" },
    { number: 2, text: "Depois deu à luz Abel, irmão dele. Abel tornou-se pastor de ovelhas, e Caim, agricultor." },
    { number: 3, text: "Passado algum tempo, Caim trouxe do fruto da terra uma oferta ao Senhor." },
    { number: 4, text: "Abel, por sua vez, trouxe as partes gordas das primeiras crias do seu rebanho. O Senhor aceitou com agrado Abel e sua oferta," },
    { number: 5, text: "mas não aceitou Caim e sua oferta. Por isso Caim se enfureceu e o seu rosto se transtornou." },
    { number: 6, text: "O Senhor disse a Caim: 'Por que você está furioso? Por que se transtornou o seu rosto?'" },
    { number: 7, text: "'Se você fizer o bem, não será aceito? Mas, se não o fizer, saiba que o pecado o ameaça à porta; ele deseja conquistá-lo, mas você deve dominá-lo.'" },
    { number: 8, text: "Disse, porém, Caim a seu irmão Abel: 'Vamos para o campo'. Quando estavam lá, Caim atacou seu irmão Abel e o matou." },
    { number: 9, text: "Então o Senhor perguntou a Caim: 'Onde está seu irmão Abel?' Respondeu ele: 'Não sei; sou eu responsável por meu irmão?'" },
    { number: 10, text: "Disse o Senhor: 'O que foi que você fez? Escute! Da terra o sangue do seu irmão está clamando.'" },
    { number: 11, text: "'Agora você está sob maldição e expulso da terra que abriu a boca para receber da sua mão o sangue do seu irmão.'" },
    { number: 12, text: "'Quando você cultivar a terra, esta não lhe dará mais a sua força. Você será um fugitivo errante pelo mundo.'" },
    { number: 13, text: "Disse Caim ao Senhor: 'Meu castigo é maior do que posso suportar.'" },
    { number: 14, text: "'Hoje me expulsas desta terra, e da tua face me esconderei; serei um fugitivo errante pelo mundo, e qualquer que me encontrar me matará.'" },
    { number: 15, text: "O Senhor, porém, lhe respondeu: 'Não será assim; se alguém matar Caim, sofrerá sete vezes a vingança'. E o Senhor colocou em Caim um sinal, para que ninguém que viesse a encontrá-lo o matasse." },
    { number: 16, text: "Então Caim afastou-se da presença do Senhor e foi viver na terra de Node, a leste do Éden." },
    { number: 17, text: "Caim teve relações com sua mulher, e ela engravidou e deu à luz Enoque. Caim estava construindo uma cidade, à qual deu o nome do seu filho Enoque." },
    { number: 18, text: "Para Enoque nasceu Irade; Irade gerou Meujael; Meujael gerou Metusael, e Metusael gerou Lameque." },
    { number: 19, text: "Lameque casou-se com duas mulheres: Ada e Zilá." },
    { number: 20, text: "Ada deu à luz Jabal, que foi o pai dos que moram em tendas e criam rebanhos." },
    { number: 21, text: "Seu irmão chamava-se Jubal; foi o pai de todos os que tocam harpa e flauta." },
    { number: 22, text: "Zilá também teve um filho: Tubalcaim, que forjava todo tipo de ferramentas de bronze e de ferro. Tubalcaim teve uma irmã chamada Naamá." },
    { number: 23, text: "Disse Lameque às suas mulheres: 'Ada e Zilá, ouçam-me; mulheres de Lameque, escutem minhas palavras. Matei um homem por me ferir, e um rapaz por me machucar.'" },
    { number: 24, text: "'Se Caim é vingado sete vezes, Lameque o será setenta vezes sete.'" },
    { number: 25, text: "Adão tornou a ter relações com sua mulher, e ela deu à luz um filho, a quem chamou Sete, dizendo: 'Deus me concedeu outro filho no lugar de Abel, visto que Caim o matou.'" },
    { number: 26, text: "Sete também teve um filho, ao qual deu o nome de Enos. Naquela época começou-se a invocar o nome do Senhor." },
  ],
  5: [
    { number: 1, text: "Este é o registro da descendência de Adão. Quando Deus criou o homem, à semelhança de Deus o fez." },
    { number: 2, text: "Homem e mulher os criou. Quando foram criados, ele os abençoou e os chamou Homem." },
    { number: 3, text: "Tendo Adão vivido cento e trinta anos, gerou um filho à sua semelhança, conforme a sua imagem; e deu-lhe o nome de Sete." },
    { number: 4, text: "Depois do nascimento de Sete, Adão viveu oitocentos anos e teve outros filhos e filhas." },
    { number: 5, text: "Adão viveu ao todo novecentos e trinta anos, e morreu." },
    { number: 6, text: "Tendo Sete vivido cento e cinco anos, gerou Enos." },
    { number: 7, text: "Depois do nascimento de Enos, Sete viveu oitocentos e sete anos e teve outros filhos e filhas." },
    { number: 8, text: "Sete viveu ao todo novecentos e doze anos, e morreu." },
    { number: 9, text: "Tendo Enos vivido noventa anos, gerou Cainã." },
    { number: 10, text: "Depois do nascimento de Cainã, Enos viveu oitocentos e quinze anos e teve outros filhos e filhas." },
    { number: 11, text: "Enos viveu ao todo novecentos e cinco anos, e morreu." },
    { number: 12, text: "Tendo Cainã vivido setenta anos, gerou Maalalel." },
    { number: 13, text: "Depois do nascimento de Maalalel, Cainã viveu oitocentos e quarenta anos e teve outros filhos e filhas." },
    { number: 14, text: "Cainã viveu ao todo novecentos e dez anos, e morreu." },
    { number: 15, text: "Tendo Maalalel vivido sessenta e cinco anos, gerou Jarede." },
    { number: 16, text: "Depois do nascimento de Jarede, Maalalel viveu oitocentos e trinta anos e teve outros filhos e filhas." },
    { number: 17, text: "Maalalel viveu ao todo oitocentos e noventa e cinco anos, e morreu." },
    { number: 18, text: "Tendo Jarede vivido cento e sessenta e dois anos, gerou Enoque." },
    { number: 19, text: "Depois do nascimento de Enoque, Jarede viveu oitocentos anos e teve outros filhos e filhas." },
    { number: 20, text: "Jarede viveu ao todo novecentos e sessenta e dois anos, e morreu." },
    { number: 21, text: "Tendo Enoque vivido sessenta e cinco anos, gerou Matusalém." },
    { number: 22, text: "Depois do nascimento de Matusalém, Enoque andou com Deus trezentos anos e teve outros filhos e filhas." },
    { number: 23, text: "Enoque viveu ao todo trezentos e sessenta e cinco anos." },
    { number: 24, text: "Enoque andou com Deus; um dia desapareceu, pois Deus o levou." },
    { number: 25, text: "Tendo Matusalém vivido cento e oitenta e sete anos, gerou Lameque." },
    { number: 26, text: "Depois do nascimento de Lameque, Matusalém viveu setecentos e oitenta e dois anos e teve outros filhos e filhas." },
    { number: 27, text: "Matusalém viveu ao todo novecentos e sessenta e nove anos, e morreu." },
    { number: 28, text: "Tendo Lameque vivido cento e oitenta e dois anos, gerou um filho." },
    { number: 29, text: "Deu-lhe o nome de Noé, dizendo: 'Este nos trará alívio na labuta e no penoso trabalho de nossas mãos, por causa da terra que o Senhor amaldiçoou.'" },
    { number: 30, text: "Depois do nascimento de Noé, Lameque viveu quinhentos e noventa e cinco anos e teve outros filhos e filhas." },
    { number: 31, text: "Lameque viveu ao todo setecentos e setenta e sete anos, e morreu." },
    { number: 32, text: "Tendo Noé quinhentos anos de idade, gerou Sem, Cam e Jafé." },
  ],
};

export function getChapter(book: string, chapter: number): BibleChapter | null {
  if (book === 'genesis' && genesisChapters[chapter]) {
    return {
      book,
      chapter,
      verses: genesisChapters[chapter],
    };
  }
  
  // Para outros livros, retornar dados placeholder
  const bookData = bibleBooks.find(b => b.id === book);
  if (!bookData || chapter < 1 || chapter > bookData.chapters) {
    return null;
  }
  
  // Gerar versículos placeholder
  const versesCount = Math.floor(Math.random() * 20) + 10;
  const verses: BibleVerse[] = Array.from({ length: versesCount }, (_, i) => ({
    number: i + 1,
    text: `Este é o versículo ${i + 1} do capítulo ${chapter} de ${bookData.name}. Em breve, o texto completo estará disponível.`,
  }));
  
  return { book, chapter, verses };
}

export function getBookById(bookId: string): BibleBook | undefined {
  return bibleBooks.find(b => b.id === bookId);
}
