export type TranslationKey = keyof typeof en;

export const en = {
  dashboard: "Dashboard",
  boards: "Boards",
  newBoard: "New board",
  settings: "Settings",
  profile: "Profile",
  signOut: "Sign out",
  invite: "Invite",
  notifications: "Notifications",
  search: "Search cards...",

  welcomeBack: "Welcome back",
  signInSubtitle: "Sign in to your account to continue",
  createAccount: "Create your account",
  registerSubtitle: "Start managing your projects smarter",
  email: "Email",
  password: "Password",
  confirmPassword: "Confirm password",
  fullName: "Full name",
  signIn: "Sign in",
  signingIn: "Signing in...",
  creatingAccount: "Creating account...",
  noAccount: "Don't have an account?",
  signUpFree: "Sign up free",
  alreadyAccount: "Already have an account?",
  invalidCredentials: "Invalid email or password",
  demo: "Demo",

  goodMorning: "Good morning",
  goodAfternoon: "Good afternoon",
  goodEvening: "Good evening",
  boardCount_one: "You have 1 board in your workspace",
  boardCount_other: "You have {{count}} boards in your workspace",
  noBoardsYet: "No boards yet",
  noBoardsDesc: "Create your first board to start managing your tasks with a beautiful Kanban view.",
  createFirstBoard: "Create first board",

  addAnotherList: "Add another list",
  addCard: "Add a card",
  addList: "Add list",
  cardTitle: "Card title...",
  listName: "List name...",
  dropCardsHere: "Drop cards here",

  description: "Description",
  addDescription: "Add a more detailed description...",
  checklist: "Checklist",
  comments: "Comments",
  dueDate: "Due date",
  assignees: "Assignees",
  labels: "Labels",
  priority: "Priority",
  deleteCard: "Delete card",
  save: "Save",
  cancel: "Cancel",
  addItem: "Add item",
  writeComment: "Write a comment... (Enter to send)",
  posting: "Posting...",
  comment: "Comment",
  inList: "in list",

  priorityNone: "None",
  priorityLow: "Low",
  priorityMedium: "Medium",
  priorityHigh: "High",
  priorityUrgent: "Urgent",

  createBoard: "Create new board",
  boardTitle: "Board title",
  boardTitlePlaceholder: "e.g. Product Roadmap",
  boardDescription: "Description (optional)",
  boardDescPlaceholder: "What's this board for?",
  boardColor: "Board color",
  creating: "Creating...",
  cancel2: "Cancel",

  rename: "Rename",
  deleteColumn: "Delete column",

  settingsTitle: "Settings",
  settingsSubtitle: "Manage your account preferences",
  notificationsSection: "Notifications",
  notificationsDesc: "Control when and how you receive alerts",
  emailNotifications: "Email notifications",
  emailNotificationsDesc: "Receive email updates about your boards and cards",
  mentionAlerts: "Mention alerts",
  mentionAlertsDesc: "Get notified when someone mentions you in a comment",
  dueDateReminders: "Due date reminders",
  dueDateRemindersDesc: "Receive reminders 24 hours before a card is due",
  savePreferences: "Save preferences",
  saving: "Saving...",

  securitySection: "Privacy & Security",
  securityDesc: "Manage your password and account access",
  changePassword: "Change password",
  currentPassword: "Current password",
  newPassword: "New password",
  newPasswordPlaceholder: "Min. 6 characters",
  confirmNewPassword: "Confirm new password",
  updatePassword: "Update password",
  updating: "Updating...",
  activeSessions: "Active sessions",
  activeSessionsDesc: "Sign out from all devices and browsers.",
  signOutAllDevices: "Sign out all devices",
  dangerZone: "Danger Zone",
  deleteAccount: "Delete account",
  deleteAccountDesc: "Permanently delete your account, boards, and all data. This action cannot be undone.",
  deleteAccountBtn: "Delete my account",
  typeDeleteConfirm: 'Type "DELETE" to confirm',
  confirmDelete: "Confirm delete",
  deleting: "Deleting...",

  appearanceSection: "Appearance",
  appearanceDesc: "Customize how Stackly looks for you",
  themeLabel: "Theme",
  themeLight: "Light",
  themeDark: "Dark",
  themeSystem: "System",
  themeCustom: "Custom",
  primaryColor: "Primary color",
  backgroundColor: "Background",
  saveAppearance: "Save appearance",
  presetColors: "Preset colors",

  languageSection: "Language & Region",
  languageDesc: "Set your language and how dates are displayed",
  languageLabel: "Language",
  searchLanguage: "Search language...",
  dateFormatLabel: "Date format",

  profileTitle: "Profile",
  profileSubtitle: "Manage your personal information",
  memberSince: "Member since",
  saveChanges: "Save changes",

  loading: "Loading...",
  error: "An error occurred",
  success: "Saved successfully",
  delete: "Delete",
  edit: "Edit",
  close: "Close",
  confirm: "Confirm",
  back: "Back",
  next: "Next",
  overdue: "Overdue",
};

export const es: Partial<typeof en> = {
  dashboard: "Panel", boards: "Tableros", newBoard: "Nuevo tablero",
  settings: "Configuración", profile: "Perfil", signOut: "Cerrar sesión",
  invite: "Invitar", notifications: "Notificaciones", search: "Buscar tarjetas...",
  welcomeBack: "Bienvenido de nuevo", signInSubtitle: "Inicia sesión en tu cuenta para continuar",
  createAccount: "Crea tu cuenta", registerSubtitle: "Empieza a gestionar tus proyectos de forma inteligente",
  email: "Correo electrónico", password: "Contraseña", confirmPassword: "Confirmar contraseña",
  fullName: "Nombre completo", signIn: "Iniciar sesión", signingIn: "Iniciando sesión...",
  creatingAccount: "Creando cuenta...", noAccount: "¿No tienes cuenta?", signUpFree: "Regístrate gratis",
  alreadyAccount: "¿Ya tienes cuenta?", invalidCredentials: "Correo o contraseña incorrectos",
  goodMorning: "Buenos días", goodAfternoon: "Buenas tardes", goodEvening: "Buenas noches",
  noBoardsYet: "Sin tableros aún", noBoardsDesc: "Crea tu primer tablero para gestionar tus tareas con una vista Kanban.",
  createFirstBoard: "Crear primer tablero", addAnotherList: "Agregar otra lista",
  addCard: "Agregar tarjeta", addList: "Agregar lista", cardTitle: "Título de tarjeta...",
  listName: "Nombre de lista...", dropCardsHere: "Suelta tarjetas aquí",
  description: "Descripción", addDescription: "Agrega una descripción más detallada...",
  checklist: "Lista de verificación", comments: "Comentarios", dueDate: "Fecha límite",
  assignees: "Asignados", labels: "Etiquetas", priority: "Prioridad", deleteCard: "Eliminar tarjeta",
  save: "Guardar", cancel: "Cancelar", addItem: "Agregar ítem",
  writeComment: "Escribe un comentario... (Enter para enviar)", posting: "Publicando...", comment: "Comentar",
  inList: "en lista", priorityNone: "Ninguna", priorityLow: "Baja", priorityMedium: "Media",
  priorityHigh: "Alta", priorityUrgent: "Urgente",
  createBoard: "Crear nuevo tablero", boardTitle: "Título del tablero",
  boardTitlePlaceholder: "ej. Hoja de ruta del producto", boardDescription: "Descripción (opcional)",
  boardDescPlaceholder: "¿Para qué es este tablero?", boardColor: "Color del tablero",
  creating: "Creando...", rename: "Renombrar", deleteColumn: "Eliminar columna",
  settingsTitle: "Configuración", settingsSubtitle: "Gestiona las preferencias de tu cuenta",
  notificationsSection: "Notificaciones", notificationsDesc: "Controla cuándo y cómo recibes alertas",
  emailNotifications: "Notificaciones por correo", emailNotificationsDesc: "Recibe actualizaciones sobre tus tableros",
  mentionAlerts: "Alertas de menciones", mentionAlertsDesc: "Recibe notificaciones cuando te mencionan",
  dueDateReminders: "Recordatorios de fecha límite", dueDateRemindersDesc: "Recibe recordatorios 24h antes",
  savePreferences: "Guardar preferencias", saving: "Guardando...",
  securitySection: "Privacidad y Seguridad", securityDesc: "Gestiona tu contraseña y acceso",
  changePassword: "Cambiar contraseña", currentPassword: "Contraseña actual",
  newPassword: "Nueva contraseña", newPasswordPlaceholder: "Mín. 6 caracteres",
  confirmNewPassword: "Confirmar nueva contraseña", updatePassword: "Actualizar contraseña",
  updating: "Actualizando...", activeSessions: "Sesiones activas",
  activeSessionsDesc: "Cierra sesión en todos los dispositivos.",
  signOutAllDevices: "Cerrar sesión en todos los dispositivos",
  dangerZone: "Zona de peligro", deleteAccount: "Eliminar cuenta",
  deleteAccountDesc: "Elimina permanentemente tu cuenta y todos sus datos.",
  deleteAccountBtn: "Eliminar mi cuenta", typeDeleteConfirm: 'Escribe "DELETE" para confirmar',
  confirmDelete: "Confirmar eliminación", deleting: "Eliminando...",
  appearanceSection: "Apariencia", appearanceDesc: "Personaliza cómo se ve Stackly",
  themeLabel: "Tema", themeLight: "Claro", themeDark: "Oscuro", themeSystem: "Sistema", themeCustom: "Personalizado",
  primaryColor: "Color primario", backgroundColor: "Fondo", saveAppearance: "Guardar apariencia",
  presetColors: "Colores predefinidos",
  languageSection: "Idioma y región", languageDesc: "Establece tu idioma y formato de fechas",
  languageLabel: "Idioma", searchLanguage: "Buscar idioma...", dateFormatLabel: "Formato de fecha",
  profileTitle: "Perfil", profileSubtitle: "Gestiona tu información personal",
  memberSince: "Miembro desde", saveChanges: "Guardar cambios",
  loading: "Cargando...", error: "Ocurrió un error", success: "Guardado correctamente",
  delete: "Eliminar", edit: "Editar", close: "Cerrar", confirm: "Confirmar",
  back: "Atrás", next: "Siguiente", overdue: "Vencido",
};

export const fr: Partial<typeof en> = {
  dashboard: "Tableau de bord", boards: "Tableaux", newBoard: "Nouveau tableau",
  settings: "Paramètres", profile: "Profil", signOut: "Se déconnecter",
  invite: "Inviter", notifications: "Notifications", search: "Rechercher des cartes...",
  welcomeBack: "Bon retour", signInSubtitle: "Connectez-vous à votre compte pour continuer",
  createAccount: "Créer votre compte", registerSubtitle: "Commencez à gérer vos projets intelligemment",
  email: "Email", password: "Mot de passe", confirmPassword: "Confirmer le mot de passe",
  fullName: "Nom complet", signIn: "Se connecter", signingIn: "Connexion...",
  creatingAccount: "Création du compte...", noAccount: "Pas de compte ?", signUpFree: "S'inscrire gratuitement",
  alreadyAccount: "Déjà un compte ?", invalidCredentials: "Email ou mot de passe invalide",
  goodMorning: "Bonjour", goodAfternoon: "Bon après-midi", goodEvening: "Bonsoir",
  noBoardsYet: "Aucun tableau", noBoardsDesc: "Créez votre premier tableau pour gérer vos tâches.",
  createFirstBoard: "Créer le premier tableau", addAnotherList: "Ajouter une liste",
  addCard: "Ajouter une carte", addList: "Ajouter liste", save: "Enregistrer", cancel: "Annuler",
  description: "Description", checklist: "Liste de contrôle", comments: "Commentaires",
  dueDate: "Date d'échéance", labels: "Étiquettes", priority: "Priorité", deleteCard: "Supprimer la carte",
  priorityNone: "Aucune", priorityLow: "Basse", priorityMedium: "Moyenne", priorityHigh: "Haute", priorityUrgent: "Urgente",
  createBoard: "Créer un nouveau tableau", boardColor: "Couleur du tableau", creating: "Création...",
  rename: "Renommer", deleteColumn: "Supprimer la colonne",
  settingsTitle: "Paramètres", settingsSubtitle: "Gérez vos préférences de compte",
  notificationsSection: "Notifications", emailNotifications: "Notifications par email",
  mentionAlerts: "Alertes de mention", dueDateReminders: "Rappels d'échéance",
  savePreferences: "Enregistrer les préférences", saving: "Enregistrement...",
  securitySection: "Confidentialité et sécurité", changePassword: "Changer le mot de passe",
  currentPassword: "Mot de passe actuel", newPassword: "Nouveau mot de passe",
  updatePassword: "Mettre à jour", activeSessions: "Sessions actives",
  signOutAllDevices: "Déconnecter tous les appareils", dangerZone: "Zone dangereuse",
  deleteAccount: "Supprimer le compte", confirmDelete: "Confirmer la suppression",
  appearanceSection: "Apparence", themeLight: "Clair", themeDark: "Sombre", themeSystem: "Système", themeCustom: "Personnalisé",
  primaryColor: "Couleur principale", saveAppearance: "Enregistrer l'apparence",
  languageSection: "Langue et région", languageLabel: "Langue", dateFormatLabel: "Format de date",
  profileTitle: "Profil", memberSince: "Membre depuis", saveChanges: "Enregistrer",
  loading: "Chargement...", error: "Une erreur s'est produite", overdue: "En retard",
};

export const de: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Boards", newBoard: "Neues Board",
  settings: "Einstellungen", profile: "Profil", signOut: "Abmelden",
  invite: "Einladen", notifications: "Benachrichtigungen", search: "Karten suchen...",
  welcomeBack: "Willkommen zurück", signInSubtitle: "Melden Sie sich an, um fortzufahren",
  createAccount: "Konto erstellen", email: "E-Mail", password: "Passwort",
  fullName: "Vollständiger Name", signIn: "Anmelden", signingIn: "Anmelden...",
  noAccount: "Kein Konto?", signUpFree: "Kostenlos registrieren",
  alreadyAccount: "Bereits ein Konto?", invalidCredentials: "Ungültige E-Mail oder Passwort",
  goodMorning: "Guten Morgen", goodAfternoon: "Guten Nachmittag", goodEvening: "Guten Abend",
  noBoardsYet: "Noch keine Boards", createFirstBoard: "Erstes Board erstellen",
  addAnotherList: "Weitere Liste hinzufügen", addCard: "Karte hinzufügen",
  description: "Beschreibung", checklist: "Checkliste", comments: "Kommentare",
  dueDate: "Fälligkeitsdatum", labels: "Etiketten", priority: "Priorität", deleteCard: "Karte löschen",
  priorityNone: "Keine", priorityLow: "Niedrig", priorityMedium: "Mittel", priorityHigh: "Hoch", priorityUrgent: "Dringend",
  save: "Speichern", cancel: "Abbrechen", rename: "Umbenennen", deleteColumn: "Spalte löschen",
  settingsTitle: "Einstellungen", notificationsSection: "Benachrichtigungen",
  emailNotifications: "E-Mail-Benachrichtigungen", savePreferences: "Einstellungen speichern",
  securitySection: "Datenschutz & Sicherheit", changePassword: "Passwort ändern",
  currentPassword: "Aktuelles Passwort", newPassword: "Neues Passwort",
  updatePassword: "Passwort aktualisieren", dangerZone: "Gefahrenzone",
  deleteAccount: "Konto löschen", appearanceSection: "Erscheinungsbild",
  themeLight: "Hell", themeDark: "Dunkel", themeSystem: "System", themeCustom: "Benutzerdefiniert",
  primaryColor: "Primärfarbe", saveAppearance: "Erscheinungsbild speichern",
  languageSection: "Sprache & Region", languageLabel: "Sprache", dateFormatLabel: "Datumsformat",
  profileTitle: "Profil", memberSince: "Mitglied seit", saveChanges: "Änderungen speichern",
  loading: "Laden...", overdue: "Überfällig",
};

export const pt: Partial<typeof en> = {
  dashboard: "Painel", boards: "Quadros", newBoard: "Novo quadro",
  settings: "Configurações", profile: "Perfil", signOut: "Sair",
  invite: "Convidar", notifications: "Notificações", search: "Pesquisar cartões...",
  welcomeBack: "Bem-vindo de volta", email: "E-mail", password: "Senha",
  fullName: "Nome completo", signIn: "Entrar", signingIn: "Entrando...",
  noAccount: "Não tem conta?", signUpFree: "Cadastre-se grátis",
  goodMorning: "Bom dia", goodAfternoon: "Boa tarde", goodEvening: "Boa noite",
  noBoardsYet: "Sem quadros ainda", createFirstBoard: "Criar primeiro quadro",
  addAnotherList: "Adicionar outra lista", addCard: "Adicionar cartão",
  description: "Descrição", checklist: "Lista de verificação", comments: "Comentários",
  dueDate: "Data limite", labels: "Etiquetas", priority: "Prioridade", deleteCard: "Excluir cartão",
  priorityNone: "Nenhuma", priorityLow: "Baixa", priorityMedium: "Média", priorityHigh: "Alta", priorityUrgent: "Urgente",
  save: "Salvar", cancel: "Cancelar", rename: "Renomear", deleteColumn: "Excluir coluna",
  settingsTitle: "Configurações", notificationsSection: "Notificações",
  emailNotifications: "Notificações por e-mail", savePreferences: "Salvar preferências",
  securitySection: "Privacidade e Segurança", changePassword: "Alterar senha",
  currentPassword: "Senha atual", newPassword: "Nova senha", updatePassword: "Atualizar senha",
  dangerZone: "Zona de perigo", deleteAccount: "Excluir conta",
  appearanceSection: "Aparência", themeLight: "Claro", themeDark: "Escuro", themeSystem: "Sistema", themeCustom: "Personalizado",
  primaryColor: "Cor primária", saveAppearance: "Salvar aparência",
  languageSection: "Idioma e região", languageLabel: "Idioma", dateFormatLabel: "Formato de data",
  profileTitle: "Perfil", memberSince: "Membro desde", saveChanges: "Salvar alterações",
  loading: "Carregando...", overdue: "Atrasado",
};

export const it: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Bacheche", newBoard: "Nuova bacheca",
  settings: "Impostazioni", profile: "Profilo", signOut: "Esci",
  goodMorning: "Buongiorno", goodAfternoon: "Buon pomeriggio", goodEvening: "Buonasera",
  email: "Email", password: "Password", signIn: "Accedi", signingIn: "Accesso...",
  save: "Salva", cancel: "Annulla", loading: "Caricamento...",
  description: "Descrizione", checklist: "Lista di controllo", comments: "Commenti",
  dueDate: "Scadenza", labels: "Etichette", priority: "Priorità", deleteCard: "Elimina scheda",
  priorityNone: "Nessuna", priorityLow: "Bassa", priorityMedium: "Media", priorityHigh: "Alta", priorityUrgent: "Urgente",
  settingsTitle: "Impostazioni", notificationsSection: "Notifiche",
  appearanceSection: "Aspetto", themeLight: "Chiaro", themeDark: "Scuro", themeSystem: "Sistema", themeCustom: "Personalizzato",
  languageSection: "Lingua e regione", overdue: "Scaduto",
};

export const ru: Partial<typeof en> = {
  dashboard: "Панель", boards: "Доски", newBoard: "Новая доска",
  settings: "Настройки", profile: "Профиль", signOut: "Выйти",
  goodMorning: "Доброе утро", goodAfternoon: "Добрый день", goodEvening: "Добрый вечер",
  email: "Электронная почта", password: "Пароль", signIn: "Войти", signingIn: "Вход...",
  save: "Сохранить", cancel: "Отмена", loading: "Загрузка...",
  description: "Описание", checklist: "Контрольный список", comments: "Комментарии",
  dueDate: "Срок", labels: "Метки", priority: "Приоритет", deleteCard: "Удалить карточку",
  priorityNone: "Нет", priorityLow: "Низкий", priorityMedium: "Средний", priorityHigh: "Высокий", priorityUrgent: "Срочный",
  settingsTitle: "Настройки", notificationsSection: "Уведомления",
  appearanceSection: "Внешний вид", themeLight: "Светлая", themeDark: "Тёмная", themeSystem: "Системная", themeCustom: "Пользовательская",
  languageSection: "Язык и регион", overdue: "Просрочено",
};

export const zh: Partial<typeof en> = {
  dashboard: "仪表板", boards: "看板", newBoard: "新建看板",
  settings: "设置", profile: "个人资料", signOut: "退出登录",
  goodMorning: "早上好", goodAfternoon: "下午好", goodEvening: "晚上好",
  email: "电子邮件", password: "密码", signIn: "登录", signingIn: "登录中...",
  save: "保存", cancel: "取消", loading: "加载中...",
  description: "描述", checklist: "清单", comments: "评论",
  dueDate: "截止日期", labels: "标签", priority: "优先级", deleteCard: "删除卡片",
  priorityNone: "无", priorityLow: "低", priorityMedium: "中", priorityHigh: "高", priorityUrgent: "紧急",
  settingsTitle: "设置", notificationsSection: "通知",
  appearanceSection: "外观", themeLight: "浅色", themeDark: "深色", themeSystem: "跟随系统", themeCustom: "自定义",
  languageSection: "语言和地区", overdue: "已逾期",
};

export const ja: Partial<typeof en> = {
  dashboard: "ダッシュボード", boards: "ボード", newBoard: "新しいボード",
  settings: "設定", profile: "プロフィール", signOut: "サインアウト",
  goodMorning: "おはようございます", goodAfternoon: "こんにちは", goodEvening: "こんばんは",
  email: "メール", password: "パスワード", signIn: "サインイン", signingIn: "サインイン中...",
  save: "保存", cancel: "キャンセル", loading: "読み込み中...",
  description: "説明", checklist: "チェックリスト", comments: "コメント",
  dueDate: "期限", labels: "ラベル", priority: "優先度", deleteCard: "カードを削除",
  priorityNone: "なし", priorityLow: "低", priorityMedium: "中", priorityHigh: "高", priorityUrgent: "緊急",
  settingsTitle: "設定", notificationsSection: "通知",
  appearanceSection: "外観", themeLight: "ライト", themeDark: "ダーク", themeSystem: "システム", themeCustom: "カスタム",
  languageSection: "言語と地域", overdue: "期限切れ",
};

export const ko: Partial<typeof en> = {
  dashboard: "대시보드", boards: "보드", newBoard: "새 보드",
  settings: "설정", profile: "프로필", signOut: "로그아웃",
  goodMorning: "좋은 아침", goodAfternoon: "안녕하세요", goodEvening: "좋은 저녁",
  email: "이메일", password: "비밀번호", signIn: "로그인", signingIn: "로그인 중...",
  save: "저장", cancel: "취소", loading: "로딩 중...",
  description: "설명", checklist: "체크리스트", comments: "댓글",
  dueDate: "마감일", labels: "레이블", priority: "우선순위", deleteCard: "카드 삭제",
  priorityNone: "없음", priorityLow: "낮음", priorityMedium: "중간", priorityHigh: "높음", priorityUrgent: "긴급",
  settingsTitle: "설정", notificationsSection: "알림",
  appearanceSection: "외관", themeLight: "라이트", themeDark: "다크", themeSystem: "시스템", themeCustom: "사용자 정의",
  languageSection: "언어 및 지역", overdue: "기한 초과",
};

export const ar: Partial<typeof en> = {
  dashboard: "لوحة التحكم", boards: "اللوحات", newBoard: "لوحة جديدة",
  settings: "الإعدادات", profile: "الملف الشخصي", signOut: "تسجيل الخروج",
  goodMorning: "صباح الخير", goodAfternoon: "مساء الخير", goodEvening: "مساء النور",
  email: "البريد الإلكتروني", password: "كلمة المرور", signIn: "تسجيل الدخول",
  save: "حفظ", cancel: "إلغاء", loading: "جار التحميل...",
  description: "الوصف", checklist: "قائمة التحقق", comments: "التعليقات",
  dueDate: "تاريخ الاستحقاق", labels: "التصنيفات", priority: "الأولوية", deleteCard: "حذف البطاقة",
  priorityNone: "لا شيء", priorityLow: "منخفض", priorityMedium: "متوسط", priorityHigh: "عالي", priorityUrgent: "عاجل",
  settingsTitle: "الإعدادات", appearanceSection: "المظهر",
  themeLight: "فاتح", themeDark: "داكن", themeSystem: "النظام", themeCustom: "مخصص",
  languageSection: "اللغة والمنطقة", overdue: "متأخر",
};

export const hi: Partial<typeof en> = {
  dashboard: "डैशबोर्ड", boards: "बोर्ड", newBoard: "नया बोर्ड",
  settings: "सेटिंग्स", profile: "प्रोफ़ाइल", signOut: "साइन आउट",
  goodMorning: "सुप्रभात", goodAfternoon: "नमस्ते", goodEvening: "शुभ संध्या",
  email: "ईमेल", password: "पासवर्ड", signIn: "साइन इन", save: "सहेजें", cancel: "रद्द करें",
  loading: "लोड हो रहा है...", description: "विवरण", comments: "टिप्पणियाँ",
  priorityNone: "कोई नहीं", priorityLow: "कम", priorityMedium: "मध्यम", priorityHigh: "उच्च", priorityUrgent: "अत्यावश्यक",
  settingsTitle: "सेटिंग्स", themeLight: "हल्का", themeDark: "गहरा", themeCustom: "कस्टम",
  languageSection: "भाषा और क्षेत्र", overdue: "अतिदेय",
};

export const tr: Partial<typeof en> = {
  dashboard: "Panel", boards: "Panolar", newBoard: "Yeni pano",
  settings: "Ayarlar", profile: "Profil", signOut: "Çıkış yap",
  goodMorning: "Günaydın", goodAfternoon: "İyi günler", goodEvening: "İyi akşamlar",
  email: "E-posta", password: "Şifre", signIn: "Giriş yap", save: "Kaydet", cancel: "İptal",
  loading: "Yükleniyor...", description: "Açıklama", comments: "Yorumlar",
  priorityNone: "Yok", priorityLow: "Düşük", priorityMedium: "Orta", priorityHigh: "Yüksek", priorityUrgent: "Acil",
  settingsTitle: "Ayarlar", themeLight: "Açık", themeDark: "Koyu", themeSystem: "Sistem", themeCustom: "Özel",
  languageSection: "Dil ve Bölge", overdue: "Gecikmiş",
};

export const pl: Partial<typeof en> = {
  dashboard: "Panel", boards: "Tablice", newBoard: "Nowa tablica",
  settings: "Ustawienia", profile: "Profil", signOut: "Wyloguj",
  goodMorning: "Dzień dobry", goodAfternoon: "Dzień dobry", goodEvening: "Dobry wieczór",
  email: "E-mail", password: "Hasło", signIn: "Zaloguj", save: "Zapisz", cancel: "Anuluj",
  loading: "Ładowanie...", description: "Opis", comments: "Komentarze",
  priorityNone: "Brak", priorityLow: "Niski", priorityMedium: "Średni", priorityHigh: "Wysoki", priorityUrgent: "Pilny",
  settingsTitle: "Ustawienia", themeLight: "Jasny", themeDark: "Ciemny", themeSystem: "System", themeCustom: "Niestandardowy",
  languageSection: "Język i region", overdue: "Opóźniony",
};

export const nl: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Borden", newBoard: "Nieuw bord",
  settings: "Instellingen", profile: "Profiel", signOut: "Afmelden",
  goodMorning: "Goedemorgen", goodAfternoon: "Goedemiddag", goodEvening: "Goedenavond",
  email: "E-mail", password: "Wachtwoord", signIn: "Inloggen", save: "Opslaan", cancel: "Annuleren",
  loading: "Laden...", description: "Beschrijving", comments: "Reacties",
  priorityNone: "Geen", priorityLow: "Laag", priorityMedium: "Gemiddeld", priorityHigh: "Hoog", priorityUrgent: "Urgent",
  settingsTitle: "Instellingen", themeLight: "Licht", themeDark: "Donker", themeSystem: "Systeem", themeCustom: "Aangepast",
  languageSection: "Taal en regio", overdue: "Te laat",
};

export const af: Partial<typeof en> = {
  dashboard: "Paneelbord", boards: "Borde", newBoard: "Nuwe bord",
  settings: "Instellings", profile: "Profiel", signOut: "Teken uit",
  email: "E-pos", password: "Wagwoord", signIn: "Teken in", save: "Stoor", cancel: "Kanselleer",
  loading: "Laai...", description: "Beskrywing", comments: "Kommentaar",
  priorityNone: "Geen", priorityLow: "Laag", priorityMedium: "Medium", priorityHigh: "Hoog", priorityUrgent: "Dringend",
  settingsTitle: "Instellings", notificationsSection: "Kennisgewings",
  appearanceSection: "Voorkoms", themeLight: "Lig", themeDark: "Donker", themeSystem: "Stelsel", themeCustom: "Pasgemaak",
  languageSection: "Taal en streek", overdue: "Verstreke",
};

export const sq: Partial<typeof en> = {
  dashboard: "Paneli", boards: "Tabelat", newBoard: "Tabelë e re",
  settings: "Cilësimet", profile: "Profili", signOut: "Dilni",
  email: "Email", password: "Fjalëkalim", signIn: "Hyni", save: "Ruaj", cancel: "Anulo",
  loading: "Duke ngarkuar...", description: "Përshkrim", comments: "Komente",
  priorityNone: "Asnjë", priorityLow: "E ulët", priorityMedium: "Mesatare", priorityHigh: "E lartë", priorityUrgent: "Urgjente",
  settingsTitle: "Cilësimet", notificationsSection: "Njoftimet",
  appearanceSection: "Pamja", themeLight: "E ndritur", themeDark: "E errët", themeSystem: "Sistemi", themeCustom: "Me porosi",
  languageSection: "Gjuha dhe rajoni", overdue: "Vonuar",
};

export const am: Partial<typeof en> = {
  dashboard: "ዳሽቦርድ", boards: "ሰሌዳዎች", newBoard: "አዲስ ሰሌዳ",
  settings: "ቅንብሮች", profile: "መገለጫ", signOut: "ውጣ",
  email: "ኢሜይል", password: "የይለፍ ቃል", signIn: "ግባ", save: "አስቀምጥ", cancel: "ሰርዝ",
  loading: "በመጫን ላይ...", description: "መግለጫ", comments: "አስተያየቶች",
  settingsTitle: "ቅንብሮች", themeLight: "ብርሃን", themeDark: "ጨለማ",
  languageSection: "ቋንቋ እና ክልል", overdue: "ጊዜ ያለፈ",
};

export const hy: Partial<typeof en> = {
  dashboard: "Վահանակ", boards: "Տախտակներ", newBoard: "Նոր տախտակ",
  settings: "Կարգավորումներ", profile: "Պրոֆիլ", signOut: "Ելք",
  email: "Էլ. փոստ", password: "Գաղտնաբառ", signIn: "Մուտք", save: "Պահպանել", cancel: "Չեղարկել",
  loading: "Բեռնվում է...", description: "Նկարագրություն", comments: "Մեկնաբանություններ",
  priorityNone: "Ոչ", priorityLow: "Ցածր", priorityMedium: "Միջին", priorityHigh: "Բարձր", priorityUrgent: "Շտապ",
  settingsTitle: "Կարգավորումներ", themeLight: "Բաց", themeDark: "Մութ", themeCustom: "Հատուկ",
  languageSection: "Լեզու և տարածաշրջան", overdue: "Ժամկետանց",
};

export const az: Partial<typeof en> = {
  dashboard: "İdarə paneli", boards: "Lövhələr", newBoard: "Yeni lövhə",
  settings: "Parametrlər", profile: "Profil", signOut: "Çıxış",
  email: "E-poçt", password: "Şifrə", signIn: "Daxil ol", save: "Saxla", cancel: "Ləğv et",
  loading: "Yüklənir...", description: "Təsvir", comments: "Şərhlər",
  priorityNone: "Yox", priorityLow: "Aşağı", priorityMedium: "Orta", priorityHigh: "Yüksək", priorityUrgent: "Təcili",
  settingsTitle: "Parametrlər", themeLight: "Açıq", themeDark: "Tünd", themeSystem: "Sistem", themeCustom: "Xüsusi",
  languageSection: "Dil və bölgə", overdue: "Gecikmiş",
};

export const eu: Partial<typeof en> = {
  dashboard: "Arbela", boards: "Taulak", newBoard: "Taula berria",
  settings: "Ezarpenak", profile: "Profila", signOut: "Irten",
  email: "Posta elektronikoa", password: "Pasahitza", signIn: "Sartu", save: "Gorde", cancel: "Utzi",
  loading: "Kargatzen...", description: "Deskribapena", comments: "Iruzkinak",
  settingsTitle: "Ezarpenak", themeLight: "Argia", themeDark: "Iluna", themeSystem: "Sistema",
  languageSection: "Hizkuntza eta eskualdea", overdue: "Epea gaindituta",
};

export const be: Partial<typeof en> = {
  dashboard: "Панэль", boards: "Дошкі", newBoard: "Новая дошка",
  settings: "Налады", profile: "Профіль", signOut: "Выйсці",
  email: "Электронная пошта", password: "Пароль", signIn: "Увайсці", save: "Захаваць", cancel: "Адмяніць",
  loading: "Загрузка...", description: "Апісанне", comments: "Каментарыі",
  settingsTitle: "Налады", themeLight: "Светлая", themeDark: "Цёмная",
  languageSection: "Мова і рэгіён", overdue: "Прасрочана",
};

export const bn: Partial<typeof en> = {
  dashboard: "ড্যাশবোর্ড", boards: "বোর্ড", newBoard: "নতুন বোর্ড",
  settings: "সেটিংস", profile: "প্রোফাইল", signOut: "সাইন আউট",
  email: "ইমেইল", password: "পাসওয়ার্ড", signIn: "সাইন ইন", save: "সেভ করুন", cancel: "বাতিল",
  loading: "লোড হচ্ছে...", description: "বিবরণ", comments: "মন্তব্য",
  priorityNone: "কোনো নয়", priorityLow: "কম", priorityMedium: "মাঝারি", priorityHigh: "উচ্চ", priorityUrgent: "জরুরি",
  settingsTitle: "সেটিংস", themeLight: "হালকা", themeDark: "গাঢ়",
  languageSection: "ভাষা ও অঞ্চল", overdue: "মেয়াদ শেষ",
};

export const bs: Partial<typeof en> = {
  dashboard: "Kontrolna tabla", boards: "Table", newBoard: "Nova tabla",
  settings: "Postavke", profile: "Profil", signOut: "Odjava",
  email: "E-mail", password: "Lozinka", signIn: "Prijava", save: "Spremi", cancel: "Odustani",
  loading: "Učitavanje...", description: "Opis", comments: "Komentari",
  settingsTitle: "Postavke", themeLight: "Svijetla", themeDark: "Tamna",
  languageSection: "Jezik i regija", overdue: "Zakašnjelo",
};

export const bg: Partial<typeof en> = {
  dashboard: "Табло", boards: "Дъски", newBoard: "Нова дъска",
  settings: "Настройки", profile: "Профил", signOut: "Изход",
  email: "Имейл", password: "Парола", signIn: "Влез", save: "Запази", cancel: "Отказ",
  loading: "Зареждане...", description: "Описание", comments: "Коментари",
  priorityNone: "Никаква", priorityLow: "Ниска", priorityMedium: "Средна", priorityHigh: "Висока", priorityUrgent: "Спешна",
  settingsTitle: "Настройки", notificationsSection: "Известия",
  appearanceSection: "Изглед", themeLight: "Светла", themeDark: "Тъмна", themeSystem: "Системна", themeCustom: "Персонализирана",
  languageSection: "Език и регион", overdue: "Закъсняло",
};

export const my: Partial<typeof en> = {
  dashboard: "ဒက်ရှ်ဘုတ်", boards: "ဘုတ်များ", newBoard: "ဘုတ်အသစ်",
  settings: "ဆက်တင်များ", profile: "ပရိုဖိုင်", signOut: "ထွက်ရန်",
  email: "အီးမေးလ်", password: "စကားဝှက်", signIn: "ဝင်ရောက်ရန်", save: "သိမ်းဆည်း", cancel: "ပယ်ဖျက်",
  loading: "ဖွင့်နေသည်...",
  settingsTitle: "ဆက်တင်များ", themeLight: "အလင်း", themeDark: "အမှောင်",
  languageSection: "ဘာသာစကားနှင့် ဒေသ",
};

export const ca: Partial<typeof en> = {
  dashboard: "Tauler", boards: "Taulers", newBoard: "Nou tauler",
  settings: "Configuració", profile: "Perfil", signOut: "Tancar sessió",
  email: "Correu electrònic", password: "Contrasenya", signIn: "Iniciar sessió", save: "Desa", cancel: "Cancel·la",
  loading: "Carregant...", description: "Descripció", comments: "Comentaris",
  priorityNone: "Cap", priorityLow: "Baixa", priorityMedium: "Mitjana", priorityHigh: "Alta", priorityUrgent: "Urgent",
  settingsTitle: "Configuració", notificationsSection: "Notificacions",
  appearanceSection: "Aparença", themeLight: "Clar", themeDark: "Fosc", themeSystem: "Sistema", themeCustom: "Personalitzat",
  languageSection: "Idioma i regió", overdue: "Vençut",
};

export const hr: Partial<typeof en> = {
  dashboard: "Nadzorna ploča", boards: "Ploče", newBoard: "Nova ploča",
  settings: "Postavke", profile: "Profil", signOut: "Odjava",
  email: "E-pošta", password: "Lozinka", signIn: "Prijava", save: "Spremi", cancel: "Odustani",
  loading: "Učitavanje...", description: "Opis", comments: "Komentari",
  priorityNone: "Nema", priorityLow: "Niska", priorityMedium: "Srednja", priorityHigh: "Visoka", priorityUrgent: "Hitna",
  settingsTitle: "Postavke", notificationsSection: "Obavijesti",
  appearanceSection: "Izgled", themeLight: "Svijetla", themeDark: "Tamna", themeSystem: "Sustav", themeCustom: "Prilagođena",
  languageSection: "Jezik i regija", overdue: "Zakašnjelo",
};

export const cs: Partial<typeof en> = {
  dashboard: "Přehled", boards: "Nástěnky", newBoard: "Nová nástěnka",
  settings: "Nastavení", profile: "Profil", signOut: "Odhlásit se",
  email: "E-mail", password: "Heslo", signIn: "Přihlásit se", save: "Uložit", cancel: "Zrušit",
  loading: "Načítání...", description: "Popis", comments: "Komentáře",
  priorityNone: "Žádná", priorityLow: "Nízká", priorityMedium: "Střední", priorityHigh: "Vysoká", priorityUrgent: "Urgentní",
  settingsTitle: "Nastavení", notificationsSection: "Oznámení",
  appearanceSection: "Vzhled", themeLight: "Světlé", themeDark: "Tmavé", themeSystem: "Systém", themeCustom: "Vlastní",
  languageSection: "Jazyk a oblast", overdue: "Po termínu",
};

export const da: Partial<typeof en> = {
  dashboard: "Overblik", boards: "Tavler", newBoard: "Ny tavle",
  settings: "Indstillinger", profile: "Profil", signOut: "Log ud",
  email: "E-mail", password: "Adgangskode", signIn: "Log ind", save: "Gem", cancel: "Annuller",
  loading: "Indlæser...", description: "Beskrivelse", comments: "Kommentarer",
  priorityNone: "Ingen", priorityLow: "Lav", priorityMedium: "Mellem", priorityHigh: "Høj", priorityUrgent: "Haster",
  settingsTitle: "Indstillinger", notificationsSection: "Notifikationer",
  appearanceSection: "Udseende", themeLight: "Lys", themeDark: "Mørk", themeSystem: "System", themeCustom: "Tilpasset",
  languageSection: "Sprog og region", overdue: "Overskredet",
};

export const eo: Partial<typeof en> = {
  dashboard: "Panelo", boards: "Tabuloj", newBoard: "Nova tabulo",
  settings: "Agordoj", profile: "Profilo", signOut: "Elsaluti",
  email: "Retpoŝto", password: "Pasvorto", signIn: "Ensaluti", save: "Konservi", cancel: "Nuligi",
  loading: "Ŝargante...", description: "Priskribo", comments: "Komentoj",
  settingsTitle: "Agordoj", themeLight: "Hela", themeDark: "Malhela",
  languageSection: "Lingvo kaj regiono", overdue: "Preterpasita",
};

export const et: Partial<typeof en> = {
  dashboard: "Armatuurlaud", boards: "Tahvlid", newBoard: "Uus tahvel",
  settings: "Seaded", profile: "Profiil", signOut: "Logi välja",
  email: "E-post", password: "Parool", signIn: "Logi sisse", save: "Salvesta", cancel: "Tühista",
  loading: "Laadimine...", description: "Kirjeldus", comments: "Kommentaarid",
  priorityNone: "Puudub", priorityLow: "Madal", priorityMedium: "Keskmine", priorityHigh: "Kõrge", priorityUrgent: "Kiireloomuline",
  settingsTitle: "Seaded", notificationsSection: "Teavitused",
  appearanceSection: "Välimus", themeLight: "Hele", themeDark: "Tume", themeSystem: "Süsteem", themeCustom: "Kohandatud",
  languageSection: "Keel ja piirkond", overdue: "Tähtaeg ületatud",
};

export const tl: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Mga Board", newBoard: "Bagong board",
  settings: "Mga Setting", profile: "Profile", signOut: "Mag-sign out",
  email: "Email", password: "Password", signIn: "Mag-sign in", save: "I-save", cancel: "Kanselahin",
  loading: "Naglo-load...", description: "Paglalarawan", comments: "Mga Komento",
  priorityNone: "Wala", priorityLow: "Mababa", priorityMedium: "Katamtaman", priorityHigh: "Mataas", priorityUrgent: "Kagyat",
  settingsTitle: "Mga Setting", themeLight: "Maliwanag", themeDark: "Madilim",
  languageSection: "Wika at rehiyon", overdue: "Huli na",
};

export const fi: Partial<typeof en> = {
  dashboard: "Kojelauta", boards: "Taulut", newBoard: "Uusi taulu",
  settings: "Asetukset", profile: "Profiili", signOut: "Kirjaudu ulos",
  email: "Sähköposti", password: "Salasana", signIn: "Kirjaudu", save: "Tallenna", cancel: "Peruuta",
  loading: "Ladataan...", description: "Kuvaus", comments: "Kommentit",
  priorityNone: "Ei mitään", priorityLow: "Matala", priorityMedium: "Keskitaso", priorityHigh: "Korkea", priorityUrgent: "Kiireellinen",
  settingsTitle: "Asetukset", notificationsSection: "Ilmoitukset",
  appearanceSection: "Ulkoasu", themeLight: "Vaalea", themeDark: "Tumma", themeSystem: "Järjestelmä", themeCustom: "Mukautettu",
  languageSection: "Kieli ja alue", overdue: "Myöhässä",
};

export const gl: Partial<typeof en> = {
  dashboard: "Panel", boards: "Taboleiros", newBoard: "Novo taboleiro",
  settings: "Configuración", profile: "Perfil", signOut: "Pechar sesión",
  email: "Correo electrónico", password: "Contrasinal", signIn: "Iniciar sesión", save: "Gardar", cancel: "Cancelar",
  loading: "Cargando...", description: "Descrición", comments: "Comentarios",
  settingsTitle: "Configuración", themeLight: "Claro", themeDark: "Escuro",
  languageSection: "Idioma e rexión", overdue: "Vencido",
};

export const ka: Partial<typeof en> = {
  dashboard: "პანელი", boards: "დაფები", newBoard: "ახალი დაფა",
  settings: "პარამეტრები", profile: "პროფილი", signOut: "გამოსვლა",
  email: "ელ-ფოსტა", password: "პაროლი", signIn: "შესვლა", save: "შენახვა", cancel: "გაუქმება",
  loading: "იტვირთება...", description: "აღწერა", comments: "კომენტარები",
  priorityNone: "არ არის", priorityLow: "დაბალი", priorityMedium: "საშუალო", priorityHigh: "მაღალი", priorityUrgent: "სასწრაფო",
  settingsTitle: "პარამეტრები", themeLight: "ღია", themeDark: "მუქი",
  languageSection: "ენა და რეგიონი", overdue: "ვადაგადაცილებული",
};

export const el: Partial<typeof en> = {
  dashboard: "Πίνακας ελέγχου", boards: "Πίνακες", newBoard: "Νέος πίνακας",
  settings: "Ρυθμίσεις", profile: "Προφίλ", signOut: "Αποσύνδεση",
  email: "Email", password: "Κωδικός", signIn: "Σύνδεση", save: "Αποθήκευση", cancel: "Ακύρωση",
  loading: "Φόρτωση...", description: "Περιγραφή", comments: "Σχόλια",
  priorityNone: "Καμία", priorityLow: "Χαμηλή", priorityMedium: "Μέση", priorityHigh: "Υψηλή", priorityUrgent: "Επείγουσα",
  settingsTitle: "Ρυθμίσεις", notificationsSection: "Ειδοποιήσεις",
  appearanceSection: "Εμφάνιση", themeLight: "Φωτεινό", themeDark: "Σκοτεινό", themeSystem: "Σύστημα", themeCustom: "Προσαρμοσμένο",
  languageSection: "Γλώσσα και περιοχή", overdue: "Εκπρόθεσμο",
};

export const gu: Partial<typeof en> = {
  dashboard: "ડેશબોર્ડ", boards: "બોર્ડ", newBoard: "નવો બોર્ડ",
  settings: "સેટિંગ્સ", profile: "પ્રોફાઇલ", signOut: "સાઇન આઉટ",
  email: "ઇમેઇલ", password: "પાસવર્ડ", signIn: "સાઇન ઇન", save: "સેવ કરો", cancel: "રદ કરો",
  loading: "લોડ થઈ રહ્યું છે...", settingsTitle: "સેટિંગ્સ",
  themeLight: "હળવો", themeDark: "ઘેરો", languageSection: "ભાષા અને પ્રદેશ",
};

export const ht: Partial<typeof en> = {
  dashboard: "Tablo de bò", boards: "Tablo", newBoard: "Nouvo tablo",
  settings: "Paramèt", profile: "Pwofil", signOut: "Dekonekte",
  email: "Imèl", password: "Modpas", signIn: "Konekte", save: "Sove", cancel: "Anile",
  loading: "Ap chaje...", settingsTitle: "Paramèt",
  themeLight: "Klè", themeDark: "Fonse", languageSection: "Lang ak rejyon",
};

export const ha: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Allunan", newBoard: "Sabon allo",
  settings: "Saiti", profile: "Bayani", signOut: "Fita",
  email: "Imel", password: "Kalmar sirri", signIn: "Shiga", save: "Ajiye", cancel: "Soke",
  loading: "Ana lodi...", settingsTitle: "Saiti", themeLight: "Haske", themeDark: "Duhu",
  languageSection: "Harshe da yanki",
};

export const he: Partial<typeof en> = {
  dashboard: "לוח מחוונים", boards: "לוחות", newBoard: "לוח חדש",
  settings: "הגדרות", profile: "פרופיל", signOut: "התנתק",
  email: "אימייל", password: "סיסמה", signIn: "כניסה", save: "שמור", cancel: "ביטול",
  loading: "טוען...", description: "תיאור", comments: "תגובות",
  priorityNone: "ללא", priorityLow: "נמוכה", priorityMedium: "בינונית", priorityHigh: "גבוהה", priorityUrgent: "דחופה",
  settingsTitle: "הגדרות", notificationsSection: "התראות",
  appearanceSection: "מראה", themeLight: "בהיר", themeDark: "כהה", themeSystem: "מערכת", themeCustom: "מותאם אישית",
  languageSection: "שפה ואזור", overdue: "באיחור",
};

export const hu: Partial<typeof en> = {
  dashboard: "Irányítópult", boards: "Táblák", newBoard: "Új tábla",
  settings: "Beállítások", profile: "Profil", signOut: "Kijelentkezés",
  email: "E-mail", password: "Jelszó", signIn: "Bejelentkezés", save: "Mentés", cancel: "Mégse",
  loading: "Betöltés...", description: "Leírás", comments: "Megjegyzések",
  priorityNone: "Nincs", priorityLow: "Alacsony", priorityMedium: "Közepes", priorityHigh: "Magas", priorityUrgent: "Sürgős",
  settingsTitle: "Beállítások", notificationsSection: "Értesítések",
  appearanceSection: "Megjelenés", themeLight: "Világos", themeDark: "Sötét", themeSystem: "Rendszer", themeCustom: "Egyéni",
  languageSection: "Nyelv és régió", overdue: "Lejárt",
};

export const is: Partial<typeof en> = {
  dashboard: "Mælaborð", boards: "Töflur", newBoard: "Ný tafla",
  settings: "Stillingar", profile: "Notandaupplýsingar", signOut: "Skrá út",
  email: "Netfang", password: "Lykilorð", signIn: "Skrá inn", save: "Vista", cancel: "Hætta við",
  loading: "Hleður...", description: "Lýsing", comments: "Athugasemdir",
  settingsTitle: "Stillingar", themeLight: "Ljóst", themeDark: "Dökkt", themeSystem: "Kerfi",
  languageSection: "Tungumál og svæði", overdue: "Liðinn",
};

export const id: Partial<typeof en> = {
  dashboard: "Dasbor", boards: "Papan", newBoard: "Papan baru",
  settings: "Pengaturan", profile: "Profil", signOut: "Keluar",
  email: "Email", password: "Kata sandi", signIn: "Masuk", save: "Simpan", cancel: "Batal",
  loading: "Memuat...", description: "Deskripsi", comments: "Komentar",
  priorityNone: "Tidak ada", priorityLow: "Rendah", priorityMedium: "Sedang", priorityHigh: "Tinggi", priorityUrgent: "Mendesak",
  settingsTitle: "Pengaturan", notificationsSection: "Notifikasi",
  appearanceSection: "Tampilan", themeLight: "Terang", themeDark: "Gelap", themeSystem: "Sistem", themeCustom: "Khusus",
  languageSection: "Bahasa dan wilayah", overdue: "Terlambat",
};

export const ga: Partial<typeof en> = {
  dashboard: "Painéal", boards: "Cláir", newBoard: "Clár nua",
  settings: "Socruithe", profile: "Próifíl", signOut: "Sínigh amach",
  email: "Ríomhphost", password: "Focal faire", signIn: "Sínigh isteach", save: "Sábháil", cancel: "Cealaigh",
  loading: "Ag lódáil...", settingsTitle: "Socruithe", themeLight: "Éadrom", themeDark: "Dorcha",
  languageSection: "Teanga agus réigiún", overdue: "Thar am",
};

export const jv: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Papan", newBoard: "Papan anyar",
  settings: "Setelan", profile: "Profil", signOut: "Metu",
  email: "Email", password: "Sandi", signIn: "Mlebu", save: "Simpen", cancel: "Batal",
  loading: "Muat...", settingsTitle: "Setelan", themeLight: "Padhang", themeDark: "Peteng",
  languageSection: "Basa lan wilayah",
};

export const kn: Partial<typeof en> = {
  dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", boards: "ಬೋರ್ಡ್‌ಗಳು", newBoard: "ಹೊಸ ಬೋರ್ಡ್",
  settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", profile: "ಪ್ರೊಫೈಲ್", signOut: "ಸೈನ್ ಔಟ್",
  email: "ಇಮೇಲ್", password: "ಪಾಸ್‌ವರ್ಡ್", signIn: "ಸೈನ್ ಇನ್", save: "ಉಳಿಸಿ", cancel: "ರದ್ದು",
  loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...", settingsTitle: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
  themeLight: "ಬೆಳಕು", themeDark: "ಕತ್ತಲೆ", languageSection: "ಭಾಷೆ ಮತ್ತು ಪ್ರದೇಶ",
};

export const kk: Partial<typeof en> = {
  dashboard: "Бақылау тақтасы", boards: "Тақталар", newBoard: "Жаңа тақта",
  settings: "Параметрлер", profile: "Профиль", signOut: "Шығу",
  email: "Электрондық пошта", password: "Құпия сөз", signIn: "Кіру", save: "Сақтау", cancel: "Болдырмау",
  loading: "Жүктелуде...", description: "Сипаттама", comments: "Пікірлер",
  settingsTitle: "Параметрлер", themeLight: "Жарық", themeDark: "Қараңғы",
  languageSection: "Тіл және аймақ", overdue: "Мерзімі өткен",
};

export const km: Partial<typeof en> = {
  dashboard: "ផ្ទាំងគ្រប់គ្រង", boards: "បន្ទះ", newBoard: "បន្ទះថ្មី",
  settings: "ការកំណត់", profile: "គណនី", signOut: "ចាកចេញ",
  email: "អ៊ីមែល", password: "ពាក្យសម្ងាត់", signIn: "ចូល", save: "រក្សាទុក", cancel: "បោះបង់",
  loading: "កំពុងផ្ទុក...", settingsTitle: "ការកំណត់",
  themeLight: "ភ្លឺ", themeDark: "ងងឹត", languageSection: "ភាសា និងតំបន់",
};

export const ku: Partial<typeof en> = {
  dashboard: "Pêşkêş", boards: "Dîmen", newBoard: "Dîmena nû",
  settings: "Mîheng", profile: "Profîl", signOut: "Derkeve",
  email: "E-name", password: "Şîfre", signIn: "Têkeve", save: "Tomarkirin", cancel: "Betal bike",
  loading: "Barkirin...", settingsTitle: "Mîheng",
  themeLight: "Ronahî", themeDark: "Tarî", languageSection: "Ziman û herêm",
};

export const lo: Partial<typeof en> = {
  dashboard: "ແຜງໜ້າປັດ", boards: "ກະດານ", newBoard: "ກະດານໃໝ່",
  settings: "ການຕັ້ງຄ່າ", profile: "ໂປຣໄຟລ໌", signOut: "ອອກຈາກລະບົບ",
  email: "ອີເມວ", password: "ລະຫັດຜ່ານ", signIn: "ເຂົ້າສູ່ລະບົບ", save: "ບັນທຶກ", cancel: "ຍົກເລີກ",
  loading: "ກຳລັງໂຫລດ...", settingsTitle: "ການຕັ້ງຄ່າ",
  themeLight: "ສະຫວ່າງ", themeDark: "ມືດ", languageSection: "ພາສາ ແລະ ພາກພື້ນ",
};

export const lv: Partial<typeof en> = {
  dashboard: "Informācijas panelis", boards: "Dēļi", newBoard: "Jauns dēlis",
  settings: "Iestatījumi", profile: "Profils", signOut: "Izrakstīties",
  email: "E-pasts", password: "Parole", signIn: "Pierakstīties", save: "Saglabāt", cancel: "Atcelt",
  loading: "Ielādē...", description: "Apraksts", comments: "Komentāri",
  priorityNone: "Nav", priorityLow: "Zema", priorityMedium: "Vidēja", priorityHigh: "Augsta", priorityUrgent: "Steidzama",
  settingsTitle: "Iestatījumi", notificationsSection: "Paziņojumi",
  appearanceSection: "Izskats", themeLight: "Gaišs", themeDark: "Tumšs", themeSystem: "Sistēma", themeCustom: "Pielāgots",
  languageSection: "Valoda un reģions", overdue: "Nokavēts",
};

export const lt: Partial<typeof en> = {
  dashboard: "Prietaisų skydelis", boards: "Lentos", newBoard: "Nauja lenta",
  settings: "Nustatymai", profile: "Profilis", signOut: "Atsijungti",
  email: "El. paštas", password: "Slaptažodis", signIn: "Prisijungti", save: "Išsaugoti", cancel: "Atšaukti",
  loading: "Įkeliama...", description: "Aprašymas", comments: "Komentarai",
  priorityNone: "Nėra", priorityLow: "Žema", priorityMedium: "Vidutinė", priorityHigh: "Aukšta", priorityUrgent: "Skubi",
  settingsTitle: "Nustatymai", notificationsSection: "Pranešimai",
  appearanceSection: "Išvaizda", themeLight: "Šviesi", themeDark: "Tamsi", themeSystem: "Sistema", themeCustom: "Tinkinta",
  languageSection: "Kalba ir regionas", overdue: "Vėluojama",
};

export const lb: Partial<typeof en> = {
  dashboard: "Tableau de bord", boards: "Bréder", newBoard: "Neit Briet",
  settings: "Astellungen", profile: "Profil", signOut: "Ausloggen",
  email: "E-Mail", password: "Passwuert", signIn: "Umloggen", save: "Späicheren", cancel: "Ofbriechen",
  loading: "Lueden...", settingsTitle: "Astellungen",
  themeLight: "Hell", themeDark: "Donkel", languageSection: "Sprooch a Regioun",
};

export const mk: Partial<typeof en> = {
  dashboard: "Контролна табла", boards: "Табли", newBoard: "Нова табла",
  settings: "Поставки", profile: "Профил", signOut: "Одјава",
  email: "Е-пошта", password: "Лозинка", signIn: "Пријава", save: "Зачувај", cancel: "Откажи",
  loading: "Вчитување...", description: "Опис", comments: "Коментари",
  settingsTitle: "Поставки", themeLight: "Светла", themeDark: "Темна",
  languageSection: "Јазик и регион", overdue: "Задоцнето",
};

export const ms: Partial<typeof en> = {
  dashboard: "Papan pemuka", boards: "Papan", newBoard: "Papan baharu",
  settings: "Tetapan", profile: "Profil", signOut: "Log keluar",
  email: "E-mel", password: "Kata laluan", signIn: "Log masuk", save: "Simpan", cancel: "Batal",
  loading: "Memuatkan...", description: "Keterangan", comments: "Ulasan",
  priorityNone: "Tiada", priorityLow: "Rendah", priorityMedium: "Sederhana", priorityHigh: "Tinggi", priorityUrgent: "Segera",
  settingsTitle: "Tetapan", notificationsSection: "Pemberitahuan",
  appearanceSection: "Penampilan", themeLight: "Cerah", themeDark: "Gelap", themeSystem: "Sistem", themeCustom: "Tersuai",
  languageSection: "Bahasa dan wilayah", overdue: "Tertunggak",
};

export const ml: Partial<typeof en> = {
  dashboard: "ഡാഷ്‌ബോർഡ്", boards: "ബോർഡുകൾ", newBoard: "പുതിയ ബോർഡ്",
  settings: "ക്രമീകരണങ്ങൾ", profile: "പ്രൊഫൈൽ", signOut: "സൈൻ ഔട്ട്",
  email: "ഇമെയിൽ", password: "പാസ്‌വേഡ്", signIn: "സൈൻ ഇൻ", save: "സേവ് ചെയ്യുക", cancel: "റദ്ദാക്കുക",
  loading: "ലോഡ് ചെയ്യുന്നു...", settingsTitle: "ക്രമീകരണങ്ങൾ",
  themeLight: "ലൈറ്റ്", themeDark: "ഡാർക്ക്", languageSection: "ഭാഷയും പ്രദേശവും",
};

export const mt: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Bords", newBoard: "Bord ġdid",
  settings: "Settings", profile: "Profil", signOut: "Oħroġ",
  email: "Email", password: "Password", signIn: "Idħol", save: "Salva", cancel: "Ikkanċella",
  loading: "Qed jgħabbi...", settingsTitle: "Settings",
  themeLight: "Dawl", themeDark: "Dlam", languageSection: "Lingwa u reġjun",
};

export const mr: Partial<typeof en> = {
  dashboard: "डॅशबोर्ड", boards: "बोर्ड", newBoard: "नवीन बोर्ड",
  settings: "सेटिंग्ज", profile: "प्रोफाइल", signOut: "साइन आउट",
  email: "ईमेल", password: "पासवर्ड", signIn: "साइन इन", save: "जतन करा", cancel: "रद्द करा",
  loading: "लोड होत आहे...", settingsTitle: "सेटिंग्ज",
  themeLight: "हलका", themeDark: "गडद", languageSection: "भाषा आणि प्रदेश",
};

export const mn: Partial<typeof en> = {
  dashboard: "Хяналтын самбар", boards: "Самбарууд", newBoard: "Шинэ самбар",
  settings: "Тохиргоо", profile: "Профайл", signOut: "Гарах",
  email: "Имэйл", password: "Нууц үг", signIn: "Нэвтрэх", save: "Хадгалах", cancel: "Цуцлах",
  loading: "Ачаалж байна...", settingsTitle: "Тохиргоо",
  themeLight: "Цайвар", themeDark: "Бараан", languageSection: "Хэл ба бүс нутаг",
};

export const ne: Partial<typeof en> = {
  dashboard: "ड्यासबोर्ड", boards: "बोर्डहरू", newBoard: "नयाँ बोर्ड",
  settings: "सेटिङहरू", profile: "प्रोफाइल", signOut: "साइन आउट",
  email: "इमेल", password: "पासवर्ड", signIn: "साइन इन", save: "सेभ गर्नुहोस्", cancel: "रद्द गर्नुहोस्",
  loading: "लोड हुँदैछ...", settingsTitle: "सेटिङहरू",
  themeLight: "हल्का", themeDark: "गाढा", languageSection: "भाषा र क्षेत्र",
};

export const no: Partial<typeof en> = {
  dashboard: "Oversikt", boards: "Tavler", newBoard: "Ny tavle",
  settings: "Innstillinger", profile: "Profil", signOut: "Logg ut",
  email: "E-post", password: "Passord", signIn: "Logg inn", save: "Lagre", cancel: "Avbryt",
  loading: "Laster...", description: "Beskrivelse", comments: "Kommentarer",
  priorityNone: "Ingen", priorityLow: "Lav", priorityMedium: "Middels", priorityHigh: "Høy", priorityUrgent: "Haster",
  settingsTitle: "Innstillinger", notificationsSection: "Varsler",
  appearanceSection: "Utseende", themeLight: "Lys", themeDark: "Mørk", themeSystem: "System", themeCustom: "Tilpasset",
  languageSection: "Språk og region", overdue: "Forfalt",
};

export const fa: Partial<typeof en> = {
  dashboard: "داشبورد", boards: "تخته‌ها", newBoard: "تخته جدید",
  settings: "تنظیمات", profile: "پروفایل", signOut: "خروج",
  email: "ایمیل", password: "رمز عبور", signIn: "ورود", save: "ذخیره", cancel: "لغو",
  loading: "در حال بارگذاری...", description: "توضیحات", comments: "نظرات",
  priorityNone: "بدون", priorityLow: "کم", priorityMedium: "متوسط", priorityHigh: "زیاد", priorityUrgent: "فوری",
  settingsTitle: "تنظیمات", notificationsSection: "اعلان‌ها",
  appearanceSection: "ظاهر", themeLight: "روشن", themeDark: "تاریک", themeSystem: "سیستم", themeCustom: "سفارشی",
  languageSection: "زبان و منطقه", overdue: "عقب‌افتاده",
};

export const pa: Partial<typeof en> = {
  dashboard: "ਡੈਸ਼ਬੋਰਡ", boards: "ਬੋਰਡ", newBoard: "ਨਵਾਂ ਬੋਰਡ",
  settings: "ਸੈਟਿੰਗਾਂ", profile: "ਪ੍ਰੋਫਾਈਲ", signOut: "ਸਾਈਨ ਆਊਟ",
  email: "ਈਮੇਲ", password: "ਪਾਸਵਰਡ", signIn: "ਸਾਈਨ ਇਨ", save: "ਸੇਵ ਕਰੋ", cancel: "ਰੱਦ ਕਰੋ",
  loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...", settingsTitle: "ਸੈਟਿੰਗਾਂ",
  themeLight: "ਹਲਕਾ", themeDark: "ਗੂੜ੍ਹਾ", languageSection: "ਭਾਸ਼ਾ ਅਤੇ ਖੇਤਰ",
};

export const ro: Partial<typeof en> = {
  dashboard: "Tablou de bord", boards: "Panouri", newBoard: "Panou nou",
  settings: "Setări", profile: "Profil", signOut: "Deconectare",
  email: "E-mail", password: "Parolă", signIn: "Conectare", save: "Salvare", cancel: "Anulare",
  loading: "Se încarcă...", description: "Descriere", comments: "Comentarii",
  priorityNone: "Niciunul", priorityLow: "Scăzut", priorityMedium: "Mediu", priorityHigh: "Ridicat", priorityUrgent: "Urgent",
  settingsTitle: "Setări", notificationsSection: "Notificări",
  appearanceSection: "Aspect", themeLight: "Deschis", themeDark: "Întunecat", themeSystem: "Sistem", themeCustom: "Personalizat",
  languageSection: "Limbă și regiune", overdue: "Întârziat",
};

export const sr: Partial<typeof en> = {
  dashboard: "Контролна табла", boards: "Табле", newBoard: "Нова табла",
  settings: "Подешавања", profile: "Профил", signOut: "Одјавити се",
  email: "Е-пошта", password: "Лозинка", signIn: "Пријавите се", save: "Сачувај", cancel: "Откажи",
  loading: "Учитавање...", description: "Опис", comments: "Коментари",
  priorityNone: "Нема", priorityLow: "Ниски", priorityMedium: "Средњи", priorityHigh: "Висок", priorityUrgent: "Хитан",
  settingsTitle: "Подешавања", notificationsSection: "Обавештења",
  appearanceSection: "Изглед", themeLight: "Светла", themeDark: "Тамна", themeSystem: "Систем", themeCustom: "Прилагођена",
  languageSection: "Језик и регион", overdue: "Закашњело",
};

export const sk: Partial<typeof en> = {
  dashboard: "Prehľad", boards: "Nástenky", newBoard: "Nová nástenka",
  settings: "Nastavenia", profile: "Profil", signOut: "Odhlásiť sa",
  email: "E-mail", password: "Heslo", signIn: "Prihlásiť sa", save: "Uložiť", cancel: "Zrušiť",
  loading: "Načítavanie...", description: "Popis", comments: "Komentáre",
  priorityNone: "Žiadna", priorityLow: "Nízka", priorityMedium: "Stredná", priorityHigh: "Vysoká", priorityUrgent: "Urgentná",
  settingsTitle: "Nastavenia", notificationsSection: "Oznámenia",
  appearanceSection: "Vzhľad", themeLight: "Svetlé", themeDark: "Tmavé", themeSystem: "Systém", themeCustom: "Vlastné",
  languageSection: "Jazyk a región", overdue: "Po termíne",
};

export const sl: Partial<typeof en> = {
  dashboard: "Nadzorna plošča", boards: "Plošče", newBoard: "Nova plošča",
  settings: "Nastavitve", profile: "Profil", signOut: "Odjava",
  email: "E-pošta", password: "Geslo", signIn: "Prijava", save: "Shrani", cancel: "Prekliči",
  loading: "Nalaganje...", description: "Opis", comments: "Komentarji",
  settingsTitle: "Nastavitve", themeLight: "Svetla", themeDark: "Temna", themeSystem: "Sistem",
  languageSection: "Jezik in regija", overdue: "Zamuda",
};

export const so: Partial<typeof en> = {
  dashboard: "Dashboard", boards: "Boordka", newBoard: "Boord cusub",
  settings: "Goobaha", profile: "Profaylka", signOut: "Ka bax",
  email: "Iimaylka", password: "Furaha sirta", signIn: "Gal", save: "Kaydso", cancel: "Jooji",
  loading: "Waa la rarayo...", settingsTitle: "Goobaha",
  themeLight: "Iftiinka", themeDark: "Gudcurka", languageSection: "Luuqadda iyo gobolka",
};

export const sw: Partial<typeof en> = {
  dashboard: "Dashibodi", boards: "Bodi", newBoard: "Bodi mpya",
  settings: "Mipangilio", profile: "Wasifu", signOut: "Toka",
  email: "Barua pepe", password: "Nenosiri", signIn: "Ingia", save: "Hifadhi", cancel: "Ghairi",
  loading: "Inapakia...", description: "Maelezo", comments: "Maoni",
  priorityNone: "Hakuna", priorityLow: "Chini", priorityMedium: "Kati", priorityHigh: "Juu", priorityUrgent: "Haraka",
  settingsTitle: "Mipangilio", notificationsSection: "Arifa",
  appearanceSection: "Mwonekano", themeLight: "Nyeupe", themeDark: "Nyeusi", themeSystem: "Mfumo", themeCustom: "Maalum",
  languageSection: "Lugha na eneo", overdue: "Imechelewa",
};

export const sv: Partial<typeof en> = {
  dashboard: "Översikt", boards: "Tavlor", newBoard: "Ny tavla",
  settings: "Inställningar", profile: "Profil", signOut: "Logga ut",
  email: "E-post", password: "Lösenord", signIn: "Logga in", save: "Spara", cancel: "Avbryt",
  loading: "Laddar...", description: "Beskrivning", comments: "Kommentarer",
  priorityNone: "Ingen", priorityLow: "Låg", priorityMedium: "Medel", priorityHigh: "Hög", priorityUrgent: "Brådskande",
  settingsTitle: "Inställningar", notificationsSection: "Aviseringar",
  appearanceSection: "Utseende", themeLight: "Ljust", themeDark: "Mörkt", themeSystem: "System", themeCustom: "Anpassat",
  languageSection: "Språk och region", overdue: "Försenad",
};

export const ta: Partial<typeof en> = {
  dashboard: "டாஷ்போர்டு", boards: "பலகைகள்", newBoard: "புதிய பலகை",
  settings: "அமைப்புகள்", profile: "சுயவிவரம்", signOut: "வெளியேறு",
  email: "மின்னஞ்சல்", password: "கடவுச்சொல்", signIn: "உள்நுழை", save: "சேமி", cancel: "ரத்து செய்",
  loading: "ஏற்றுகிறது...", description: "விளக்கம்", comments: "கருத்துகள்",
  priorityNone: "இல்லை", priorityLow: "குறைந்த", priorityMedium: "நடுத்தர", priorityHigh: "உயர்", priorityUrgent: "அவசர",
  settingsTitle: "அமைப்புகள்", notificationsSection: "அறிவிப்புகள்",
  appearanceSection: "தோற்றம்", themeLight: "வெளிர்", themeDark: "இருள்", themeSystem: "கணினி", themeCustom: "தனிப்பயன்",
  languageSection: "மொழி மற்றும் பிராந்தியம்", overdue: "தாமதம்",
};

export const te: Partial<typeof en> = {
  dashboard: "డాష్‌బోర్డ్", boards: "బోర్డులు", newBoard: "కొత్త బోర్డ్",
  settings: "సెట్టింగ్‌లు", profile: "ప్రొఫైల్", signOut: "సైన్ అవుట్",
  email: "ఇమెయిల్", password: "పాస్‌వర్డ్", signIn: "సైన్ ఇన్", save: "సేవ్ చేయి", cancel: "రద్దు చేయి",
  loading: "లోడ్ అవుతోంది...", settingsTitle: "సెట్టింగ్‌లు",
  themeLight: "లైట్", themeDark: "డార్క్", languageSection: "భాష మరియు ప్రాంతం",
};

export const th: Partial<typeof en> = {
  dashboard: "แดชบอร์ด", boards: "บอร์ด", newBoard: "บอร์ดใหม่",
  settings: "การตั้งค่า", profile: "โปรไฟล์", signOut: "ออกจากระบบ",
  email: "อีเมล", password: "รหัสผ่าน", signIn: "เข้าสู่ระบบ", save: "บันทึก", cancel: "ยกเลิก",
  loading: "กำลังโหลด...", description: "คำอธิบาย", comments: "ความคิดเห็น",
  priorityNone: "ไม่มี", priorityLow: "ต่ำ", priorityMedium: "ปานกลาง", priorityHigh: "สูง", priorityUrgent: "เร่งด่วน",
  settingsTitle: "การตั้งค่า", notificationsSection: "การแจ้งเตือน",
  appearanceSection: "รูปลักษณ์", themeLight: "สว่าง", themeDark: "มืด", themeSystem: "ระบบ", themeCustom: "กำหนดเอง",
  languageSection: "ภาษาและภูมิภาค", overdue: "เกินกำหนด",
};

export const tk: Partial<typeof en> = {
  dashboard: "Dolandyryş paneli", boards: "Tagtalar", newBoard: "Täze tagta",
  settings: "Sazlamalar", profile: "Profil", signOut: "Çyk",
  email: "E-poçta", password: "Açar söz", signIn: "Gir", save: "Ýatda sakla", cancel: "Ýatyr",
  loading: "Ýüklenýär...", settingsTitle: "Sazlamalar",
  themeLight: "Açyk", themeDark: "Garaňky", languageSection: "Dil we sebit",
};

export const uk: Partial<typeof en> = {
  dashboard: "Панель", boards: "Дошки", newBoard: "Нова дошка",
  settings: "Налаштування", profile: "Профіль", signOut: "Вийти",
  email: "Електронна пошта", password: "Пароль", signIn: "Увійти", save: "Зберегти", cancel: "Скасувати",
  loading: "Завантаження...", description: "Опис", comments: "Коментарі",
  priorityNone: "Немає", priorityLow: "Низький", priorityMedium: "Середній", priorityHigh: "Високий", priorityUrgent: "Терміновий",
  settingsTitle: "Налаштування", notificationsSection: "Сповіщення",
  appearanceSection: "Зовнішній вигляд", themeLight: "Світла", themeDark: "Темна", themeSystem: "Системна", themeCustom: "Власна",
  languageSection: "Мова та регіон", overdue: "Прострочено",
};

export const ur: Partial<typeof en> = {
  dashboard: "ڈیش بورڈ", boards: "بورڈز", newBoard: "نیا بورڈ",
  settings: "ترتیبات", profile: "پروفائل", signOut: "سائن آؤٹ",
  email: "ای میل", password: "پاس ورڈ", signIn: "سائن ان", save: "محفوظ کریں", cancel: "منسوخ کریں",
  loading: "لوڈ ہو رہا ہے...", description: "تفصیل", comments: "تبصرے",
  priorityNone: "کوئی نہیں", priorityLow: "کم", priorityMedium: "درمیانہ", priorityHigh: "زیادہ", priorityUrgent: "فوری",
  settingsTitle: "ترتیبات", notificationsSection: "اطلاعات",
  appearanceSection: "ظاہری شکل", themeLight: "روشن", themeDark: "تاریک", themeSystem: "سسٹم", themeCustom: "اپنی مرضی",
  languageSection: "زبان اور خطہ", overdue: "تاخیر",
};

export const uz: Partial<typeof en> = {
  dashboard: "Boshqaruv paneli", boards: "Taxtalar", newBoard: "Yangi taxta",
  settings: "Sozlamalar", profile: "Profil", signOut: "Chiqish",
  email: "Elektron pochta", password: "Parol", signIn: "Kirish", save: "Saqlash", cancel: "Bekor qilish",
  loading: "Yuklanmoqda...", description: "Tavsif", comments: "Izohlar",
  priorityNone: "Yo'q", priorityLow: "Past", priorityMedium: "O'rta", priorityHigh: "Yuqori", priorityUrgent: "Shoshilinch",
  settingsTitle: "Sozlamalar", themeLight: "Yorug'", themeDark: "Qoʻngʻir",
  languageSection: "Til va mintaqa", overdue: "Muddati o'tgan",
};

export const vi: Partial<typeof en> = {
  dashboard: "Bảng điều khiển", boards: "Bảng", newBoard: "Bảng mới",
  settings: "Cài đặt", profile: "Hồ sơ", signOut: "Đăng xuất",
  email: "Email", password: "Mật khẩu", signIn: "Đăng nhập", save: "Lưu", cancel: "Hủy",
  loading: "Đang tải...", description: "Mô tả", comments: "Bình luận",
  priorityNone: "Không có", priorityLow: "Thấp", priorityMedium: "Trung bình", priorityHigh: "Cao", priorityUrgent: "Khẩn cấp",
  settingsTitle: "Cài đặt", notificationsSection: "Thông báo",
  appearanceSection: "Giao diện", themeLight: "Sáng", themeDark: "Tối", themeSystem: "Hệ thống", themeCustom: "Tùy chỉnh",
  languageSection: "Ngôn ngữ và khu vực", overdue: "Quá hạn",
};

export const cy: Partial<typeof en> = {
  dashboard: "Dangosfwrdd", boards: "Byrddau", newBoard: "Bwrdd newydd",
  settings: "Gosodiadau", profile: "Proffil", signOut: "Allgofnodi",
  email: "E-bost", password: "Cyfrinair", signIn: "Mewngofnodi", save: "Cadw", cancel: "Canslo",
  loading: "Yn llwytho...", description: "Disgrifiad", comments: "Sylwadau",
  settingsTitle: "Gosodiadau", themeLight: "Golau", themeDark: "Tywyll",
  languageSection: "Iaith a rhanbarth", overdue: "Hwyr",
};

export const yi: Partial<typeof en> = {
  dashboard: "דאַשבאָרד", boards: "ברעטלעך", newBoard: "נייַ ברעטל",
  settings: "סעטינגס", profile: "פּראָפֿיל", signOut: "אַרויסגיין",
  email: "אימייל", password: "פּאַסווארט", signIn: "אַרייַנגיין", save: "היטן", cancel: "אָפּזאָגן",
  loading: "לאָדן...", settingsTitle: "סעטינגס",
  themeLight: "ליכטיק", themeDark: "טונקל", languageSection: "שפּראַך און רעגיאון",
};

export const yo: Partial<typeof en> = {
  dashboard: "Dáṣíbọ̀ọ̀dù", boards: "Àwọn bọ̀ọ̀dù", newBoard: "Bọ̀ọ̀dù tuntun",
  settings: "Ìtọ́nàjọ", profile: "Profaili", signOut: "Jáde",
  email: "Ìméèlì", password: "Ọ̀rọ̀ aṣínà", signIn: "Wọlé", save: "Fi pamọ́", cancel: "Fagilé",
  loading: "Ń gba...", settingsTitle: "Ìtọ́nàjọ",
  themeLight: "Ìmọ́lẹ̀", themeDark: "Òkùnkùn", languageSection: "Èdè àti ìpínlẹ̀",
};

export const zu: Partial<typeof en> = {
  dashboard: "Idashibhodi", boards: "Amabhodi", newBoard: "Ibhodi elisha",
  settings: "Izilungiselelo", profile: "Iphrofayili", signOut: "Phuma",
  email: "Imeyili", password: "Iphasiwedi", signIn: "Ngena", save: "Gcina", cancel: "Khansela",
  loading: "Iyalayisha...", settingsTitle: "Izilungiselelo",
  themeLight: "Ukukhanya", themeDark: "Ubumnyama", languageSection: "Ulimi nendawo",
};

export const TRANSLATIONS: Record<string, Partial<typeof en>> = {
  "en": en, "en-US": en, "en-GB": en, "en-AU": en,
  "es": es, "es-MX": es, "es-AR": es,
  "fr": fr, "fr-CA": fr,
  "de": de, "de-AT": de,
  "pt": pt, "pt-BR": pt, "pt-PT": pt,
  "it": it, "ru": ru,
  "zh": zh, "zh-CN": zh, "zh-TW": zh,
  "ja": ja, "ko": ko, "ar": ar, "hi": hi, "tr": tr, "pl": pl, "nl": nl,
  "af": af, "sq": sq, "am": am, "hy": hy, "az": az, "eu": eu,
  "be": be, "bn": bn, "bs": bs, "bg": bg, "my": my, "ca": ca,
  "hr": hr, "cs": cs, "da": da, "eo": eo, "et": et, "tl": tl,
  "fi": fi, "gl": gl, "ka": ka, "el": el, "gu": gu, "ht": ht,
  "ha": ha, "he": he, "hu": hu, "is": is, "id": id, "ga": ga,
  "jv": jv, "kn": kn, "kk": kk, "km": km, "ku": ku, "lo": lo,
  "lv": lv, "lt": lt, "lb": lb, "mk": mk, "ms": ms, "ml": ml,
  "mt": mt, "mr": mr, "mn": mn, "ne": ne, "no": no, "fa": fa,
  "pa": pa, "ro": ro, "sr": sr, "sk": sk, "sl": sl, "so": so,
  "sw": sw, "sv": sv, "ta": ta, "te": te, "th": th, "tk": tk,
  "uk": uk, "ur": ur, "uz": uz, "vi": vi, "cy": cy, "yi": yi,
  "yo": yo, "zu": zu,
};

export function getTranslation(lang: string): typeof en {
  const t = TRANSLATIONS[lang] ?? TRANSLATIONS[lang.split("-")[0]] ?? {};
  return { ...en, ...t };
}
