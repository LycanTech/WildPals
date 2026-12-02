output "vnet_id" {
  value = azurerm_virtual_network.kenjiwildpals.id
}

output "vnet_name" {
  value = azurerm_virtual_network.kenjiwildpals.name
}

output "aks_subnet_id" {
  value = azurerm_subnet.aks.id
}

output "data_subnet_id" {
  value = azurerm_subnet.data.id
}
