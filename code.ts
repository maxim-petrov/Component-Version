// Figma плагин для управления версиями компонентов
// Позволяет задавать и редактировать версии компонентов в формате semver

const PLUGIN_ID = 'componentVersion';

// Маппинг компонентов Figma на веб-компоненты
const COMPONENT_MAPPING = [
  {
      "webComponent": "Button",
      "figmaWebComponentList": ["Button"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=172-114346&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2355-19484&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "Fab",
      "figmaWebComponentList": ["FAB"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=47-48199&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=19761-29126&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "GosuslugiButton",
      "figmaWebComponentList": ["Gosuslugi Button"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=3826-48938&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2382-15570&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "SbolButton",
      "figmaWebComponentList": ["Sber ID Button"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=3826-48901&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2382-6465&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "AppStoreBadge",
      "figmaWebComponentList": ["App store badge"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/4i82h3PFfG54ikPqUqgGwj/%E2%9A%AB%EF%B8%8F--RS--%E2%80%A2-App-Store-Badges?node-id=4001-11108&p=f&t=JgAL8HIWOgFpSDvx-11",
  },    
  {
    "webComponent": "CodeInput",
    "figmaWebComponentList": ["Code input", "Code input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SearchArea",
    "figmaWebComponentList": ["Search area", "Search area inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "CurrencyInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DateInput",
    "figmaWebComponentList": ["DataPicker Input", "DataPicker Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "FormField",
    "figmaWebComponentList": ["Custom Input", "Custom Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Input",
    "figmaWebComponentList": ["Input", "Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MaskedInput",
    "figmaWebComponentList": ["Masked Input", "Masked Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "NumberInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "PasswordInput",
    "figmaWebComponentList": ["Password Input", "Password Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "PhoneInput",
    "figmaWebComponentList": ["Phone Input", "Phone Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SearchBox",
    "figmaWebComponentList": ["Search box", "Search box Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Slider",
    "figmaWebComponentList": ["Slider", "Slider Input", "Slider Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SquareMetersInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Textarea",
    "figmaWebComponentList": ["Text area", "Text area Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "TimePicker",
    "figmaWebComponentList": ["Time picker", "Time input", "Time input range"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Checkbox",
    "figmaWebComponentList": ["Checkbox"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DatePicker",
    "figmaWebComponentList": ["Datepicker", "DataRange Input", "DataRange Input Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownButton",
    "figmaWebComponentList": ["Dropdown button", "Dropdown button Secondary", "Dropdown button Transparrent"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownMenu",
    "figmaWebComponentList": [],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownSelect",
    "figmaWebComponentList": ["Dropdown", "Dropdown Inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "FileUploader",
    "figmaWebComponentList": ["Drop-area", "File icon", "Files card", "Files photo", "Files row"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ListBox",
    "figmaWebComponentList": ["List box", "Multiselect list box"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ListCell",
    "figmaWebComponentList": ["ListCell"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MultipleButtonSelect",
    "figmaWebComponentList": ["Select buttons"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MultiSelect",
    "figmaWebComponentList": ["MultiSelect v2"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Radio",
    "figmaWebComponentList": ["Radio"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SingleButtonSelect",
    "figmaWebComponentList": ["Segmented control"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Switch",
    "figmaWebComponentList": ["Switch"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Breadcrumbs",
    "figmaWebComponentList": ["Breadcrumb"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Link",
    "figmaWebComponentList": ["Link"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Pagination",
    "figmaWebComponentList": ["Pagination"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ProgressBar",
    "figmaWebComponentList": ["ProgressBar v2"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Stepper",
    "figmaWebComponentList": ["Horizontal stepper", "Vertical stepper"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Table",
    "figmaWebComponentList": ["Table body item", "Table header item", "Table footer item"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Tabs",
    "figmaWebComponentList": ["PrimaryTabsHorizontal", "AlternativeTabsHorizontal"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SideMenu",
    "figmaWebComponentList": ["Menu", "Menu Item (1-4 lvl)", "Menu Item (1-2 lvl)", "Menu item (1-2 lvl)_inverce"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "NavBar",
    "figmaWebComponentList": ["Navbar"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Accordion",
    "figmaWebComponentList": ["Accordion Group v2", "AccordionRow v2"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Avatar",
    "figmaWebComponentList": ["Avatar"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Badge",
    "figmaWebComponentList": ["Badge", "Tag", "Dots", "Counter", "Tag Counter", "Tag line", "Transparent Badge"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Box",
    "figmaWebComponentList": ["Box"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Cards",
    "figmaWebComponentList": ["Select card", "Navigation card", "Banner", "Info card"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Chips",
    "figmaWebComponentList": ["Chip group"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Spoiler",
    "figmaWebComponentList": ["Spoiler Web", "Spoiler Inline Web"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Gallery",
    "figmaWebComponentList": ["ImageGallery_v4", "Gallery Mortgage banner"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GalleryAlt",
    "figmaWebComponentList": [],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GallerySlider",
    "figmaWebComponentList": ["GallerySlider_v2"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GalleryView",
    "figmaWebComponentList": ["Gallery view", "Gallery block"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Alert",
    "figmaWebComponentList": ["Alert"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "BottomSheet",
    "figmaWebComponentList": ["Bottom Sheet"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "EmptyScreen",
    "figmaWebComponentList": ["Empty screen (Empty Block)"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Hint",
    "figmaWebComponentList": ["Hint 180px", "Hint 180px_inverse", "Hint 280px", "Hint 280px_inverse", "Hint 380px", "Hint 380px_inverse"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Tooltip",
    "figmaWebComponentList": ["Tooltip"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Loader",
    "figmaWebComponentList": ["Loader"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Modal",
    "figmaWebComponentList": ["Modal v2"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Drawer",
    "figmaWebComponentList": ["Drawer", "Drawer_Adaptive"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Notification",
    "figmaWebComponentList": ["Notification"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Onboarding",
    "figmaWebComponentList": ["Onboarding card"],
    "figmaWebComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Skeleton",
    "figmaWebComponentList": ["Skeleton"],
    "figmaWebComponentVersion": "1.0.0"
  }
];

interface ComponentMapping {
  webComponent: string;
  figmaWebComponentList: string[];
  figmaWebComponentVersion: string;
  figmaWebComponentURL?: string;
  figmaMobileComponentURL?: string;
}

// Найти соответствующий webComponent по имени компонента Figma
function findWebComponent(figmaComponentName: string): ComponentMapping | null {
  return COMPONENT_MAPPING.find(mapping =>
    mapping.figmaWebComponentList.some(name => name === figmaComponentName)
  ) || null;
}

// Найти все компоненты на текущей странице по списку имён
function findRelatedComponents(figmaWebComponentList: string[]): (ComponentSetNode | ComponentNode)[] {
  const allComponents: (ComponentSetNode | ComponentNode)[] = [];

  // Рекурсивная функция для поиска компонентов
  function traverse(node: BaseNode) {
    if (node.type === 'COMPONENT_SET' || node.type === 'COMPONENT') {
      // Проверяем точное совпадение имени компонента с именами из списка
      const matchesName = figmaWebComponentList.some(name => node.name === name);
      if (matchesName) {
        allComponents.push(node as ComponentSetNode | ComponentNode);
      }
    }

    // Рекурсивно обходим дочерние узлы
    if ('children' in node) {
      for (const child of node.children) {
        traverse(child);
      }
    }
  }

  // Начинаем обход с текущей страницы
  traverse(figma.currentPage);

  return allComponents;
}

// Функция валидации semver
function isValidSemver(version: string): boolean {
  const semverRegex = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
  return semverRegex.test(version);
}

// Функция валидации и нормализации номера задачи Jira
// Принимает полный URL, короткий URL или только цифры
// Возвращает короткий формат UDS-XXXX или null если формат неверен
function validateAndNormalizeJiraTaskNumber(input: string): string | null {
  if (!input || !input.trim()) {
    return null;
  }

  const trimmed = input.trim();

  // Паттерн для 4-5 цифр
  const digitsPattern = /^\d{4,5}$/;
  // Паттерн для короткого URL: UDS-XXXX или UDS-XXXXX (case insensitive)
  const shortPattern = /^UDS-(\d{4,5})$/i;
  // Паттерн для полного URL
  const fullPattern = /^https:\/\/jira\.sberned\.ru\/browse\/UDS-(\d{4,5})$/i;

  // Проверяем полный URL
  const fullMatch = trimmed.match(fullPattern);
  if (fullMatch) {
    return `UDS-${fullMatch[1]}`; // Возвращаем короткий формат
  }

  // Проверяем короткий URL
  const shortMatch = trimmed.match(shortPattern);
  if (shortMatch) {
    return `UDS-${shortMatch[1]}`; // Нормализуем к UDS- в верхнем регистре
  }

  // Проверяем только цифры
  const digitsMatch = trimmed.match(digitsPattern);
  if (digitsMatch) {
    return `UDS-${trimmed}`;
  }

  // Не подходит ни под один формат
  return null;
}

// Интерфейс для записи в истории изменений
interface ChangeLogEntry {
  figmaWebComponentVersion: string;
  timestamp: string;
  author: string;
  description?: string;
  jiraKey?: string;
}

// Получить данные компонента из shared plugin data
function getComponentData(component: ComponentSetNode | ComponentNode | InstanceNode): {
  webComponent: string | null;
  figmaComponentVersion: string | null;
  lastModified: string | null;
  changeLog: ChangeLogEntry[];
  currentDescription: string | null;
  author: string | null;
  figmaWebComponentURL: string | null;
  figmaMobileComponentURL: string | null;
  jiraTaskNumber: string | null;
} {
  const webComponent = component.getSharedPluginData(PLUGIN_ID, 'webComponent') || null;
  const figmaComponentVersion = component.getSharedPluginData(PLUGIN_ID, 'figmaWebComponentVersion') || null;
  const lastModified = component.getSharedPluginData(PLUGIN_ID, 'lastModified') || null;
  const currentDescription = component.getSharedPluginData(PLUGIN_ID, 'description') || null;
  const author = component.getSharedPluginData(PLUGIN_ID, 'author') || null;
  const figmaWebComponentURL = component.getSharedPluginData(PLUGIN_ID, 'figmaWebComponentURL') || null;
  const figmaMobileComponentURL = component.getSharedPluginData(PLUGIN_ID, 'figmaMobileComponentURL') || null;
  const jiraTaskNumber = component.getSharedPluginData(PLUGIN_ID, 'jiraKey') || null;

  const changeLogStr = component.getSharedPluginData(PLUGIN_ID, 'changeLog') || '[]';
  let changeLog: ChangeLogEntry[] = [];
  try {
    changeLog = JSON.parse(changeLogStr);
  } catch (e) {
    changeLog = [];
  }

  return { webComponent, figmaComponentVersion, lastModified, changeLog, currentDescription, author, figmaWebComponentURL, figmaMobileComponentURL, jiraTaskNumber };
}

// Сохранить данные компонента в shared plugin data
function setComponentData(
  component: ComponentSetNode | ComponentNode | InstanceNode,
  webComponent: string,
  figmaComponentVersion: string,
  description?: string,
  figmaWebComponentURL?: string,
  figmaMobileComponentURL?: string,
  jiraTaskNumber?: string
): void {
  try {
    // Удаляем старое поле 'version' если оно есть
    const oldVersion = component.getSharedPluginData(PLUGIN_ID, 'version');
    if (oldVersion) {
      component.setSharedPluginData(PLUGIN_ID, 'version', '');
    }

    // Получаем текущую историю изменений
    const componentData = getComponentData(component);
    const changeLog = componentData.changeLog;

    // Получаем автора из Figma API
    const currentUser = figma.currentUser;
    let authorName: string;
    try {
      if (currentUser && currentUser.name) {
        authorName = currentUser.name;
      } else if (currentUser && currentUser.id) {
        // Если имя недоступно, используем ID
        const userId = String(currentUser.id);
        authorName = `User ${userId.substring(0, Math.min(8, userId.length))}`;
      } else {
        // Если пользователь недоступен, используем общее обозначение
        authorName = 'Unknown User';
      }
    } catch (e) {
      console.error('Error getting current user:', e);
      authorName = 'Unknown User';
    }

    // Создаём новую запись в истории изменений
    const timestamp = new Date().toISOString();
    const newEntry: ChangeLogEntry = {
      figmaWebComponentVersion: figmaComponentVersion,
      timestamp: timestamp,
      author: authorName,
    };

    if (description) {
      newEntry.description = description;
    }

    if (jiraTaskNumber) {
      newEntry.jiraKey = jiraTaskNumber;
    }

    // Проверяем, не существует ли уже такая же запись (предотвращаем дубликаты)
    const isDuplicate = changeLog.some(entry => {
      // Считаем дубликатом если версия, автор, jira и время совпадают (с точностью до 5 секунд)
      const timeDiff = Math.abs(new Date(entry.timestamp).getTime() - new Date(timestamp).getTime());
      return entry.figmaWebComponentVersion === figmaComponentVersion &&
             entry.author === authorName &&
             entry.jiraKey === jiraTaskNumber &&
             timeDiff < 5000; // 5 секунд
    });

    // Добавляем новую запись в начало истории только если это не дубликат
    if (!isDuplicate) {
      changeLog.unshift(newEntry);
    }

    // Сохраняем данные
    component.setSharedPluginData(PLUGIN_ID, 'webComponent', webComponent);
    component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentVersion', figmaComponentVersion);
    component.setSharedPluginData(PLUGIN_ID, 'lastModified', timestamp);
    component.setSharedPluginData(PLUGIN_ID, 'author', authorName);

    const changeLogStr = JSON.stringify(changeLog);
    component.setSharedPluginData(PLUGIN_ID, 'changeLog', changeLogStr);
    component.setSharedPluginData(PLUGIN_ID, 'description', description || '');

    // Сохраняем URL'ы компонентов, если они переданы
    if (figmaWebComponentURL) {
      component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentURL', figmaWebComponentURL);
    }
    if (figmaMobileComponentURL) {
      component.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentURL', figmaMobileComponentURL);
    }

    // Удаляем старые поля jiraTaskURL и jiraTaskKey если они есть
    const oldJiraTaskURL = component.getSharedPluginData(PLUGIN_ID, 'jiraTaskURL');
    if (oldJiraTaskURL) {
      component.setSharedPluginData(PLUGIN_ID, 'jiraTaskURL', '');
    }
    const oldJiraTaskKey = component.getSharedPluginData(PLUGIN_ID, 'jiraTaskKey');
    if (oldJiraTaskKey) {
      component.setSharedPluginData(PLUGIN_ID, 'jiraTaskKey', '');
    }

    // Сохраняем номер задачи Jira, если передан
    if (jiraTaskNumber) {
      component.setSharedPluginData(PLUGIN_ID, 'jiraKey', jiraTaskNumber);
    }
  } catch (error) {
    console.error('Error in setComponentData:', error);
    throw error;
  }
}

// Обновить описание компонента с версией
function updateComponentDescription(component: ComponentSetNode | ComponentNode | InstanceNode, version: string): void {
  // Instances don't have a description property, so we skip this for instances
  if (component.type === 'INSTANCE') {
    return;
  }

  const currentDescription = component.description || '';

  // Удаляем старую версию из описания (если есть)
  // Ищем версию в конце строки, возможно с пустыми строками перед ней
  const versionPattern = /\n*v?\d+\.\d+\.\d+(?:-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?(?:\+[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?$/;
  const descriptionWithoutVersion = currentDescription.replace(versionPattern, '').trim();

  // Добавляем новую версию с пустой строкой перед ней, если есть описание
  const newDescription = descriptionWithoutVersion
    ? `${descriptionWithoutVersion}\n\nv${version}`
    : `v${version}`;

  component.description = newDescription;
}

// Обновить версию в слое "Heading/Version" на странице 56471:6604
async function updateVersionOnDocumentationPage(webComponentName: string, version: string, description?: string, jiraTaskURL?: string): Promise<void> {
  try {
    // Ищем страницу с nodeId 56471:6604
    const targetPage = figma.root.children.find(page => page.id === '56471:6604');

    if (!targetPage) {
      console.log('Page with id 56471:6604 not found');
      return;
    }

    // Загружаем страницу перед доступом к children
    await targetPage.loadAsync();

    // Ищем top-level auto-layout слой с именем webComponentName
    let targetFrame: SceneNode | null = null;
    for (const child of targetPage.children) {
      if (child.name === webComponentName && 'layoutMode' in child && child.layoutMode !== 'NONE') {
        targetFrame = child as SceneNode;
        break;
      }
    }

    if (!targetFrame) {
      console.log(`Auto-layout frame with name "${webComponentName}" not found on page 56471:6604`);
      return;
    }

    // Ищем слои "Heading" и "Components" среди прямых детей targetFrame
    let headingLayer: SceneNode | null = null;
    let componentsLayer: SceneNode | null = null;

    if ('children' in targetFrame) {
      for (const child of targetFrame.children) {
        if (child.name === 'Heading') {
          headingLayer = child as SceneNode;
        }
        if (child.name === 'Components') {
          componentsLayer = child as SceneNode;
        }
      }
    }

    // Обновляем текстовый слой "Version" внутри "Heading"
    if (headingLayer) {
      let versionLayer: TextNode | null = null;
      if ('children' in headingLayer) {
        for (const child of headingLayer.children) {
          if (child.type === 'TEXT' && child.name === 'Version') {
            versionLayer = child as TextNode;
            break;
          }
        }
      }

      if (versionLayer) {
        const newVersionText = `v${version}`;

        // Загружаем шрифт перед изменением текста
        figma.loadFontAsync(versionLayer.fontName as FontName).then(() => {
          versionLayer.characters = newVersionText;
          console.log(`Updated version to "${newVersionText}" in Heading/Version layer`);
        }).catch(error => {
          console.error('Error loading font:', error);
        });
      } else {
        console.log(`Text layer "Version" not found inside "Heading" layer`);
      }
    } else {
      console.log(`Layer "Heading" not found in frame "${webComponentName}"`);
    }

    // Обновляем sharedPluginData для всех инстансов внутри "Components"
    if (componentsLayer && 'children' in componentsLayer) {
      // Получаем текущего пользователя для author
      const currentUser = figma.currentUser;
      let authorName: string;
      try {
        if (currentUser && currentUser.name) {
          authorName = currentUser.name;
        } else if (currentUser && currentUser.id) {
          const userId = String(currentUser.id);
          authorName = `User ${userId.substring(0, Math.min(8, userId.length))}`;
        } else {
          authorName = 'Unknown User';
        }
      } catch (e) {
        console.error('Error getting current user:', e);
        authorName = 'Unknown User';
      }

      const timestamp = new Date().toISOString();

      // Создаём новую запись в changelog
      const newEntry: ChangeLogEntry = {
        figmaWebComponentVersion: version,
        timestamp: timestamp,
        author: authorName,
      };

      if (description) {
        newEntry.description = description;
      }

      if (jiraTaskURL) {
        newEntry.jiraKey = jiraTaskURL;
      }

      // Получаем существующий changeLog (если есть) или создаём новый
      let changeLog: ChangeLogEntry[] = [];
      const firstChild = componentsLayer.children[0];
      if (firstChild && firstChild.type === 'INSTANCE') {
        const existingChangeLogStr = firstChild.getSharedPluginData(PLUGIN_ID, 'changeLog');
        if (existingChangeLogStr) {
          try {
            changeLog = JSON.parse(existingChangeLogStr);
          } catch (e) {
            changeLog = [];
          }
        }
      }

      // Проверяем, не существует ли уже такая же запись (предотвращаем дубликаты)
      const isDuplicate = changeLog.some(entry => {
        // Считаем дубликатом если версия, автор, jira и время совпадают (с точностью до 5 секунд)
        const timeDiff = Math.abs(new Date(entry.timestamp).getTime() - new Date(timestamp).getTime());
        return entry.figmaWebComponentVersion === version &&
               entry.author === authorName &&
               entry.jiraKey === jiraTaskURL &&
               timeDiff < 5000; // 5 секунд
      });

      // Добавляем новую запись в начало истории только если это не дубликат
      if (!isDuplicate) {
        changeLog.unshift(newEntry);
      }

      const changeLogStr = JSON.stringify(changeLog);

      for (const child of componentsLayer.children) {
        if (child.type === 'INSTANCE') {
          const instance = child as InstanceNode;

          // Копируем все sharedPluginData
          instance.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentVersion', version);
          instance.setSharedPluginData(PLUGIN_ID, 'webComponent', webComponentName);
          instance.setSharedPluginData(PLUGIN_ID, 'description', description || '');
          instance.setSharedPluginData(PLUGIN_ID, 'author', authorName);
          instance.setSharedPluginData(PLUGIN_ID, 'lastModified', timestamp);
          instance.setSharedPluginData(PLUGIN_ID, 'changeLog', changeLogStr);

          // Сохраняем jiraKey, если передан
          if (jiraTaskURL) {
            instance.setSharedPluginData(PLUGIN_ID, 'jiraKey', jiraTaskURL);
          }

          console.log(`Updated sharedPluginData for instance "${instance.name}"`);
        }
      }
    } else {
      console.log(`Layer "Components" not found in frame "${webComponentName}"`);
    }

  } catch (error) {
    console.error('Error updating version on documentation page:', error);
  }
}

// Проверяем выбранный элемент
function checkSelection(): ComponentSetNode | ComponentNode | InstanceNode | null {
  const selection = figma.currentPage.selection;

  if (selection.length !== 1) {
    return null;
  }

  const selectedNode = selection[0];
  if (selectedNode.type !== 'COMPONENT_SET' && selectedNode.type !== 'COMPONENT' && selectedNode.type !== 'INSTANCE') {
    return null;
  }

  return selectedNode as ComponentSetNode | ComponentNode | InstanceNode;
}

// Показываем UI
figma.showUI(__html__, { width: 320, height: 520 });

// Функция для отправки данных в UI
async function sendComponentDataToUI() {
  const component = checkSelection();
  if (component) {
    const componentData = getComponentData(component);

    // Для инстанса пробуем найти mapping по имени инстанса, затем по имени главного компонента
    let componentNameForMapping = component.name;
    let mapping = findWebComponent(componentNameForMapping);

    if (component.type === 'INSTANCE' && !mapping) {
      const mainComponent = await component.getMainComponentAsync();
      if (mainComponent) {
        componentNameForMapping = mainComponent.name;
        mapping = findWebComponent(componentNameForMapping);
      }
    }

    // Проверяем имя текущего пользователя для показа Clear action
    const currentUser = figma.currentUser;
    const canClear = currentUser?.name === 'Maxim Petrov';

    figma.ui.postMessage({
      type: 'init',
      componentName: component.name,
      webComponent: componentData.webComponent || mapping?.webComponent || null,
      figmaComponentVersion: componentData.figmaComponentVersion || mapping?.figmaWebComponentVersion || null,
      currentDescription: componentData.currentDescription || '',
      jiraTaskNumber: componentData.jiraTaskNumber || '',
      hasChangeLog: componentData.changeLog.length > 0,
      canClear: canClear
    });
  } else {
    figma.ui.postMessage({
      type: 'error',
      message: 'Выбери компонент, компонент сет или инстанс для работы с плагином'
    });
  }
}

// Инициализация
sendComponentDataToUI();

// Отслеживаем изменение выбора
figma.on('selectionchange', () => {
  // Отправляем запрос на переключение - UI решит, можно ли переключиться
  figma.ui.postMessage({
    type: 'selection-change-request'
  });
});

// Обработка сообщений от UI
figma.ui.onmessage = async (msg: {type: string, version?: string, webComponent?: string, description?: string, jiraTaskNumber?: string}) => {
  if (msg.type === 'confirm-selection-change') {
    // UI подтвердил переключение - отправляем новые данные
    await sendComponentDataToUI();
  }

  if (msg.type === 'set-version' && msg.version) {
    const component = checkSelection();
    if (!component) return;

    // Валидация semver
    if (!isValidSemver(msg.version)) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Неверный формат версии. Используйте semver (например: 1.0.0)'
      });
      return;
    }

    // Валидация и нормализация номера задачи Jira (обязательное поле)
    if (!msg.jiraTaskNumber || !msg.jiraTaskNumber.trim()) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Номер дизайн-задачи в Jira обязателен для заполнения'
      });
      return;
    }

    const normalizedJiraTaskNumber = validateAndNormalizeJiraTaskNumber(msg.jiraTaskNumber);
    if (!normalizedJiraTaskNumber) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Неверный формат номера задачи Jira. Используйте: UDS-6046, 6046 или полный URL'
      });
      return;
    }

    // Для инстанса пробуем найти mapping по имени инстанса, затем по имени главного компонента
    let componentNameForMapping = component.name;
    let mapping = findWebComponent(componentNameForMapping);

    if (component.type === 'INSTANCE' && !mapping) {
      const mainComponent = await component.getMainComponentAsync();
      if (mainComponent) {
        componentNameForMapping = mainComponent.name;
        mapping = findWebComponent(componentNameForMapping);
      }
    }

    // Получаем webComponent
    const webComponent = msg.webComponent || mapping?.webComponent;

    if (!webComponent) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Не удалось определить webComponent для данного компонента'
      });
      return;
    }

    try {
      // Для instances мы обновляем только сам instance
      if (component.type === 'INSTANCE') {
        // Сохраняем данные в shared plugin data
        setComponentData(
          component,
          webComponent,
          msg.version,
          msg.description,
          mapping?.figmaWebComponentURL,
          mapping?.figmaMobileComponentURL,
          normalizedJiraTaskNumber
        );

        // Обновляем версию на странице документации
        await updateVersionOnDocumentationPage(webComponent, msg.version, msg.description, normalizedJiraTaskNumber);

        figma.notify(`Версия ${msg.version} установлена для инстанса "${component.name}"`);

        // Отправляем сигнал успеха в UI
        figma.ui.postMessage({
          type: 'success',
          message: `Версия ${msg.version} успешно установлена`
        });
      } else {
        // Для компонентов находим все связанные компоненты из того же figmaWebComponentList
        let relatedComponents: (ComponentSetNode | ComponentNode)[] = [component];

        if (mapping && mapping.figmaWebComponentList.length > 1) {
          // Ищем все компоненты из этого списка на текущей странице
          relatedComponents = findRelatedComponents(mapping.figmaWebComponentList);
        }

        // Обновляем все связанные компоненты
        for (const relatedComponent of relatedComponents) {
          // Сохраняем данные в shared plugin data
          setComponentData(
            relatedComponent,
            webComponent,
            msg.version,
            msg.description,
            mapping?.figmaWebComponentURL,
            mapping?.figmaMobileComponentURL,
            normalizedJiraTaskNumber
          );

          // Обновляем описание
          updateComponentDescription(relatedComponent, msg.version);
        }

        // Обновляем версию на странице документации
        await updateVersionOnDocumentationPage(webComponent, msg.version, msg.description, normalizedJiraTaskNumber);

        // Показываем уведомление с количеством обновлённых компонентов
        if (relatedComponents.length > 1) {
          figma.notify(`Версия ${msg.version} установлена для ${relatedComponents.length} компонентов`);
        } else {
          figma.notify(`Версия ${msg.version} установлена для компонента "${component.name}"`);
        }

        // Отправляем сигнал успеха в UI
        figma.ui.postMessage({
          type: 'success',
          message: `Версия ${msg.version} успешно установлена`
        });
      }

    } catch (error) {
      console.error('Error saving version:', error);
      const errorMessage = error instanceof Error ? error.message : 'Неизвестная ошибка';
      figma.ui.postMessage({
        type: 'error',
        message: `Ошибка при сохранении версии: ${errorMessage}`
      });
    }
  }

  if (msg.type === 'get-change-log') {
    const component = checkSelection();
    if (!component) return;

    try {
      const componentData = getComponentData(component);
      figma.ui.postMessage({
        type: 'change-log',
        changeLog: componentData.changeLog
      });
    } catch (error) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Ошибка при получении истории изменений'
      });
    }
  }

  if (msg.type === 'clear-version') {
    const component = checkSelection();
    if (!component) return;

    try {
      // Очищаем shared plugin data
      component.setSharedPluginData(PLUGIN_ID, 'webComponent', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentVersion', '');
      component.setSharedPluginData(PLUGIN_ID, 'lastModified', '');
      component.setSharedPluginData(PLUGIN_ID, 'author', '');
      component.setSharedPluginData(PLUGIN_ID, 'changeLog', '');
      component.setSharedPluginData(PLUGIN_ID, 'description', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentURL', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentURL', '');
      component.setSharedPluginData(PLUGIN_ID, 'jiraKey', '');
      component.setSharedPluginData(PLUGIN_ID, 'jiraTaskKey', ''); // Удаляем старое поле
      component.setSharedPluginData(PLUGIN_ID, 'jiraTaskURL', ''); // Удаляем старое поле

      // Удаляем старое поле 'version' если оно есть
      const oldVersion = component.getSharedPluginData(PLUGIN_ID, 'version');
      if (oldVersion) {
        component.setSharedPluginData(PLUGIN_ID, 'version', '');
      }

      // Удаляем версию из описания (только для компонентов, не для инстансов)
      if (component.type !== 'INSTANCE') {
        const currentDescription = component.description || '';
        const versionPattern = /\n*v?\d+\.\d+\.\d+(?:-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?(?:\+[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?$/;
        const descriptionWithoutVersion = currentDescription.replace(versionPattern, '').trim();
        component.description = descriptionWithoutVersion;
      }

      const nodeType = component.type === 'INSTANCE' ? 'инстанса' : 'компонента';
      figma.notify(`Данные версии очищены для ${nodeType} "${component.name}"`);

    } catch (error) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Ошибка при очистке данных версии'
      });
    }
  }

  if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};
