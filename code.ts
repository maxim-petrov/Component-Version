// Figma плагин для управления версиями компонентов
// Позволяет задавать и редактировать версии компонентов в формате semver

const PLUGIN_ID = 'componentVersion';

// Маппинг компонентов Figma на веб-компоненты
const COMPONENT_MAPPING = [
  {
      "webComponent": "Button",
      "iOSComponent": "Button",
      "androidComponent": "Button",
      "figmaWebComponentList": ["Button"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaiOSComponentList": ["Button "],
      "figmaiOSComponentVersion": "1.0.0",
      "figmaAndroidComponentList": ["Button "],
      "figmaAndroidComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=172-114346&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2355-19484&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "Fab",
      "iOSComponent": "Fab",
      "androidComponent": "Fab",
      "figmaWebComponentList": ["FAB"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaiOSComponentList": ["FAB"],
      "figmaiOSComponentVersion": "1.0.0",
      "figmaAndroidComponentList": ["FAB"],
      "figmaAndroidComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=47-48199&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=19761-29126&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "GosuslugiButton",
      "iOSComponent": "GosuslugiButton",
      "androidComponent": "GosuslugiButton",
      "figmaWebComponentList": ["Gosuslugi Button"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaiOSComponentList": ["Gosuslugi Button"],
      "figmaiOSComponentVersion": "1.0.0",
      "figmaAndroidComponentList": ["Gosuslugi Button"],
      "figmaAndroidComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=3826-48938&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2382-15570&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "SbolButton",
      "iOSComponent": "SbolButton",
      "androidComponent": "SbolButton",
      "figmaWebComponentList": ["Sber ID Button"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaiOSComponentList": ["Sber ID Button"],
      "figmaiOSComponentVersion": "1.0.0",
      "figmaAndroidComponentList": ["Sber ID Button"],
      "figmaAndroidComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/ogbKiHJNdlxelIhOAhwc7t/%E2%9A%AB%EF%B8%8F--Web--%E2%80%A2-Components-2.0?node-id=3826-48901&t=zSlkFU20ZI2Es2Hp-11",
      "figmaMobileComponentURL": "https://www.figma.com/design/nYPOnnDhfjf88w8HADEOUh/%E2%9A%AB%EF%B8%8F--Mobile--%E2%80%A2-Components-2.0?node-id=2382-6465&t=VYrhNbTbxQlKDVsd-11"
  },
  {
      "webComponent": "AppStoreBadge",
      "iOSComponent": "AppStoreBadge",
      "androidComponent": "AppStoreBadge",
      "figmaWebComponentList": ["App store badge"],
      "figmaWebComponentVersion": "1.0.0",
      "figmaiOSComponentList": ["App store badge"],
      "figmaiOSComponentVersion": "1.0.0",
      "figmaAndroidComponentList": ["App store badge"],
      "figmaAndroidComponentVersion": "1.0.0",
      "figmaWebComponentURL": "https://www.figma.com/design/4i82h3PFfG54ikPqUqgGwj/%E2%9A%AB%EF%B8%8F--RS--%E2%80%A2-App-Store-Badges?node-id=4001-11108&p=f&t=JgAL8HIWOgFpSDvx-11",
  },    
  {
    "webComponent": "CodeInput",
    "iOSComponent": "CodeInput",
    "androidComponent": "CodeInput",
    "figmaWebComponentList": ["Code input", "Code input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Code input", "Code input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Code input", "Code input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SearchArea",
    "iOSComponent": "SearchArea",
    "androidComponent": "SearchArea",
    "figmaWebComponentList": ["Search area", "Search area inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Search area", "Search area inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Search area", "Search area inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "CurrencyInput",
    "iOSComponent": "CurrencyInput",
    "androidComponent": "CurrencyInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Number Input", "Number Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Number Input", "Number Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DateInput",
    "iOSComponent": "DateInput",
    "androidComponent": "DateInput",
    "figmaWebComponentList": ["DataPicker Input", "DataPicker Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["DataPicker Input", "DataPicker Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["DataPicker Input", "DataPicker Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "FormField",
    "iOSComponent": "FormField",
    "androidComponent": "FormField",
    "figmaWebComponentList": ["Custom Input", "Custom Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Custom Input", "Custom Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Custom Input", "Custom Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Input",
    "iOSComponent": "Input",
    "androidComponent": "Input",
    "figmaWebComponentList": ["Input", "Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Input", "Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Input", "Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MaskedInput",
    "iOSComponent": "MaskedInput",
    "androidComponent": "MaskedInput",
    "figmaWebComponentList": ["Masked Input", "Masked Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Masked Input", "Masked Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Masked Input", "Masked Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "NumberInput",
    "iOSComponent": "NumberInput",
    "androidComponent": "NumberInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Number Input", "Number Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Number Input", "Number Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "PasswordInput",
    "iOSComponent": "PasswordInput",
    "androidComponent": "PasswordInput",
    "figmaWebComponentList": ["Password Input", "Password Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Password Input", "Password Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Password Input", "Password Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "PhoneInput",
    "iOSComponent": "PhoneInput",
    "androidComponent": "PhoneInput",
    "figmaWebComponentList": ["Phone Input", "Phone Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Phone Input", "Phone Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Phone Input", "Phone Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SearchBox",
    "iOSComponent": "SearchBox",
    "androidComponent": "SearchBox",
    "figmaWebComponentList": ["Search box", "Search box Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Search box", "Search box Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Search box", "Search box Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Slider",
    "iOSComponent": "Slider",
    "androidComponent": "Slider",
    "figmaWebComponentList": ["Slider", "Slider Input", "Slider Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Slider", "Slider Input", "Slider Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Slider", "Slider Input", "Slider Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SquareMetersInput",
    "iOSComponent": "SquareMetersInput",
    "androidComponent": "SquareMetersInput",
    "figmaWebComponentList": ["Number Input", "Number Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Number Input", "Number Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Number Input", "Number Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Textarea",
    "iOSComponent": "Textarea",
    "androidComponent": "Textarea",
    "figmaWebComponentList": ["Text area", "Text area Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Text area", "Text area Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Text area", "Text area Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "TimePicker",
    "iOSComponent": "TimePicker",
    "androidComponent": "TimePicker",
    "figmaWebComponentList": ["Time picker", "Time input", "Time input range"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Time picker", "Time input", "Time input range"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Time picker", "Time input", "Time input range"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Checkbox",
    "iOSComponent": "Checkbox",
    "androidComponent": "Checkbox",
    "figmaWebComponentList": ["Checkbox"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Checkbox"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Checkbox"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DatePicker",
    "iOSComponent": "DatePicker",
    "androidComponent": "DatePicker",
    "figmaWebComponentList": ["Datepicker", "DataRange Input", "DataRange Input Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Datepicker", "DataRange Input", "DataRange Input Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Datepicker", "DataRange Input", "DataRange Input Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownButton",
    "iOSComponent": "DropdownButton",
    "androidComponent": "DropdownButton",
    "figmaWebComponentList": ["Dropdown button", "Dropdown button Secondary", "Dropdown button Transparrent"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Dropdown button", "Dropdown button Secondary", "Dropdown button Transparrent"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Dropdown button", "Dropdown button Secondary", "Dropdown button Transparrent"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownMenu",
    "iOSComponent": "DropdownMenu",
    "androidComponent": "DropdownMenu",
    "figmaWebComponentList": [],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": [],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": [],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "DropdownSelect",
    "iOSComponent": "DropdownSelect",
    "androidComponent": "DropdownSelect",
    "figmaWebComponentList": ["Dropdown", "Dropdown Inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Dropdown", "Dropdown Inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Dropdown", "Dropdown Inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "FileUploader",
    "iOSComponent": "FileUploader",
    "androidComponent": "FileUploader",
    "figmaWebComponentList": ["Drop-area", "File icon", "Files card", "Files photo", "Files row"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Drop-area", "File icon", "Files card", "Files photo", "Files row"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Drop-area", "File icon", "Files card", "Files photo", "Files row"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ListBox",
    "iOSComponent": "ListBox",
    "androidComponent": "ListBox",
    "figmaWebComponentList": ["List box", "Multiselect list box"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["List box", "Multiselect list box"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["List box", "Multiselect list box"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ListCell",
    "iOSComponent": "ListCell",
    "androidComponent": "ListCell",
    "figmaWebComponentList": ["ListCell"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["ListCell"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["ListCell"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MultipleButtonSelect",
    "iOSComponent": "MultipleButtonSelect",
    "androidComponent": "MultipleButtonSelect",
    "figmaWebComponentList": ["Select buttons"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Select buttons"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Select buttons"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "MultiSelect",
    "iOSComponent": "MultiSelect",
    "androidComponent": "MultiSelect",
    "figmaWebComponentList": ["MultiSelect v2"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["MultiSelect v2"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["MultiSelect v2"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Radio",
    "iOSComponent": "Radio",
    "androidComponent": "Radio",
    "figmaWebComponentList": ["Radio"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Radio"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Radio"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SingleButtonSelect",
    "iOSComponent": "SingleButtonSelect",
    "androidComponent": "SingleButtonSelect",
    "figmaWebComponentList": ["Segmented control"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Segmented control"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Segmented control"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Switch",
    "iOSComponent": "Switch",
    "androidComponent": "Switch",
    "figmaWebComponentList": ["Switch"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Switch"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Switch"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Breadcrumbs",
    "iOSComponent": "Breadcrumbs",
    "androidComponent": "Breadcrumbs",
    "figmaWebComponentList": ["Breadcrumb"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Breadcrumb"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Breadcrumb"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Link",
    "iOSComponent": "Link",
    "androidComponent": "Link",
    "figmaWebComponentList": ["Link"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Link"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Link"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Pagination",
    "iOSComponent": "Pagination",
    "androidComponent": "Pagination",
    "figmaWebComponentList": ["Pagination"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Pagination"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Pagination"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "ProgressBar",
    "iOSComponent": "ProgressBar",
    "androidComponent": "ProgressBar",
    "figmaWebComponentList": ["ProgressBar v2"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["ProgressBar v2"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["ProgressBar v2"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Stepper",
    "iOSComponent": "Stepper",
    "androidComponent": "Stepper",
    "figmaWebComponentList": ["Horizontal stepper", "Vertical stepper"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Horizontal stepper", "Vertical stepper"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Horizontal stepper", "Vertical stepper"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Table",
    "iOSComponent": "Table",
    "androidComponent": "Table",
    "figmaWebComponentList": ["Table body item", "Table header item", "Table footer item"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Table body item", "Table header item", "Table footer item"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Table body item", "Table header item", "Table footer item"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Tabs",
    "iOSComponent": "Tabs",
    "androidComponent": "Tabs",
    "figmaWebComponentList": ["PrimaryTabsHorizontal", "AlternativeTabsHorizontal"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["PrimaryTabsHorizontal", "AlternativeTabsHorizontal"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["PrimaryTabsHorizontal", "AlternativeTabsHorizontal"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "SideMenu",
    "iOSComponent": "SideMenu",
    "androidComponent": "SideMenu",
    "figmaWebComponentList": ["Menu", "Menu Item (1-4 lvl)", "Menu Item (1-2 lvl)", "Menu item (1-2 lvl)_inverce"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Menu", "Menu Item (1-4 lvl)", "Menu Item (1-2 lvl)", "Menu item (1-2 lvl)_inverce"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Menu", "Menu Item (1-4 lvl)", "Menu Item (1-2 lvl)", "Menu item (1-2 lvl)_inverce"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "NavBar",
    "iOSComponent": "NavBar",
    "androidComponent": "NavBar",
    "figmaWebComponentList": ["Navbar"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Navbar"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Navbar"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Accordion",
    "iOSComponent": "Accordion",
    "androidComponent": "Accordion",
    "figmaWebComponentList": ["Accordion Group v2", "AccordionRow v2"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Accordion Group v2", "AccordionRow v2"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Accordion Group v2", "AccordionRow v2"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Avatar",
    "iOSComponent": "Avatar",
    "androidComponent": "Avatar",
    "figmaWebComponentList": ["Avatar"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Avatar"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Avatar"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Badge",
    "iOSComponent": "Badge",
    "androidComponent": "Badge",
    "figmaWebComponentList": ["Badge", "Tag", "Dots", "Counter", "Tag Counter", "Tag line", "Transparent Badge"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Badge", "Tag", "Dots", "Counter", "Tag Counter", "Tag line", "Transparent Badge"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Badge", "Tag", "Dots", "Counter", "Tag Counter", "Tag line", "Transparent Badge"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Box",
    "iOSComponent": "Box",
    "androidComponent": "Box",
    "figmaWebComponentList": ["Box"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Box"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Box"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Cards",
    "iOSComponent": "Cards",
    "androidComponent": "Cards",
    "figmaWebComponentList": ["Select card", "Navigation card", "Banner", "Info card"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Select card", "Navigation card", "Banner", "Info card"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Select card", "Navigation card", "Banner", "Info card"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Chips",
    "iOSComponent": "Chips",
    "androidComponent": "Chips",
    "figmaWebComponentList": ["Chip group"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Chip group"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Chip group"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Spoiler",
    "iOSComponent": "Spoiler",
    "androidComponent": "Spoiler",
    "figmaWebComponentList": ["Spoiler Web", "Spoiler Inline Web"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Spoiler Web", "Spoiler Inline Web"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Spoiler Web", "Spoiler Inline Web"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Gallery",
    "iOSComponent": "Gallery",
    "androidComponent": "Gallery",
    "figmaWebComponentList": ["ImageGallery_v4", "Gallery Mortgage banner"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["ImageGallery_v4", "Gallery Mortgage banner"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["ImageGallery_v4", "Gallery Mortgage banner"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GalleryAlt",
    "iOSComponent": "GalleryAlt",
    "androidComponent": "GalleryAlt",
    "figmaWebComponentList": [],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": [],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": [],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GallerySlider",
    "iOSComponent": "GallerySlider",
    "androidComponent": "GallerySlider",
    "figmaWebComponentList": ["GallerySlider_v2"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["GallerySlider_v2"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["GallerySlider_v2"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "GalleryView",
    "iOSComponent": "GalleryView",
    "androidComponent": "GalleryView",
    "figmaWebComponentList": ["Gallery view", "Gallery block"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Gallery view", "Gallery block"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Gallery view", "Gallery block"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Alert",
    "iOSComponent": "Alert",
    "androidComponent": "Alert",
    "figmaWebComponentList": ["Alert"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Alert"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Alert"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "BottomSheet",
    "iOSComponent": "BottomSheet",
    "androidComponent": "BottomSheet",
    "figmaWebComponentList": ["Bottom Sheet"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Bottom Sheet"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Bottom Sheet"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "EmptyScreen",
    "iOSComponent": "EmptyScreen",
    "androidComponent": "EmptyScreen",
    "figmaWebComponentList": ["Empty screen (Empty Block)"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Empty screen (Empty Block)"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Empty screen (Empty Block)"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Hint",
    "iOSComponent": "Hint",
    "androidComponent": "Hint",
    "figmaWebComponentList": ["Hint 180px", "Hint 180px_inverse", "Hint 280px", "Hint 280px_inverse", "Hint 380px", "Hint 380px_inverse"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Hint 180px", "Hint 180px_inverse", "Hint 280px", "Hint 280px_inverse", "Hint 380px", "Hint 380px_inverse"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Hint 180px", "Hint 180px_inverse", "Hint 280px", "Hint 280px_inverse", "Hint 380px", "Hint 380px_inverse"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Tooltip",
    "iOSComponent": "Tooltip",
    "androidComponent": "Tooltip",
    "figmaWebComponentList": ["Tooltip"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Tooltip"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Tooltip"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Loader",
    "iOSComponent": "Loader",
    "androidComponent": "Loader",
    "figmaWebComponentList": ["Loader"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Loader"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Loader"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Modal",
    "iOSComponent": "Modal",
    "androidComponent": "Modal",
    "figmaWebComponentList": ["Modal v2"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Modal v2"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Modal v2"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Drawer",
    "iOSComponent": "Drawer",
    "androidComponent": "Drawer",
    "figmaWebComponentList": ["Drawer", "Drawer_Adaptive"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Drawer", "Drawer_Adaptive"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Drawer", "Drawer_Adaptive"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Notification",
    "iOSComponent": "Notification",
    "androidComponent": "Notification",
    "figmaWebComponentList": ["Notification"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Notification"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Notification"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Onboarding",
    "iOSComponent": "Onboarding",
    "androidComponent": "Onboarding",
    "figmaWebComponentList": ["Onboarding card"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Onboarding card"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Onboarding card"],
    "figmaAndroidComponentVersion": "1.0.0"
  },
  {
    "webComponent": "Skeleton",
    "iOSComponent": "Skeleton",
    "androidComponent": "Skeleton",
    "figmaWebComponentList": ["Skeleton"],
    "figmaWebComponentVersion": "1.0.0",
    "figmaiOSComponentList": ["Skeleton"],
    "figmaiOSComponentVersion": "1.0.0",
    "figmaAndroidComponentList": ["Skeleton"],
    "figmaAndroidComponentVersion": "1.0.0"
  }
];

interface ComponentMapping {
  webComponent: string;
  iOSComponent?: string;
  androidComponent?: string;
  figmaWebComponentList: string[];
  figmaWebComponentVersion: string;
  figmaiOSComponentList?: string[];
  figmaiOSComponentVersion?: string;
  figmaAndroidComponentList?: string[];
  figmaAndroidComponentVersion?: string;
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

// Интерфейс для записи в истории изменений
interface ChangeLogEntry {
  figmaWebComponentVersion?: string;
  figmaiOSComponentVersion?: string;
  figmaAndroidComponentVersion?: string;
  timestamp: string;
  author: string;
  description?: string;
}

// Получить данные компонента из shared plugin data
function getComponentData(component: ComponentSetNode | ComponentNode | InstanceNode): {
  webComponent: string | null;
  iOSComponent: string | null;
  androidComponent: string | null;
  figmaComponentVersion: string | null;
  figmaiOSComponentVersion: string | null;
  figmaAndroidComponentVersion: string | null;
  lastModified: string | null;
  changeLog: ChangeLogEntry[];
  iOSchangeLog: ChangeLogEntry[];
  androidChangeLog: ChangeLogEntry[];
  currentDescription: string | null;
  author: string | null;
  figmaWebComponentURL: string | null;
  figmaMobileComponentURL: string | null;
} {
  const webComponent = component.getSharedPluginData(PLUGIN_ID, 'webComponent') || null;
  const iOSComponent = component.getSharedPluginData(PLUGIN_ID, 'iOSComponent') || null;
  const androidComponent = component.getSharedPluginData(PLUGIN_ID, 'androidComponent') || null;
  const figmaComponentVersion = component.getSharedPluginData(PLUGIN_ID, 'figmaWebComponentVersion') || null;
  const figmaiOSComponentVersion = component.getSharedPluginData(PLUGIN_ID, 'figmaiOSComponentVersion') || null;
  const figmaAndroidComponentVersion = component.getSharedPluginData(PLUGIN_ID, 'figmaAndroidComponentVersion') || null;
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

  const iOSchangeLogStr = component.getSharedPluginData(PLUGIN_ID, 'iOSchangeLog') || '[]';
  let iOSchangeLog: ChangeLogEntry[] = [];
  try {
    iOSchangeLog = JSON.parse(iOSchangeLogStr);
  } catch (e) {
    iOSchangeLog = [];
  }

  const androidChangeLogStr = component.getSharedPluginData(PLUGIN_ID, 'androidChangeLog') || '[]';
  let androidChangeLog: ChangeLogEntry[] = [];
  try {
    androidChangeLog = JSON.parse(androidChangeLogStr);
  } catch (e) {
    androidChangeLog = [];
  }

  return {
    webComponent,
    iOSComponent,
    androidComponent,
    figmaComponentVersion,
    figmaiOSComponentVersion,
    figmaAndroidComponentVersion,
    lastModified,
    changeLog,
    iOSchangeLog,
    androidChangeLog,
    currentDescription,
    author,
    figmaWebComponentURL,
    figmaMobileComponentURL
  };
}

// Сохранить данные компонента в shared plugin data
function setComponentData(
  component: ComponentSetNode | ComponentNode | InstanceNode,
  webComponent: string,
  figmaComponentVersion: string,
  description?: string,
  figmaWebComponentURL?: string,
  figmaMobileComponentURL?: string,
  iOSComponent?: string,
  androidComponent?: string,
  figmaiOSComponentVersion?: string,
  figmaAndroidComponentVersion?: string,
  platform?: 'Web' | 'iOS' | 'Android'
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
    const iOSchangeLog = componentData.iOSchangeLog;
    const androidChangeLog = componentData.androidChangeLog;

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
      timestamp: timestamp,
      author: authorName,
    };

    // Устанавливаем правильное поле версии в зависимости от платформы
    if (platform === 'iOS') {
      newEntry.figmaiOSComponentVersion = figmaiOSComponentVersion || figmaComponentVersion;
    } else if (platform === 'Android') {
      newEntry.figmaAndroidComponentVersion = figmaAndroidComponentVersion || figmaComponentVersion;
    } else {
      // Web или не указано
      newEntry.figmaWebComponentVersion = figmaComponentVersion;
    }

    if (description) {
      newEntry.description = description;
    }

    // Добавляем новую запись в соответствующую историю на основе платформы
    if (platform === 'iOS') {
      iOSchangeLog.unshift(newEntry);
    } else if (platform === 'Android') {
      androidChangeLog.unshift(newEntry);
    } else {
      // Web или не указано - используем основной changeLog
      changeLog.unshift(newEntry);
    }

    // Сохраняем данные
    component.setSharedPluginData(PLUGIN_ID, 'webComponent', webComponent);
    component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentVersion', figmaComponentVersion);
    component.setSharedPluginData(PLUGIN_ID, 'lastModified', timestamp);
    component.setSharedPluginData(PLUGIN_ID, 'author', authorName);

    const changeLogStr = JSON.stringify(changeLog);
    component.setSharedPluginData(PLUGIN_ID, 'changeLog', changeLogStr);

    const iOSchangeLogStr = JSON.stringify(iOSchangeLog);
    component.setSharedPluginData(PLUGIN_ID, 'iOSchangeLog', iOSchangeLogStr);

    const androidChangeLogStr = JSON.stringify(androidChangeLog);
    component.setSharedPluginData(PLUGIN_ID, 'androidChangeLog', androidChangeLogStr);

    component.setSharedPluginData(PLUGIN_ID, 'description', description || '');

    // Сохраняем URL'ы компонентов, если они переданы
    if (figmaWebComponentURL) {
      component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentURL', figmaWebComponentURL);
    }
    if (figmaMobileComponentURL) {
      component.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentURL', figmaMobileComponentURL);
    }

    // Сохраняем новые мобильные поля
    if (iOSComponent) {
      component.setSharedPluginData(PLUGIN_ID, 'iOSComponent', iOSComponent);
    }
    if (androidComponent) {
      component.setSharedPluginData(PLUGIN_ID, 'androidComponent', androidComponent);
    }
    if (figmaiOSComponentVersion) {
      component.setSharedPluginData(PLUGIN_ID, 'figmaiOSComponentVersion', figmaiOSComponentVersion);
    }
    if (figmaAndroidComponentVersion) {
      component.setSharedPluginData(PLUGIN_ID, 'figmaAndroidComponentVersion', figmaAndroidComponentVersion);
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
async function updateVersionOnDocumentationPage(
  webComponentName: string,
  version: string,
  description?: string,
  mapping?: ComponentMapping | null
): Promise<void> {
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

      // Создаём новую запись в changelog (документация всегда для Web)
      const newEntry: ChangeLogEntry = {
        figmaWebComponentVersion: version,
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
          instance.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentVersion', version);
          instance.setSharedPluginData(PLUGIN_ID, 'webComponent', webComponentName);
          instance.setSharedPluginData(PLUGIN_ID, 'description', description || '');
          instance.setSharedPluginData(PLUGIN_ID, 'author', authorName);
          instance.setSharedPluginData(PLUGIN_ID, 'lastModified', timestamp);
          instance.setSharedPluginData(PLUGIN_ID, 'changeLog', changeLogStr);

          // Сохраняем мобильные поля если mapping передан
          if (mapping) {
            if (mapping.iOSComponent) {
              instance.setSharedPluginData(PLUGIN_ID, 'iOSComponent', mapping.iOSComponent);
            }
            if (mapping.androidComponent) {
              instance.setSharedPluginData(PLUGIN_ID, 'androidComponent', mapping.androidComponent);
            }
            if (mapping.figmaiOSComponentVersion) {
              instance.setSharedPluginData(PLUGIN_ID, 'figmaiOSComponentVersion', mapping.figmaiOSComponentVersion);
            }
            if (mapping.figmaAndroidComponentVersion) {
              instance.setSharedPluginData(PLUGIN_ID, 'figmaAndroidComponentVersion', mapping.figmaAndroidComponentVersion);
            }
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

    // Определяем текущую платформу по ID страницы
    const currentPageId = figma.currentPage.id;
    const isMobilePage = currentPageId === '33218:26629';
    const currentPlatform = isMobilePage ? 'iOS' : 'Web';

    // Выбираем версию в зависимости от платформы
    const platformVersion = isMobilePage
      ? (componentData.figmaiOSComponentVersion || mapping?.figmaiOSComponentVersion || null)
      : (componentData.figmaComponentVersion || mapping?.figmaWebComponentVersion || null);

    // Выбираем changelog в зависимости от платформы
    const platformChangeLog = isMobilePage
      ? componentData.iOSchangeLog
      : componentData.changeLog;

    figma.ui.postMessage({
      type: 'init',
      componentName: component.name,
      webComponent: componentData.webComponent || mapping?.webComponent || null,
      iOSComponent: componentData.iOSComponent || mapping?.iOSComponent || null,
      androidComponent: componentData.androidComponent || mapping?.androidComponent || null,
      figmaComponentVersion: platformVersion,
      currentDescription: componentData.currentDescription || '',
      hasChangeLog: platformChangeLog.length > 0,
      canClear: canClear,
      currentPlatform: currentPlatform,
      isMobilePage: isMobilePage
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

    // Определяем текущую платформу
    const currentPageId = figma.currentPage.id;
    const isMobilePage = currentPageId === '33218:26629';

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
        // Получаем текущие данные компонента
        const currentData = getComponentData(component);

        // Определяем, какие версии сохранять
        const webVersion = isMobilePage ? currentData.figmaComponentVersion : msg.version;
        const iOSVersion = isMobilePage ? msg.version : (mapping?.figmaiOSComponentVersion || currentData.figmaiOSComponentVersion);

        // Сохраняем данные в shared plugin data
        const platformName = isMobilePage ? 'iOS' : 'Web';
        setComponentData(
          component,
          webComponent,
          webVersion || msg.version,
          msg.description,
          mapping?.figmaWebComponentURL,
          mapping?.figmaMobileComponentURL,
          mapping?.iOSComponent,
          mapping?.androidComponent,
          iOSVersion || undefined,
          mapping?.figmaAndroidComponentVersion || currentData.figmaAndroidComponentVersion || undefined,
          platformName as 'Web' | 'iOS' | 'Android'
        );

        figma.notify(`Версия ${msg.version} (${platformName}) установлена для инстанса "${component.name}"`);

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
        const platformName = isMobilePage ? 'iOS' : 'Web';
        for (const relatedComponent of relatedComponents) {
          // Получаем текущие данные компонента
          const currentData = getComponentData(relatedComponent);

          // Определяем, какие версии сохранять
          const webVersion = isMobilePage ? currentData.figmaComponentVersion : msg.version;
          const iOSVersion = isMobilePage ? msg.version : (mapping?.figmaiOSComponentVersion || currentData.figmaiOSComponentVersion);

          // Сохраняем данные в shared plugin data
          setComponentData(
            relatedComponent,
            webComponent,
            webVersion || msg.version,
            msg.description,
            mapping?.figmaWebComponentURL,
            mapping?.figmaMobileComponentURL,
            mapping?.iOSComponent,
            mapping?.androidComponent,
            iOSVersion || undefined,
            mapping?.figmaAndroidComponentVersion || currentData.figmaAndroidComponentVersion || undefined,
            platformName as 'Web' | 'iOS' | 'Android'
          );

          // Обновляем описание
          updateComponentDescription(relatedComponent, msg.version);
        }

        // Обновляем версию на странице документации
        await updateVersionOnDocumentationPage(webComponent, msg.version, msg.description, mapping);

        // Показываем уведомление с количеством обновлённых компонентов
        if (relatedComponents.length > 1) {
          figma.notify(`Версия ${msg.version} (${platformName}) установлена для ${relatedComponents.length} компонентов`);
        } else {
          figma.notify(`Версия ${msg.version} (${platformName}) установлена для компонента "${component.name}"`);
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

      // Определяем текущую платформу
      const currentPageId = figma.currentPage.id;
      const isMobilePage = currentPageId === '33218:26629';

      // Выбираем changelog в зависимости от платформы
      const platformChangeLog = isMobilePage
        ? componentData.iOSchangeLog
        : componentData.changeLog;

      figma.ui.postMessage({
        type: 'change-log',
        changeLog: platformChangeLog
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
      component.setSharedPluginData(PLUGIN_ID, 'iOSchangeLog', '');
      component.setSharedPluginData(PLUGIN_ID, 'androidChangeLog', '');
      component.setSharedPluginData(PLUGIN_ID, 'description', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaWebComponentURL', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaMobileComponentURL', '');

      // Очищаем новые мобильные поля
      component.setSharedPluginData(PLUGIN_ID, 'iOSComponent', '');
      component.setSharedPluginData(PLUGIN_ID, 'androidComponent', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaiOSComponentVersion', '');
      component.setSharedPluginData(PLUGIN_ID, 'figmaAndroidComponentVersion', '');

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
