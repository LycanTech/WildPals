variable "resource_group_name" {
  type        = string
  description = "Resource group the network lives in."
}

variable "location" {
  type        = string
  default     = "eastus"
  description = "Azure region for the network resources."
}

variable "vnet_address_space" {
  type        = list(string)
  default     = ["10.40.0.0/16"]
  description = "Address space for the VNet."
}

variable "aks_subnet_prefix" {
  type        = string
  default     = "10.40.1.0/24"
  description = "Address prefix for the AKS subnet."
}

variable "data_subnet_prefix" {
  type        = string
  default     = "10.40.2.0/24"
  description = "Address prefix for the data (PostgreSQL) subnet."
}
