# Component Version Plugin

Простой Figma плагин для управления версиями компонентов в формате semver.

## Возможности

- Установка и редактирование версий для Component Set
- Валидация формата semver (например: 1.0.0, 2.1.3-beta.1)
- Сохранение версии в shared plugin data компонента
- Доступ к версии через REST API Figma (поле componentVersion)
- Простой и интуитивный интерфейс

## Использование

1. Выберите Component Set в Figma
2. Запустите плагин
3. Введите версию в формате semver
4. Нажмите "Установить версию"

Версия будет сохранена в shared plugin data и будет доступна через REST API.

## Разработка

Для компиляции TypeScript в JavaScript:

```bash
npm run build
```

Для непрерывной компиляции во время разработки:

```bash
npm run watch
```

## Установка в Figma

1. Откройте Figma Desktop
2. Перейдите в Plugins > Development > New Plugin
3. Выберите "Link existing plugin"
4. Укажите путь к файлу `manifest.json` из этой директории

## Структура проекта

- `code.ts` - основной код плагина (TypeScript)
- `code.js` - скомпилированный JavaScript код
- `ui.html` - интерфейс плагина
- `manifest.json` - манифест плагина
- `package.json` - зависимости и скрипты

## API

Версия сохраняется в shared plugin data с ключом `componentVersion` и будет доступна:
- В REST API Figma в поле `componentVersion` для компонента и его инстансов
- Через `getSharedPluginData('componentVersion', 'componentVersion')` в других плагинах