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
    "figmaComponentList": ["Code input", "Code input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SearchArea",
    "figmaComponentList": ["Search area", "Search area inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "CurrencyInput",
    "figmaComponentList": ["Number Input", "Number Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DateInput",
    "figmaComponentList": ["DataPicker Input", "DataPicker Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "FormField",
    "figmaComponentList": ["Custom Input", "Custom Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Input",
    "figmaComponentList": ["Input", "Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MaskedInput",
    "figmaComponentList": ["Masked Input", "Masked Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "NumberInput",
    "figmaComponentList": ["Number Input", "Number Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "PasswordInput",
    "figmaComponentList": ["Password Input", "Password Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "PhoneInput",
    "figmaComponentList": ["Phone Input", "Phone Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SearchBox",
    "figmaComponentList": ["Search box", "Search box Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Slider",
    "figmaComponentList": ["Slider", "Slider Input", "Slider Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SquareMetersInput",
    "figmaComponentList": ["Number Input", "Number Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Textarea",
    "figmaComponentList": ["Text area", "Text area Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "TimePicker",
    "figmaComponentList": ["Time picker", "Time input", "Time input range"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Checkbox",
    "figmaComponentList": ["Checkbox"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DatePicker",
    "figmaComponentList": ["Datepicker", "DataRange Input", "DataRange Input Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownButton",
    "figmaComponentList": ["Dropdown button", "Dropdown button Secondary", "Dropdown button Transparrent"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownMenu",
    "figmaComponentList": [],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownSelect",
    "figmaComponentList": ["Dropdown", "Dropdown Inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "FileUploader",
    "figmaComponentList": ["Drop-area", "File icon", "Files card", "Files photo", "Files row"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ListBox",
    "figmaComponentList": ["List box", "Multiselect list box"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ListCell",
    "figmaComponentList": ["ListCell"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MultipleButtonSelect",
    "figmaComponentList": ["Select buttons"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MultiSelect",
    "figmaComponentList": ["MultiSelect v2"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Radio",
    "figmaComponentList": ["Radio"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SingleButtonSelect",
    "figmaComponentList": ["Segmented control"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Switch",
    "figmaComponentList": ["Switch"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Breadcrumbs",
    "figmaComponentList": ["Breadcrumb"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Link",
    "figmaComponentList": ["Link"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Pagination",
    "figmaComponentList": ["Pagination"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ProgressBar",
    "figmaComponentList": ["ProgressBar v2"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Stepper",
    "figmaComponentList": ["Horizontal stepper", "Vertical stepper"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Table",
    "figmaComponentList": ["Table body item", "Table header item", "Table footer item"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Tabs",
    "figmaComponentList": ["PrimaryTabsHorizontal", "AlternativeTabsHorizontal"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SideMenu",
    "figmaComponentList": ["Menu", "Menu Item (1-4 lvl)", "Menu Item (1-2 lvl)", "Menu item (1-2 lvl)_inverce"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "NavBar",
    "figmaComponentList": ["Navbar"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Accordion",
    "figmaComponentList": ["Accordion Group v2", "AccordionRow v2"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Avatar",
    "figmaComponentList": ["Avatar"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Badge",
    "figmaComponentList": ["Badge", "Tag", "Dots", "Counter", "Tag Counter", "Tag line", "Transparent Badge"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Box",
    "figmaComponentList": ["Box"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Cards",
    "figmaComponentList": ["Select card", "Navigation card", "Banner", "Info card"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Chips",
    "figmaComponentList": ["Chip group"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Spoiler",
    "figmaComponentList": ["Spoiler Web", "Spoiler Inline Web"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Gallery",
    "figmaComponentList": ["ImageGallery_v4", "Gallery Mortgage banner"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GalleryAlt",
    "figmaComponentList": [],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GallerySlider",
    "figmaComponentList": ["GallerySlider_v2"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GalleryView",
    "figmaComponentList": ["Gallery view", "Gallery block"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Alert",
    "figmaComponentList": ["Alert"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "BottomSheet",
    "figmaComponentList": ["Bottom Sheet"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "EmptyScreen",
    "figmaComponentList": ["Empty screen (Empty Block)"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Hint",
    "figmaComponentList": ["Hint 180px", "Hint 180px_inverse", "Hint 280px", "Hint 280px_inverse", "Hint 380px", "Hint 380px_inverse"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Tooltip",
    "figmaComponentList": ["Tooltip"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Loader",
    "figmaComponentList": ["Loader"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Modal",
    "figmaComponentList": ["Modal v2"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Drawer",
    "figmaComponentList": ["Drawer", "Drawer_Adaptive"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Notification",
    "figmaComponentList": ["Notification"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Onboarding",
    "figmaComponentList": ["Onboarding card"],
    "figmaComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Skeleton",
    "figmaComponentList": ["Skeleton"],
    "figmaComponentVersion": "1.0.0"
  }
];

interface ComponentMapping {
  webComponent: string;
  figmaComponentList: string[];
  figmaComponentVersion: string;
}

// Найти соответствующий webComponent по имени компонента Figma
function findWebComponent(figmaComponentName: string): ComponentMapping | null {
  return COMPONENT_MAPPING.find(mapping =>
    mapping.figmaComponentList.some(name => name === figmaComponentName)
  ) || null;
}

// Найти все компоненты на текущей странице по списку имён
function findRelatedComponents(figmaComponentList: string[]): (ComponentSetNode | ComponentNode)[] {
  const allComponents: (ComponentSetNode | ComponentNode)[] = [];

  // Рекурсивная функция для поиска компонентов
  function traverse(node: BaseNode) {
    if (node.type === 'COMPONENT_SET' || node.type === 'COMPONENT') {
      // Проверяем точное совпадение имени компонента с именами из списка
      const matchesName = figmaComponentList.some(name => node.name === name);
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
  version: string;
  timestamp: string;
  author: string;
  description?: string;
}

// Получить данные компонента из shared plugin data
function getComponentData(component: ComponentSetNode | ComponentNode | InstanceNode): {
  webComponent: string | null;
  figmaComponentVersion: string | null;
  lastModified: string | null;
  changeLog: ChangeLogEntry[];
  currentDescription: string | null;
  author: string | null;
} {
  const webComponent = component.getSharedPluginData(PLUGIN_ID, 'webComponent') || null;
  const figmaComponentVersion = component.getSharedPluginData(PLUGIN_ID, 'figmaComponentVersion') || null;
  const lastModified = component.getSharedPluginData(PLUGIN_ID, 'lastModified') || null;
  const currentDescription = component.getSharedPluginData(PLUGIN_ID, 'description') || null;
  const author = component.getSharedPluginData(PLUGIN_ID, 'author') || null;

  const changeLogStr = component.getSharedPluginData(PLUGIN_ID, 'changeLog') || '[]';
  let changeLog: ChangeLogEntry[] = [];
  try {
    changeLog = JSON.parse(changeLogStr);
  } catch (e) {
    changeLog = [];
  }

  return { webComponent, figmaComponentVersion, lastModified, changeLog, currentDescription, author };
}

// Сохранить данные компонента в shared plugin data
function setComponentData(
  component: ComponentSetNode | ComponentNode | InstanceNode,
  webComponent: string,
  figmaComponentVersion: string,
  description?: string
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
      version: figmaComponentVersion,
      timestamp: timestamp,
      author: authorName,
    };

    if (description) {
      newEntry.description = description;
    }

    // Добавляем новую запись в начало истории
    changeLog.unshift(newEntry);

    // Сохраняем данные
    component.setSharedPluginData(PLUGIN_ID, 'webComponent', webComponent);
    component.setSharedPluginData(PLUGIN_ID, 'figmaComponentVersion', figmaComponentVersion);
    component.setSharedPluginData(PLUGIN_ID, 'lastModified', timestamp);
    component.setSharedPluginData(PLUGIN_ID, 'author', authorName);

    const changeLogStr = JSON.stringify(changeLog);
    component.setSharedPluginData(PLUGIN_ID, 'changeLog', changeLogStr);
    component.setSharedPluginData(PLUGIN_ID, 'description', description || '');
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

// Обновить версию в слое "Heading/Version" на странице 432-7678
function updateVersionOnDocumentationPage(webComponentName: string, version: string, description?: string): void {
  try {
    // Ищем страницу с nodeId 432-7678
    const targetPage = figma.root.children.find(page => page.id === '432:7678');

    if (!targetPage) {
      console.log('Page with id 432:7678 not found');
      return;
    }

    // Ищем top-level auto-layout слой с именем webComponentName
    let targetFrame: SceneNode | null = null;
    for (const child of targetPage.children) {
      if (child.name === webComponentName && 'layoutMode' in child && child.layoutMode !== 'NONE') {
        targetFrame = child as SceneNode;
        break;
      }
    }

    if (!targetFrame) {
      console.log(`Auto-layout frame with name "${webComponentName}" not found on page 432:7678`);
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
        version: version,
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
          instance.setSharedPluginData(PLUGIN_ID, 'figmaComponentVersion', version);
          instance.setSharedPluginData(PLUGIN_ID, 'webComponent', webComponentName);
          instance.setSharedPluginData(PLUGIN_ID, 'description', description || '');
          instance.setSharedPluginData(PLUGIN_ID, 'author', authorName);
          instance.setSharedPluginData(PLUGIN_ID, 'lastModified', timestamp);
          instance.setSharedPluginData(PLUGIN_ID, 'changeLog', changeLogStr);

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
      figmaComponentVersion: componentData.figmaComponentVersion || mapping?.figmaComponentVersion || null,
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
figma.ui.onmessage = async (msg: {type: string, version?: string, webComponent?: string, description?: string}) => {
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
        setComponentData(component, webComponent, msg.version, msg.description);

        figma.notify(`Версия ${msg.version} установлена для инстанса "${component.name}"`);

        // Отправляем сигнал успеха в UI
        figma.ui.postMessage({
          type: 'success',
          message: `Версия ${msg.version} успешно установлена`
        });
      } else {
        // Для компонентов находим все связанные компоненты из того же figmaComponentList
        let relatedComponents: (ComponentSetNode | ComponentNode)[] = [component];

        if (mapping && mapping.figmaComponentList.length > 1) {
          // Ищем все компоненты из этого списка на текущей странице
          relatedComponents = findRelatedComponents(mapping.figmaComponentList);
        }

        // Обновляем все связанные компоненты
        for (const relatedComponent of relatedComponents) {
          // Сохраняем данные в shared plugin data
          setComponentData(relatedComponent, webComponent, msg.version, msg.description);

          // Обновляем описание
          updateComponentDescription(relatedComponent, msg.version);
        }

        // Обновляем версию на странице документации
        updateVersionOnDocumentationPage(webComponent, msg.version, msg.description);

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
      component.setSharedPluginData(PLUGIN_ID, 'figmaComponentVersion', '');
      component.setSharedPluginData(PLUGIN_ID, 'lastModified', '');
      component.setSharedPluginData(PLUGIN_ID, 'author', '');
      component.setSharedPluginData(PLUGIN_ID, 'changeLog', '');
      component.setSharedPluginData(PLUGIN_ID, 'description', '');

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
      figma.closePlugin();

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
