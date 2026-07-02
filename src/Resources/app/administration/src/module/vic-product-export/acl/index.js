// Declara los privilegios disponibles para este módulo en la pantalla
// Configuración > Usuarios y permisos > Roles. Al marcar "Viewer" para
// "Product Export" se conceden los privilegios de lectura que el
// exportador necesita sobre producto y sus relaciones.
Shopware.Service('privileges').addPrivilegeMappingEntry({
    category: 'permissions',
    parent: 'catalogues',
    key: 'vic_product_export',
    roles: {
        viewer: {
            privileges: [
                'product:read',
                'product_manufacturer:read',
                'category:read',
                'property_group_option:read',
                'tag:read',
                'tax:read',
                'delivery_time:read',
                'custom_field_set:read',
                'custom_field:read',
            ],
            dependencies: [],
        },
    },
});
