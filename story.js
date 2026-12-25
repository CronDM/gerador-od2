// Each ending recalls a detail of the occupation. Branches below supply its context.
const craft={
'Taverneiro':'Na taverna, aprendi a reconhecer os fregueses pelo jeito de bater na porta. Quando a abria, já sabia quantas canecas pôr na mesa.',
'Marceneiro':'A primeira gaveta que fiz emperrava toda vez que chovia. Foi assim que aprendi por que um marceneiro precisa conhecer a madeira até por dentro.',
'Carpinteiro':'Comecei na carpintaria segurando uma ponta do cordel. Anos depois, era eu quem subia nas vigas para conferir o encaixe do telhado.',
'Cervejeiro':'Na cervejaria, passei meses lavando as tinas antes que me deixassem cuidar de uma fornada de malte. Ainda me lembro do cheiro de pão quente que tomava conta de tudo.',
'Açougueiro':'No açougue, comecei afiando as facas. Quando enfim me deram uma peça inteira para cortar, passei a manhã tentando deixar o mínimo de carne junto ao osso.',
'Ferreiro':'Passei tanto tempo soprando as brasas da forja que, no dia em que o ferreiro me passou o martelo, tive de abrir e fechar a mão para soltar os dedos. Ainda guardo o primeiro prego que fiz, torto como um anzol.',
'Curtidor':'Na curtidoria, aprendi a preparar as peles e a raspar cada uma sem furar o couro. O cheiro me acompanhava até nos dias de folga.',
'Cavalariço':'Nas cavalariças, os animais acordavam antes de mim. Bastava eu demorar um pouco com a aveia para ouvir os cascos batendo nas portas das baias.',
'Barbeiro':'Na barbearia, aprendi a passar a navalha no couro antes de encostá-la num rosto. Meu primeiro freguês dormiu na cadeira. Eu mal respirei.',
'Tanoeiro':'Passei semanas ajustando as tábuas do meu primeiro barril. Quando finalmente a água ficou lá dentro, entendi o orgulho que um tanoeiro tem de uma boa junta.',
'Padeiro':'Na padaria, minha jornada começava de madrugada. Eu sabia que o sol ia nascer quando o cheiro da primeira fornada trazia gente à porta.',
'Pedreiro':'Comecei carregando pedra e misturando cal. Quando me confiaram a primeira parede, conferi o prumo tantas vezes que o mestre de obras acabou rindo.',
'Tecelão':'Aprendi a tecer pelo ouvido. Uma falha no compasso do tear quase sempre queria dizer que algum fio tinha se partido.',
'Sapateiro':'Na sapataria, eu descosturava solas gastas e cortava as novas. Antes de conhecer os caminhos da região, já sabia quais deles acabavam depressa com um par de botas.',
'Peixeiro':'Na banca de peixe, aprendi a limpar a mercadoria sem tirar os olhos da balança. O gato da vizinhança conhecia meus horários de cor.',
'Armeiro':'Na oficina de armas, comecei trocando cabos partidos. Com o tempo, bastava empunhar uma espada para sentir onde o peso dela precisava de ajuste.',
'Cinzelador':'Aprendi a gravar desenhos no metal a golpes miúdos de cinzel. À luz da lamparina, uma linha funda demais fazia sombra e entregava o erro.',
'Ourives':'Na oficina de ourivesaria, minha primeira tarefa era recolher a limalha de ouro da bancada. Demorei meses até poder fazer uma aliança com as próprias mãos.',
'Oleiro':'Na roda de oleiro, um descuido do polegar bastava para derrubar o que seria um jarro. Por muito tempo, saíram mais tigelas do que jarros das minhas mãos.',
'Carvoeiro':'Passei muitas noites de vigília junto às pilhas de lenha cobertas de terra. Aprendi a ler na cor da fumaça quando o carvão estava pronto.',
'Tapeceiro':'Aprendi a fazer tapeçarias pelo avesso. Para ver o desenho inteiro, eu precisava esperar que a peça saísse do tear.',
'Vidraceiro':'Aprendi a cortar vidro numa bancada coberta de riscos. Quando encaixei minha primeira vidraça, fiquei ali até o sol atravessá-la.',
'Peleiro':'Aprendi a escolher e costurar peles para o inverno. O segredo de uma boa capa era acertar o sentido do pelo de modo que a chuva escorresse pelas costas.',
'Armadureiro':'Comecei fechando elos de malha, um por um. Mais tarde, na hora de ajustar uma armadura, eu sempre pedia a quem ia usá-la que se sentasse e tentasse amarrar as botas.',
'Boticário':'Na botica, comecei lavando frascos e separando folhas para secar. Quando aprendi a preparar os primeiros unguentos, já reconhecia cada pote pelo cheiro.'
}
const rural=[
'criando gado. Na época das parições, eu dormia de botas para chegar depressa ao pasto',
'cuidando da granja. De manhã, antes mesmo de comer, eu já tinha dado milho às aves e recolhido os ovos',
'plantando cereais. Ainda hoje esfrego uma espiga entre as mãos para sentir se o grão está no ponto da colheita',
'cuidando do pomar. Aprendi a colher as frutas dos galhos mais altos sem deixar que se machucassem na queda',
'cultivando hortaliças. Nos meses secos, eu me levantava no escuro para regar os canteiros antes do calor',
'cuidando das colmeias. Pelo zumbido eu sabia quando era melhor deixar o mel para outro dia',
'pastoreando o rebanho. Eu conhecia cada curva da trilha e tinha um bom palpite sobre onde procurar a primeira ovelha que sumisse',
'pescando. Passei tantas noites remendando redes à luz do fogo que hoje consigo dar aqueles nós de olhos fechados',
'guiando viajantes pela mata. Meu primeiro mapa foi a lembrança das árvores que um raio havia partido',
'caçando e preparando peles. Para descobrir por onde a caça tinha passado, eu me abaixava até enxergar o capim de lado',
'moendo grãos. Aprendi a distinguir, no ronco das mós, a hora de ajustar a distância entre as pedras'
]
function originalEnding(steps){
 const last=steps.at(-1),job=last.label
 if(last.k==='adopt')return {
   'Trabalhador braçal':'Assim que tive força para carregar um saco de farinha, comecei a ganhar uns cobres fazendo serviço braçal. Com o primeiro pagamento, levei pão para casa.',
   'Artesão':'Foi nessa mesma mesa que aprendi a trabalhar com as mãos, entre aparas e ferramentas emprestadas. Quando vendi a primeira peça, passei a acreditar que podia viver do meu artesanato.',
   'Pequeno comerciante':'Anos depois, quando montei minha primeira banca, levei de casa aquela mesa. De manhã ela ficava cheia de mercadoria. À noite, voltava a tempo da ceia.'
  }[job]
 if(last.k==='alone')return {
   'Batedor de carteira':'Na feira, reparei que todo mundo apalpava a bolsa antes de pechinchar. Foi assim que descobri onde procurar quando comecei a bater carteiras.',
   'Contrabandista':'Um dia me ofereceram mais por uma travessia com um embrulho do que eu costumava ganhar numa semana. Só entendi o motivo quando vi o desvio que fazíamos para evitar a guarda. Depois vieram outras entregas, e o contrabando virou meu sustento.',
   'Trabalhador braçal':'Eu procurava as carroças que chegavam mais carregadas e oferecia meus braços para a descarga. No fim de um dia bom, sobrava até para o pão da manhã seguinte.'
  }[job]

 if(last.k==='field')return 'Ganhei a vida '+rural[flow.field[3].findIndex(r=>r[1]===job)]+'.'
 if(last.k==='city')return craft[job]
 if(last.k==='street')return {
  'Ladrão':'A primeira coisa que furtei foi um pão. Na vez seguinte, levei também a bolsa de quem o vendia. Assim comecei a viver de pequenos furtos.',
  'Golpista':'Descobri que uma boa história rendia mais que um pedido de esmola. Passei a inventar negócios tão vantajosos que sempre aparecia alguém disposto a me adiantar umas moedas.',
  'Pedinte':'Passei a pedir esmolas nos degraus do templo. Nos dias de festa, conseguia juntar o bastante para comer por mais de um dia.'
 }[job]
 return {
  'Militar':'Minha formação militar começou no pátio de armas. Da primeira semana, lembro sobretudo das bolhas nos pés e do esforço para acompanhar o passo dos outros.',
  'Sacerdote':'Passei a estudar para o sacerdócio. Durante muito tempo, coube a mim acender as velas do templo antes do amanhecer. Era nessa hora, com os bancos vazios, que eu mais gostava de rezar.',
  'Sábio arcano':'Segui os estudos arcanos. Meu mestre me fazia comparar cópias do mesmo manuscrito, e foi procurando erros de tinta que comecei a entender o sentido daqueles símbolos.'
 }[job]
}
