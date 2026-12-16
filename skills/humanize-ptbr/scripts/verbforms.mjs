// Verb forms that open a sentence (imperatives, present, past, first person plural), generated from lemmas so an unseen verb is
// still known. Used by the humanizer names rule: a capitalized sentence opener that is a verb form is not a proper noun.
// Forms equal to a common Brazilian name or place are removed (NOT_VERBS): those stay names, so a dropped name still fails.
export const plain = (w) => w.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const REGULAR = ('trançar registrar simplificar lixar organizar planejar economizar gastar aproveitar cuidar calcular experimentar considerar reservar investir poupar pagar negociar pesquisar ' +
  'procurar entender resolver definir marcar reduzir revisar ajustar distribuir dividir controlar manter levar começar terminar ' +
  'comprar vender trocar guardar separar juntar misturar cortar lavar abrir fechar escolher comparar conferir imaginar anotar ' +
  'falar ligar mandar escrever ler assistir testar alugar viajar voltar ficar entrar descer subir correr beber comer ' +
  'dobrar crescer acabar funcionar durar custar render sobrar cozinhar temperar aquecer esfriar congelar plantar regar pintar ' +
  'receber cobrar divulgar publicar postar curtir compartilhar convidar reunir combinar oferecer dispensar perguntar ' +
  'descansar respirar caminhar andar sentar levantar acordar trabalhar aprender ensinar explicar responder repetir ' +
  'mudar virar chegar partir deixar tirar colocar pegar jogar parar continuar seguir lembrar esquecer pensar acreditar ' +
  'ganhar perder encontrar achar buscar usar utilizar mostrar apresentar aplicar acessar baixar instalar enviar abrir criar construir ' +
  'montar produzir gerar liberar bloquear cancelar renovar contratar pedir cobrir cuidar dedicar focar priorizar listar cadastrar ' +
  'selecionar ativar desativar renegociar quitar parcelar monitorar avaliar analisar medir pesar somar subtrair multiplicar estimar ' +
  'projetar simular validar confirmar decidir arriscar insistir persistir resistir aguardar sonhar amar gostar preferir ' +
  'querer ajudar apoiar contar pular nadar pescar cavar bater mexer tocar sentir chorar rir gritar chamar ' +
  'atender visitar receber morar nascer viver existir faltar bastar importar interessar valer passar passear atravessar cruzar ' +
  'entregar buscar trazer doar vestir lançar publicar postar editar gravar filmar fotografiar ' +
  'copiar colar salvar apagar limpar organizar guardar proteger corrigir dirigir exigir surgir fugir ' +
  'ocupar pagar entregar ' +
  'servir mentir vestir repetir preferir sentir ' +
  'poupar render vencer convencer conhecer parecer merecer agradecer estabelecer reconhecer aparecer desaparecer ' +
  'aceitar recusar aumentar diminuir melhorar evoluir ensaiar valorizar ' +
  'olhar reparar notar observar escutar sugerir destacar lembrar tratar resumir somar dobrar triplicar ' +
  'recomendar indicar apontar indagar anunciar lançar abrigar firmar assinar fundar iniciar ' +
  'sumir surpreender atrair evitar enfrentar superar vencer conquistar alcançar ocorrer acontecer ' +
  'distribuir contribuir substituir incluir excluir concluir reduzir traduzir conduzir ' +
  'dobrar emagrecer engordar esquentar gelar molhar secar ' +
  'cobrir descobrir abrir').split(' ')

const IRREGULAR = {
  ser: 'seja sejamos e foi fomos era somos sou', estar: 'esteja estejamos esta estou estamos esteve estivemos estava estavam',
  ter: 'tenha tenhamos tem tenho temos teve tivemos tinha', ir: 'va vamos vai vou foi fomos ia',
  vir: 'venha venhamos vem venho vimos veio viemos vinha', fazer: 'faca facamos faz faco fazemos fez fizemos fazia',
  dizer: 'diga digamos diz digo dizemos disse dissemos', dar: 'de demos da dou damos deu dava',
  ver: 'veja vejamos ve vejo vemos viu vimos via', por: 'ponha ponhamos poe ponho pomos pos pusemos',
  poder: 'possa possamos pode posso podemos pode pudemos podia', querer: 'queira queiramos quer quero queremos quis quisemos',
  saber: 'saiba saibamos sabe sei sabemos soube soubemos', trazer: 'traga tragamos traz trago trazemos trouxe trouxemos',
  sair: 'saia saiamos sai saio saimos saiu', cair: 'caia caiamos cai caio caimos caiu',
  dormir: 'durma durmamos dorme durmo dormimos dormiu', ouvir: 'ouca oucamos ouve ouco ouvimos ouviu',
  pedir: 'peca pecamos pede peco pedimos pediu', seguir: 'siga sigamos segue sigo seguimos seguiu',
  conseguir: 'consiga consigamos consegue consigo conseguimos conseguiu', perder: 'perca percamos perde perco perdemos perdeu',
  medir: 'meca mecamos mede meco medimos mediu', servir: 'sirva sirvamos serve sirvo servimos serviu',
  sentir: 'sinta sintamos sente sinto sentimos sentiu', mentir: 'minta mintamos mente minto mentimos mentiu',
  vestir: 'vista vistamos veste visto vestimos vestiu', repetir: 'repita repitamos repete repito repetimos repetiu',
  preferir: 'prefira prefiramos prefere prefiro preferimos preferiu', sugerir: 'sugira sugiramos sugere sugiro sugerimos sugeriu',
  rir: 'ria riamos ri rio rimos riu', ler: 'leia leiamos le leio lemos leu',
  descobrir: 'descubra descubramos descobre descubro descobrimos descobriu', cobrir: 'cubra cubramos cobre cubro cobrimos cobriu',
  abrir: 'abra abramos abre abro abrimos abriu', fugir: 'fuja fujamos foge fujo fugimos fugiu', construir: 'construa construamos constroi construo construimos construiu',
  produzir: 'produza produzamos produz produzo produzimos produziu', reduzir: 'reduza reduzamos reduz reduzo reduzimos reduziu',
  traduzir: 'traduza traduzamos traduz traduzo traduzimos traduziu', conduzir: 'conduza conduzamos conduz conduzo conduzimos conduziu',
  valer: 'valha valhamos vale valho valemos valeu', surpreender: 'surpreenda surpreendamos surpreende surpreendo surpreendemos surpreendeu',
  investir: 'invista invistamos investe invisto investimos investiu', coloquial: 'bora cade vem', manter: 'mantenha mantenhamos mantem mantenho mantemos manteve mantivemos', obter: 'obtenha obtenhamos obtem obtenho obtemos obteve obtivemos',
  conter: 'contenha contenhamos contem contenho contemos conteve contivemos', ficar: 'fique fiquemos fica fico ficamos ficou', crescer: 'cresca crescamos cresce cresco crescemos cresceu',
}

// Names and places that a generated form can equal. They are never read as verbs, so a dropped or added one fails the names rule.
const NOT_VERBS = new Set(('pinto rosa vera ana rose neide simone jorge felipe andre aline michele jose henrique ramos recife duarte dirceu marcos paula paulo rita clara ' +
  'gloria graca luz cruz lima costa vale leme serra mara lia ivone cleide marco caio nina bento dora luna sonia nelma ' +
  'lourdes celeste moises jonas igor valter bruno vitor victor iris sol salvador natal vitoria santos belem manaus maceio aracaju niteroi ' +
  'fortaleza curitiba campinas goiania brasilia londrina maringa joinville blumenau florianopolis ipanema copacabana moema leblon tijuca ' +
  'botafogo liberdade pinheiros brooklin itaim lima mauro renato tito ivo ari davi eli jair raul ney noel gael rael ismael israel ' +
  'luiz luis mario cesar julio flavio rui paulina valdir ademir osmar vilmar lazaro leonel nathan enzo yuri ruan kaua murilo breno ' +
  'joaquim theo ravi noah levi ian otto ciro lais livia helena alice sophia isis cecilia laura dora elza zilda marta magda rosana rosangela elaine lilian ' +
  'cassio claudio ruth rute amanda bruna renata vanessa luciana gabriela leticia debora sandra tereza aparecida luana').split(' '))

function regularForms(lemma) {
  const end = lemma.slice(-2)
  const stem = lemma.slice(0, -2)
  const last = stem.slice(-1)
  if (end === 'ar') {
    const ear = stem.endsWith('e') && lemma.endsWith('ear')
    const subj = ear ? stem + 'ie' : last === 'c' ? stem.slice(0, -1) + 'que' : last === 'g' ? stem + 'ue' : last === 'ç' ? stem.slice(0, -1) + 'ce' : stem + 'e'
    return [subj, stem + (ear ? 'ia' : 'a'), stem + (ear ? 'io' : 'o'), stem + 'amos', stem + 'ou']
  }
  // -er and -ir: c, g and j change before a/o (vencer: vença, proteger: proteja, dirigir: dirija)
  const base = last === 'c' ? stem.slice(0, -1) + 'ç' : last === 'g' ? stem.slice(0, -1) + 'j' : stem
  const vowel = end === 'er' ? 'e' : 'i'
  return [base + 'a', stem + 'e', base + 'o', stem + vowel + 'mos', stem + (end === 'er' ? 'eu' : 'iu')]
}

export function verbForms(lemma) {
  const irregular = IRREGULAR[plain(lemma)]
  return irregular ? irregular.split(' ') : regularForms(lemma)
}

export const VERBS = new Set(
  [...REGULAR, ...Object.keys(IRREGULAR)].flatMap((l) => [l, ...verbForms(l)]).map(plain).filter((f) => !NOT_VERBS.has(f)),
)
