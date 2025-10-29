// Figma плагин для управления версиями компонентов
// Позволяет задавать и редактировать версии компонентов в формате semver

const PLUGIN_ID = 'componentVersion';

// Маппинг компонентов Figma на веб-компоненты
const COMPONENT_MAPPING = [
  {
      "mobileComponent": "Button",
      "figmaWebComponentList": ["Button"],
      "figmaMobileComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=172-114346&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2355-19484&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "mobileComponent": "Fab",
      "figmaWebComponentList": ["FAB"],
      "figmaMobileComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=47-48199&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=19761-29126&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "mobileComponent": "GosuslugiButton",
      "figmaWebComponentList": ["Gosuslugi Button"],
      "figmaMobileComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=3826-48938&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2382-15570&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "mobileComponent": "SbolButton",
      "figmaWebComponentList": ["Sber ID Button"],
      "figmaMobileComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=3826-48901&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2382-6465&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "mobileComponent": "AppStoreBadge",
      "figmaWebComponentList": ["App store badge"],
      "figmaMobileComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/4i82h3PFfG54ikPqUqgGwj/%E2%9A%AB%EF%B8%8F--RS--%E2%80%A2-App-Store-Badges?node-id=4001-11108&p=f&t=JgAL8HIWOgFpSDvx-11",
  },    
  {
    "mobileComponent": "CodeInput",
    "figmaWebComponentList": ["Code input", "Code input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "SearchArea",
    "figmaWebComponentList": ["Search area", "Search area inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "CurrencyInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "DateInput",
    "figmaWebComponentList": ["DataPicker Input", "DataPicker Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "FormField",
    "figmaWebComponentList": ["Custom Input", "Custom Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Input",
    "figmaWebComponentList": ["Input", "Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "MaskedInput",
    "figmaWebComponentList": ["Masked Input", "Masked Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "NumberInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "PasswordInput",
    "figmaWebComponentList": ["Password Input", "Password Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "PhoneInput",
    "figmaWebComponentList": ["Phone Input", "Phone Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "SearchBox",
    "figmaWebComponentList": ["Search box", "Search box Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Slider",
    "figmaWebComponentList": ["Slider", "Slider Input", "Slider Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "SquareMetersInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Textarea",
    "figmaWebComponentList": ["Text area", "Text area Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "TimePicker",
    "figmaWebComponentList": ["Time picker", "Time input", "Time input range"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Checkbox",
    "figmaWebComponentList": ["Checkbox"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "DatePicker",
    "figmaWebComponentList": ["Datepicker", "DataRange Input", "DataRange Input Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "DropdownButton",
    "figmaWebComponentList": ["Dropdown button", "Dropdown button Secondary", "Dropdown button Transparrent"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "DropdownMenu",
    "figmaWebComponentList": [],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "DropdownSelect",
    "figmaWebComponentList": ["Dropdown", "Dropdown Inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "FileUploader",
    "figmaWebComponentList": ["Drop-area", "File icon", "Files card", "Files photo", "Files row"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "ListBox",
    "figmaWebComponentList": ["List box", "Multiselect list box"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "ListCell",
    "figmaWebComponentList": ["ListCell"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "MultipleButtonSelect",
    "figmaWebComponentList": ["Select buttons"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "MultiSelect",
    "figmaWebComponentList": ["MultiSelect v2"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Radio",
    "figmaWebComponentList": ["Radio"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "SingleButtonSelect",
    "figmaWebComponentList": ["Segmented control"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Switch",
    "figmaWebComponentList": ["Switch"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Breadcrumbs",
    "figmaWebComponentList": ["Breadcrumb"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Link",
    "figmaWebComponentList": ["Link"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Pagination",
    "figmaWebComponentList": ["Pagination"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "ProgressBar",
    "figmaWebComponentList": ["ProgressBar v2"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Stepper",
    "figmaWebComponentList": ["Horizontal stepper", "Vertical stepper"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Table",
    "figmaWebComponentList": ["Table body item", "Table header item", "Table footer item"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Tabs",
    "figmaWebComponentList": ["PrimaryTabsHorizontal", "AlternativeTabsHorizontal"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "SideMenu",
    "figmaWebComponentList": ["Menu", "Menu Item (1-4 lvl)", "Menu Item (1-2 lvl)", "Menu item (1-2 lvl)_inverce"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "NavBar",
    "figmaWebComponentList": ["Navbar"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Accordion",
    "figmaWebComponentList": ["Accordion Group v2", "AccordionRow v2"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Avatar",
    "figmaWebComponentList": ["Avatar"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Badge",
    "figmaWebComponentList": ["Badge", "Tag", "Dots", "Counter", "Tag Counter", "Tag line", "Transparent Badge"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Box",
    "figmaWebComponentList": ["Box"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Cards",
    "figmaWebComponentList": ["Select card", "Navigation card", "Banner", "Info card"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Chips",
    "figmaWebComponentList": ["Chip group"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Spoiler",
    "figmaWebComponentList": ["Spoiler Web", "Spoiler Inline Web"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Gallery",
    "figmaWebComponentList": ["ImageGallery_v4", "Gallery Mortgage banner"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "GalleryAlt",
    "figmaWebComponentList": [],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "GallerySlider",
    "figmaWebComponentList": ["GallerySlider_v2"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "GalleryView",
    "figmaWebComponentList": ["Gallery view", "Gallery block"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Alert",
    "figmaWebComponentList": ["Alert"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "BottomSheet",
    "figmaWebComponentList": ["Bottom Sheet"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "EmptyScreen",
    "figmaWebComponentList": ["Empty screen (Empty Block)"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Hint",
    "figmaWebComponentList": ["Hint 180px", "Hint 180px_inverse", "Hint 280px", "Hint 280px_inverse", "Hint 380px", "Hint 380px_inverse"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Tooltip",
    "figmaWebComponentList": ["Tooltip"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Loader",
    "figmaWebComponentList": ["Loader"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Modal",
    "figmaWebComponentList": ["Modal v2"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Drawer",
    "figmaWebComponentList": ["Drawer", "Drawer_Adaptive"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Notification",
    "figmaWebComponentList": ["Notification"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Onboarding",
    "figmaWebComponentList": ["Onboarding card"],
    "figmaMobileComponentVersion": "1.0.0"
  },
  {
    "mobileComponent": "Skeleton",
    "figmaWebComponentList": ["Skeleton"],
    "figmaMobileComponentVersion": "1.0.0"
  }
];

interface ComponentMapping {
  mobileComponent: string;
  figmaWebComponentList: string[];
  figmaMobileComponentVersion: string;
  figmaWebComponentURL?: string;
  figmaMobileComponentURL?: string;
}

// Найти соответствующий mobileComponent по имени компонента Figma
function findMobileComponent(figmaComponentName: string): ComponentMapping | null {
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

// Интерфейс для записи в истории изменений
interface ChangeLogEntry {
  figmaMobileComponentVersion: string;
  timestamp: string;
  author: string;
  description?: string;
}

// Получить данные компонента из shared plugin data
function getComponentData(component: ComponentSetNode | ComponentNode | InstanceNode): {
  mobileComponent: string | null;
  figmaComponentVersion: string | null;
  lastModified: string | null;
  changeLog: ChangeLogEntry[];
  currentDescription: string | null;
  author: string | null;
  figmaWebComponentURL: string | null;
  figmaMobileComponentURL: string | null;
} {
  const mobileComponent = component.getSharedPluginData(PLUGIN_ID, 'mobileComponent') || null;
  const figmaComponentVersion = component.getSharedPluginData(PLUGIN_ID, 'figmaMobileComponentVersion') || null;
  const lastModified = component.getSharedPluginData(PLUGIN_ID, 'lastModified') || null;
  const currentDescription = component.getSharedPluginData(PLUGIN_ID, 'description') || null;
  const author = component.getSharedPluginData(PLUGIN_ID, 'author') || null;
  const figmaWebComponentURL = component.getSharedPluginData(PLUGIN_ID, 'figmaWebComponentURL') || null;
  const figmaMobileComponentURL = component.getSharedPluginData(PLUGIN_ID, 'figmaMobileComponentURL') || null;

  const changeLogStr = component.getSharedPluginData(PLUGIN_ID, 'changeLog') || '[]';
  let changeLog: ChangeLogEntry[] = [];
  try {
    changeLog = JSON.parse(changeLogStr);
  } catch (e) {
    changeLog = [];
  }

  return { mobileComponent, figmaComponentVersion, lastModified, changeLog, currentDescription, author, figmaWebComponentURL, figmaMobileComponentURL };
}

// Сохранить данные компонента в shared plugin data
function setComponentData(
  component: ComponentSetNode | ComponentNode | InstanceNode,
  mobileComponent: string,
  figmaComponentVersion: string,
  description?: string,
  figmaWebComponentURL?: string,
  figmaMobileComponentURL?: string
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
      figmaMobileComponentVersion: figmaComponentVersion,
      timestamp: timestamp,
      author: authorName,
    };

    if (description) {
      newEntry.description = description;
    }

    // Добавляем новую запись в начало истории
    changeLog.unshift(newEntry);

    // Сохраняем данные
    component.setSharedPluginData(PLUGIN_ID, 'mobileComponent', mobileComponent);
    component.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentVersion', figmaComponentVersion);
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
async function updateVersionOnDocumentationPage(mobileComponentName: string, version: string, description?: string): Promise<void> {
  try {
    // Ищем страницу с nodeId 56471:6604
    const targetPage = figma.root.children.find(page => page.id === '56471:6604');

    if (!targetPage) {
      console.log('Page with id 56471:6604 not found');
      return;
    }

    // Загружаем страницу перед доступом к children
    await targetPage.loadAsync();

    // Ищем top-level auto-layout слой с именем mobileComponentName
    let targetFrame: SceneNode | null = null;
    for (const child of targetPage.children) {
      if (child.name === mobileComponentName && 'layoutMode' in child && child.layoutMode !== 'NONE') {
        targetFrame = child as SceneNode;
        break;
      }
    }

    if (!targetFrame) {
      console.log(`Auto-layout frame with name "${mobileComponentName}" not found on page 56471:6604`);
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
      console.log(`Layer "Heading" not found in frame "${mobileComponentName}"`);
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
        figmaMobileComponentVersion: version,
        timestamp: timestamp,
        author: authorName,
      };

      if (description) {
        newEntry.description = description;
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

      // Добавляем новую запись в начало истории
      changeLog.unshift(newEntry);
      const changeLogStr = JSON.stringify(changeLog);

      for (const child of componentsLayer.children) {
        if (child.type === 'INSTANCE') {
          const instance = child as InstanceNode;

          // Копируем все sharedPluginData
          instance.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentVersion', version);
          instance.setSharedPluginData(PLUGIN_ID, 'mobileComponent', mobileComponentName);
          instance.setSharedPluginData(PLUGIN_ID, 'description', description || '');
          instance.setSharedPluginData(PLUGIN_ID, 'author', authorName);
          instance.setSharedPluginData(PLUGIN_ID, 'lastModified', timestamp);
          instance.setSharedPluginData(PLUGIN_ID, 'changeLog', changeLogStr);

          console.log(`Updated sharedPluginData for instance "${instance.name}"`);
        }
      }
    } else {
      console.log(`Layer "Components" not found in frame "${mobileComponentName}"`);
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
    let mapping = findMobileComponent(componentNameForMapping);

    if (component.type === 'INSTANCE' && !mapping) {
      const mainComponent = await component.getMainComponentAsync();
      if (mainComponent) {
        componentNameForMapping = mainComponent.name;
        mapping = findMobileComponent(componentNameForMapping);
      }
    }

    // Проверяем имя текущего пользователя для показа Clear action
    const currentUser = figma.currentUser;
    const canClear = currentUser?.name === 'Maxim Petrov';

    figma.ui.postMessage({
      type: 'init',
      componentName: component.name,
      mobileComponent: componentData.mobileComponent || mapping?.mobileComponent || null,
      figmaComponentVersion: componentData.figmaComponentVersion || mapping?.figmaMobileComponentVersion || null,
      currentDescription: componentData.currentDescription || '',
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
figma.ui.onmessage = async (msg: {type: string, version?: string, mobileComponent?: string, description?: string}) => {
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

    // Для инстанса пробуем найти mapping по имени инстанса, затем по имени главного компонента
    let componentNameForMapping = component.name;
    let mapping = findMobileComponent(componentNameForMapping);

    if (component.type === 'INSTANCE' && !mapping) {
      const mainComponent = await component.getMainComponentAsync();
      if (mainComponent) {
        componentNameForMapping = mainComponent.name;
        mapping = findMobileComponent(componentNameForMapping);
      }
    }

    // Получаем mobileComponent
    const mobileComponent = msg.mobileComponent || mapping?.mobileComponent;

    if (!mobileComponent) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Не удалось определить mobileComponent для данного компонента'
      });
      return;
    }

    try {
      // Для instances мы обновляем только сам instance
      if (component.type === 'INSTANCE') {
        // Сохраняем данные в shared plugin data
        setComponentData(
          component,
          mobileComponent,
          msg.version,
          msg.description,
          mapping?.figmaWebComponentURL,
          mapping?.figmaMobileComponentURL
        );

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
            mobileComponent,
            msg.version,
            msg.description,
            mapping?.figmaWebComponentURL,
            mapping?.figmaMobileComponentURL
          );

          // Обновляем описание
          updateComponentDescription(relatedComponent, msg.version);
        }

        // Обновляем версию на странице документации
        await updateVersionOnDocumentationPage(mobileComponent, msg.version, msg.description);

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
      component.setSharedPluginData(PLUGIN_ID, 'mobileComponent', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentVersion', '');
      component.setSharedPluginData(PLUGIN_ID, 'lastModified', '');
      component.setSharedPluginData(PLUGIN_ID, 'author', '');
      component.setSharedPluginData(PLUGIN_ID, 'changeLog', '');
      component.setSharedPluginData(PLUGIN_ID, 'description', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentURL', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentURL', '');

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
