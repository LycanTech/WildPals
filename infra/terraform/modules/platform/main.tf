data "azurerm_client_config" "current" {}

resource "azurerm_container_registry" "kenjiwildpals" {
  name                = "kenjiwildpalsacr"
  resource_group_name = var.resource_group_name
  location            = var.location
  sku                 = "Basic"
  admin_enabled       = false
}

resource "azurerm_kubernetes_cluster" "kenjiwildpals" {
  name                = "kenjiwildpals-aks"
  location            = var.location
  resource_group_name = var.resource_group_name
  dns_prefix          = "kenjiwildpals"

  default_node_pool {
    name           = "default"
    node_count     = 2
    vm_size        = "Standard_D2s_v4"
    vnet_subnet_id = var.aks_subnet_id
  }

  identity {
    type = "SystemAssigned"
  }

  oidc_issuer_enabled       = true
  workload_identity_enabled = true

  network_profile {
    network_plugin = "kubenet"
    service_cidr   = "10.0.0.0/16"
    dns_service_ip = "10.0.0.10"
  }
}

resource "azurerm_role_assignment" "acr_pull" {
  scope                = azurerm_container_registry.kenjiwildpals.id
  role_definition_name = "AcrPull"
  principal_id         = azurerm_kubernetes_cluster.kenjiwildpals.kubelet_identity[0].object_id
}

resource "azurerm_key_vault" "kenjiwildpals" {
  name                       = "kenjiwildpals-kv"
  location                   = var.location
  resource_group_name        = var.resource_group_name
  tenant_id                  = data.azurerm_client_config.current.tenant_id
  sku_name                   = "standard"
  rbac_authorization_enabled = true
  purge_protection_enabled   = true
}

resource "azurerm_role_assignment" "kv_secrets_officer" {
  scope                = azurerm_key_vault.kenjiwildpals.id
  role_definition_name = "Key Vault Secrets Officer"
  principal_id         = data.azurerm_client_config.current.object_id
}
