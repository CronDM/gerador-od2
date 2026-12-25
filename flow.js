const flow={
start:['Infância','Você se tornou órfão na infância?',6,[[1,'Sim','care'],[6,'Não','money']]],
care:['Criação','Outras pessoas criaram você?',6,[[3,'Sim','adopt'],[6,'Não','alone']]],
money:['Infância','Sua família passou por dificuldades financeiras?',6,[[1,'Não','family'],[5,'Sim, éramos pobres','poor'],[6,'Sim, passamos muita necessidade','hard']]],
family:['Família','Qual era a condição da sua família?',6,[[1,'Nobre','learn'],[3,'Rica','learn'],[6,'Pobre, mas vivíamos bem','work']]],
work:['Sustento','O que garantia o sustento da família?',6,[[4,'Empregos','city'],[6,'Uma propriedade rural','farm']]],
poor:['Moradia','Onde vocês viviam?',6,[[3,'Em uma propriedade rural','farm'],[6,'Em uma vila ou cidade','place']]],
hard:['Sobrevivência','Que saída você encontrou?',6,[[5,'Fugir','place'],[6,'Sobreviver nas ruas','street']]],
place:['Destino','Em que lugar sua história continuou?',6,[[1,'Vila do interior','field'],[3,'Cidade portuária','city'],[6,'Grande capital do reino','capital']]],
capital:['Capital','O que aconteceu na capital?',6,[[3,'Consegui um trabalho honesto','city'],[4,'Tive a sorte de estudar','learn'],[6,'Nada deu certo','street']]],
farm:['Vida rural','Onde você começou a trabalhar?',6,[[6,'Na propriedade rural','field']]]
}
function table(key,stage,q,n,limits,jobs){
flow[key]=[stage,q,n,jobs.split('|').map((name,i)=>[limits[i],name,null])]
}
table('adopt','Ofício','Que trabalho você aprendeu?',6,[2,4,6],'Trabalhador braçal|Artesão|Pequeno comerciante')
table('alone','Ofício','Como você se sustentou?',6,[2,4,6],'Batedor de carteira|Contrabandista|Trabalhador braçal')
table('street','Sobrevivência','Como você passou a viver?',6,[3,5,6],'Ladrão|Golpista|Pedinte')
table('learn','Formação','Para qual ocupação você se preparou?',6,[3,5,6],'Militar|Sacerdote|Sábio arcano')
table('field','Ofício rural','Qual ofício você exerceu?',20,[4,8,12,13,14,15,16,17,18,19,20],'Pecuarista|Granjeiro|Agricultor (cereais)|Agricultor (frutas)|Agricultor (hortaliças)|Apicultor|Pastor de animais|Pescador|Mateiro/guia|Caçador/peleiro|Moleiro')
table('city','Ofício','Qual ofício você aprendeu?',100,[10,20,30,40,50,60,65,70,75,80,82,84,86,88,90,91,92,93,94,95,96,97,98,99,100],'Taverneiro|Marceneiro|Carpinteiro|Cervejeiro|Açougueiro|Ferreiro|Curtidor|Cavalariço|Barbeiro|Tanoeiro|Padeiro|Pedreiro|Tecelão|Sapateiro|Peixeiro|Armeiro|Cinzelador|Ourives|Oleiro|Carvoeiro|Tapeceiro|Vidraceiro|Peleiro|Armadureiro|Boticário')
function parseRoll(s,n){s=s.trim();if(n===100&&s==='00')return 100;return /^\d{1,3}$/.test(s)&&+s>=1&&+s<=n?+s:null}
function pick(k,v){return flow[k][3].find(row=>v<=row[0])}
function choose(lo,hi){return lo===hi?lo:lo+Math.floor(Math.random()*(hi-lo+1))}
function rangesFor(k){return flow[k][3].map(([hi,name],i)=>({name,hi,lo:i?flow[k][3][i-1][0]+1:1}))}
