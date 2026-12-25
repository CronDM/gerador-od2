// Memories come in pairs. The third telling of each trade is in story.js.
const memories={
'Trabalhador braçal':[
'Meu primeiro pagamento veio pela metade. O capataz jurou que eu só tinha levado seis sacos até o armazém. Desde então faço um risco no cabo da carroça a cada viagem.',
'Fiquei conhecido entre os carregadores por saber dar um nó que não cedia nem com a carroça aos solavancos. O difícil era convencer os outros a me esperar na hora de desfazer o nó.'],
'Artesão':[
'Abri minha banca de artesanato com uma dúzia de bichos de madeira. Uma menina reconheceu o texugo que todos tomavam por um porco. Dei a peça a ela.',
'Por muito tempo marquei as peças que fazia com uma estrela de quatro pontas. Ainda olho o fundo de toda tigela que me oferecem, só para ver até onde chegou o meu trabalho.'],
'Pequeno comerciante':[
'Comecei vendendo agulhas e linhas de porta em porta. Meu comércio cabia numa caixa debaixo do braço, e o caderno das dívidas dos fregueses já pesava quase tanto quanto ela.',
'Minha primeira mercadoria foi um lote de botões, todos diferentes. Passei semanas procurando quem tivesse perdido um igual. Depois disso, fiz questão de comprar aos pares.'],
'Batedor de carteira':[
'Aprendi a bater carteiras seguindo as procissões. Enquanto os fiéis erguiam os olhos para o andor, eu ficava de olho nos cordões das bolsas.',
'A primeira carteira que furtei só tinha um dente de leite embrulhado num lenço. Devolvê-la sem que o dono percebesse deu mais trabalho do que tirá-la do bolso.'],
'Contrabandista':[
'Ganhei meus primeiros cobres levando sal por uma trilha que contornava o posto de cobrança. Quando os mercadores passaram a perguntar por mim, eu já conhecia três outras passagens.',
'Fiz minha primeira viagem de contrabando com um rolo de seda escondido no forro do casaco. Atravessei a fronteira num calor de rachar, tremendo feito vara verde.'],
'Ladrão':[
'Na primeira vez que roubei, saí correndo com um cesto de ovos. Cheguei ao esconderijo com dois inteiros. Com o tempo fui aprendendo a sair de fininho.',
'Vivi de furtar roupa dos varais e vender as peças do outro lado da cidade. Durante anos, o bater de um lençol ao vento me fez olhar por cima do ombro.'],
'Golpista':[
'Ganhei a vida vendendo mapas de um tesouro que eu mesmo inventei. Um dia apareceu um sujeito querendo me contratar como guia. Troquei de bairro naquela noite.',
'Eu cobrava adiantado por lugares numa diligência que nunca chegava. Meu maior medo era que um cocheiro de verdade resolvesse parar ali.'],
'Pedinte':[
'Escolhi um degrau perto do mercado para pedir esmolas. Nos dias de chuva, a mulher da banca de cebolas deixava que eu puxasse meu capote para debaixo do toldo.',
'Eu pedia uma moeda a quem saía da padaria. Às vezes me davam pão, e uma vez ganhei um bolo inteiro que tinha saído meio torto. Ainda me lembro do gosto de erva-doce.'],
'Militar':[
'Na minha primeira noite de sentinela, acordei a guarnição inteira por causa de uma cabra. Levei meses para conseguir passar pelo pátio do quartel sem ouvir um berro.',
'No quartel, ensinaram a nossa fileira a marchar no escuro segurando a correia de quem ia à frente. Até hoje, quando a luz se apaga, minha mão procura aquela tira de couro.'],
'Sacerdote':[
'No início da minha formação sacerdotal, eu ensaiava os cânticos no poço do templo. O eco me dava coragem para cantar diante dos fiéis.',
'Durante meus estudos para o sacerdócio, acompanhei um velho sacerdote nas visitas aos enfermos. Ele sempre levava dois banquinhos. Aprendi depressa que uma visita podia durar a tarde inteira.'],
'Sábio arcano':[
'Comecei meus estudos arcanos copiando diagramas à luz de uma vela. Passei uma semana tentando decifrar um sinal até descobrir que era uma mancha de cera no original.',
'Na biblioteca onde estudei as artes arcanas, alguém anotava perguntas nas margens dos tratados. Comecei a responder a lápis. Certa manhã, encontrei uma correção debaixo de uma das respostas.'],
'Pecuarista':['Criei gado e aprendi a reconhecer cada rês pelo desenho das manchas. Nos dias de neblina, valia mais conhecer o som dos chocalhos.','Trabalhei com a criação de gado. Meu primeiro bezerro cresceu tanto que um dia arrancou a porteira dos gonzos para vir lamber o sal da minha mão.'],
'Granjeiro':['Na granja, descobri que uma das galinhas escondia os ovos dentro de uma bota velha. Deixei a outra ao lado, por via das dúvidas.','Tomei conta de uma granja. Meu maior orgulho foi salvar uma ninhada inteira de uma enchente, levando os pintinhos dentro do chapéu.'],
'Agricultor (cereais)':['Plantei cevada durante anos. Quando o vento corria pela lavoura, eu subia na cerca para ver as ondas atravessarem o vale.','Cultivei trigo. Na primeira colheita, guardei um punhado de sementes num saquinho que passei a levar comigo a cada semeadura.'],
'Agricultor (frutas)':['Cuidei de um pomar de peras. No inverno, amarrava fios de lã nos galhos que queria enxertar quando a primavera chegasse.','Ganhei meu sustento cultivando maçãs. As que caíam antes da colheita viravam compota, e as melhores eu guardava para comer no caminho de volta.'],
'Agricultor (hortaliças)':['Vivi do cultivo de verduras. Minhas primeiras couves alimentaram uma família inteira de coelhos antes que eu aprendesse a enterrar a cerca.','Trabalhei na horta. Marcava com pedrinhas as fileiras de cenouras e passava o resto do dia afastando os corvos dos canteiros.'],
'Apicultor':['Criei abelhas. Um enxame foi pousar no sino da capela e tive de subir com um cesto antes da hora das preces.','Cuidava de colmeias junto a uma encosta. Sabia quando as laranjeiras do vale tinham florido pelo perfume que vinha da cera.'],
'Pastor de animais':['Passei anos levando cabras para o pasto. Uma delas sempre voltava na frente e me esperava em cima do muro.','Como pastor, aprendi a contar ovelhas duas vezes, na saída e na volta. Numa primavera, voltei com três a mais, ainda cambaleando junto das mães.'],
'Pescador':['Vivi da pesca. Fiz minha primeira boia com uma rolha e só a perdi anos depois, para um peixe que cresce um pouco cada vez que conto a história.','Pescava ao amanhecer, quando a névoa ainda cobria a água. Aprendi a achar o caminho de volta pelo barulho da correnteza nas pedras.'],
'Mateiro/guia':['Passei a guiar gente pela mata. Certa vez, um mercador me pagou em dobro para que eu voltasse com ele pelo caminho mais bonito.','Trabalhei como guia na mata. Na primeira viagem, tive de procurar por horas um viajante que tinha parado para desenhar cogumelos. Depois disso passei a fechar a fila.'],
'Caçador/peleiro':['Vivi da caça e da venda de peles. O primeiro inverno me ensinou a guardar a mais quente para mim.','Eu seguia rastros de madrugada e passava as tardes esticando peles em armações de madeira. Durante anos, meus dedos ficaram com as marcas das cordas.'],
'Moleiro':['No moinho, eu recebia parte do pagamento em farinha. O pessoal brincava que eu levava um extra nos cabelos.','Trabalhei de moleiro. Na seca, quando a roda parou, levei dias para conseguir dormir sem aquele barulho.'],
'Taverneiro':['Tomei conta de uma taverna onde cada freguês tinha sua caneca. A de um velho viajante ficava meses na prateleira, até a noite em que ele voltava cheio de histórias.','Na taverna, eu aceitava pagamento em música nas noites de pouco movimento. Era um bom negócio até o dia em que apareceram seis tocadores de gaita.'],
'Marceneiro':['Na marcenaria, fiz um berço com as sobras de um armário. Anos depois, a criança que dormira nele veio encomendar uma mesa.','Aprendi a fazer móveis consertando cadeiras. Reconheço as primeiras que fiz pelo calço que sempre acaba debaixo de uma das pernas.'],
'Carpinteiro':['Ganhei a vida erguendo telhados. De cima das traves eu via os quintais todos, até os que ficavam atrás dos muros altos.','Aprendi carpintaria reconstruindo uma ponte depois das chuvas. Fui a primeira pessoa a cruzá-la com uma carroça carregada.'],
'Cervejeiro':['Aprendi a fazer cerveja com uma receita cheia de medidas estranhas. Até hoje uso a mesma caneca amassada para medir o malte.','Minha primeira cerveja espumou tanto que precisamos abrir os barris no pátio. Por sorte, os vizinhos chegaram com canecas.'],
'Açougueiro':['No açougue, eu separava os ossos para quem vinha buscar carne para o caldo. Sabia em que dia cada casa fazia sopa.','Aprendi o ofício de açougueiro desossando carneiros. Guardo a velha faca de cabo branco que ganhei quando consegui fazer o serviço sem estragar um corte.'],
'Ferreiro':['Na ferraria, comecei consertando dobradiças. Durante anos, passei pelas portas da vizinhança prestando atenção para ver se alguma voltava a ranger.','Meu primeiro serviço na forja foi endireitar o aro de ferro de uma roda de carroça. O dono voltou no outro dia com mais três e um irmão que também era carroceiro.'],
'Curtidor':['Aprendi a curtir couro em grandes tanques de casca de árvore. Minha roupa de trabalho dormia do lado de fora de casa.','Na curtidoria, eu separava as peles mais finas para os fabricantes de luvas. Aprendi a descobrir um defeito no couro de olhos fechados.'],
'Cavalariço':['Trabalhei nas baias de uma estrebaria. Havia uma égua que só me deixava escová-la se eu assobiasse a mesma cantiga do começo ao fim.','Como cavalariço, eu sabia quais montarias mordiam e quais só queriam vasculhar meus bolsos atrás de maçãs.'],
'Barbeiro':['Na minha barbearia havia um espelho rachado. Um freguês dizia que vinha toda semana só para ver se as duas metades do bigode batiam.','Aprendi a fazer a barba dos outros muito antes de comprar minha própria navalha. Quem me ensinou cedeu o queixo para o primeiro ensaio.'],
'Tanoeiro':['Vivi de fazer tonéis. O primeiro que vendi voltou anos depois para trocar um aro, com minha marca ainda bem visível na tampa.','Na tanoaria, aprendi a dobrar madeira com calor. Passei o primeiro inverno quase abraçado aos barris para aproveitar o fogo.'],
'Padeiro':['Aprendi a fazer pão de madrugada. Quando errava a conta da massa, assava as sobras em forma de passarinhos para as crianças.','Na padaria eu guardava um pedaço da massa de um dia para o outro. Ainda penso em quantas fornadas descendem daquele primeiro pão.'],
'Pedreiro':['Trabalhei assentando pedras. Numa das paredes que levantei, escondi uma moeda de cobre atrás da pedra do canto.','Aprendi o ofício de pedreiro refazendo um muro. Ainda reconheço o ponto em que me deixaram trabalhar sem ajuda, porque a fiada sobe um dedo.'],
'Tecelão':['Passei anos diante de um tear. Nos últimos dedos de cada peça, gostava de esconder um fio de outra cor.','Aprendi a tecer mantas para o inverno. Fiz a minha com as sobras das encomendas, uma faixa de cada cor.'],
'Sapateiro':['Vivi de remendar calçados. Certa vez achei uma carta de amor entre duas solas e tive de esperar uma semana para saber a quem devolver.','Na sapataria, guardei as formas de madeira dos pés de meus melhores fregueses. Alguns mandavam pedir botas de tão longe que eu já nem lembrava de seus rostos.'],
'Peixeiro':['Vendia peixe no mercado. Meu primeiro freguês do dia quase sempre era o cozinheiro de uma hospedaria, que levava as cabeças para o caldo.','Na peixaria, eu chamava os fregueses cantando os preços. Um dia ouvi duas crianças repetindo a cantiga na rua de trás.'],
'Armeiro':['Aprendi a fazer e reparar armas. Uma vez reconheci uma lâmina que havia afiado anos antes pela pequena lua gravada junto à guarda.','Na oficina de armeiro, passei semanas ajustando a guarda de uma espada de família. O dono quis conservar até os riscos que o avô tinha deixado no punho.'],
'Cinzelador':['Ganhei a vida cinzelando flores em travessas de metal. Copiava as folhas das ervas que cresciam entre as pedras da rua.','Meu primeiro trabalho com o cinzel foi gravar um nome numa taça. Conferi a grafia tantas vezes que ainda sei o nome inteiro.'],
'Ourives':['Como ourives, fiz um par de alianças com uma moeda antiga. Os noivos ficaram ao meu lado a tarde inteira, vendo o ouro tomar forma.','Aprendi ourivesaria consertando correntes finíssimas. Bastava espirrar para passar a manhã procurando um elo na bancada.'],
'Oleiro':['Vivi de moldar vasilhas de barro. Uma gata atravessou uma fornada de telhas ainda úmidas e deixou a marca das patas em metade delas.','Na olaria, eu marcava as alças dos jarros com a ponta do polegar. Às vezes, ao beber água em casa alheia, encontro minha própria marca.'],
'Carvoeiro':['Fiz carvão na beira da mata. Voltava para vender os sacos com tanta fuligem na cara que até os amigos só me reconheciam pelo riso.','Vivi de queimar lenha para fazer carvão. Nas noites frias, os cães se enroscavam no chão morno junto às pilhas de terra.'],
'Tapeceiro':['Aprendi a tecer tapeçarias com cenas de caça. Em cada uma escondia uma lebre que os cães nunca alcançavam.','Passei anos restaurando tapeçarias. Certa vez tive de inventar o rosto de um rei porque as traças tinham comido até a barba.'],
'Vidraceiro':['Instalei vidraças e guardei as sobras de vidro colorido. Com elas fiz uma janela que espalhava manchas azuis pelo chão da oficina.','Aprendi o ofício de vidraceiro depois de uma chuva de granizo. Durante semanas houve mais janelas quebradas do que mãos para consertá-las.'],
'Peleiro':['Vivi de costurar peles. Das sobras de uma capa de inverno fiz um gorro que me acompanhou por anos.','Aprendi a emendar peles tão bem que certa vez passei uma tarde procurando a minha própria costura para alargar um casaco.'],
'Armadureiro':['Na oficina de armaduras, aprendi a ajustar grevas e braçadeiras. Um cavaleiro me pagou uma moeda a mais só por acabar com um rangido no cotovelo.','Passei anos reparando cotas de malha. Ainda guardo um punhado de elos num saquinho, por força do hábito.'],
'Boticário':['Na botica, aprendi a preparar xaropes e a escrever os rótulos com letra miúda. Nunca consegui tirar dos dedos o cheiro da hortelã.','Comecei na botica separando raízes e flores. Meu primeiro caderno de receitas ficou tão cheio de folhas prensadas que precisei amarrá-lo com barbante.']
}

function childhood(s,voice){
 const r=Object.fromEntries(s.map(t=>[t.k,t.next]))
 const say=(a,b,c)=>[a,b,c][voice]
 if(r.start==='care'){
  const loss=say('Eu ainda era criança quando perdi meus pais.','Depois que meus pais morreram, passei um bom tempo tentando lembrar a voz dos dois. Eu era criança e tinha medo de esquecer.','Na última lembrança que tenho dos meus pais, os dois estão rindo de uma coisa que eu disse. Perdi os dois ainda na infância.')
  if(!r.care)return loss
  return loss+' '+(r.care==='adopt'?say('De quem me acolheu, guardo uma lembrança muito simples. Já na primeira noite, havia um lugar para mim à mesa.','A família que me criou tinha o costume de cantar durante o trabalho. Aos poucos, fui aprendendo as cantigas da casa.','Quem me acolheu pregou um gancho mais baixo junto à porta para que eu pudesse pendurar meu casaco. Quando cresci, deixaram o gancho ali.'):say('Sem ninguém que me criasse, aprendi cedo a calcular quanto precisava conseguir até o anoitecer para ter o que comer.','Cresci por minha conta. Nas noites mais frias, procurava um canto onde o vento não chegasse e cantarolava baixinho até dormir.','Tive de cuidar de mim desde então. Tudo o que era meu cabia num embrulho, e eu dormia com a cabeça em cima dele.'))
 }
 let lines=[say('Quando penso na minha infância, lembro da minha família reunida à mesa.','Cresci ouvindo as histórias que meu pai contava enquanto consertava as coisas de casa.','Minha mãe marcava minha altura no batente da porta. Eu me esticava na ponta dos pés e ela fingia que não via.')]
 if(!r.money)return lines[0]
 if(r.money==='family'){
  lines.push(say('Sempre havia o bastante para todos.','Naquele tempo, podíamos pagar nossas contas em dia.','Em casa, nunca nos faltou o necessário.'))
  if(r.family==='learn'){
   lines.push(s.find(t=>t.k==='family').v===1?say('Por tradição da nossa casa nobre, os mais velhos decidiam a formação dos filhos entre um prato e outro.','Foi nessas histórias que conheci os antepassados da nossa linhagem nobre. Cresci sabendo que esperavam de mim feitos à altura dos deles.','Na casa nobre em que nasci, chegar à marca mais alta significava ter idade para começar a formação que a família escolhesse.'):say('A fortuna da família pagou os estudos de todos nós.','Meu pai podia comprar livros à vontade, mas preferia me ouvir recontar as histórias dele. Foi assim que começaram as aulas que a riqueza da família me permitiu ter.','Minha família tinha dinheiro para contratar mestres, e cada palmo que eu crescia parecia render mais uma hora de estudo.'))
  }
  if(r.family==='work')lines.push(say('Éramos pobres, mas vivíamos bem.','Mesmo com pouco dinheiro, a gente vivia bem.','Éramos pobres e sabíamos fazer render o pouco que tínhamos.'))
  if(r.work==='city')lines.push(say('Os empregos da família garantiam nosso sustento e me deram tempo para aprender um ofício.','Em casa, cada um tinha seu emprego. Quando chegou minha vez, fui aprender um ofício.','Com os salários de casa, consegui passar algum tempo aprendendo uma profissão.'))
  if(r.work==='farm')lines.push(say('Boa parte do que ia à mesa vinha do nosso pequeno pedaço de terra.','Nossa pequena propriedade no campo garantia o sustento da casa.','Vivíamos do que a nossa terra produzia.'))
 }else if(r.money==='poor'){
  lines.push(say('Éramos pobres e o pão era cortado em fatias bem finas para que desse para todos.','O dinheiro era tão curto que a gente remendava até o saco de retalhos.','Éramos pobres. Cada vez que eu crescia, minha mãe soltava mais um dedo da barra da minha roupa.'))
  if(r.poor==='farm')lines.push(say('Morávamos numa propriedade rural, longe da feira mais próxima.','Morávamos no campo, numa propriedade onde até as cercas viviam de remendo.','Nossa casa ficava numa propriedade rural, no fim de um caminho de terra.'))
  if(r.poor==='place')lines.push(say('Da mesa eu via o movimento da rua pela janela.','Nossa casa dava para uma rua de comércio.','Da nossa porta até a praça eram cento e doze passos dos meus.'))
  if(r.place==='field')lines.push(say('Naquela vila do interior, foi um vizinho que me arranjou trabalho.','Na nossa vila do interior, a notícia de que eu procurava trabalho correu depressa.','Foi na praça da nossa vila, no interior, que encontrei quem me desse trabalho.'))
  if(r.place==='city')lines.push(say('Na cidade portuária onde vivíamos, era perto do cais que se encontrava serviço. Foi lá que consegui o meu.','Morávamos numa cidade portuária. Encontrei meu primeiro trabalho a duas ruas do cais.','Naquela cidade portuária, eu contava as velas que entravam na baía enquanto esperava por trabalho. Um dia, chamaram meu nome.'))
  if(r.place==='capital')lines.push(say('Cresci na capital do reino e logo saí em busca de trabalho.','Parecia que a capital inteira passava por ali. Comecei a perguntar por serviço a quem parava à nossa porta.','Quando saí à procura de trabalho, descobri o quanto a capital do reino se estendia além daquela praça.'))
 }else{
  lines.push(say('Houve um tempo em que meus pais começaram a dizer que já tinham comido. Demorei a entender por que só o meu prato vinha para a mesa.','Quando a miséria apertou, meu pai vendeu as ferramentas, uma por uma, para comprar comida. Um dia restou só a caixa vazia.','A fome chegou devagar. Primeiro sumiu a carne do caldo, depois os legumes. No fim, faltou até lenha para ferver a água.'))
  if(r.hard==='street')lines.push(say('Acabei indo para as ruas em busca de comida.','Fui para a rua ver se conseguia algum sustento.','Foi a fome que me levou a viver nas ruas.'))
  if(r.hard==='place')lines.push(say('Quando até esse prato começou a vir vazio, fugi de casa.','Naquela noite fugi de casa levando uma muda de roupa.','Fugi antes do amanhecer. Fechei a porta com cuidado para não acordar ninguém.'))
  if(r.place==='field')lines.push(say('Acabei encontrando trabalho numa vila do interior.','Peguei carona numa carroça até uma vila do interior, onde me ofereceram serviço.','Andei até uma vila do interior e ali fiquei para trabalhar.'))
  if(r.place==='city')lines.push(say('Segui até uma cidade portuária, onde encontrei trabalho.','O cheiro de maresia me avisou que eu chegava a uma cidade portuária. Foi lá que consegui serviço.','Segui os carroceiros até o porto e arranjei trabalho na cidade.'))
  if(r.place==='capital')lines.push(say('Segui rumo à capital do reino.','Viajei com uns feirantes até a capital do reino.','Quando vi as torres da capital do reino, já tinha gasto a sola dos sapatos.'))
 }
 if(r.capital==='city')lines.push(say('Depois de muito procurar, consegui um emprego honesto.','Uma indicação me rendeu trabalho honesto e o primeiro pagamento certo da minha vida.','Encontrei um trabalho honesto que me garantia o jantar e algumas moedas.'))
 if(r.capital==='learn')lines.push(say('Na capital, tive a sorte de encontrar quem me desse a oportunidade de estudar.','Ganhei uma vaga na escola em troca de varrer a sala depois das aulas.','Um mestre da capital me viu tentando ler um aviso e me ofereceu um lugar entre seus alunos.'))
 if(r.capital==='street')lines.push(say('Nada deu certo e acabei nas ruas.','Depois de semanas de recusas, fui viver nas ruas.','Acabaram as promessas de trabalho. Passei a dormir sob os arcos do mercado.'))
 if(r.farm)lines.push(say('Foi ali que comecei a trabalhar.','Assim que pude, assumi minha parte das tarefas da propriedade.','Meu primeiro trabalho foi naquela mesma terra.'))
 return lines.join(' ')
}
function narrate(steps,version=0){
 if(!steps.length)return ''
 const voice=version%3, scene=(voice+Math.floor(version/3))%3
 const intro=childhood(steps,voice),last=steps.at(-1)
 if(last.next)return intro
 let end=scene?memories[last.label][scene-1]:originalEnding(steps)
 if(last.k==='adopt'&&scene===0&&voice!==0){
  end=voice===1?{
   'Trabalhador braçal':'Anos depois, eu puxava essas cantigas para marcar o passo dos carregadores quando levávamos um fardo pesado.',
   'Pequeno comerciante':'Quando comecei a vender minhas mercadorias na feira, adaptei uma dessas cantigas para anunciar os preços. De longe já sabiam onde ficava a minha banca.',
   'Artesão':'Passei a fazer brinquedos de madeira para vender. Às vezes percebo que estou lixando as peças no compasso daquelas cantigas.'
  }[last.label]:{
   'Trabalhador braçal':'Quando comecei a ganhar a vida descarregando carroças, passei a pendurar ali as cordas que usava para prender os fardos.',
   'Pequeno comerciante':'Comecei a vender miudezas de porta em porta. No fim do dia, minha sacola de amostras ia parar naquele velho gancho.',
   'Artesão':'Foi olhando para aquele gancho que me veio a ideia da primeira peça que vendi como artesão, um cabide de madeira com os braços à altura de uma criança.'
  }[last.label]
 }
 return intro+'\n\n'+end
}
