// Figma плагин для управления версиями компонентов
// Позволяет задавать и редактировать версии компонентов в формате semver

const PLUGIN_ID = 'componentVersion';

// Функция валидации semver
function isValidSemver(version: string): boolean {
  const semverRegex = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
  return semverRegex.test(version);
}

// Получить версию из shared plugin data
function getComponentVersion(componentSet: ComponentSetNode): string | null {
  return componentSet.getSharedPluginData(PLUGIN_ID, 'version') || null;
}

// Сохранить версию в shared plugin data
function setComponentVersion(componentSet: ComponentSetNode, version: string): void {
  componentSet.setSharedPluginData(PLUGIN_ID, 'version', version);
}

// Обновить описание компонента с версией
function updateComponentDescription(componentSet: ComponentSetNode, version: string): void {
  const currentDescription = componentSet.description || '';
  
  // Удаляем старую версию из описания (если есть)
  const versionPattern = /\s*v?\d+\.\d+\.\d+(?:-[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?(?:\+[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*)?$/;
  const descriptionWithoutVersion = currentDescription.replace(versionPattern, '').trim();
  
  // Добавляем новую версию
  const newDescription = descriptionWithoutVersion 
    ? `${descriptionWithoutVersion} v${version}`
    : `v${version}`;
    
  componentSet.description = newDescription;
}

// Проверяем выбранный элемент
function checkSelection(): ComponentSetNode | null {
  const selection = figma.currentPage.selection;
  
  if (selection.length !== 1) {
    figma.notify('Выберите один компонент сет (component set)');
    return null;
  }
  
  const selectedNode = selection[0];
  if (selectedNode.type !== 'COMPONENT_SET') {
    figma.notify('Выбранный элемент должен быть компонент сетом (component set)');
    return null;
  }
  
  return selectedNode as ComponentSetNode;
}

// Показываем UI
figma.showUI(__html__, { width: 320, height: 200 });

// Инициализация
const componentSet = checkSelection();
if (componentSet) {
  const currentVersion = getComponentVersion(componentSet);
  figma.ui.postMessage({
    type: 'init',
    componentName: componentSet.name,
    currentVersion: currentVersion
  });
} else {
  figma.ui.postMessage({
    type: 'error',
    message: 'Не выбран компонент сет'
  });
}

// Обработка сообщений от UI
figma.ui.onmessage = (msg: {type: string, version?: string}) => {
  if (msg.type === 'set-version' && msg.version) {
    const componentSet = checkSelection();
    if (!componentSet) return;
    
    // Валидация semver
    if (!isValidSemver(msg.version)) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Неверный формат версии. Используйте semver (например: 1.0.0)'
      });
      return;
    }
    
    try {
      // Сохраняем версию в shared plugin data
      setComponentVersion(componentSet, msg.version);
      
      // Обновляем описание
      updateComponentDescription(componentSet, msg.version);
      
      figma.notify(`Версия ${msg.version} установлена для компонента "${componentSet.name}"`);
      figma.ui.postMessage({
        type: 'success',
        message: `Версия ${msg.version} успешно установлена`
      });
      
    } catch (error) {
      figma.ui.postMessage({
        type: 'error',
        message: 'Ошибка при сохранении версии'
      });
    }
  }
  
  if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};
