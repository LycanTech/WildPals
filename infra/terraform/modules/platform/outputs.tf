output "aks_name" {
  value = azurerm_kubernetes_cluster.kenjiwildpals.name
}

output "acr_login_server" {
  value = azurerm_container_registry.kenjiwildpals.login_server
}

output "key_vault_name" {
  value = azurerm_key_vault.kenjiwildpals.name
}
