output "server_ip" {
  description = "The public IP address of the server"
  value       = hcloud_server.devops_server.ipv4_address
}

output "server_status" {
  description = "Status of the server"
  value       = hcloud_server.devops_server.status
}

output "server_internal_ip" {
  description = "The internal IP address of the server"
  value       = hcloud_server_network.server_network.ip
}

output "ssh_command" {
  description = "SSH command to connect to the server"
  value       = "ssh -i ${var.ssh_private_key_path} root@${hcloud_server.devops_server.ipv4_address}"
} 