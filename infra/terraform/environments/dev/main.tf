module "network" {
  source              = "../../modules/network"
  resource_group_name = "kenjiwildpals-rg"
  location            = "eastus"
}
