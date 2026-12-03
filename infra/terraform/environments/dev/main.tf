module "network" {
  source              = "../../modules/network"
  resource_group_name = "kenjiwildpals-rg"
  location            = "eastus"
}

module "platform" {
  source              = "../../modules/platform"
  resource_group_name = "kenjiwildpals-rg"
  location            = "eastus"
  vnet_id             = module.network.vnet_id
  aks_subnet_id       = module.network.aks_subnet_id
  data_subnet_id      = module.network.data_subnet_id
}
