export type Language = 'en' | 'es' | 'pt'

export interface Messages {
  title: string
  description: string
  tagline: string
  useLightTheme: string
  useDarkTheme: string
  saveFailed: string

  listsLabel: string
  myLists: string
  newListName: string
  create: string
  noLists: string
  noActiveList: string
  statusPurchased: string
  statusEmpty: string
  createdOn: (date: string) => string
  foundCount: (found: number, total: number) => string

  allLists: string
  listName: string
  renameList: string
  deleteList: string
  progressLabel: string
  purchasedOn: (date: string) => string
  shopAgain: string
  reopen: string
  emptyList: string
  toBuy: string
  found: string
  markListPurchased: string

  purchaseTitle: string
  purchaseMessage: (pending: number) => string
  purchaseConfirm: string
  deleteTitle: (name: string) => string
  deleteMessage: string

  itemName: string
  addItemPlaceholder: string
  quantityLabel: string
  quantityPlaceholder: string
  editItem: (name: string) => string
  deleteItem: (name: string) => string

  add: string
  save: string
  cancel: string
  delete: string
}

// Every language must provide every key, or the build fails.
const messages: Record<Language, Messages> = {
  en: {
    title: 'Shopping List',
    description:
      'Create shopping lists, check off items as you find them, and keep everything saved in your browser.',
    tagline: 'Fill your cart, one item at a time.',
    useLightTheme: 'Switch to light theme',
    useDarkTheme: 'Switch to dark theme',
    saveFailed:
      'Your changes can’t be saved in this browser. Check that site storage is allowed and not full.',

    listsLabel: 'Shopping lists',
    myLists: 'My lists',
    newListName: 'New list name',
    create: 'Create',
    noLists: 'You have no lists yet. Create your first one above.',
    noActiveList: 'Create a list to start adding items.',
    statusPurchased: 'Purchased',
    statusEmpty: 'Empty',
    createdOn: (date) => `Created on ${date}`,
    foundCount: (found, total) => `${found} of ${total} found`,

    allLists: 'All lists',
    listName: 'List name',
    renameList: 'Rename list',
    deleteList: 'Delete list',
    progressLabel: 'Items found',
    purchasedOn: (date) => `Purchased on ${date}`,
    shopAgain: 'Shop again',
    reopen: 'Reopen',
    emptyList: 'This list is empty. Add the things you need to buy.',
    toBuy: 'To buy',
    found: 'Found',
    markListPurchased: 'Mark list as purchased',

    purchaseTitle: 'Mark list as purchased?',
    purchaseMessage: (pending) =>
      `${pending} ${
        pending === 1 ? 'item has' : 'items have'
      } not been found yet. Everything will be marked as found.`,
    purchaseConfirm: 'Mark as purchased',
    deleteTitle: (name) => `Delete “${name}”?`,
    deleteMessage:
      'The list and all its items will be removed. This cannot be undone.',

    itemName: 'Item name',
    addItemPlaceholder: 'Add an item…',
    quantityLabel: 'Quantity (optional)',
    quantityPlaceholder: 'Qty',
    editItem: (name) => `Edit ${name}`,
    deleteItem: (name) => `Delete ${name}`,

    add: 'Add',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
  },
  es: {
    title: 'Lista de compras',
    description:
      'Crea listas de compras, marca los productos a medida que los encuentras y guarda todo en tu navegador.',
    tagline: 'Llena tu carrito, producto por producto.',
    useLightTheme: 'Cambiar a tema claro',
    useDarkTheme: 'Cambiar a tema oscuro',
    saveFailed:
      'No se pueden guardar los cambios en este navegador. Verifica que el almacenamiento del sitio esté permitido y no esté lleno.',

    listsLabel: 'Listas de compras',
    myLists: 'Mis listas',
    newListName: 'Nueva lista',
    create: 'Crear',
    noLists: 'Aún no tienes listas. Crea la primera arriba.',
    noActiveList: 'Crea una lista para empezar a agregar productos.',
    statusPurchased: 'Comprada',
    statusEmpty: 'Vacía',
    createdOn: (date) => `Creada el ${date}`,
    foundCount: (found, total) =>
      `${found} de ${total} ${total === 1 ? 'encontrado' : 'encontrados'}`,

    allLists: 'Todas las listas',
    listName: 'Nombre de la lista',
    renameList: 'Cambiar nombre de la lista',
    deleteList: 'Eliminar lista',
    progressLabel: 'Productos encontrados',
    purchasedOn: (date) => `Comprada el ${date}`,
    shopAgain: 'Comprar de nuevo',
    reopen: 'Reabrir',
    emptyList: 'Esta lista está vacía. Agrega lo que necesitas comprar.',
    toBuy: 'Por comprar',
    found: 'Encontrados',
    markListPurchased: 'Marcar lista como comprada',

    purchaseTitle: '¿Marcar la lista como comprada?',
    purchaseMessage: (pending) =>
      `${
        pending === 1
          ? 'Falta 1 producto'
          : `Faltan ${pending} productos`
      } por encontrar. Todo se marcará como encontrado.`,
    purchaseConfirm: 'Marcar como comprada',
    deleteTitle: (name) => `¿Eliminar “${name}”?`,
    deleteMessage:
      'Se eliminarán la lista y todos sus productos. Esta acción no se puede deshacer.',

    itemName: 'Nombre del producto',
    addItemPlaceholder: 'Agregar un producto…',
    quantityLabel: 'Cantidad (opcional)',
    quantityPlaceholder: 'Cant.',
    editItem: (name) => `Editar ${name}`,
    deleteItem: (name) => `Eliminar ${name}`,

    add: 'Agregar',
    save: 'Guardar',
    cancel: 'Cancelar',
    delete: 'Eliminar',
  },
  pt: {
    title: 'Lista de compras',
    description:
      'Crie listas de compras, marque os itens conforme os encontra e salve tudo no seu navegador.',
    tagline: 'Encha o carrinho, item por item.',
    useLightTheme: 'Mudar para o tema claro',
    useDarkTheme: 'Mudar para o tema escuro',
    saveFailed:
      'Não é possível salvar as alterações neste navegador. Verifique se o armazenamento do site está permitido e não está cheio.',

    listsLabel: 'Listas de compras',
    myLists: 'Minhas listas',
    newListName: 'Nova lista',
    create: 'Criar',
    noLists: 'Você ainda não tem listas. Crie a primeira acima.',
    noActiveList: 'Crie uma lista para começar a adicionar itens.',
    statusPurchased: 'Comprada',
    statusEmpty: 'Vazia',
    createdOn: (date) => `Criada em ${date}`,
    foundCount: (found, total) =>
      `${found} de ${total} ${total === 1 ? 'encontrado' : 'encontrados'}`,

    allLists: 'Todas as listas',
    listName: 'Nome da lista',
    renameList: 'Renomear lista',
    deleteList: 'Excluir lista',
    progressLabel: 'Itens encontrados',
    purchasedOn: (date) => `Comprada em ${date}`,
    shopAgain: 'Comprar novamente',
    reopen: 'Reabrir',
    emptyList: 'Esta lista está vazia. Adicione o que você precisa comprar.',
    toBuy: 'Para comprar',
    found: 'Encontrados',
    markListPurchased: 'Marcar lista como comprada',

    purchaseTitle: 'Marcar a lista como comprada?',
    purchaseMessage: (pending) =>
      `${
        pending === 1
          ? 'Ainda falta encontrar 1 item'
          : `Ainda falta encontrar ${pending} itens`
      }. Tudo será marcado como encontrado.`,
    purchaseConfirm: 'Marcar como comprada',
    deleteTitle: (name) => `Excluir “${name}”?`,
    deleteMessage:
      'A lista e todos os seus itens serão removidos. Esta ação não pode ser desfeita.',

    itemName: 'Nome do item',
    addItemPlaceholder: 'Adicionar um item…',
    quantityLabel: 'Quantidade (opcional)',
    quantityPlaceholder: 'Qtd.',
    editItem: (name) => `Editar ${name}`,
    deleteItem: (name) => `Excluir ${name}`,

    add: 'Adicionar',
    save: 'Salvar',
    cancel: 'Cancelar',
    delete: 'Excluir',
  },
}

function isSupported(language: string): language is Language {
  return Object.hasOwn(messages, language)
}

// Picks the first supported entry in the browser's preference list.
// `locale` keeps the region (e.g. es-MX) so dates are formatted to match.
function detectLocale(): { language: Language; locale: string } {
  for (const locale of navigator.languages) {
    const language = locale.split('-')[0].toLowerCase()
    if (isSupported(language)) return { language, locale }
  }
  return { language: 'en', locale: 'en-US' }
}

export const { language, locale } = detectLocale()

export const t = messages[language]

/** Formats a timestamp for the user's region, e.g. "30 nov 2026". */
export const formatDate = (timestamp: number) =>
  new Date(timestamp).toLocaleDateString(locale, { dateStyle: 'medium' })
