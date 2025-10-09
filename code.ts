// Figma плагин для управления версиями компонентов
// Позволяет задавать и редактировать версии компонентов в формате semver

const PLUGIN_ID = 'componentVersion';

// Маппинг компонентов Figma на веб-компоненты
const COMPONENT_MAPPING = [
  {
    "webComponent": "Button",
    "webComponentVersion": "19.4.2",
    "figmaComponentList": ["Button"],
    "figmaComponentVersion": "19.4.2"
  },
  {
    "webComponent": "Fab",
    "webComponentVersion": "5.0.5",
    "figmaComponentList": ["FAB"],
    "figmaComponentVersion": "5.0.5"
  },
  {
    "webComponent": "GosuslugiButton",
    "webComponentVersion": "11.0.3",
    "figmaComponentList": ["Gosuslugi Button"],
    "figmaComponentVersion": "11.0.3"
  },
  {
    "webComponent": "SbolButton",
    "webComponentVersion": "18.1.2",
    "figmaComponentList": ["Sber ID Button"],
    "figmaComponentVersion": "18.1.2"
  },
  {
    "webComponent": "AppStoreBadge",
    "webComponentVersion": "0.0.2",
    "figmaComponentList": ["App store badge"],
    "figmaComponentVersion": "0.0.2"
  },
  {
    "webComponent": "CodeInput",
    "webComponentVersion": "10.0.4",
    "figmaComponentList": ["Code input", "Code input Inverse"],
    "figmaComponentVersion": "10.0.4"
  },
  {
    "webComponent": "SearchArea",
    "webComponentVersion": "1.0.7",
    "figmaComponentList": ["Search area", "Search area inverse"],
    "figmaComponentVersion": "1.0.7"
  },
  {
    "webComponent": "CurrencyInput",
    "webComponentVersion": "10.0.2",
    "figmaComponentList": ["Number Input", "Number Input Inverse"],
    "figmaComponentVersion": "10.0.2"
  },
  {
    "webComponent": "DateInput",
    "webComponentVersion": "8.0.4",
    "figmaComponentList": ["DataPicker Input", "DataPicker Input Inverse"],
    "figmaComponentVersion": "8.0.4"
  },
  {
    "webComponent": "FormField",
    "webComponentVersion": "9.0.0",
    "figmaComponentList": ["Custom Input", "Custom Input Inverse"],
    "figmaComponentVersion": "9.0.0"
  },
  {
    "webComponent": "Input",
    "webComponentVersion": "13.1.1",
    "figmaComponentList": ["Input", "Input Inverse"],
    "figmaComponentVersion": "13.1.1"
  },
  {
    "webComponent": "MaskedInput",
    "webComponentVersion": "15.0.2",
    "figmaComponentList": ["Masked Input", "Masked Input Inverse"],
    "figmaComponentVersion": "15.0.2"
  },
  {
    "webComponent": "NumberInput",
    "webComponentVersion": "12.0.3",
    "figmaComponentList": ["Number Input", "Number Input Inverse"],
    "figmaComponentVersion": "12.0.3"
  },
  {
    "webComponent": "PasswordInput",
    "webComponentVersion": "8.0.3",
    "figmaComponentList": ["Password Input", "Password Input Inverse"],
    "figmaComponentVersion": "8.0.3"
  },
  {
    "webComponent": "PhoneInput",
    "webComponentVersion": "10.0.2",
    "figmaComponentList": ["Phone Input", "Phone Input Inverse"],
    "figmaComponentVersion": "10.0.2"
  },
  {
    "webComponent": "SearchBox",
    "webComponentVersion": "20.0.7",
    "figmaComponentList": ["Search box", "Search box Inverse"],
    "figmaComponentVersion": "20.0.7"
  },
  {
    "webComponent": "Slider",
    "webComponentVersion": "12.0.6",
    "figmaComponentList": ["Slider", "Slider Input", "Slider Input Inverse"],
    "figmaComponentVersion": "12.0.6"
  },
  {
    "webComponent": "SquareMetersInput",
    "webComponentVersion": "8.0.1",
    "figmaComponentList": ["Number Input", "Number Input Inverse"],
    "figmaComponentVersion": "8.0.1"
  },
  {
    "webComponent": "Textarea",
    "webComponentVersion": "12.0.9",
    "figmaComponentList": ["Text area", "Text area Inverse"],
    "figmaComponentVersion": "12.0.9"
  },
  {
    "webComponent": "TimePicker",
    "webComponentVersion": "7.0.4",
    "figmaComponentList": ["Time picker", "Time input", "Time input range"],
    "figmaComponentVersion": "7.0.4"
  },
  {
    "webComponent": "Checkbox",
    "webComponentVersion": "11.0.4",
    "figmaComponentList": ["Checkbox"],
    "figmaComponentVersion": "11.0.4"
  },
  {
    "webComponent": "DatePicker",
    "webComponentVersion": "18.0.5",
    "figmaComponentList": ["Datepicker", "DataRange Input", "DataRange Input Inverse"],
    "figmaComponentVersion": "18.0.5"
  },
  {
    "webComponent": "DropdownButton",
    "webComponentVersion": "11.0.5",
    "figmaComponentList": ["Dropdown button", "Dropdown button Secondary", "Dropdown button Transparrent"],
    "figmaComponentVersion": "11.0.5"
  },
  {
    "webComponent": "DropdownMenu",
    "webComponentVersion": "3.1.1",
    "figmaComponentList": [],
    "figmaComponentVersion": "3.1.1"
  },
  {
    "webComponent": "DropdownSelect",
    "webComponentVersion": "15.1.2",
    "figmaComponentList": ["Dropdown", "Dropdown Inverse"],
    "figmaComponentVersion": "15.1.2"
  },
  {
    "webComponent": "FileUploader",
    "webComponentVersion": "18.0.4",
    "figmaComponentList": ["Drop-area", "File icon", "Files card", "Files photo", "Files row"],
    "figmaComponentVersion": "18.0.4"
  },
  {
    "webComponent": "ListBox",
    "webComponentVersion": "16.2.0",
    "figmaComponentList": ["List box", "Multiselect list box"],
    "figmaComponentVersion": "16.2.0"
  },
  {
    "webComponent": "ListCell",
    "webComponentVersion": "4.0.1",
    "figmaComponentList": ["ListCell"],
    "figmaComponentVersion": "4.0.1"
  },
  {
    "webComponent": "MultipleButtonSelect",
    "webComponentVersion": "14.1.1",
    "figmaComponentList": ["Select buttons"],
    "figmaComponentVersion": "14.1.1"
  },
  {
    "webComponent": "MultiSelect",
    "webComponentVersion": "19.1.4",
    "figmaComponentList": ["MultiSelect v2"],
    "figmaComponentVersion": "19.1.4"
  },
  {
    "webComponent": "Radio",
    "webComponentVersion": "12.1.4",
    "figmaComponentList": ["Radio"],
    "figmaComponentVersion": "12.1.4"
  },
  {
    "webComponent": "SingleButtonSelect",
    "webComponentVersion": "11.1.3",
    "figmaComponentList": ["Segmented control"],
    "figmaComponentVersion": "11.1.3"
  },
  {
    "webComponent": "Switch",
    "webComponentVersion": "11.1.4",
    "figmaComponentList": ["Switch"],
    "figmaComponentVersion": "11.1.4"
  },
  {
    "webComponent": "Breadcrumbs",
    "webComponentVersion": "1.1.0",
    "figmaComponentList": ["Breadcrumb"],
    "figmaComponentVersion": "1.1.0"
  },
  {
    "webComponent": "Link",
    "webComponentVersion": "13.1.0",
    "figmaComponentList": ["Link"],
    "figmaComponentVersion": "13.1.0"
  },
  {
    "webComponent": "Pagination",
    "webComponentVersion": "4.1.0",
    "figmaComponentList": ["Pagination"],
    "figmaComponentVersion": "4.1.0"
  },
  {
    "webComponent": "ProgressBar",
    "webComponentVersion": "8.0.3",
    "figmaComponentList": ["ProgressBar v2"],
    "figmaComponentVersion": "8.0.3"
  },
  {
    "webComponent": "Stepper",
    "webComponentVersion": "12.0.2",
    "figmaComponentList": ["Horizontal stepper", "Vertical stepper"],
    "figmaComponentVersion": "12.0.2"
  },
  {
    "webComponent": "Table",
    "webComponentVersion": "1.2.1",
    "figmaComponentList": ["Table body item", "Table header item", "Table footer item"],
    "figmaComponentVersion": "1.2.1"
  },
  {
    "webComponent": "Tabs",
    "webComponentVersion": "16.1.0",
    "figmaComponentList": ["PrimaryTabsHorizontal", "AlternativeTabsHorizontal"],
    "figmaComponentVersion": "16.1.0"
  },
  {
    "webComponent": "SideMenu",
    "webComponentVersion": "2.0.4",
    "figmaComponentList": ["Menu", "Menu Item (1-4 lvl)", "Menu Item (1-2 lvl)", "Menu item (1-2 lvl)_inverce"],
    "figmaComponentVersion": "2.0.4"
  },
  {
    "webComponent": "NavBar",
    "webComponentVersion": "1.0.4",
    "figmaComponentList": ["Navbar"],
    "figmaComponentVersion": "1.0.4"
  },
  {
    "webComponent": "Accordion",
    "webComponentVersion": "14.0.0",
    "figmaComponentList": ["Accordion Group v2", "AccordionRow v2"],
    "figmaComponentVersion": "14.0.0"
  },
  {
    "webComponent": "Avatar",
    "webComponentVersion": "2.0.5",
    "figmaComponentList": ["Avatar"],
    "figmaComponentVersion": "2.0.5"
  },
  {
    "webComponent": "Badge",
    "webComponentVersion": "17.0.1",
    "figmaComponentList": ["Badge", "Tag", "Dots", "Counter", "Tag Counter", "Tag line", "Transparent Badge"],
    "figmaComponentVersion": "17.0.1"
  },
  {
    "webComponent": "Box",
    "webComponentVersion": "8.0.2",
    "figmaComponentList": ["Box"],
    "figmaComponentVersion": "8.0.2"
  },
  {
    "webComponent": "Cards",
    "webComponentVersion": "1.1.0",
    "figmaComponentList": ["Select card", "Navigation card", "Banner", "Info card"],
    "figmaComponentVersion": "1.1.0"
  },
  {
    "webComponent": "Chips",
    "webComponentVersion": "2.0.3",
    "figmaComponentList": ["Chip group"],
    "figmaComponentVersion": "2.0.3"
  },
  {
    "webComponent": "Spoiler",
    "webComponentVersion": "14.0.0",
    "figmaComponentList": ["Spoiler Web", "Spoiler Inline Web"],
    "figmaComponentVersion": "14.0.0"
  },
  {
    "webComponent": "Gallery",
    "webComponentVersion": "21.2.0",
    "figmaComponentList": ["ImageGallery_v4", "Gallery Mortgage banner"],
    "figmaComponentVersion": "21.2.0"
  },
  {
    "webComponent": "GalleryAlt",
    "webComponentVersion": "4.2.0",
    "figmaComponentList": [],
    "figmaComponentVersion": "4.2.0"
  },
  {
    "webComponent": "GallerySlider",
    "webComponentVersion": "13.1.1",
    "figmaComponentList": ["GallerySlider_v2"],
    "figmaComponentVersion": "13.1.1"
  },
  {
    "webComponent": "GalleryView",
    "webComponentVersion": "11.0.5",
    "figmaComponentList": ["Gallery view", "Gallery block"],
    "figmaComponentVersion": "11.0.5"
  },
  {
    "webComponent": "Alert",
    "webComponentVersion": "12.0.0",
    "figmaComponentList": ["Alert"],
    "figmaComponentVersion": "12.0.0"
  },
  {
    "webComponent": "BottomSheet",
    "webComponentVersion": "9.0.7",
    "figmaComponentList": ["Bottom Sheet"],
    "figmaComponentVersion": "9.0.7"
  },
  {
    "webComponent": "EmptyScreen",
    "webComponentVersion": "8.0.3",
    "figmaComponentList": ["Empty screen (Empty Block)"],
    "figmaComponentVersion": "8.0.3"
  },
  {
    "webComponent": "Hint",
    "webComponentVersion": "9.2.0",
    "figmaComponentList": ["Hint 180px", "Hint 180px_inverse", "Hint 280px", "Hint 280px_inverse", "Hint 380px", "Hint 380px_inverse"],
    "figmaComponentVersion": "9.2.0"
  },
  {
    "webComponent": "Tooltip",
    "webComponentVersion": "14.0.2",
    "figmaComponentList": ["Tooltip"],
    "figmaComponentVersion": "14.0.2"
  },
  {
    "webComponent": "Loader",
    "webComponentVersion": "9.0.1",
    "figmaComponentList": ["Loader"],
    "figmaComponentVersion": "9.0.1"
  },
  {
    "webComponent": "Modal",
    "webComponentVersion": "20.2.4",
    "figmaComponentList": ["Modal v2"],
    "figmaComponentVersion": "20.2.4"
  },
  {
    "webComponent": "Drawer",
    "webComponentVersion": "0.0.4",
    "figmaComponentList": ["Drawer", "Drawer_Adaptive"],
    "figmaComponentVersion": "0.0.4"
  },
  {
    "webComponent": "Notification",
    "webComponentVersion": "7.1.0",
    "figmaComponentList": ["Notification"],
    "figmaComponentVersion": "7.1.0"
  },
  {
    "webComponent": "Onboarding",
    "webComponentVersion": "7.0.6",
    "figmaComponentList": ["Onboarding card"],
    "figmaComponentVersion": "7.0.6"
  },
  {
    "webComponent": "Skeleton",
    "webComponentVersion": "3.1.1",
    "figmaComponentList": ["Skeleton"],
    "figmaComponentVersion": "3.1.1"
  }
];

interface ComponentMapping {
  webComponent: string;
  webComponentVersion: string;
  figmaComponentList: string[];
  figmaComponentVersion: string;
}

// Найти соответствующий webComponent по имени компонента Figma
function findWebComponent(figmaComponentName: string): ComponentMapping | null {
  return COMPONENT_MAPPING.find(mapping =>
    mapping.figmaComponentList.some(name =>
      figmaComponentName.includes(name) || name.includes(figmaComponentName)
    )
  ) || null;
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
function getComponentData(component: ComponentSetNode | ComponentNode): {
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
  component: ComponentSetNode | ComponentNode,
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
function updateComponentDescription(component: ComponentSetNode | ComponentNode, version: string): void {
  const currentDescription = component.description || '';

  // Удаляем старую версию из описания (если есть)
  const versionPattern = /\s*v?\d+\.\d+\.\d+(?:-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?(?:\+[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?$/;
  const descriptionWithoutVersion = currentDescription.replace(versionPattern, '').trim();

  // Добавляем новую версию
  const newDescription = descriptionWithoutVersion
    ? `${descriptionWithoutVersion} v${version}`
    : `v${version}`;

  component.description = newDescription;
}

// Проверяем выбранный элемент
function checkSelection(): ComponentSetNode | ComponentNode | null {
  const selection = figma.currentPage.selection;

  if (selection.length !== 1) {
    figma.notify('Выберите один компонент или компонент сет');
    return null;
  }

  const selectedNode = selection[0];
  if (selectedNode.type !== 'COMPONENT_SET' && selectedNode.type !== 'COMPONENT') {
    figma.notify('Выбранный элемент должен быть компонентом или компонент сетом');
    return null;
  }

  return selectedNode as ComponentSetNode | ComponentNode;
}

// Показываем UI
figma.showUI(__html__, { width: 320, height: 520 });

// Инициализация
const component = checkSelection();
if (component) {
  const componentData = getComponentData(component);
  const mapping = findWebComponent(component.name);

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
    message: 'Не выбран компонент или компонент сет'
  });
}

// Обработка сообщений от UI
figma.ui.onmessage = (msg: {type: string, version?: string, webComponent?: string, description?: string}) => {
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

    // Получаем webComponent
    const mapping = findWebComponent(component.name);
    const webComponent = msg.webComponent || mapping?.webComponent;

    if (!webComponent) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Не удалось определить webComponent для данного компонента'
      });
      return;
    }

    try {
      // Сохраняем данные в shared plugin data
      setComponentData(component, webComponent, msg.version, msg.description);

      // Обновляем описание
      updateComponentDescription(component, msg.version);

      // Получаем автора для уведомления
      const currentUser = figma.currentUser;
      const authorInfo = currentUser?.name ? ` (автор: ${currentUser.name})` : '';

      figma.notify(`Версия ${msg.version} установлена для компонента "${component.name}" (${webComponent})${authorInfo}`);
      figma.ui.postMessage({
        type: 'success',
        message: `Версия ${msg.version} успешно установлена`
      });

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

      // Удаляем версию из описания
      const currentDescription = component.description || '';
      const versionPattern = /\s*v?\d+\.\d+\.\d+(?:-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?(?:\+[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?$/;
      const descriptionWithoutVersion = currentDescription.replace(versionPattern, '').trim();
      component.description = descriptionWithoutVersion;

      figma.notify(`Данные версии очищены для компонента "${component.name}"`);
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
