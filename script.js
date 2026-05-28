// Chave usada no localStorage para armazenar a lista
const STORAGE_KEY = 'minha_playlist_de_musicas_v1'

// Recupera a lista de músicas do localStorage (retorna array vazio se não existir)
function getSongs(){
  try{
    // Tenta fazer parse do JSON salvo; se falhar, retorna array vazio
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  }catch(e){
    // Em caso de erro de parse, garante retorno de um array vazio
    return []
  }
}

// Salva a lista fornecida no localStorage como string JSON
function saveSongs(list){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

// Renderiza a lista na interface (elemento <ul id="song-list">)
function render(){
  // Obtém a lista atual
  const list = getSongs()
  // Seleciona o elemento UL onde os itens serão inseridos
  const ul = document.getElementById('song-list')
  // Limpa conteúdo anterior
  ul.innerHTML = ''
  // Se não houver músicas, mostra mensagem informativa
  if(list.length === 0){
    const li = document.createElement('li')
    li.textContent = 'Nenhuma música na lista ainda.'
    li.className = 'meta'
    ul.appendChild(li)
    return
  }

  // Para cada item da lista, cria elementos DOM correspondentes
  list.forEach(item => {
    // Cria o item da lista
    const li = document.createElement('li')
    // Div para o título e meta (artista/data)
    const left = document.createElement('div')
    const title = document.createElement('div')
    // Define o nome da música
    title.textContent = item.title
    const meta = document.createElement('div')
    // Aplica classe para estilo da meta informação
    meta.className = 'meta'
    // Exibe artista e data, ou apenas a data se artista não existir
    meta.textContent = item.artist ? item.artist + ' • ' + item.date : item.date
    // Anexa título e meta à coluna esquerda
    left.appendChild(title)
    left.appendChild(meta)

    // Cria área de ações (botões)
    const actions = document.createElement('div')
    actions.className = 'item-actions'

    // Botão de remover item individual
    const del = document.createElement('button')
    del.className = 'small-btn'
    // Texto visível do botão
    del.textContent = 'Remover'
    // Ao clicar, chama função que remove pelo id do item
    del.onclick = () => {
      removeSong(item.id)
    }

    // Adiciona o botão de remover à área de ações
    actions.appendChild(del)

    // Monta o item da lista com sua parte esquerda e ações
    li.appendChild(left)
    li.appendChild(actions)
    // Adiciona o LI ao UL principal
    ul.appendChild(li)
  })
}

// Adiciona uma nova música à lista e atualiza armazenamento + UI
function addSong(title, artist){
  // Lê lista existente
  const list = getSongs()
  // Constroi o objeto música com id único (timestamp)
  const song = {
    id: Date.now(),
    title: title.trim(),
    artist: artist.trim(),
    date: new Date().toLocaleDateString()
  }
  // Insere no início da lista
  list.unshift(song)
  // Salva e re-renderiza
  saveSongs(list)
  render()
}

// Remove uma música pelo seu id
function removeSong(id){
  // Obtém a lista atual
  let list = getSongs()
  // Filtra removendo o item com o id correspondente
  list = list.filter(s => s.id !== id)
  // Salva lista atualizada e atualiza UI
  saveSongs(list)
  render()
}

// Limpa toda a lista após confirmação do usuário
function clearAll(){
  // Pergunta ao usuário antes de apagar tudo
  if(!confirm('Tem certeza que deseja limpar toda a lista?')) return
  // Remove a chave do localStorage
  localStorage.removeItem(STORAGE_KEY)
  // Re-render para mostrar estado vazio
  render()
}

// Configurações iniciais quando o documento estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  // Seleciona elementos do formulário e botões
  const form = document.getElementById('song-form')
  const titleInput = document.getElementById('title')
  const artistInput = document.getElementById('artist')
  const clearBtn = document.getElementById('clear-btn')

  // Intercepta envio do formulário para adicionar música sem recarregar
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const title = titleInput.value
    const artist = artistInput.value
    // Não adiciona se título estiver vazio
    if(!title.trim()) return
    // Adiciona música e limpa inputs
    addSong(title, artist)
    titleInput.value = ''
    artistInput.value = ''
    titleInput.focus()
  })

  // Conecta botão de limpar tudo
  clearBtn.addEventListener('click', clearAll)

  // Renderiza lista inicial
  render()
})
