const metadata = msg.payload;

if (!metadata) {
    node.error("Metadata отсутствуют");
    return null;
}
const styles = {

    container: {

        application: {
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100vh"
        },

        header: {
            height: "60px",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            borderBottom: "1px solid #ddd"
        },

        sidebar: {
            width: "220px",
            padding: "16px",
            borderRight: "1px solid #ddd"
        },

        content: {
            flex: "1",
            padding: "24px",
            overflow: "auto"
        },

        card: {
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "16px"
        }
    },

    row: {

        layout: {
            display: "flex",
            flex: "1"
        },

        header: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
        },

        cards: {
            display: "flex",
            gap: "16px"
        }
    },

    text: {

        title: {
            fontSize: "20px",
            fontWeight: "600"
        },

        subtitle: {
            fontSize: "13px",
            color: "#666"
        }
    },

    button: {

        navigation: {
            width: "100%",
            padding: "10px 12px",
            textAlign: "left"
        }
    }
}


function getStyle(component, variant) {

    if (!component || !variant) {
        return {};
    }

    return styles[component]?.[variant] || {};
}

const {
    entityType,
    properties = [],
    ui = []
} = metadata;


// ============================================
// 1. Поиск свойства
// ============================================

function getProperty(propertyId) {
    return properties.find(
        property => property.id === propertyId
    );
}


// ============================================
// 2. Поиск UI-элементов
// ============================================

function getChildren(parentId) {

    return ui
        .filter(item => item.parentId === parentId)
        .sort((a, b) => {
            return (a.order || 0) - (b.order || 0);
        });
}


// ============================================
// 3. Получение значения свойства
// ============================================


function getValue(item, property) {
    // Если статическое значение задано напрямую в структуре UI
    if (item.value !== undefined) {
        return item.value;
    }

    // Если элемент привязан к свойству (например, к icon или name)
    if (property && msg.data) {
        // Берем реальное значение из объекта данных (например, msg.data["icon"] -> "🌡️")
        if (msg.data[property.name] !== undefined) {
            return msg.data[property.name];
        }
    }

    // Резервный вариант, если данных устройства ещё нет в msg.data
    if (property) {
        return `{{${property.name}}}`;
    }

    return undefined;
}



// ============================================
// 4. Создание UI элемента
// ============================================

function createElement(item) {

    const property = item.propertyId
        ? getProperty(item.propertyId)
        : null;

    const element = {
        type: item.component
    };


    // ----------------------------------------
    // Property
    // ----------------------------------------

    if (property) {

        element.property = property.name;

        element.label = property.title;

        element.text = property.text;

        if (property.unit) {
            element.unit = property.unit;
        }
    }


    // ----------------------------------------
    // Value
    // ----------------------------------------

    const value = getValue(item, property);

    if (value !== undefined) {
        element.value = value;
    }


    // ----------------------------------------
    // Style
    // ----------------------------------------

    if (item.style) {
        element.style = getStyle(item.component, item.style);
    }


    // ----------------------------------------
    // Status
    // ----------------------------------------

    if (item.component === "status") {

        element.states = {
            online: {
                text: "В сети",
                icon: "●",
                color: "green"
            },

            offline: {
                text: "Не в сети",
                icon: "●",
                color: "gray"
            },

            warning: {
                text: "Предупреждение",
                icon: "●",
                color: "orange"
            },

            error: {
                text: "Ошибка",
                icon: "●",
                color: "red"
            }
        };
    }


    // ----------------------------------------
    // Children
    // ----------------------------------------

    const children = getChildren(item.id);

    if (children.length > 0) {

        element.children = children
            .map(createElement)
            .filter(Boolean);
    }


    return element;
}


// ============================================
// 5. Находим корневые элементы
// ============================================

const roots = getChildren(null);

if (roots.length === 0) {
    node.error("Корневой UI элемент не найден");
    return null;
}


// ============================================
// 6. Формируем UI
// ============================================

const root = createElement(roots[0]);


// ============================================
// 7. Результат
// ============================================

msg.payload = {
    entityType: entityType,

    ui: root,

    data: msg.data || {}
};

return msg;