// Component Version Plugin
// Позволяет задавать и редактировать версии компонентов в формате semver

const PLUGIN_DATA_KEY = 'componentVersion';

// Функция валидации semver
function isValidSemver(version: string): boolean {
  const semverRegex = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*|[0-9a-zA-Z-]*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*|[0-9a-zA-Z-]*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
  return semverRegex.test(version);
}

// Получение текущей версии компонента
function getCurrentVersion(node: ComponentSetNode): string | null {
  return node.getSharedPluginData('componentVersion', PLUGIN_DATA_KEY) || null;
}

// Сохранение версии компонента
function setComponentVersion(node: ComponentSetNode, version: string): void {
  node.setSharedPluginData('componentVersion', PLUGIN_DATA_KEY, version);
}

// Проверка выбранного узла
function checkSelection(): ComponentSetNode | null {
  if (figma.currentPage.selection.length !== 1) {
    return null;
  }
  
  const selected = figma.currentPage.selection[0];
  if (selected.type !== 'COMPONENT_SET') {
    return null;
  }
  
  return selected as ComponentSetNode;
}

// Показываем UI
figma.showUI(__html__, { width: 300, height: 200 });

// Проверяем выбранный компонент при запуске
const selectedComponentSet = checkSelection();
if (!selectedComponentSet) {
  figma.ui.postMessage({ 
    type: 'error', 
    message: 'Пожалуйста, выберите Component Set для установки версии' 
  });
} else {
  const currentVersion = getCurrentVersion(selectedComponentSet);
  figma.ui.postMessage({ 
    type: 'init', 
    currentVersion: currentVersion,
    componentName: selectedComponentSet.name
  });
}

// Обработка сообщений от UI
figma.ui.onmessage = (msg: { type: string; version?: string }) => {
  if (msg.type === 'set-version') {
    const componentSet = checkSelection();
    
    if (!componentSet) {
      figma.ui.postMessage({ 
        type: 'error', 
        message: 'Component Set не выбран' 
      });
      return;
    }

    if (!msg.version) {
      figma.ui.postMessage({ 
        type: 'error', 
        message: 'Версия не указана' 
      });
      return;
    }

    if (!isValidSemver(msg.version)) {
      figma.ui.postMessage({ 
        type: 'error', 
        message: 'Неверный формат версии. Используйте формат semver (например: 1.0.0)' 
      });
      return;
    }

    setComponentVersion(componentSet, msg.version);
    
    figma.ui.postMessage({ 
      type: 'success', 
      message: `Версия ${msg.version} успешно установлена для компонента "${componentSet.name}"` 
    });
  }

  if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};
