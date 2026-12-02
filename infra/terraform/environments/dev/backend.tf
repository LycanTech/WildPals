terraform {
  required_version = ">= 1.6"
  required_providers { azurerm = { source = "hashicorp/azurerm", version = "~> 4.0" } }
  backend "azurerm" {
    resource_group_name  = "kenjiwildpals-rg"
    storage_account_name = "kenjiwildpals"
    container_name       = "tfstate"
    key                  = "wildpals-dev.tfstate"
  }
}
provider "azurerm" {
  features {}
  subscription_id = "8caa2e46-9a73-4489-b1e8-5697a91fa1fb"
}
