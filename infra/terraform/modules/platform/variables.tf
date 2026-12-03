variable "resource_group_name" {
  type        = string
  description = "Resource group the platform lives in."
}

variable "location" {
  type        = string
  default     = "eastus"
  description = "Azure region for the platform resources."
}

variable "vnet_id" {
  type        = string
  description = "ID of the VNet (for the Postgres DNS zone link)."
}

variable "aks_subnet_id" {
  type        = string
  description = "ID of the AKS subnet from the network module."
}

variable "data_subnet_id" {
  type        = string
  description = "ID of the delegated data subnet from the network module."
}
